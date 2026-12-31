import fs from "node:fs/promises";
import { FileBlob, SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const root = new URL("..", import.meta.url).pathname.replace(/^\//, "").replace(/\//g, "\\");
const outputDir = `${root}outputs\\resource-toolkit`;
await fs.mkdir(outputDir, { recursive: true });

const colors = {
  navy: "#0B2239",
  gold: "#C89F4A",
  ivory: "#FAF7F0",
  ink: "#142235",
  muted: "#526273",
  line: "#D8D5CE",
  input: "#FFF4D6",
  green: "#E4F0E7",
  red: "#F8E2DE",
  blue: "#E4ECF5",
};

const dictionaries = {
  en: {
    lang: "en",
    title: "The Connected Hotel Operations Toolkit",
    subtitle: "Editable reports, forms, checklists and trackers for daily hotel operations",
    instruction: "Enter property-specific information in the blank rows. Keep one record per row, assign an owner and status, and retain completed records according to the hotel's approved policy.",
    date: "Date",
    preparedBy: "Prepared by",
    owner: "Owner",
    status: "Status",
    notes: "Notes",
    notStarted: "Not started",
    inProgress: "In progress",
    done: "Done",
    blocked: "Blocked",
    records: "Records entered",
    completed: "Completed",
    tab: "Tab",
    purpose: "Purpose",
    use: "How to use",
    allDepartments: "All departments",
    dailyControl: "Daily control register",
    frontOffice: "Front Office",
    housekeeping: "Housekeeping",
    maintenance: "Maintenance",
    revenue: "Revenue and Forecasting",
    distribution: "Online Distribution",
    b2b: "B2B and Wholesale",
    fb: "Food and Beverage",
    finance: "Finance and Cashiering",
    security: "Security and Emergencies",
    people: "HR and Training",
    sales: "Sales, Groups and Events",
    reference: "Reference and formulas",
    stayDate: "Stay date",
    available: "Available rooms",
    sold: "Sold rooms",
    roomRevenue: "Room revenue",
    occupancy: "Occupancy",
    adr: "ADR",
    revpar: "RevPAR",
    otb: "OTB rooms",
    pickup: "Pickup rooms",
    cancellations: "Cancellations",
    forecastRooms: "Forecast rooms",
    forecastAdr: "Forecast ADR",
    forecastRevpar: "Forecast RevPAR",
    cta: "CTA",
    ctd: "CTD",
    mlos: "MLOS",
    channel: "Channel",
    roomType: "Room type",
    ratePlan: "Rate plan",
    mealPlan: "Meal plan",
    publicPrice: "Public price",
    commissionRate: "Commission rate",
    commissionModel: "Commission model",
    netRevenue: "Net revenue",
    parity: "Parity result",
    partner: "Partner",
    allotment: "Allotment",
    releaseDate: "Release date",
    stopSale: "Stop sale",
    netRate: "Net rate",
    roomsSold: "Rooms sold",
    outlet: "Outlet",
    covers: "Covers",
    salesRevenue: "Sales revenue",
    openingFloat: "Opening float",
    cashReceipts: "Cash receipts",
    cardReceipts: "Card receipts",
    paidOuts: "Paid-outs",
    expectedClose: "Expected close",
    actualClose: "Actual close",
    difference: "Difference",
    incident: "Incident or risk",
    immediateAction: "Immediate action",
    followUp: "Follow-up",
    employee: "Employee",
    department: "Department",
    shift: "Shift",
    required: "Required headcount",
    scheduled: "Scheduled headcount",
    gap: "Gap",
    account: "Account or group",
    eventDate: "Event date",
    participants: "Participants",
    nextAction: "Next action",
    formulaNote: "Core formulas: Occupancy = Sold rooms / Available rooms. ADR = Room revenue / Sold rooms. RevPAR = Room revenue / Available rooms. Forecast fields should be supported by documented assumptions.",
  },
  fr: {
    lang: "fr",
    title: "The Connected Hotel - Boite a outils des operations hotelieres",
    subtitle: "Rapports, formulaires, checklists et tableaux de suivi editables pour les operations quotidiennes",
    instruction: "Saisissez les informations propres a l'etablissement dans les lignes vides. Gardez un enregistrement par ligne, attribuez un responsable et un statut, puis conservez les documents selon la politique approuvee.",
    date: "Date",
    preparedBy: "Prepare par",
    owner: "Responsable",
    status: "Statut",
    notes: "Notes",
    notStarted: "Non commence",
    inProgress: "En cours",
    done: "Termine",
    blocked: "Bloque",
    records: "Enregistrements saisis",
    completed: "Termines",
    tab: "Onglet",
    purpose: "Objectif",
    use: "Utilisation",
    allDepartments: "Tous les services",
    dailyControl: "Registre quotidien",
    frontOffice: "Reception",
    housekeeping: "Housekeeping",
    maintenance: "Maintenance",
    revenue: "Revenue et previsions",
    distribution: "Distribution en ligne",
    b2b: "B2B et wholesale",
    fb: "Restauration",
    finance: "Finance et caisse",
    security: "Securite et urgences",
    people: "RH et formation",
    sales: "Ventes, groupes et evenements",
    reference: "Reference et formules",
    stayDate: "Date sejour",
    available: "Chambres disponibles",
    sold: "Chambres vendues",
    roomRevenue: "Revenu chambres",
    occupancy: "Occupation",
    adr: "ADR",
    revpar: "RevPAR",
    otb: "Chambres OTB",
    pickup: "Pickup chambres",
    cancellations: "Annulations",
    forecastRooms: "Chambres prevision",
    forecastAdr: "ADR prevision",
    forecastRevpar: "RevPAR prevision",
    cta: "CTA",
    ctd: "CTD",
    mlos: "MLOS",
    channel: "Canal",
    roomType: "Type chambre",
    ratePlan: "Plan tarifaire",
    mealPlan: "Plan repas",
    publicPrice: "Prix public",
    commissionRate: "Taux commission",
    commissionModel: "Modele commission",
    netRevenue: "Revenu net",
    parity: "Resultat parite",
    partner: "Partenaire",
    allotment: "Allotement",
    releaseDate: "Date release",
    stopSale: "Stop sale",
    netRate: "Tarif net",
    roomsSold: "Chambres vendues",
    outlet: "Point de vente",
    covers: "Couverts",
    salesRevenue: "Revenu ventes",
    openingFloat: "Fond de caisse",
    cashReceipts: "Encaissements especes",
    cardReceipts: "Encaissements cartes",
    paidOuts: "Paid-outs",
    expectedClose: "Cloture attendue",
    actualClose: "Cloture reelle",
    difference: "Ecart",
    incident: "Incident ou risque",
    immediateAction: "Action immediate",
    followUp: "Suivi",
    employee: "Employe",
    department: "Service",
    shift: "Shift",
    required: "Effectif requis",
    scheduled: "Effectif planifie",
    gap: "Ecart",
    account: "Compte ou groupe",
    eventDate: "Date evenement",
    participants: "Participants",
    nextAction: "Prochaine action",
    formulaNote: "Formules principales : Occupation = chambres vendues / chambres disponibles. ADR = revenu chambres / chambres vendues. RevPAR = revenu chambres / chambres disponibles. Les champs de prevision doivent etre justifies par des hypotheses documentees.",
  },
};

function tx(labels, en, fr) {
  return labels.lang === "fr" ? fr : en;
}

function setupSheet(sheet, title, subtitle, lastCol, tabColor = colors.navy) {
  sheet.showGridLines = false;
  sheet.tabColor = tabColor;
  sheet.getRange(`A1:A200`).format.columnWidth = 2;
  sheet.getRange(`B1:${lastCol}200`).format.font = { name: "Aptos", size: 10, color: colors.ink };
  sheet.getRange("B2").values = [[title]];
  sheet.getRange(`B2:${lastCol}2`).format.borders = { bottom: { style: "thin", color: colors.gold } };
  sheet.getRange("B2").format.font = { name: "Aptos Display", size: 18, bold: true, color: colors.navy };
  sheet.getRange("B3").values = [[sheet.name]];
  sheet.getRange("B3").format.font = { name: "Aptos", size: 9, italic: true, color: colors.muted };
  sheet.getRange("B4").values = [[subtitle]];
  sheet.getRange("B4").format.font = { name: "Aptos", size: 9, color: colors.muted };
  sheet.getRange("B4").format.wrapText = true;
  sheet.getRange(`B1:${lastCol}1`).format.rowHeight = 8;
  sheet.getRange(`B2:${lastCol}4`).format.rowHeight = 22;
}

function sectionBand(sheet, range, text) {
  sheet.getRange(range).values = [[text]];
  sheet.getRange(range).format = {
    fill: colors.navy,
    font: { name: "Aptos", size: 10, bold: true, color: "#FFFFFF" },
    verticalAlignment: "center",
  };
}

function header(sheet, range) {
  sheet.getRange(range).format = {
    fill: colors.gold,
    font: { name: "Aptos", size: 9, bold: true, color: colors.navy },
    wrapText: true,
    verticalAlignment: "center",
    horizontalAlignment: "center",
    borders: { bottom: { style: "thin", color: colors.navy } },
  };
}

function blankRows(count, columns) {
  return Array.from({ length: count }, () => Array.from({ length: columns }, () => null));
}

function applyStatusValidation(sheet, range, labels) {
  sheet.getRange(range).dataValidation = { rule: { type: "list", values: [labels.notStarted, labels.inProgress, labels.done, labels.blocked] } };
  sheet.getRange(range).conditionalFormats.addCustom(`=AND(${range.split(":")[0].replace(/\d+$/, "")}<>"",${range.split(":")[0].replace(/\d+$/, "")}="${labels.done}")`, { fill: colors.green });
}

function addSummary(sheet, labels, dataRange, statusRange) {
  sheet.getRange("B5:E5").values = [[labels.records, null, labels.completed, null]];
  sheet.getRange("C5").formulas = [[`=COUNTA(${dataRange})`]];
  sheet.getRange("E5").formulas = [[`=COUNTIF(${statusRange},"${labels.done}")`]];
  sheet.getRange("B5:E5").format = { fill: colors.ivory, font: { bold: true, color: colors.navy }, borders: { bottom: { style: "thin", color: colors.line } } };
  sheet.getRange("C5:E5").format.horizontalAlignment = "center";
}

function addStartHere(workbook, labels) {
  const sheet = workbook.worksheets.add("START.HERE");
  setupSheet(sheet, labels.title, labels.subtitle, "H", colors.gold);
  sheet.getRange("B6:H6").merge();
  sheet.getRange("B6").values = [[labels.instruction]];
  sheet.getRange("B6:H6").format = { fill: colors.ivory, font: { color: colors.ink, italic: true }, wrapText: true, verticalAlignment: "center" };
  sheet.getRange("B8:D8").values = [[labels.tab, labels.purpose, labels.use]];
  header(sheet, "B8:D8");
  const rows = [
    [labels.dailyControl, labels.allDepartments, tx(labels, "Record daily checks, owners, deadlines and completion.", "Enregistrez les controles quotidiens, responsables, echeances et clotures.")],
    [labels.frontOffice, tx(labels, "Guest arrival, departure and cashier controls", "Controles arrivees, departs et caisse"), tx(labels, "Keep one line per guest, room or open case.", "Gardez une ligne par client, chambre ou dossier ouvert.")],
    [labels.housekeeping, tx(labels, "Room readiness, inspection and stock", "Disponibilite chambres, inspection et stocks"), tx(labels, "Update at shift control points and sign off exceptions.", "Mettez a jour aux points de controle et signez les exceptions.")],
    [labels.maintenance, tx(labels, "Work orders, preventive maintenance and utilities", "Ordres de travail, maintenance preventive et utilites"), tx(labels, "Log defects, safety actions, due dates and closure.", "Enregistrez defauts, actions securite, echeances et cloture.")],
    [labels.revenue, tx(labels, "Revenue meeting, pickup, pace, forecast and restrictions", "Reunion revenue, pickup, rythme, prevision et restrictions"), tx(labels, "Enter operating assumptions and review formulas together.", "Saisissez les hypotheses et revoyez les formules ensemble.")],
    [labels.distribution, tx(labels, "OTA rates, parity, commission and channel controls", "Tarifs OTA, parite, commission et canaux"), tx(labels, "Compare public price, commission model and net revenue.", "Comparez prix public, modele commission et revenu net.")],
    [labels.b2b, tx(labels, "B2B partner, allotment and stop-sale controls", "Partenaires B2B, allotement et stop sale"), tx(labels, "Track release deadlines, pickup, rates and returned inventory.", "Suivez releases, pickup, tarifs et inventaire retourne.")],
    [labels.fb, tx(labels, "Outlet brief, opening, stock and event controls", "Brief point de vente, ouverture, stock et evenement"), tx(labels, "Use for each outlet and service period.", "Utilisez pour chaque point de vente et service.")],
    [labels.finance, tx(labels, "Cash, settlements, deposits and receivables", "Caisse, settlements, depots et creances"), tx(labels, "Reconcile expected and actual values before closing.", "Rapprochez les valeurs attendues et reelles avant cloture.")],
    [labels.security, tx(labels, "Incidents, emergency drills and access", "Incidents, exercices urgence et acces"), tx(labels, "Record facts, immediate controls and follow-up.", "Enregistrez faits, controles immediats et suivi.")],
    [labels.people, tx(labels, "Induction, training, skills and staffing", "Integration, formation, competences et staffing"), tx(labels, "Keep a record of attendance, gaps and manager sign-off.", "Gardez la presence, les ecarts et la validation manager.")],
    [labels.sales, tx(labels, "Sales, groups and event follow-up", "Suivi ventes, groupes et evenements"), tx(labels, "Assign each opportunity a next action and deadline.", "Attribuez une action et une echeance a chaque opportunite.")],
    [labels.reference, tx(labels, "Operational formulas and status definitions", "Formules operationnelles et definitions des statuts"), tx(labels, "Use this as a quick reference while completing the workbook.", "Utilisez cette reference pendant la saisie du workbook.")],
  ];
  sheet.getRange(`B9:D${8 + rows.length}`).values = rows;
  sheet.getRange(`B9:D${8 + rows.length}`).format.wrapText = true;
  sheet.getRange(`B9:D${8 + rows.length}`).format.borders = { bottom: { style: "thin", color: colors.line } };
  sheet.getRange("B:B").format.columnWidth = 28;
  sheet.getRange("C:C").format.columnWidth = 32;
  sheet.getRange("D:D").format.columnWidth = 48;
  sheet.freezePanes.freezeRows(8);
}

function addDailyControl(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.dailyControl);
  setupSheet(sheet, labels.dailyControl, labels.instruction, "J");
  sheet.getRange("B7:J7").values = [[labels.date, labels.department, labels.shift, tx(labels, "Check or task", "Controle ou tache"), labels.owner, tx(labels, "Due date", "Echeance"), labels.status, tx(labels, "Evidence or reference", "Preuve ou reference"), labels.notes]];
  header(sheet, "B7:J7");
  sheet.getRange("B8:J27").values = blankRows(20, 9);
  sheet.getRange("B8:B27").setNumberFormat("yyyy-mm-dd");
  sheet.getRange("G8:G27").setNumberFormat("yyyy-mm-dd");
  applyStatusValidation(sheet, "H8:H27", labels);
  addSummary(sheet, labels, "B8:B27", "H8:H27");
  sheet.getRange("B:B").format.columnWidth = 14;
  sheet.getRange("C:C").format.columnWidth = 20;
  sheet.getRange("D:D").format.columnWidth = 13;
  sheet.getRange("E:E").format.columnWidth = 34;
  sheet.getRange("F:F").format.columnWidth = 18;
  sheet.getRange("G:G").format.columnWidth = 13;
  sheet.getRange("H:H").format.columnWidth = 16;
  sheet.getRange("I:I").format.columnWidth = 28;
  sheet.getRange("J:J").format.columnWidth = 24;
  sheet.getRange("B8:J27").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
  sheet.tables.add("B7:J27", true, "DailyControlTable").showFilterButton = true;
}

function addFrontOffice(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.frontOffice);
  setupSheet(sheet, labels.frontOffice, "Arrivals, departures, handover and cashier control.", "J");
  sectionBand(sheet, "B6:J6", "Arrival and departure control");
  sheet.getRange("B7:J7").values = [[labels.date, "Room or reservation", "Guest or company", "Arrival or departure", "Room ready", "Payment gap", labels.owner, labels.status, labels.notes]];
  header(sheet, "B7:J7");
  sheet.getRange("B8:J22").values = blankRows(15, 9);
  applyStatusValidation(sheet, "I8:I22", labels);
  sectionBand(sheet, "B25:J25", "Shift handover and service recovery");
  sheet.getRange("B26:J26").values = [["Guest or room", labels.incident, "Risk or priority", labels.nextAction, labels.owner, "Deadline", "Guest promise", labels.status, labels.notes]];
  header(sheet, "B26:J26");
  sheet.getRange("B27:J41").values = blankRows(15, 9);
  applyStatusValidation(sheet, "I27:I41", labels);
  sheet.getRange("B44:J44").values = [["Cashier", labels.date, "Opening float", labels.cashReceipts, labels.cardReceipts, labels.paidOuts, labels.expectedClose, labels.actualClose, labels.difference]];
  header(sheet, "B44:J44");
  sheet.getRange("B45:J59").values = blankRows(15, 9);
  sheet.getRange("H45:H59").formulas = Array.from({ length: 15 }, (_, i) => [`=IF(C${45 + i}="","",D${45 + i}+E${45 + i}-F${45 + i})`]);
  sheet.getRange("J45:J59").formulas = Array.from({ length: 15 }, (_, i) => [`=IF(I${45 + i}="","",I${45 + i}-H${45 + i})`]);
  sheet.getRange("B:B").format.columnWidth = 18;
  sheet.getRange("C:C").format.columnWidth = 20;
  sheet.getRange("D:D").format.columnWidth = 22;
  sheet.getRange("E:E").format.columnWidth = 18;
  sheet.getRange("F:J").format.columnWidth = 17;
  sheet.getRange("B7:J59").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addHousekeeping(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.housekeeping);
  setupSheet(sheet, labels.housekeeping, "Room readiness, inspections, linen, minibar and lost-and-found.", "J");
  sheet.getRange("B7:J7").values = [[labels.date, "Room", labels.roomType, "PMS status", "Physical status", "Attendant", "Priority", "Inspection time", labels.status]];
  header(sheet, "B7:J7");
  sheet.getRange("B8:J27").values = blankRows(20, 9);
  applyStatusValidation(sheet, "J8:J27", labels);
  sectionBand(sheet, "B30:J30", "Linen, laundry and minibar control");
  sheet.getRange("B31:J31").values = [["Item", "Opening quantity", "Received", "Issued", "Returned", "Damaged or missing", "Closing quantity", "Variance", labels.notes]];
  header(sheet, "B31:J31");
  sheet.getRange("B32:J46").values = blankRows(15, 9);
  sheet.getRange("H32:H46").formulas = Array.from({ length: 15 }, (_, i) => [`=IF(B${32 + i}="","",C${32 + i}+D${32 + i}-E${32 + i}-F${32 + i}-G${32 + i})`]);
  sectionBand(sheet, "B49:J49", "Lost and found register");
  sheet.getRange("B50:J50").values = [[labels.date, "Item description", "Room or area", "Found by", "Storage reference", "Notification sent", "Release authorisation", "Released to", "Date released"]];
  header(sheet, "B50:J50");
  sheet.getRange("B51:J65").values = blankRows(15, 9);
  sheet.getRange("B:B").format.columnWidth = 15;
  sheet.getRange("C:C").format.columnWidth = 22;
  sheet.getRange("D:J").format.columnWidth = 17;
  sheet.getRange("B7:J65").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addMaintenance(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.maintenance);
  setupSheet(sheet, labels.maintenance, "Work orders, preventive maintenance, out-of-order rooms and utilities.", "J");
  sheet.getRange("B7:J7").values = [[labels.date, "Location or asset", "Problem or task", "Priority", labels.owner, "Parts or contractor", "Start time", "Due date", labels.status]];
  header(sheet, "B7:J7");
  sheet.getRange("B8:J27").values = blankRows(20, 9);
  applyStatusValidation(sheet, "J8:J27", labels);
  sectionBand(sheet, "B30:J30", "Preventive maintenance and meter control");
  sheet.getRange("B31:J31").values = [["Asset or area", "Task", "Frequency", "Last completed", "Due date", labels.owner, "Reading", "Abnormal signal", labels.status]];
  header(sheet, "B31:J31");
  sheet.getRange("B32:J46").values = blankRows(15, 9);
  applyStatusValidation(sheet, "J32:J46", labels);
  sheet.getRange("B:B").format.columnWidth = 20;
  sheet.getRange("C:C").format.columnWidth = 25;
  sheet.getRange("D:D").format.columnWidth = 18;
  sheet.getRange("E:J").format.columnWidth = 17;
  sheet.getRange("B7:J46").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addRevenue(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.revenue);
  setupSheet(sheet, labels.revenue, labels.formulaNote, "R");
  sheet.getRange("B7:R7").values = [[labels.stayDate, labels.available, labels.sold, labels.roomRevenue, labels.occupancy, labels.adr, labels.revpar, labels.otb, labels.pickup, labels.cancellations, labels.forecastRooms, labels.forecastAdr, labels.forecastRevpar, labels.cta, labels.ctd, labels.mlos, labels.owner]];
  header(sheet, "B7:R7");
  sheet.getRange("B8:R37").values = blankRows(30, 17);
  for (let row = 8; row <= 37; row++) {
    sheet.getRange(`F${row}`).formulas = [[`=IF(C${row}="","",IF(C${row}=0,"n.a.",D${row}/C${row}))`]];
    sheet.getRange(`G${row}`).formulas = [[`=IF(D${row}="","",IF(D${row}=0,"n.a.",E${row}/D${row}))`]];
    sheet.getRange(`H${row}`).formulas = [[`=IF(C${row}="","",IF(C${row}=0,"n.a.",E${row}/C${row}))`]];
    sheet.getRange(`L${row}`).formulas = [[`=IF(B${row}="","",IF(I${row}="","",I${row}+J${row}-K${row}))`]];
    sheet.getRange(`N${row}`).formulas = [[`=IF(OR(C${row}="",L${row}="",M${row}=""),"",IF(C${row}=0,"n.a.",L${row}*M${row}/C${row}))`]];
  }
  sheet.getRange("F8:G37").setNumberFormat("0.0%");
  sheet.getRange("H8:H37").setNumberFormat("0.00");
  sheet.getRange("M8:M37").setNumberFormat("0.00");
  sheet.getRange("B:B").format.columnWidth = 14;
  sheet.getRange("C:E").format.columnWidth = 14;
  sheet.getRange("F:H").format.columnWidth = 13;
  sheet.getRange("I:N").format.columnWidth = 14;
  sheet.getRange("O:Q").format.columnWidth = 10;
  sheet.getRange("R:R").format.columnWidth = 19;
  sheet.getRange("B7:R37").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addDistribution(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.distribution);
  setupSheet(sheet, labels.distribution, "Rate plans, meal plans, parity, commission models and net revenue.", "L");
  sheet.getRange("B7:L7").values = [[labels.channel, labels.roomType, labels.ratePlan, labels.mealPlan, labels.publicPrice, labels.commissionRate, labels.commissionModel, labels.netRevenue, labels.parity, labels.date, labels.owner]];
  header(sheet, "B7:L7");
  sheet.getRange("B8:L32").values = blankRows(25, 11);
  for (let row = 8; row <= 32; row++) sheet.getRange(`I${row}`).formulas = [[`=IF(E${row}="","",E${row}*(1-F${row}))`]];
  sheet.getRange("F8:F32").setNumberFormat("0.0%");
  sheet.getRange("E8:I32").setNumberFormat("0.00");
  sheet.getRange("B:B").format.columnWidth = 18;
  sheet.getRange("C:D").format.columnWidth = 17;
  sheet.getRange("E:E").format.columnWidth = 16;
  sheet.getRange("F:I").format.columnWidth = 16;
  sheet.getRange("J:L").format.columnWidth = 16;
  sheet.getRange("B7:L32").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addB2B(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.b2b);
  setupSheet(sheet, labels.b2b, "Partner production, allotments, release periods, stop sales and net contribution.", "L");
  sheet.getRange("B7:L7").values = [[labels.partner, labels.roomType, labels.allotment, labels.roomsSold, labels.releaseDate, labels.stopSale, labels.netRate, "Expected production", "Net revenue", labels.owner, labels.status]];
  header(sheet, "B7:L7");
  sheet.getRange("B8:L32").values = blankRows(25, 11);
  for (let row = 8; row <= 32; row++) sheet.getRange(`J${row}`).formulas = [[`=IF(D${row}="","",D${row}*G${row})`]];
  applyStatusValidation(sheet, "L8:L32", labels);
  sheet.getRange("B:B").format.columnWidth = 20;
  sheet.getRange("C:C").format.columnWidth = 17;
  sheet.getRange("D:D").format.columnWidth = 13;
  sheet.getRange("E:E").format.columnWidth = 13;
  sheet.getRange("F:G").format.columnWidth = 16;
  sheet.getRange("H:J").format.columnWidth = 17;
  sheet.getRange("K:L").format.columnWidth = 16;
  sheet.getRange("B7:L32").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addFood(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.fb);
  setupSheet(sheet, labels.fb, "Outlet briefing, covers, opening and closing, stock and event controls.", "J");
  sheet.getRange("B7:J7").values = [[labels.date, labels.outlet, labels.shift, labels.covers, labels.salesRevenue, "Menu or stock risk", "Staffing action", labels.owner, labels.status]];
  header(sheet, "B7:J7");
  sheet.getRange("B8:J27").values = blankRows(20, 9);
  applyStatusValidation(sheet, "J8:J27", labels);
  sectionBand(sheet, "B30:J30", "Stock and wastage control");
  sheet.getRange("B31:J31").values = [[labels.date, labels.outlet, "Item", "Opening stock", "Received", "Used", "Wasted", "Closing stock", "Wastage reason"]];
  header(sheet, "B31:J31");
  sheet.getRange("B32:J46").values = blankRows(15, 9);
  sheet.getRange("I32:I46").formulas = Array.from({ length: 15 }, (_, i) => [`=IF(C${32 + i}="","",D${32 + i}+E${32 + i}-F${32 + i}-G${32 + i})`]);
  sheet.getRange("B:B").format.columnWidth = 14;
  sheet.getRange("C:C").format.columnWidth = 18;
  sheet.getRange("D:J").format.columnWidth = 18;
  sheet.getRange("B7:J46").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addFinance(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.finance);
  setupSheet(sheet, labels.finance, "Cashier reconciliation, settlements, deposits and receivables.", "L");
  sheet.getRange("B7:L7").values = [[labels.date, "Cashier", labels.openingFloat, labels.cashReceipts, labels.cardReceipts, labels.paidOuts, labels.expectedClose, labels.actualClose, labels.difference, labels.owner, labels.status]];
  header(sheet, "B7:L7");
  sheet.getRange("B8:L27").values = blankRows(20, 11);
  for (let row = 8; row <= 27; row++) {
    sheet.getRange(`H${row}`).formulas = [[`=IF(B${row}="","",C${row}+D${row}+E${row}-F${row})`]];
    sheet.getRange(`J${row}`).formulas = [[`=IF(I${row}="","",I${row}-H${row})`]];
  }
  applyStatusValidation(sheet, "L8:L27", labels);
  sheet.getRange("B:B").format.columnWidth = 15;
  sheet.getRange("C:C").format.columnWidth = 18;
  sheet.getRange("D:J").format.columnWidth = 16;
  sheet.getRange("K:L").format.columnWidth = 16;
  sheet.getRange("B7:L27").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addSecurity(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.security);
  setupSheet(sheet, labels.security, "Incident reporting, emergency drills, access control and safety follow-up.", "J");
  sheet.getRange("B7:J7").values = [[labels.date, "Location", labels.incident, labels.immediateAction, "People or rooms affected", labels.followUp, labels.owner, labels.status, labels.notes]];
  header(sheet, "B7:J7");
  sheet.getRange("B8:J27").values = blankRows(20, 9);
  applyStatusValidation(sheet, "I8:I27", labels);
  sheet.getRange("B:B").format.columnWidth = 15;
  sheet.getRange("C:C").format.columnWidth = 18;
  sheet.getRange("D:F").format.columnWidth = 24;
  sheet.getRange("G:J").format.columnWidth = 18;
  sheet.getRange("B7:J27").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addPeople(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.people);
  setupSheet(sheet, labels.people, "Induction, training attendance, skills and staffing controls.", "J");
  sheet.getRange("B7:J7").values = [[labels.date, labels.employee, labels.department, labels.shift, labels.required, labels.scheduled, labels.gap, labels.owner, labels.status]];
  header(sheet, "B7:J7");
  sheet.getRange("B8:J27").values = blankRows(20, 9);
  for (let row = 8; row <= 27; row++) sheet.getRange(`H${row}`).formulas = [[`=IF(E${row}="","",E${row}-F${row})`]];
  applyStatusValidation(sheet, "J8:J27", labels);
  sectionBand(sheet, "B30:J30", "Training and induction record");
  sheet.getRange("B31:J31").values = [[labels.date, labels.employee, labels.department, "Training topic", "Attendance", "Practical observation", "Knowledge check", labels.owner, labels.status]];
  header(sheet, "B31:J31");
  sheet.getRange("B32:J46").values = blankRows(15, 9);
  applyStatusValidation(sheet, "J32:J46", labels);
  sheet.getRange("B:B").format.columnWidth = 15;
  sheet.getRange("C:C").format.columnWidth = 20;
  sheet.getRange("D:D").format.columnWidth = 20;
  sheet.getRange("E:J").format.columnWidth = 18;
  sheet.getRange("B7:J46").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addSales(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.sales);
  setupSheet(sheet, labels.sales, "Sales calls, group resumes, event controls and post-event follow-up.", "J");
  sheet.getRange("B7:J7").values = [[labels.date, labels.account, "Contact or coordinator", labels.eventDate, labels.participants, "Opportunity or need", labels.nextAction, labels.owner, labels.status]];
  header(sheet, "B7:J7");
  sheet.getRange("B8:J27").values = blankRows(20, 9);
  applyStatusValidation(sheet, "J8:J27", labels);
  sheet.getRange("B:B").format.columnWidth = 15;
  sheet.getRange("C:C").format.columnWidth = 21;
  sheet.getRange("D:E").format.columnWidth = 18;
  sheet.getRange("F:F").format.columnWidth = 14;
  sheet.getRange("G:I").format.columnWidth = 24;
  sheet.getRange("J:J").format.columnWidth = 16;
  sheet.getRange("B7:J27").format.wrapText = true;
  sheet.freezePanes.freezeRows(7);
}

