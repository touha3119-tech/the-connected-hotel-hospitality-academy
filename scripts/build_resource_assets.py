from __future__ import annotations

import os
import re
from pathlib import Path
from typing import Iterable
from uuid import uuid4

from docx import Document
from docx.enum.section import WD_ORIENT, WD_SECTION
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_ROW_HEIGHT_RULE, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
RESOURCE_DIR = ROOT / "public" / "resources"
OUTPUT_DIR = ROOT / "outputs" / "resource-toolkit"

NAVY = "0B2239"
GOLD = "C89F4A"
IVORY = "FAF7F0"
INK = "142235"
MUTED = "526273"
LINE = "D8D5CE"


def _temporary_output_path(target: Path) -> Path:
    return target.with_name(f".{target.stem}.{uuid4().hex}{target.suffix}")


def _finalize_output(temp: Path, target: Path) -> None:
    os.replace(temp, target)


def clean_text(value: str) -> str:
    replacements = {
        "\u2013": "-",
        "\u2014": "-",
        "\u2011": "-",
        "\u2022": "-",
        "\u00b7": "-",
        "\u2018": "'",
        "\u2019": "'",
        "\u201c": '"',
        "\u201d": '"',
        "\u00a0": " ",
    }
    for old, new in replacements.items():
        value = value.replace(old, new)
    return value.strip()


def set_cell_shading(cell, fill: str) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_border(cell, color: str = LINE, size: str = "6") -> None:
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    borders = tc_pr.first_child_found_in("w:tcBorders")
    if borders is None:
        borders = OxmlElement("w:tcBorders")
        tc_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        tag = "w:" + edge
        element = borders.find(qn(tag))
        if element is None:
            element = OxmlElement(tag)
            borders.append(element)
        element.set(qn("w:val"), "single")
        element.set(qn("w:sz"), size)
        element.set(qn("w:space"), "0")
        element.set(qn("w:color"), color)


def style_doc(doc: Document, landscape_mode: bool = False) -> None:
    section = doc.sections[0]
    if landscape_mode:
        section.orientation = WD_ORIENT.LANDSCAPE
        section.page_width, section.page_height = section.page_height, section.page_width
        section.top_margin = Inches(0.5)
        section.bottom_margin = Inches(0.5)
        section.left_margin = Inches(0.5)
        section.right_margin = Inches(0.5)
    else:
        section.top_margin = Inches(0.7)
        section.bottom_margin = Inches(0.65)
        section.left_margin = Inches(0.75)
        section.right_margin = Inches(0.75)
    styles = doc.styles
    normal = styles["Normal"]
    normal.font.name = "Times New Roman"
    normal._element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = RGBColor.from_string(INK)
    normal.paragraph_format.space_after = Pt(5)
    normal.paragraph_format.line_spacing = 1.08
    for name, size, color in (("Title", 20, NAVY), ("Heading 1", 15, NAVY), ("Heading 2", 12.5, GOLD), ("Heading 3", 11, NAVY)):
        style = styles[name]
        style.font.name = "Times New Roman"
        style._element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
        style.font.size = Pt(size)
        style.font.bold = True
        style.font.color.rgb = RGBColor.from_string(color)
        style.paragraph_format.space_before = Pt(8)
        style.paragraph_format.space_after = Pt(4)
    title = styles["Title"]
    for border in title.element.xpath("./w:pPr/w:pBdr/w:bottom"):
        border.set(qn("w:val"), "nil")
    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = footer.add_run("The Connected Hotel | Hospitality Academy | Free educational resource")
    run.font.name = "Times New Roman"
    run.font.size = Pt(8)
    run.font.color.rgb = RGBColor.from_string(MUTED)


def add_doc_title(doc: Document, title: str, subtitle: str) -> None:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    run = p.add_run("THE CONNECTED HOTEL")
    run.bold = True
    run.font.name = "Times New Roman"
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor.from_string(GOLD)
    run.font.all_caps = True
    doc.add_heading(title, 0)
    p = doc.add_paragraph(subtitle)
    p.style = doc.styles["Subtitle"] if "Subtitle" in [s.name for s in doc.styles] else doc.styles["Normal"]
    p.runs[0].font.color.rgb = RGBColor.from_string(MUTED)


def _fit_widths(widths: list[float] | None, available_inches: float) -> list[float] | None:
    if not widths:
        return widths
    total = sum(widths)
    if total <= available_inches:
        return widths
    scale = available_inches / total
    return [round(width * scale, 3) for width in widths]


def _set_row_min_height(row, height_inches: float) -> None:
    row.height = Inches(height_inches)
    row.height_rule = WD_ROW_HEIGHT_RULE.AT_LEAST
    tr_pr = row._tr.get_or_add_trPr()
    cant_split = tr_pr.find(qn("w:cantSplit"))
    if cant_split is None:
        tr_pr.append(OxmlElement("w:cantSplit"))