function addReference(workbook, labels) {
  const sheet = workbook.worksheets.add(labels.reference);
  setupSheet(sheet, labels.reference, "Quick reference for operational formulas, statuses and control rhythm.", "E");
  sheet.getRange("B6:E6").values = [["Metric", "Formula", "Use", "Reminder"]];
  header(sheet, "B6:E6");
  sheet.getRange("B7:E13").values = [
    [labels.occupancy, "Sold rooms / available rooms", "Measure rooms sold against inventory", "Use a consistent room-night period."],
    [labels.adr, "Room revenue / sold rooms", "Measure average room rate", "A zero denominator is not a zero ADR."],
    [labels.revpar, "Room revenue / available rooms", "Combine occupancy and ADR", "RevPAR = occupancy rate x ADR."],
    [labels.pickup, "Current OTB - previous OTB", "Measure new reservations in the period", "State the extraction time."],
    [labels.netRevenue, "Public price x (1 - commission rate)", "Estimate channel net room revenue", "Apply the correct agency or merchant model."],
    [labels.gap, "Required headcount - scheduled headcount", "Identify staffing coverage", "A positive gap needs an action."],
    [labels.difference, "Actual close - expected close", "Reconcile cash or settlement", "Investigate any non-zero difference."],
  ];
  sheet.getRange("B16:E16").values = [[labels.status, "Definition", "Use", "Owner action"]];
  header(sheet, "B16:E16");
  sheet.getRange("B17:E20").values = [
    [labels.notStarted, "No work recorded", "Keep visible", "Assign owner and due date."],
    [labels.inProgress, "Work has started", "Track next action", "Update evidence or notes."],
    [labels.done, "Control completed", "Retain evidence", "Review exceptions before closure."],
    [labels.blocked, "Cannot progress", "Escalate", "Record the cause and required decision."],
  ];
  sheet.getRange("B:B").format.columnWidth = 22;
  sheet.getRange("C:C").format.columnWidth = 34;
  sheet.getRange("D:D").format.columnWidth = 31;
  sheet.getRange("E:E").format.columnWidth = 32;
  sheet.getRange("B6:E20").format.wrapText = true;
}

function buildWorkbook(lang) {
  const labels = dictionaries[lang];
  const workbook = Workbook.create({ defaultFont: "Aptos" });
  workbook.calculationSettings = { ...workbook.calculationSettings, mode: "auto" };
  addStartHere(workbook, labels);
  addDailyControl(workbook, labels);
  addFrontOffice(workbook, labels);
  addHousekeeping(workbook, labels);
  addMaintenance(workbook, labels);
  addRevenue(workbook, labels);
  addDistribution(workbook, labels);
  addB2B(workbook, labels);
  addFood(workbook, labels);
  addFinance(workbook, labels);
  addSecurity(workbook, labels);
  addPeople(workbook, labels);
  addSales(workbook, labels);
  addReference(workbook, labels);
  workbook.worksheets.setActiveWorksheet("START.HERE");
  workbook.recalculate();
  return workbook;
}

for (const lang of ["en", "fr"]) {
  const workbook = buildWorkbook(lang);
  const previewDir = `${outputDir}\\${lang}-previews`;
  await fs.mkdir(previewDir, { recursive: true });
  for (const sheet of workbook.worksheets.items) {
    const preview = await workbook.render({ sheetName: sheet.name, autoCrop: "all", scale: 1, format: "png" });
    await fs.writeFile(`${previewDir}\\${sheet.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.png`, new Uint8Array(await preview.arrayBuffer()));
  }
  const outPath = `${outputDir}\\hotel-operations-toolkit-${lang}.xlsx`;
  const xlsx = await SpreadsheetFile.exportXlsx(workbook);
  await xlsx.save(outPath);
  const saved = await FileBlob.load(outPath);
  const reopened = await SpreadsheetFile.importXlsx(saved);
  const check = await reopened.inspect({ kind: "sheet,table,formula", maxChars: 6000, tableMaxRows: 5, tableMaxCols: 8 });
  console.log(`${lang} workbook verification\n${check.ndjson}`);
}