def add_doc_table(doc: Document, headers: list[str], rows: list[list[str]], widths: list[float] | None = None, row_height: float = 0.34) -> None:
    table = doc.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    table.autofit = False
    available_inches = doc.sections[0].page_width.inches - doc.sections[0].left_margin.inches - doc.sections[0].right_margin.inches
    widths = _fit_widths(widths, available_inches)
    hdr = table.rows[0].cells
    _set_row_min_height(table.rows[0], 0.34)
    header_properties = hdr[0]._tc.get_or_add_tcPr()
    header_repeat = OxmlElement("w:tblHeader")
    header_repeat.set(qn("w:val"), "true")
    header_properties.append(header_repeat)
    for i, header in enumerate(headers):
        hdr[i].text = clean_text(header)
        set_cell_shading(hdr[i], NAVY)
        set_cell_border(hdr[i], GOLD)
        hdr[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        for run in hdr[i].paragraphs[0].runs:
            run.font.name = "Times New Roman"
            run.font.size = Pt(max(6.6, 8.5 - max(0, len(headers) - 8) * 0.35))
            run.font.bold = True
            run.font.color.rgb = RGBColor(255, 255, 255)
    for row_index, row in enumerate(rows):
        cells = table.add_row().cells
        _set_row_min_height(table.rows[-1], row_height)
        for i in range(len(headers)):
            cells[i].text = clean_text(row[i] if i < len(row) else "")
            if row_index % 2 == 1:
                set_cell_shading(cells[i], "F3F0E9")
            set_cell_border(cells[i])
            cells[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
            for run in cells[i].paragraphs[0].runs:
                run.font.name = "Times New Roman"
                run.font.size = Pt(max(6.4, 8.2 - max(0, len(headers) - 8) * 0.35))
                run.font.color.rgb = RGBColor.from_string(INK)
    if widths:
        for row in table.rows:
            for i, width in enumerate(widths):
                row.cells[i].width = Inches(width)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)


def _pipe_parts(line: str) -> list[str]:
    parts = [clean_text(part) for part in line.strip().strip("|").split("|")]
    return parts if len(parts) >= 3 else []


def _is_table_header(line: str) -> bool:
    if "|" not in line:
        return False
    lower = line.lower()
    if lower.startswith("version ") or "educational template" in lower or "modèle pédagogique" in lower:
        return False
    return len(_pipe_parts(line)) >= 3


def _is_table_separator(line: str) -> bool:
    parts = [part.strip().replace("-", "") for part in line.strip().strip("|").split("|")]
    return len(parts) >= 3 and all(not part for part in parts)


def _blank_table_rows(headers: list[str], count: int = 15) -> list[list[str]]:
    return [["" for _ in headers] for _ in range(count)]


def parse_text_resource(path: Path) -> tuple[str, list[dict]]:
    raw_lines = [clean_text(line) for line in path.read_text(encoding="utf-8").splitlines()]
    while raw_lines and not raw_lines[0]:
        raw_lines.pop(0)
    title = raw_lines[0] if raw_lines else path.stem
    blocks: list[dict] = []
    paragraph_lines: list[str] = []

    def flush_paragraphs() -> None:
        nonlocal paragraph_lines
        if paragraph_lines:
            blocks.append({"type": "text", "lines": paragraph_lines})
            paragraph_lines = []

    cursor = 1
    while cursor < len(raw_lines):
        line = raw_lines[cursor]
        if not _is_table_header(line):
            paragraph_lines.append(line)
            cursor += 1
            continue
        flush_paragraphs()
        headers = _pipe_parts(line)
        rows: list[list[str]] = []
        cursor += 1
        while cursor < len(raw_lines):
            candidate = raw_lines[cursor]
            if not candidate:
                break
            if _is_table_separator(candidate):
                cursor += 1
                continue
            if "|" not in candidate:
                break
            parts = [clean_text(part) for part in candidate.strip().strip("|").split("|")]
            if len(parts) < 2:
                break
            rows.append((parts + [""] * len(headers))[: len(headers)])
            cursor += 1
        if len(rows) < 15:
            rows.extend(_blank_table_rows(headers, 15 - len(rows)))
        blocks.append({"type": "table", "headers": headers, "rows": rows})
        if cursor < len(raw_lines) and not raw_lines[cursor]:
            cursor += 1
    flush_paragraphs()
    return title, blocks


def _add_doc_text_line(doc: Document, line: str) -> None:
    if not line:
        doc.add_paragraph()
    elif line.startswith("[ ]") or line.startswith("- "):
        p = doc.add_paragraph(style="List Bullet")
        p.add_run(line)
    elif line.isupper() or line.endswith(":"):
        doc.add_heading(line.rstrip(":"), 2)
    else:
        doc.add_paragraph(line)


def add_text_body_doc(doc: Document, blocks: Iterable[dict]) -> None:
    for block in blocks:
        if block["type"] == "text":
            for line in block["lines"]:
                _add_doc_text_line(doc, line)
            continue
        headers = block["headers"]
        rows = block["rows"]
        add_doc_table(doc, headers, rows, [1.55] * len(headers), row_height=0.42)


def add_signature_block_docx(doc: Document, lang: str) -> None:
    doc.add_heading("Completion and approval" if lang == "en" else "Clôture et validation", 2)
    headers = (
        ["Staff / preparer name and signature", "Date", "Manager / reviewer name and signature", "Date"]
        if lang == "en"
        else ["Nom et signature du collaborateur", "Date", "Nom et signature du manager", "Date"]
    )
    add_doc_table(doc, headers, [["", "", "", ""]], [2.7, 1.0, 2.7, 1.0], row_height=0.62)


def add_signature_block_pdf(story: list, lang: str) -> None:
    headers = (
        ["Staff / preparer name and signature", "Date", "Manager / reviewer name and signature", "Date"]
        if lang == "en"
        else ["Nom et signature du collaborateur", "Date", "Nom et signature du manager", "Date"]
    )
    story.append(p("Completion and approval" if lang == "en" else "Clôture et validation", PDF_H2))
    story.append(pdf_table(headers, [["\u00a0", "\u00a0", "\u00a0", "\u00a0"]], True, data_row_height=36))


def write_resource_docx(source: Path, target: Path) -> None:
    title, blocks = parse_text_resource(source)
    doc = Document()
    wide_table = any(block["type"] == "table" and len(block["headers"]) >= 5 for block in blocks)
    style_doc(doc, landscape_mode=wide_table)
    language = "French edition" if source.stem.endswith("-fr") else "English edition"
    add_doc_title(doc, title.title(), f"{language} | Version 1.0 | Adapt to the hotel's approved policy and local requirements.")
    add_text_body_doc(doc, blocks)
    add_signature_block_docx(doc, "fr" if source.stem.endswith("-fr") else "en")
    temp = _temporary_output_path(target)
    doc.save(temp.as_posix())
    _finalize_output(temp, target)


PDF_STYLES = getSampleStyleSheet()
PDF_TITLE = ParagraphStyle("ToolkitTitle", parent=PDF_STYLES["Title"], fontName="Helvetica-Bold", fontSize=21, leading=25, textColor=colors.HexColor("#" + NAVY), spaceAfter=5)
PDF_H1 = ParagraphStyle("ToolkitH1", parent=PDF_STYLES["Heading1"], fontName="Helvetica-Bold", fontSize=14, leading=17, textColor=colors.HexColor("#" + NAVY), spaceBefore=7, spaceAfter=5)
PDF_H2 = ParagraphStyle("ToolkitH2", parent=PDF_STYLES["Heading2"], fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=colors.HexColor("#" + GOLD), spaceBefore=5, spaceAfter=3)
PDF_BODY = ParagraphStyle("ToolkitBody", parent=PDF_STYLES["BodyText"], fontName="Helvetica", fontSize=9.3, leading=12.5, textColor=colors.HexColor("#" + INK), spaceAfter=4)
PDF_SMALL = ParagraphStyle("ToolkitSmall", parent=PDF_BODY, fontSize=7.7, leading=9.2, textColor=colors.HexColor("#" + MUTED))
PDF_HEADER_CELL = ParagraphStyle("ToolkitHeaderCell", parent=PDF_SMALL, fontName="Helvetica-Bold", textColor=colors.white)


def p(text: str, style=PDF_BODY) -> Paragraph:
    return Paragraph(clean_text(text).replace("&", "&amp;"), style)


def pdf_header_footer(canvas, doc, title: str) -> None:
    canvas.saveState()
    width, height = doc.pagesize
    canvas.setFillColor(colors.HexColor("#" + NAVY))
    canvas.rect(0, height - 10 * mm, width, 10 * mm, fill=1, stroke=0)
    canvas.setFillColor(colors.HexColor("#" + GOLD))
    canvas.setFont("Helvetica-Bold", 8)
    canvas.drawString(15 * mm, height - 6.5 * mm, "THE CONNECTED HOTEL")
    canvas.setFillColor(colors.HexColor("#" + MUTED))
    canvas.setFont("Helvetica", 7.5)
    canvas.drawString(15 * mm, 8 * mm, "The Connected Hotel | Hospitality Academy | Free educational resource")
    canvas.drawRightString(width - 15 * mm, 8 * mm, f"Page {doc.page}")
    canvas.restoreState()


def pdf_table(headers: list[str], rows: list[list[str]], landscape_mode: bool = False, data_row_height: float | None = None) -> Table:
    usable = (landscape(A4)[0] if landscape_mode else A4[0]) - 30 * mm
    weights = [max(1.0, min(2.0, len(clean_text(header)) / 9)) for header in headers]
    weight_total = sum(weights)
    col_widths = [usable * weight / weight_total for weight in weights]
    font_size = max(6.2, 7.7 - max(0, len(headers) - 8) * 0.3)
    cell_style = ParagraphStyle(f"ToolkitCell{len(headers)}", parent=PDF_SMALL, fontSize=font_size, leading=max(7.4, font_size + 1.5))
    header_style = ParagraphStyle(f"ToolkitHeader{len(headers)}", parent=PDF_HEADER_CELL, fontSize=font_size, leading=max(7.4, font_size + 1.5))
    data = [[p(h, header_style) for h in headers]] + [[p(cell or "\u00a0", cell_style) for cell in row] for row in rows]
    row_heights = [max(22, font_size * 2.7)] + ([data_row_height] * len(rows) if data_row_height else [None] * len(rows))
    table = Table(data, colWidths=col_widths, rowHeights=row_heights, repeatRows=1)
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#" + NAVY)),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("BACKGROUND", (0, 1), (-1, -1), colors.white),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F3F0E9")]),
        ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#" + LINE)),
        ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor("#" + GOLD)),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    return table


def table_chunks(headers: list[str], rows: list[list[str]], max_columns: int = 6) -> list[tuple[list[str], list[list[str]]]]:
    # Keep the full table together horizontally. Splitting columns created
    # confusing continuation fragments. Rows can continue naturally onto new
    # pages while the header repeats.
    return [(headers, rows)]


def write_resource_pdf(source: Path, target: Path) -> None:
    title, blocks = parse_text_resource(source)
    wide_table = any(block["type"] == "table" and len(block["headers"]) >= 5 for block in blocks)
    page_size = landscape(A4) if wide_table else A4
    temp = _temporary_output_path(target)
    doc = SimpleDocTemplate(temp.as_posix(), pagesize=page_size, rightMargin=15 * mm, leftMargin=15 * mm, topMargin=17 * mm, bottomMargin=15 * mm)
    story = [p("THE CONNECTED HOTEL", PDF_H2), p(title.title(), PDF_TITLE), p("Free educational resource. Adapt the contents to the hotel's approved policy, system configuration and local requirements.", PDF_BODY), Spacer(1, 4)]
    for block in blocks:
        if block["type"] == "text":
            for line in block["lines"]:
                if not line:
                    story.append(Spacer(1, 3))
                elif line.startswith("[ ]") or line.startswith("- "):
                    story.append(p(line, PDF_BODY))
                elif line.isupper() or line.endswith(":"):
                    story.append(p(line.rstrip(":"), PDF_H2))
                else:
                    story.append(p(line, PDF_BODY))
            continue
        story.append(Spacer(1, 5))
        story.append(pdf_table(block["headers"], block["rows"], landscape_mode=wide_table, data_row_height=28))
    add_signature_block_pdf(story, "fr" if source.stem.endswith("-fr") else "en")
    doc.build(story, onFirstPage=lambda c, d: pdf_header_footer(c, d, title), onLaterPages=lambda c, d: pdf_header_footer(c, d, title))
    _finalize_output(temp, target)


TOOLKIT = {
    "en": {
        "title": "The Connected Hotel Operations Toolkit",
        "subtitle": "Practical hotel reports, forms, checklists and trackers for daily operations",
        "intro": "Use these templates as a professional starting point. Adapt fields, approval levels, retention rules and local legal requirements to the property before operational use.",
        "contents": "Contents",
        "departments": [
            {
                "name": "Reception and Front Office",
                "intro": "Guest-facing control forms for arrivals, departures, room status, cashiering, handover and service recovery.",
                "forms": [
                    ("Daily arrivals and departures report", ["Report date", "Prepared by", "Shift", "PMS extraction time"], ["Reservation or room", "Guest or company", "Arrival or departure", "VIP, group or accessibility need", "Room ready", "Payment or guarantee gap", "Action owner", "Status"]),
                    ("Front office shift handover", ["Date", "Outgoing shift", "Receiving shift", "Supervisor"], ["Guest or room", "Open issue or promise", "Risk or priority", "Next action", "Owner", "Deadline", "Escalation needed"]),
                    ("Room discrepancy and out-of-order log", ["Date", "Prepared by", "System used", "Next review"], ["Room", "PMS status", "Housekeeping status", "Engineering status", "Guest impact", "Action", "Owner", "Expected return"]),
                    ("Cashier reconciliation and paid-out report", ["Business date", "Cashier", "Shift", "Currency"], ["Opening float", "Cash receipts", "Card receipts", "Paid-outs", "Corrections", "Deposits", "Expected closing", "Actual closing", "Difference", "Explanation"]),
                    ("Guest complaint and service recovery report", ["Date", "Guest or room", "Handled by", "Manager review"], ["Issue", "Guest expectation", "Immediate response", "Recovery offered", "Cost or approval", "Follow-up date", "Closed by", "Guest outcome"]),
                ],
            },
            {
                "name": "Reservations",
                "intro": "Templates for reservation accuracy, group preparation, payment follow-up and professional guest correspondence.",
                "forms": [
                    ("Reservation audit sheet", ["Audit date", "Auditor", "Arrival window", "Sample size"], ["Reservation ID", "Booking source", "Rate plan", "Room type", "Guarantee", "Cancellation rule", "Guest notes", "Correspondence complete", "Correction owner"]),
                    ("Group rooming list and payment control", ["Group name", "Arrival", "Departure", "Coordinator"], ["Guest name", "Sharing", "Room type", "Arrival time", "Departure time", "Payment method", "Special request", "Room assigned", "Verified by"]),
                    ("No-show, cancellation and amendment log", ["Business date", "Prepared by", "PMS report", "Manager review"], ["Reservation ID", "Original booking source", "Change type", "Notice time", "Penalty rule", "Amount", "Inventory released", "Follow-up", "Owner"]),
                    ("Reservation communication templates", ["Template name", "Guest language", "When to use", "Approver"], ["Subject", "Opening", "Key facts to include", "Payment or policy wording", "Call to action", "Closing", "Personalisation check"]),
                ],
            },
            {
                "name": "Housekeeping",
                "intro": "Room readiness, inspection, linen, minibar, lost-and-found and handover tools for housekeeping teams.",
                "forms": [
                    ("Daily room status and assignment sheet", ["Date", "Supervisor", "Shift", "Occupancy"], ["Room", "Room type", "PMS status", "Physical status", "Attendant", "Priority", "Inspection time", "Release time", "Remarks"]),
                    ("Housekeeping room inspection", ["Date", "Inspector", "Room", "Guest arrival time"], ["Entry and lighting", "Bathroom", "Bed and linen", "Dust and surfaces", "Amenities", "Maintenance defects", "Final status", "Corrective action"]),
                    ("Linen, laundry and minibar control", ["Date", "Department", "Prepared by", "Count time"], ["Item", "Opening quantity", "Received", "Issued", "Returned", "Damaged or missing", "Closing quantity", "Variance", "Action"]),
                    ("Lost-and-found register", ["Date found", "Found by", "Location", "Secure storage"], ["Item description", "Room or area", "Guest identifier if known", "Bag or seal number", "Notification sent", "Release authorisation", "Released to", "Date released"]),
                ],
            },
            {
                "name": "Maintenance and Engineering",
                "intro": "Work orders, preventive maintenance, utilities and safety checks for engineering operations.",
                "forms": [
                    ("Maintenance work order", ["Request date", "Requested by", "Priority", "Target completion"], ["Location or asset", "Problem description", "Safety isolation needed", "Technician", "Parts required", "Start time", "Completion time", "Test result", "Supervisor sign-off"]),
                    ("Preventive maintenance schedule", ["Month", "Engineering manager", "Version", "Review date"], ["Asset or area", "Task", "Frequency", "Last completed", "Due date", "Assigned to", "Status", "Evidence or reading"]),
                    ("Room out-of-order and return-to-service log", ["Room", "Placed out of order", "Approved by", "Expected return"], ["Reason", "Guest or revenue impact", "Work order", "Parts or contractor", "Daily update", "Safety test", "Housekeeping release", "Returned by"]),
                    ("Utility meter and safety inspection", ["Date", "Meter or area", "Reading by", "Supervisor"], ["Meter reading", "Previous reading", "Difference", "Abnormal signal", "Immediate control", "Follow-up owner", "Due date", "Closed"]),
                ],
            },
            {
                "name": "Revenue, Commercial and Distribution",
                "intro": "Decision packs and control sheets connecting demand, rates, inventory, channels, partners and contribution.",
                "forms": [
                    ("Daily revenue meeting pack", ["Meeting date", "Prepared by", "Forecast horizon", "Meeting chair"], ["Date", "Occupancy or OTB", "Pickup or pace", "ADR", "RevPAR", "Demand signal", "Decision", "Owner", "Review date"]),
                    ("Forecast, pickup and pace worksheet", ["As-of date", "Available rooms", "Forecast method", "Version"], ["Stay date", "OTB rooms", "New pickup", "Cancellations", "Expected wash", "Future pickup", "Forecast rooms", "Occupancy", "Forecast ADR", "Room revenue", "RevPAR", "Action"]),
                    ("Rate, CTA, CTD and length-of-stay control", ["Review date", "Reviewed by", "High-demand date", "Approval"], ["Stay date", "Room type", "Current BAR", "Demand evidence", "CTA", "CTD", "MLOS", "Other restriction", "Decision reason", "Next review"]),
                    ("Overbooking and displacement worksheet", ["Stay date", "Room type", "Capacity", "Prepared by"], ["Committed rooms", "Expected cancellations", "No-show assumption", "Safe overbook", "Walk risk", "Group displacement value", "Decision", "Approver", "Mitigation"]),
                    ("OTA, parity and commission audit", ["Audit date", "Auditor", "Channel set", "Currency"], ["Channel", "Room and rate", "Public price", "Cancellation and meal", "Parity result", "Commission model", "Commission amount", "Net revenue", "Correction owner"]),
                    ("B2B allotment, stop-sale and partner control", ["Partner", "Contract", "Stay period", "Reviewed by"], ["Room type", "Allotment", "Pickup", "Release date", "Stop-sale status", "Returned inventory", "Net rate", "Expected production", "Action"]),
                    ("Commercial meeting action log", ["Meeting date", "Participants", "Property", "Next meeting"], ["Decision or action", "Evidence", "Owner", "Deadline", "Status", "Result", "Escalation"]),
                ],
            },
            {
                "name": "Food and Beverage",
                "intro": "Restaurant and outlet service, stock, sales, briefing and event-control templates.",
                "forms": [
                    ("Daily restaurant service brief", ["Date", "Outlet", "Briefing leader", "Service period"], ["Expected covers", "Bookings and groups", "Menu availability", "Staffing", "VIP or dietary notes", "Upselling focus", "Service risk", "Recovery plan"]),
                    ("Outlet opening and closing checklist", ["Date", "Outlet", "Opening supervisor", "Closing supervisor"], ["Area and furniture", "Equipment", "Cash and POS", "Stock", "Hygiene", "Reservations", "Security", "Exceptions and sign-off"]),
                    ("Stock, wastage and cost-control log", ["Date", "Outlet", "Prepared by", "Count method"], ["Item", "Opening stock", "Received", "Used", "Wasted", "Closing stock", "Unit cost", "Wastage reason", "Action"]),
                    ("Banquet and event function sheet", ["Event", "Date", "Client or organiser", "Event manager"], ["Timing", "Room or outlet", "Expected guests", "Menu and service", "Equipment", "Billing instruction", "Special requirement", "Final confirmation"]),
                ],
            },
            {
                "name": "Finance and Cashiering",
                "intro": "Operational finance controls for cash, settlements, invoices, deposits and reconciliation.",
                "forms": [
                    ("Daily financial summary", ["Business date", "Prepared by", "Reviewed by", "Currency"], ["Room revenue", "F&B revenue", "Other revenue", "Gross revenue", "Adjustments", "Taxes", "Net revenue", "Cash collected", "Card collected", "Outstanding follow-up"]),
                    ("Credit-card settlement and deposit control", ["Date", "Bank or processor", "Prepared by", "Settlement date"], ["Batch or reference", "PMS or POS amount", "Processor amount", "Fees", "Expected deposit", "Actual deposit", "Difference", "Reconciliation action"]),
                    ("Invoice and accounts-receivable follow-up", ["Review date", "Prepared by", "Credit manager", "Next review"], ["Account", "Invoice", "Due date", "Amount", "Days overdue", "Contact made", "Promise to pay", "Escalation", "Owner"]),
                ],
            },
            {
                "name": "Security and Emergencies",
                "intro": "Incident, access, emergency and safety documents. Apply local law and the property's approved emergency plan.",
                "forms": [
                    ("Hotel incident report", ["Incident date and time", "Location", "Reported by", "Manager review"], ["People involved", "Facts observed", "Immediate safety action", "Witnesses", "Evidence retained", "Guest or staff impact", "Follow-up", "Closed by"]),
                    ("Fire, evacuation and emergency drill checklist", ["Drill or incident date", "Lead", "Scenario", "Departments involved"], ["Alarm", "Communication", "Evacuation route", "Assembly point", "Guest assistance", "Department response", "Time to complete", "Improvement action"]),
                    ("Key and access-control log", ["Date", "Shift", "Security officer", "Supervisor"], ["Key or access ID", "Issued to", "Purpose", "Time out", "Time returned", "Exception", "Follow-up"]),
                ],
            },
            {
                "name": "Human Resources and Training",
                "intro": "People, induction, training and staffing controls for department managers.",
                "forms": [
                    ("New employee induction checklist", ["Employee", "Department", "Start date", "Trainer"], ["Welcome and standards", "Safety and security", "System access", "Job description", "SOP review", "Shadow shift", "Assessment", "Sign-off"]),
                    ("Training attendance and skills record", ["Training date", "Topic", "Trainer", "Department"], ["Employee", "Attendance", "Practical observation", "Knowledge check", "Coaching needed", "Review date", "Manager sign-off"]),
                    ("Daily staffing and shift plan", ["Date", "Department", "Prepared by", "Approved by"], ["Shift", "Role", "Required headcount", "Scheduled headcount", "Gap", "Cover action", "Break plan", "Risk or note"]),
                ],
            },
            {
                "name": "Sales, Groups and Events",
                "intro": "Commercial follow-up tools for sales calls, groups, events, site inspections and account reviews.",
                "forms": [
                    ("Sales call and account follow-up", ["Date", "Salesperson", "Market", "Review date"], ["Account or prospect", "Contact", "Need or opportunity", "Proposed offer", "Value", "Next action", "Deadline", "Status"]),
                    ("Group and event resume", ["Group or event", "Arrival or event date", "Coordinator", "Event manager"], ["Rooms or space", "Attendance", "Programme", "Billing", "Special requirements", "Department actions", "Risk", "Final confirmation"]),
                    ("Site inspection and post-event review", ["Date", "Client", "Property representative", "Event date"], ["What worked", "Concern", "Commercial opportunity", "Operational action", "Owner", "Due date", "Client follow-up"]),
                ],
            },
        ],
    },
}


TOOLKIT["fr"] = {
    "title": "The Connected Hotel - Boite a outils des operations hotelieres",
    "subtitle": "Rapports, formulaires, checklists et tableaux de suivi pratiques pour les operations quotidiennes",
    "intro": "Utilisez ces modeles comme point de depart professionnel. Adaptez les champs, niveaux de validation, regles de conservation et exigences locales avant tout usage operationnel.",
    "contents": "Sommaire",
    "departments": [
        {"name": "Reception et Front Office", "intro": "Formulaires de controle pour les arrivees, departs, statuts chambres, caisse, transmissions et recovery.", "forms": [
            ("Rapport quotidien des arrivees et departs", ["Date du rapport", "Prepare par", "Shift", "Heure extraction PMS"], ["Reservation ou chambre", "Client ou societe", "Arrivee ou depart", "Besoin VIP, groupe ou accessibilite", "Chambre prete", "Ecart paiement ou garantie", "Responsable action", "Statut"]),
            ("Transmission de shift reception", ["Date", "Shift sortant", "Shift entrant", "Superviseur"], ["Client ou chambre", "Dossier ou promesse ouverte", "Risque ou priorite", "Prochaine action", "Responsable", "Echeance", "Escalade"]),
            ("Journal des ecarts chambres et hors service", ["Date", "Prepare par", "Systeme utilise", "Prochain controle"], ["Chambre", "Statut PMS", "Statut housekeeping", "Statut technique", "Impact client", "Action", "Responsable", "Retour prevu"]),
            ("Rapprochement caisse et paid-outs", ["Date comptable", "Caissier", "Shift", "Devise"], ["Fond de caisse", "Encaissements especes", "Encaissements cartes", "Paid-outs", "Corrections", "Depots", "Cloture attendue", "Cloture reelle", "Ecart", "Explication"]),
            ("Rapport plainte client et recovery", ["Date", "Client ou chambre", "Traite par", "Revue manager"], ["Probleme", "Attente client", "Reponse immediate", "Recovery propose", "Cout ou validation", "Date suivi", "Cloture par", "Resultat client"]),
        ]},
        {"name": "Reservations", "intro": "Modeles pour l'exactitude des reservations, la preparation des groupes, les paiements et les communications professionnelles.", "forms": [
            ("Fiche d'audit reservation", ["Date audit", "Auditeur", "Periode arrivees", "Echantillon"], ["ID reservation", "Source", "Plan tarifaire", "Type chambre", "Garantie", "Regle annulation", "Notes client", "Correspondance complete", "Responsable correction"]),
            ("Rooming list groupe et controle paiement", ["Nom groupe", "Arrivee", "Depart", "Coordinateur"], ["Nom client", "Partage", "Type chambre", "Heure arrivee", "Heure depart", "Paiement", "Demande speciale", "Chambre attribuee", "Verifie par"]),
            ("Journal no-show, annulation et modification", ["Date comptable", "Prepare par", "Rapport PMS", "Revue manager"], ["ID reservation", "Source initiale", "Type changement", "Delai notification", "Regle penalite", "Montant", "Inventaire libere", "Suivi", "Responsable"]),
            ("Modeles de communication reservation", ["Nom modele", "Langue client", "Moment d'utilisation", "Validateur"], ["Objet", "Ouverture", "Faits a inclure", "Paiement ou politique", "Action attendue", "Conclusion", "Controle personnalisation"]),
        ]},
        {"name": "Housekeeping", "intro": "Outils de disponibilite chambres, inspection, linge, minibar, objets trouves et transmission housekeeping.", "forms": [
            ("Feuille quotidienne statut chambres et affectation", ["Date", "Superviseur", "Shift", "Occupation"], ["Chambre", "Type chambre", "Statut PMS", "Statut physique", "Agent", "Priorite", "Heure inspection", "Heure liberation", "Remarques"]),
            ("Inspection chambre housekeeping", ["Date", "Inspecteur", "Chambre", "Heure arrivee client"], ["Entree et eclairage", "Salle de bain", "Lit et linge", "Poussiere et surfaces", "Amenities", "Defauts techniques", "Statut final", "Action corrective"]),
            ("Controle linge, blanchisserie et minibar", ["Date", "Service", "Prepare par", "Heure comptage"], ["Article", "Quantite ouverture", "Recu", "Sorti", "Retourne", "Endommage ou manquant", "Quantite cloture", "Ecart", "Action"]),
            ("Registre objets trouves", ["Date decouverte", "Trouve par", "Lieu", "Stockage securise"], ["Description objet", "Chambre ou zone", "Identifiant client si connu", "Numero sac ou scelle", "Notification envoyee", "Autorisation remise", "Remis a", "Date remise"]),
        ]},
        {"name": "Maintenance et Technique", "intro": "Ordres de travail, maintenance preventive, compteurs et controles securite pour la technique.", "forms": [
            ("Bon de travail maintenance", ["Date demande", "Demandeur", "Priorite", "Echeance cible"], ["Lieu ou equipement", "Description probleme", "Isolation securite", "Technicien", "Pieces necessaires", "Debut", "Fin", "Test resultat", "Validation superviseur"]),
            ("Planning maintenance preventive", ["Mois", "Manager technique", "Version", "Date revue"], ["Equipement ou zone", "Tache", "Frequence", "Derniere execution", "Date due", "Responsable", "Statut", "Preuve ou releve"]),
            ("Journal chambre hors service et remise en service", ["Chambre", "Mise hors service", "Valide par", "Retour prevu"], ["Motif", "Impact client ou revenu", "Bon de travail", "Pieces ou prestataire", "Mise a jour quotidienne", "Test securite", "Liberation housekeeping", "Retour par"]),
            ("Releve compteurs et inspection securite", ["Date", "Compteur ou zone", "Releve par", "Superviseur"], ["Releve", "Releve precedent", "Difference", "Signal anormal", "Controle immediat", "Responsable suivi", "Echeance", "Cloture"]),
        ]},
        {"name": "Revenue, Commercial et Distribution", "intro": "Packs de decision reliant demande, tarifs, inventaire, canaux, partenaires et contribution.", "forms": [
            ("Pack quotidien reunion revenue", ["Date reunion", "Prepare par", "Horizon prevision", "President reunion"], ["Date sejour", "Occupation ou OTB", "Pickup ou rythme", "ADR", "RevPAR", "Signal demande", "Decision", "Responsable", "Date revue"]),
            ("Feuille prevision, pickup et rythme", ["Date de reference", "Chambres disponibles", "Methode prevision", "Version"], ["Date sejour", "Chambres OTB", "Nouveau pickup", "Annulations", "Wash prevu", "Pickup futur", "Chambres prevision", "Occupation", "ADR prevision", "Revenu chambres", "RevPAR", "Action"]),
            ("Controle tarif, CTA, CTD et duree de sejour", ["Date revue", "Revu par", "Date forte demande", "Validation"], ["Date sejour", "Type chambre", "BAR actuel", "Preuve demande", "CTA", "CTD", "MLOS", "Autre restriction", "Motif decision", "Prochaine revue"]),
            ("Feuille overbooking et displacement", ["Date sejour", "Type chambre", "Capacite", "Prepare par"], ["Chambres engagees", "Annulations prevues", "Hypothese no-show", "Overbook prudent", "Risque walk", "Valeur displacement groupe", "Decision", "Validateur", "Mitigation"]),
            ("Audit OTA, parite et commission", ["Date audit", "Auditeur", "Canaux", "Devise"], ["Canal", "Chambre et tarif", "Prix public", "Annulation et repas", "Resultat parite", "Modele commission", "Montant commission", "Revenu net", "Responsable correction"]),
            ("Controle B2B allotement, stop sale et partenaire", ["Partenaire", "Contrat", "Periode sejour", "Revu par"], ["Type chambre", "Allotement", "Pickup", "Date release", "Statut stop sale", "Inventaire rendu", "Tarif net", "Production attendue", "Action"]),
            ("Journal actions reunion commerciale", ["Date reunion", "Participants", "Etablissement", "Prochaine reunion"], ["Decision ou action", "Preuve", "Responsable", "Echeance", "Statut", "Resultat", "Escalade"]),
        ]},
        {"name": "Restauration", "intro": "Modeles pour le service restaurant, les stocks, les ventes, le briefing et les evenements.", "forms": [
            ("Brief quotidien service restaurant", ["Date", "Point de vente", "Responsable briefing", "Periode service"], ["Couverts prevus", "Reservations et groupes", "Disponibilite menu", "Staffing", "VIP ou allergies", "Focus upselling", "Risque service", "Plan recovery"]),
            ("Checklist ouverture et fermeture point de vente", ["Date", "Point de vente", "Superviseur ouverture", "Superviseur fermeture"], ["Zone et mobilier", "Equipement", "Caisse et POS", "Stock", "Hygiene", "Reservations", "Securite", "Exceptions et signature"]),
            ("Journal stock, gaspillage et cout", ["Date", "Point de vente", "Prepare par", "Methode comptage"], ["Article", "Stock ouverture", "Recu", "Utilise", "Gaspille", "Stock cloture", "Cout unitaire", "Motif gaspillage", "Action"]),
            ("Fiche fonction banquet et evenement", ["Evenement", "Date", "Client ou organisateur", "Manager evenement"], ["Horaires", "Salle ou point de vente", "Invites prevus", "Menu et service", "Equipement", "Facturation", "Besoin special", "Confirmation finale"]),
        ]},
        {"name": "Finance et Caisse", "intro": "Controles financiers operationnels pour la caisse, les settlements, les factures, les depots et rapprochements.", "forms": [
            ("Synthese financiere quotidienne", ["Date comptable", "Prepare par", "Revu par", "Devise"], ["Revenu chambres", "Revenu F&B", "Autres revenus", "Revenu brut", "Ajustements", "Taxes", "Revenu net", "Especes", "Cartes", "Suivi solde ouvert"]),
            ("Controle settlement cartes et depots", ["Date", "Banque ou processeur", "Prepare par", "Date settlement"], ["Batch ou reference", "Montant PMS ou POS", "Montant processeur", "Frais", "Depot attendu", "Depot reel", "Difference", "Action rapprochement"]),
            ("Suivi factures et comptes clients", ["Date revue", "Prepare par", "Credit manager", "Prochaine revue"], ["Compte", "Facture", "Echeance", "Montant", "Jours echus", "Contact", "Promesse paiement", "Escalade", "Responsable"]),
        ]},
        {"name": "Securite et Urgences", "intro": "Documents incident, acces, urgence et securite. Appliquez le plan d'urgence approuve et le droit local.", "forms": [
            ("Rapport incident hotel", ["Date et heure", "Lieu", "Signale par", "Revue manager"], ["Personnes impliquees", "Faits observes", "Action securite immediate", "Temoins", "Preuves conservees", "Impact client ou staff", "Suivi", "Cloture par"]),
            ("Checklist exercice incendie, evacuation et urgence", ["Date exercice ou incident", "Responsable", "Scenario", "Services impliques"], ["Alarme", "Communication", "Itineraire evacuation", "Point rassemblement", "Assistance clients", "Reponse services", "Temps total", "Action amelioration"]),
            ("Registre cles et acces", ["Date", "Shift", "Agent securite", "Superviseur"], ["Cle ou ID acces", "Remis a", "Motif", "Heure sortie", "Heure retour", "Exception", "Suivi"]),
        ]},
        {"name": "Ressources humaines et Formation", "intro": "Controles d'accueil, de formation, de competences et de planning pour les managers.", "forms": [
            ("Checklist integration nouvel employe", ["Employe", "Service", "Date debut", "Formateur"], ["Accueil et standards", "Securite", "Acces systemes", "Fiche poste", "SOP vues", "Shift accompagnement", "Evaluation", "Validation"]),
            ("Presence formation et suivi competences", ["Date formation", "Sujet", "Formateur", "Service"], ["Employe", "Presence", "Observation pratique", "Controle connaissance", "Coaching necessaire", "Date revue", "Validation manager"]),
            ("Planning staffing et shifts", ["Date", "Service", "Prepare par", "Approuve par"], ["Shift", "Role", "Effectif requis", "Effectif planifie", "Ecart", "Action couverture", "Pauses", "Risque ou note"]),
        ]},
        {"name": "Ventes, Groupes et Evenements", "intro": "Outils de suivi commercial pour appels, groupes, evenements, visites et comptes.", "forms": [
            ("Rapport appel commercial et suivi compte", ["Date", "Commercial", "Marche", "Date revue"], ["Compte ou prospect", "Contact", "Besoin ou opportunite", "Offre", "Valeur", "Prochaine action", "Echeance", "Statut"]),
            ("Resume groupe et evenement", ["Groupe ou evenement", "Date arrivee ou evenement", "Coordinateur", "Manager evenement"], ["Chambres ou espace", "Participants", "Programme", "Facturation", "Besoins speciaux", "Actions services", "Risque", "Confirmation finale"]),
            ("Visite site et revue post-evenement", ["Date", "Client", "Representant hotel", "Date evenement"], ["Points positifs", "Preoccupation", "Opportunite commerciale", "Action operationnelle", "Responsable", "Echeance", "Suivi client"]),
        ]},
    ],
}


def add_toolkit_docx(lang: str, target: Path) -> None:
    data = TOOLKIT[lang]
    doc = Document()
    style_doc(doc, landscape_mode=True)
    add_doc_title(doc, data["title"], data["subtitle"])
    p_intro = doc.add_paragraph(data["intro"])
    p_intro.runs[0].font.color.rgb = RGBColor.from_string(MUTED)
    doc.add_heading(data["contents"], 1)
    for department in data["departments"]:
        doc.add_paragraph(department["name"], style="List Bullet")
    doc.add_page_break()
    for department in data["departments"]:
        doc.add_heading(department["name"], 1)
        doc.add_paragraph(department["intro"])
        for form_title, fields, columns in department["forms"]:
            doc.add_heading(form_title, 2)
            add_doc_table(doc, [fields[i] for i in range(0, len(fields), 2)], [[fields[i + 1] if i + 1 < len(fields) else "" for i in range(0, len(fields), 2)]], [1.6] * ((len(fields) + 1) // 2))
            rows = [["" for _ in columns] for _ in range(16)]
            add_doc_table(doc, columns, rows, [1.55] * len(columns), row_height=0.42)
            manager_note = (
                "Utilisation manager : completez le formulaire au point de controle prevu, indiquez le responsable et l'echeance, puis conservez-le selon la politique de l'etablissement."
                if lang == "fr"
                else "Manager use: complete the form at the stated control point, record the owner and deadline, then retain it according to the property's policy."
            )
            note = doc.add_paragraph(manager_note)
            note.runs[0].font.italic = True
            note.runs[0].font.color.rgb = RGBColor.from_string(MUTED)
            add_signature_block_docx(doc, lang)
    temp = _temporary_output_path(target)
    doc.save(temp.as_posix())
    _finalize_output(temp, target)


def add_toolkit_pdf(lang: str, target: Path) -> None:
    data = TOOLKIT[lang]
    page_size = landscape(A4)
    temp = _temporary_output_path(target)
    doc = SimpleDocTemplate(temp.as_posix(), pagesize=page_size, rightMargin=15 * mm, leftMargin=15 * mm, topMargin=17 * mm, bottomMargin=15 * mm)
    story = [p("THE CONNECTED HOTEL", PDF_H2), p(data["title"], PDF_TITLE), p(data["subtitle"], PDF_BODY), p(data["intro"], PDF_BODY), Spacer(1, 4), p(data["contents"], PDF_H1)]
    for department in data["departments"]:
        story.append(p(department["name"], PDF_BODY))
    story.append(PageBreak())
    for department in data["departments"]:
        story.append(p(department["name"], PDF_H1))
        story.append(p(department["intro"], PDF_BODY))
        for form_title, fields, columns in department["forms"]:
            story.append(p(form_title, PDF_H2))
            field_headers = [fields[i] for i in range(0, len(fields), 2)]
            field_values = [fields[i + 1] if i + 1 < len(fields) else "" for i in range(0, len(fields), 2)]
            story.append(pdf_table(field_headers, [field_values], True))
            story.append(Spacer(1, 3))
            story.append(pdf_table(columns, [["" for _ in columns] for _ in range(16)], True, data_row_height=30))
            story.append(p("Manager use: complete the form at the stated control point, record the owner and deadline, then retain it according to the property's policy.", PDF_SMALL))
            add_signature_block_pdf(story, lang)
            story.append(Spacer(1, 4))
    doc.build(story, onFirstPage=lambda c, d: pdf_header_footer(c, d, data["title"]), onLaterPages=lambda c, d: pdf_header_footer(c, d, data["title"]))
    _finalize_output(temp, target)


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    RESOURCE_DIR.mkdir(parents=True, exist_ok=True)
    for source in sorted(RESOURCE_DIR.glob("*.txt")):
        stem = source.stem
        write_resource_docx(source, RESOURCE_DIR / f"{stem}.docx")
        write_resource_pdf(source, RESOURCE_DIR / f"{stem}.pdf")
    for lang in ("en", "fr"):
        add_toolkit_docx(lang, RESOURCE_DIR / f"hotel-operations-toolkit-{lang}.docx")
        add_toolkit_pdf(lang, RESOURCE_DIR / f"hotel-operations-toolkit-{lang}.pdf")
    print(f"Generated Word and PDF resources in {RESOURCE_DIR}")


if __name__ == "__main__":
    main()
