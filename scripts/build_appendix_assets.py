from __future__ import annotations

import json
from pathlib import Path

from docx import Document
from docx.shared import Inches, Pt, RGBColor
from reportlab.lib.pagesizes import A4, landscape
from reportlab.platypus import SimpleDocTemplate, Spacer
from reportlab.lib.units import mm

from build_resource_assets import (
    GOLD,
    INK,
    MUTED,
    NAVY,
    PDF_BODY,
    PDF_H1,
    PDF_H2,
    PDF_SMALL,
    PDF_TITLE,
    add_doc_table,
    add_doc_title,
    add_signature_block_docx,
    add_signature_block_pdf,
    _finalize_output,
    _temporary_output_path,
    clean_text,
    p,
    pdf_header_footer,
    pdf_table,
    style_doc,
    table_chunks,
)


ROOT = Path(__file__).resolve().parents[1]
CATALOG_PATH = ROOT / "app" / "lib" / "appendix-catalog.json"
RESOURCE_DIR = ROOT / "public" / "resources"

DEPARTMENTS = {
    "reception": {
        "en": "Reception and Front Office",
        "fr": "Réception et Front Office",
        "course_en": "Front Office Management",
        "course_fr": "Gestion de la réception",
    },
    "reservations": {
        "en": "Reservations",
        "fr": "Réservations",
        "course_en": "Reservations Management",
        "course_fr": "Gestion des réservations",
    },
    "housekeeping": {
        "en": "Housekeeping",
        "fr": "Housekeeping",
        "course_en": "Housekeeping Operations",
        "course_fr": "Opérations housekeeping",
    },
    "maintenance": {
        "en": "Maintenance and Engineering",
        "fr": "Maintenance et Technique",
        "course_en": "Hotel Operations",
        "course_fr": "Opérations hôtelières",
    },
    "revenue": {
        "en": "Revenue and Commercial",
        "fr": "Revenue et Commercial",
        "course_en": "Revenue Management",
        "course_fr": "Gestion des revenus",
    },
    "distribution": {
        "en": "Online Distribution and OTAs",
        "fr": "Distribution en ligne et OTA",
        "course_en": "Online Distribution and OTAs",
        "course_fr": "Distribution en ligne et OTA",
    },
    "b2b": {
        "en": "B2B and Wholesale",
        "fr": "B2B et Wholesale",
        "course_en": "B2B and Wholesale Distribution",
        "course_fr": "Distribution B2B et wholesale",
    },
    "fb": {
        "en": "Food and Beverage",
        "fr": "Restauration",
        "course_en": "Restaurant Management",
        "course_fr": "Management de la restauration",
    },
    "finance": {
        "en": "Finance and Cashiering",
        "fr": "Finance et Caisse",
        "course_en": "Hotel Management",
        "course_fr": "Management hôtelier",
    },
    "security": {
        "en": "Security and Emergencies",
        "fr": "Sécurité et Urgences",
        "course_en": "Hotel Management",
        "course_fr": "Management hôtelier",
    },
    "hr": {
        "en": "Human Resources and Training",
        "fr": "Ressources humaines et Formation",
        "course_en": "Hotel Management",
        "course_fr": "Management hôtelier",
    },
    "sales": {
        "en": "Sales, Groups and Events",
        "fr": "Ventes, Groupes et Événements",
        "course_en": "Hotel Commercial Strategy",
        "course_fr": "Stratégie commerciale hôtelière",
    },
}

TEMPLATE_COLUMNS = {
    "arrival": (["Reservation or room", "Guest or company", "Arrival or departure", "Special need", "Room ready", "Owner or action"], ["Réservation ou chambre", "Client ou société", "Arrivée ou départ", "Besoin spécial", "Chambre prête", "Responsable ou action"]),
    "handover": (["Open item", "Guest, room or area", "Priority or risk", "Next action", "Owner", "Deadline or closure"], ["Dossier ouvert", "Client, chambre ou zone", "Priorité ou risque", "Prochaine action", "Responsable", "Échéance ou clôture"]),
    "room": (["Room or area", "PMS or system status", "Physical status", "Issue or action", "Owner", "Time or return status"], ["Chambre ou zone", "Statut PMS ou système", "Statut physique", "Problème ou action", "Responsable", "Heure ou retour"]),
    "overbooking": (["Date or room type", "Demand or booking", "Capacity", "Wash assumption", "Decision", "Owner or mitigation"], ["Date ou type chambre", "Demande ou réservation", "Capacité", "Hypothèse wash", "Décision", "Responsable ou mitigation"]),
    "vip": (["Guest or company", "Arrival and departure", "VIP level", "Preference or request", "Preparation", "Owner or follow-up"], ["Client ou société", "Arrivée et départ", "Niveau VIP", "Préférence ou demande", "Préparation", "Responsable ou suivi"]),
    "cash": (["Cashier or shift", "Opening or expected", "Receipts", "Paid-outs or corrections", "Actual closing", "Difference or action"], ["Caissier ou shift", "Ouverture ou attendu", "Encaissements", "Paid-outs ou corrections", "Clôture réelle", "Écart ou action"]),
    "audit": (["Control point", "Evidence checked", "Exception", "Risk", "Correction", "Reviewer sign-off"], ["Point de contrôle", "Preuve vérifiée", "Exception", "Risque", "Correction", "Validation réviseur"]),
    "incident": (["Date, location or guest", "Facts observed", "Immediate response", "Guest or staff impact", "Follow-up owner", "Closure or approval"], ["Date, lieu ou client", "Faits observés", "Réponse immédiate", "Impact client ou équipe", "Responsable suivi", "Clôture ou validation"]),
    "lostfound": (["Date and item", "Found location", "Found by", "Storage reference", "Guest contact", "Release and signature"], ["Date et objet", "Lieu trouvé", "Trouvé par", "Référence stockage", "Contact client", "Remise et signature"]),
    "reservation": (["Reservation ID", "Source and rate plan", "Room type", "Guarantee or policy", "Guest notes", "Correction owner"], ["ID réservation", "Source et plan tarifaire", "Type chambre", "Garantie ou politique", "Notes client", "Responsable correction"]),
    "amendment": (["Reservation ID", "Change type", "Original detail", "New detail", "Penalty or impact", "Owner and evidence"], ["ID réservation", "Type de changement", "Détail initial", "Nouveau détail", "Pénalité ou impact", "Responsable et preuve"]),
    "noshow": (["Reservation ID", "Arrival date", "Source", "Policy applied", "Amount", "Inventory and follow-up"], ["ID réservation", "Date arrivée", "Source", "Politique appliquée", "Montant", "Inventaire et suivi"]),
    "group": (["Guest or room", "Room type and sharing", "Arrival or departure", "Payment", "Special request", "Verified by"], ["Client ou chambre", "Type et partage", "Arrivée ou départ", "Paiement", "Demande spéciale", "Vérifié par"]),
    "payment": (["Account or reservation", "Payment due", "Amount", "Payment received", "Balance", "Next action and owner"], ["Compte ou réservation", "Paiement dû", "Montant", "Paiement reçu", "Solde", "Prochaine action et responsable"]),
    "correspondence": (["Message type", "When to use", "Required facts", "Policy or payment wording", "Action expected", "Personalisation check"], ["Type de message", "Moment d'utilisation", "Faits requis", "Politique ou paiement", "Action attendue", "Contrôle personnalisation"]),
    "sales": (["Guest, account or prospect", "Need or opportunity", "Offer or product", "Value", "Next action", "Deadline"], ["Client, compte ou prospect", "Besoin ou opportunité", "Offre ou produit", "Valeur", "Prochaine action", "Échéance"]),
    "housekeeping": (["Room or attendant", "Priority", "Cleaning task", "Inspection time", "Release time", "Supervisor sign-off"], ["Chambre ou équipier", "Priorité", "Tâche nettoyage", "Heure inspection", "Heure libération", "Validation superviseur"]),
    "inspection": (["Area or asset", "Standard checked", "Condition found", "Corrective action", "Owner", "Final status"], ["Zone ou équipement", "Standard vérifié", "État constaté", "Action corrective", "Responsable", "Statut final"]),
    "checklist": (["Control point", "Standard or task", "Result", "Exception", "Corrective action", "Sign-off"], ["Point de contrôle", "Standard ou tâche", "Résultat", "Exception", "Action corrective", "Validation"]),
    "linen": (["Item", "Opening quantity", "Received or returned", "Issued or used", "Damaged or missing", "Closing quantity or action"], ["Article", "Quantité ouverture", "Reçu ou retourné", "Sorti ou utilisé", "Endommagé ou manquant", "Quantité clôture ou action"]),
    "minibar": (["Room", "Item", "Opening stock", "Consumed", "Charge or adjustment", "Verified by"], ["Chambre", "Article", "Stock ouverture", "Consommé", "Facturation ou ajustement", "Vérifié par"]),
    "ooo": (["Room or asset", "Reason", "Date out of service", "Guest or revenue impact", "Work order", "Return-to-service approval"], ["Chambre ou équipement", "Motif", "Date hors service", "Impact client ou revenu", "Bon de travail", "Validation remise en service"]),
    "workorder": (["Location or asset", "Problem or task", "Priority", "Safety isolation", "Technician or parts", "Test and closure"], ["Lieu ou équipement", "Problème ou tâche", "Priorité", "Isolation sécurité", "Technicien ou pièces", "Test et clôture"]),
    "preventive": (["Asset or area", "Preventive task", "Frequency", "Last completed", "Next due", "Evidence or sign-off"], ["Équipement ou zone", "Tâche préventive", "Fréquence", "Dernière exécution", "Prochaine échéance", "Preuve ou validation"]),
    "maintenance": (["Room or asset", "Defect", "Work order", "Technician", "Parts or contractor", "Test and return"], ["Chambre ou équipement", "Défaut", "Bon de travail", "Technicien", "Pièces ou prestataire", "Test et retour"]),
    "utility": (["Meter or utility", "Current reading", "Previous reading", "Difference", "Abnormal signal", "Action and owner"], ["Compteur ou utilité", "Relevé actuel", "Relevé précédent", "Différence", "Signal anormal", "Action et responsable"]),
    "emergency": (["Date and location", "Emergency or repair", "Immediate safety action", "Technician or contractor", "Guest impact", "Approval and closure"], ["Date et lieu", "Urgence ou réparation", "Action sécurité immédiate", "Technicien ou prestataire", "Impact client", "Validation et clôture"]),
    "safety": (["Area or equipment", "Safety standard", "Finding", "Risk level", "Corrective action", "Verification"], ["Zone ou équipement", "Standard sécurité", "Constat", "Niveau de risque", "Action corrective", "Vérification"]),
    "revenue-meeting": (["Stay date", "OTB or occupancy", "Pickup or pace", "ADR or RevPAR", "Decision", "Owner and review date"], ["Date séjour", "OTB ou occupation", "Pickup ou rythme", "ADR ou RevPAR", "Décision", "Responsable et date revue"]),
    "kpi": (["Period", "KPI", "Actual", "Budget or benchmark", "Variance", "Management action"], ["Période", "KPI", "Réel", "Budget ou benchmark", "Écart", "Action management"]),
    "pickup": (["Stay date", "Current OTB", "Previous OTB", "New pickup", "Pace signal", "Action or assumption"], ["Date séjour", "OTB actuel", "OTB précédent", "Nouveau pickup", "Signal rythme", "Action ou hypothèse"]),
    "forecast": (["Stay date", "Available rooms", "OTB", "Future pickup", "Cancellations or wash", "Forecast and assumption"], ["Date séjour", "Chambres disponibles", "OTB", "Pickup futur", "Annulations ou wash", "Prévision et hypothèse"]),
    "rate": (["Stay date", "Room type", "Current rate", "Demand evidence", "New rate", "Reason and approver"], ["Date séjour", "Type chambre", "Tarif actuel", "Preuve demande", "Nouveau tarif", "Motif et validation"]),
    "restrictions": (["Stay date", "Room type", "CTA", "CTD", "MLOS or MAXLOS", "Decision and review"], ["Date séjour", "Type chambre", "CTA", "CTD", "MLOS ou MAXLOS", "Décision et revue"]),
    "displacement": (["Group or booking", "Rooms and dates", "Transient demand", "Group value", "Opportunity cost", "Decision and approver"], ["Groupe ou réservation", "Chambres et dates", "Demande transient", "Valeur groupe", "Coût d'opportunité", "Décision et validation"]),
    "budget": (["Period or department", "Budget revenue", "Budget cost", "Actual or assumption", "Variance", "Action owner"], ["Période ou service", "Revenu budget", "Coût budget", "Réel ou hypothèse", "Écart", "Responsable action"]),
    "competitor": (["Date and competitor", "Room and rate", "Cancellation and meals", "Our position", "Availability", "Decision or evidence"], ["Date et concurrent", "Chambre et tarif", "Annulation et repas", "Notre position", "Disponibilité", "Décision ou preuve"]),
    "segment": (["Segment", "Room nights", "ADR", "Revenue", "Mix or share", "Action"], ["Segment", "Nuits chambres", "ADR", "Revenu", "Mix ou part", "Action"]),
    "booking-source": (["Booking source", "Room nights", "ADR", "Revenue", "Cost of sale", "Net contribution"], ["Source réservation", "Nuits chambres", "ADR", "Revenu", "Coût de vente", "Contribution nette"]),
    "ota": (["Channel", "Date or room type", "Availability", "Restrictions", "Content or payment issue", "Owner and closure"], ["Canal", "Date ou type chambre", "Disponibilité", "Restrictions", "Problème contenu ou paiement", "Responsable et clôture"]),
    "inventory": (["Channel or room type", "Inventory sent", "Inventory received", "Booking test", "Error or variance", "Correction owner"], ["Canal ou type chambre", "Inventaire envoyé", "Inventaire reçu", "Test réservation", "Erreur ou écart", "Responsable correction"]),
    "rateplan": (["Room type", "Rate plan", "Meal plan", "Cancellation rule", "Channel", "Mapping check"], ["Type chambre", "Plan tarifaire", "Plan repas", "Règle annulation", "Canal", "Contrôle mapping"]),
    "parity": (["Channel", "Room and rate", "Public price", "Conditions", "Parity result", "Action owner"], ["Canal", "Chambre et tarif", "Prix public", "Conditions", "Résultat parité", "Responsable action"]),
    "commission": (["Channel or model", "Gross room revenue", "Commission rate", "Commission amount", "Net revenue", "Decision or note"], ["Canal ou modèle", "Revenu chambre brut", "Taux commission", "Montant commission", "Revenu net", "Décision ou note"]),
    "vcc": (["Reservation or VCC", "Activation date", "Amount expected", "Amount charged", "Difference", "Reconciliation action"], ["Réservation ou VCC", "Date activation", "Montant attendu", "Montant débité", "Différence", "Action rapprochement"]),
    "cost": (["Channel", "Gross revenue", "Commission", "Payment cost", "Promotion cost", "Net contribution"], ["Canal", "Revenu brut", "Commission", "Coût paiement", "Coût promotion", "Contribution nette"]),
    "promotion": (["Promotion", "Channel", "Stay dates", "Rate or discount", "Eligibility", "Production and review"], ["Promotion", "Canal", "Dates séjour", "Tarif ou remise", "Éligibilité", "Production et revue"]),
    "content": (["Channel", "Room or product", "Content item", "Current status", "Correction", "Owner and deadline"], ["Canal", "Chambre ou produit", "Élément contenu", "Statut actuel", "Correction", "Responsable et échéance"]),
    "direct": (["Period", "Visits or enquiries", "Bookings", "Conversion", "Direct revenue", "Action"], ["Période", "Visites ou demandes", "Réservations", "Conversion", "Revenu direct", "Action"]),
    "contract": (["Partner", "Contract term", "Rate or commission", "Payment condition", "Release or stop sale", "Approval or renewal"], ["Partenaire", "Condition contrat", "Tarif ou commission", "Condition paiement", "Release ou stop sale", "Validation ou renouvellement"]),
    "allotment": (["Partner and stay date", "Room type", "Allotment", "Pickup", "Release date", "Inventory returned"], ["Partenaire et date séjour", "Type chambre", "Allotement", "Pickup", "Date release", "Inventaire rendu"]),
    "stopsale": (["Partner and date", "Room or product", "Reason", "Notice sent", "Restart condition", "Owner"], ["Partenaire et date", "Chambre ou produit", "Motif", "Avis envoyé", "Condition reprise", "Responsable"]),
    "freesale": (["Partner", "Date or product", "Free-sale condition", "Availability checked", "Risk or exception", "Action"], ["Partenaire", "Date ou produit", "Condition free sale", "Disponibilité vérifiée", "Risque ou exception", "Action"]),
    "leakage": (["Partner or channel", "Contracted rate", "Public or leaked rate", "Evidence", "Impact", "Correction owner"], ["Partenaire ou canal", "Tarif contractuel", "Tarif public ou fuité", "Preuve", "Impact", "Responsable correction"]),
    "production": (["Partner or operator", "Stay period", "Room nights", "ADR or net rate", "Revenue", "Variance or action"], ["Partenaire ou opérateur", "Période séjour", "Nuits chambres", "ADR ou tarif net", "Revenu", "Écart ou action"]),
    "partner": (["Partner", "Market or product", "Production", "Payment behaviour", "Strategic value", "Next action"], ["Partenaire", "Marché ou produit", "Production", "Comportement paiement", "Valeur stratégique", "Prochaine action"]),
    "profitability": (["Partner or contract", "Gross revenue", "Distribution cost", "Operating cost", "Net contribution", "Decision"], ["Partenaire ou contrat", "Revenu brut", "Coût distribution", "Coût opérationnel", "Contribution nette", "Décision"]),
    "outlet": (["Outlet and service", "Covers or bookings", "Staffing", "Menu or stock risk", "Upselling focus", "Recovery action"], ["Point de vente et service", "Couverts ou réservations", "Staffing", "Risque menu ou stock", "Focus upselling", "Action recovery"]),
    "covers": (["Outlet and period", "Covers", "Sales revenue", "Average check", "Budget or comparison", "Action"], ["Point de vente et période", "Couverts", "Revenu ventes", "Ticket moyen", "Budget ou comparaison", "Action"]),
    "stock": (["Item", "Opening stock", "Received", "Used", "Wasted", "Closing stock or action"], ["Article", "Stock ouverture", "Reçu", "Utilisé", "Gaspillé", "Stock clôture ou action"]),
    "event": (["Event and date", "Client or organiser", "Guests", "Menu or programme", "Equipment", "Billing and owner"], ["Événement et date", "Client ou organisateur", "Invités", "Menu ou programme", "Équipement", "Facturation et responsable"]),
    "hygiene": (["Area or item", "Hygiene standard", "Result", "Corrective action", "Owner", "Verification"], ["Zone ou article", "Standard hygiène", "Résultat", "Action corrective", "Responsable", "Vérification"]),
    "feedback": (["Date and outlet", "Guest or source", "Feedback", "Impact", "Recovery or response", "Owner and closure"], ["Date et point de vente", "Client ou source", "Feedback", "Impact", "Recovery ou réponse", "Responsable et clôture"]),
    "pettycash": (["Date and custodian", "Opening float", "Paid-out reason", "Amount", "Receipt reference", "Closing and approval"], ["Date et caissier", "Fond ouverture", "Motif sortie", "Montant", "Référence justificatif", "Clôture et validation"]),
    "settlement": (["Settlement date", "Processor or bank", "Batch reference", "Expected amount", "Actual amount", "Difference and action"], ["Date settlement", "Processeur ou banque", "Référence batch", "Montant attendu", "Montant réel", "Écart et action"]),
    "cityledger": (["Account", "Invoice or folio", "Due date", "Amount", "Payment or dispute", "Owner and next action"], ["Compte", "Facture ou folio", "Échéance", "Montant", "Paiement ou litige", "Responsable et prochaine action"]),
    "receivables": (["Account", "Balance", "Days overdue", "Contact made", "Promise to pay", "Escalation or owner"], ["Compte", "Solde", "Jours échus", "Contact réalisé", "Promesse de paiement", "Escalade ou responsable"]),
    "invoice": (["Invoice", "Supplier or account", "Date and due date", "Amount", "Approval status", "Payment or exception"], ["Facture", "Fournisseur ou compte", "Date et échéance", "Montant", "Statut validation", "Paiement ou exception"]),
    "finance": (["Business date", "Revenue category", "Expected amount", "Actual amount", "Variance", "Reconciliation action"], ["Date comptable", "Catégorie revenu", "Montant attendu", "Montant réel", "Écart", "Action rapprochement"]),
    "accident": (["Date and location", "Person involved", "Facts and injury", "Immediate care", "Witness or evidence", "Follow-up and approval"], ["Date et lieu", "Personne impliquée", "Faits et blessure", "Soins immédiats", "Témoin ou preuve", "Suivi et validation"]),
    "fire": (["Date and scenario", "Alarm and communication", "Evacuation", "Assembly point", "Guest assistance", "Improvement action"], ["Date et scénario", "Alarme et communication", "Évacuation", "Point rassemblement", "Assistance clients", "Action amélioration"]),
    "emergency-contact": (["Contact or service", "Role", "Phone or channel", "Availability", "Escalation order", "Last verified"], ["Contact ou service", "Rôle", "Téléphone ou canal", "Disponibilité", "Ordre escalade", "Dernière vérification"]),
    "key": (["Key or access ID", "Issued to", "Purpose", "Time out", "Time returned", "Exception or supervisor"], ["Clé ou ID accès", "Remis à", "Motif", "Heure sortie", "Heure retour", "Exception ou superviseur"]),
    "access": (["Date and area", "Person or credential", "Access purpose", "Authorisation", "Exception", "Review or action"], ["Date et zone", "Personne ou identifiant", "Motif accès", "Autorisation", "Exception", "Revue ou action"]),
    "suspicious": (["Date and location", "Observed activity", "People or vehicle", "Immediate action", "Evidence", "Escalation and closure"], ["Date et lieu", "Activité observée", "Personnes ou véhicule", "Action immédiate", "Preuve", "Escalade et clôture"]),
    "drill": (["Drill date and scenario", "Departments", "Alarm and response", "Evacuation time", "Gaps found", "Owner and due date"], ["Date et scénario exercice", "Services", "Alarme et réponse", "Temps évacuation", "Écarts constatés", "Responsable et échéance"]),
    "induction": (["Employee and start date", "Standards and safety", "Systems access", "SOP review", "Shadow shift", "Assessment and sign-off"], ["Employé et date début", "Standards et sécurité", "Accès systèmes", "Revue SOP", "Shift accompagné", "Évaluation et validation"]),
    "training": (["Employee and department", "Training topic", "Attendance", "Practical observation", "Knowledge check", "Review and sign-off"], ["Employé et service", "Sujet formation", "Présence", "Observation pratique", "Contrôle connaissance", "Revue et validation"]),
    "skills": (["Employee and role", "Skill assessed", "Standard", "Observed level", "Coaching action", "Review date"], ["Employé et rôle", "Compétence évaluée", "Standard", "Niveau observé", "Action coaching", "Date revue"]),
    "briefing": (["Date and department", "Topic or priority", "Team present", "Message delivered", "Questions or risks", "Owner and follow-up"], ["Date et service", "Sujet ou priorité", "Équipe présente", "Message transmis", "Questions ou risques", "Responsable et suivi"]),
    "performance": (["Employee and review date", "Objective or standard", "Evidence", "Performance gap", "Action or coaching", "Next review"], ["Employé et date revue", "Objectif ou standard", "Preuve", "Écart performance", "Action ou coaching", "Prochaine revue"]),
    "schedule": (["Date and shift", "Role", "Required headcount", "Scheduled headcount", "Gap", "Cover action"], ["Date et shift", "Rôle", "Effectif requis", "Effectif planifié", "Écart", "Action couverture"]),
    "employee": (["Employee", "Required document", "Received", "Expiry or review", "Missing item", "Owner and closure"], ["Employé", "Document requis", "Reçu", "Expiration ou revue", "Élément manquant", "Responsable et clôture"]),
    "beo": (["Event and date", "Room or outlet", "Guests and timing", "Menu or programme", "Setup and equipment", "Billing and sign-off"], ["Événement et date", "Salle ou point de vente", "Invités et horaires", "Menu ou programme", "Mise en place et équipement", "Facturation et validation"]),
    "evaluation": (["Event and client", "What worked", "Concern", "Guest feedback", "Corrective action", "Owner and deadline"], ["Événement et client", "Points positifs", "Préoccupation", "Feedback client", "Action corrective", "Responsable et échéance"]),
    "account": (["Corporate account", "Production and value", "Rate or contract", "Payment behaviour", "Opportunity or risk", "Next review action"], ["Compte corporate", "Production et valeur", "Tarif ou contrat", "Comportement paiement", "Opportunité ou risque", "Action prochaine revue"]),
}


def load_catalog() -> list[dict]:
    return json.loads(CATALOG_PATH.read_text(encoding="utf-8"))


def lang_value(item: dict, key: str, lang: str) -> str:
    return item[key] if lang == "en" else item[key]


def build_docx(item: dict, lang: str, target: Path) -> None:
    department = DEPARTMENTS[item["department"]]
    title = item["en"] if lang == "en" else item["fr"]
    department_name = department[lang]
    course = department[f"course_{lang}"]
    columns = TEMPLATE_COLUMNS[item["template"]][0 if lang == "en" else 1]
    doc = Document()
    style_doc(doc, landscape_mode=True)
    add_doc_title(doc, title, f"{department_name} | {course} | Version 1.0 | Adapt to the property's approved policy and local requirements.")
    intro = (
        f"Use this {item['kind']} to record one controlled operational line at a time. Complete the header, use the evidence available in the approved hotel system, assign an owner and due date, and close the record with a clear result."
        if lang == "en"
        else f"Utilisez ce document ({item['kind']}) pour enregistrer une ligne opérationnelle contrôlée à la fois. Complétez l'en-tête, utilisez les preuves du système hôtelier approuvé, attribuez un responsable et une échéance, puis clôturez avec un résultat clair."
    )
    doc.add_paragraph(intro)
    doc.add_heading("How to use" if lang == "en" else "Utilisation", 1)
    for line in (
        [
            "Complete the form at the stated control point or shift handover.",
            "Do not overwrite an exception; record the fact, action, owner and deadline.",
            "Review open items with the responsible manager and retain the completed form according to property policy.",
        ]
        if lang == "en"
        else [
            "Complétez le document au point de contrôle ou lors de la transmission de shift.",
            "Ne masquez pas une exception : notez le fait, l'action, le responsable et l'échéance.",
            "Revoyez les éléments ouverts avec le manager responsable et conservez le document selon la politique de l'établissement.",
        ]
    ):
        doc.add_paragraph(line, style="List Bullet")
    metadata_headers = ["Date" if lang == "en" else "Date", "Prepared by" if lang == "en" else "Préparé par", "Reviewed by" if lang == "en" else "Revu par", "Version"]
    add_doc_table(doc, metadata_headers, [["", "", "", "1.0"]], [2.35, 2.35, 2.35, 2.35])
    doc.add_heading("Operational entry table" if lang == "en" else "Tableau de saisie opérationnelle", 1)
    blank_rows = [["" for _ in columns] for _ in range(16)]
    add_doc_table(doc, columns, blank_rows, [1.55] * len(columns), row_height=0.42)
    note = (
        "Manager note: confirm the evidence, owner, deadline and closure before filing. This template is educational and must be adapted to local law, hotel policy and system permissions."
        if lang == "en"
        else "Note manager : confirmez la preuve, le responsable, l'échéance et la clôture avant archivage. Ce modèle est pédagogique et doit être adapté au droit local, à la politique de l'hôtel et aux droits système."
    )
    p_note = doc.add_paragraph(note)
    p_note.runs[0].font.italic = True
    p_note.runs[0].font.color.rgb = RGBColor.from_string(MUTED)
    add_signature_block_docx(doc, lang)
    temp = _temporary_output_path(target)
    doc.save(temp.as_posix())
    _finalize_output(temp, target)


def build_pdf(item: dict, lang: str, target: Path) -> None:
    department = DEPARTMENTS[item["department"]]
    title = item["en"] if lang == "en" else item["fr"]
    department_name = department[lang]
    course = department[f"course_{lang}"]
    columns = TEMPLATE_COLUMNS[item["template"]][0 if lang == "en" else 1]
    temp = _temporary_output_path(target)
    doc = SimpleDocTemplate(temp.as_posix(), pagesize=landscape(A4), rightMargin=15 * mm, leftMargin=15 * mm, topMargin=17 * mm, bottomMargin=15 * mm)
    intro = (
        "Use one line per operational record. Add evidence, owner, deadline and closure; adapt the template to approved local policy."
        if lang == "en"
        else "Utilisez une ligne par enregistrement opérationnel. Ajoutez la preuve, le responsable, l'échéance et la clôture ; adaptez le modèle à la politique locale approuvée."
    )
    story = [p("THE CONNECTED HOTEL", PDF_H2), p(title, PDF_TITLE), p(f"{department_name} | {course} | Version 1.0", PDF_BODY), p(intro, PDF_BODY), Spacer(1, 4), p("Operational entry table" if lang == "en" else "Tableau de saisie opérationnelle", PDF_H1)]
    meta_headers = ["Date", "Prepared by" if lang == "en" else "Préparé par", "Reviewed by" if lang == "en" else "Revu par", "Version"]
    story.append(pdf_table(meta_headers, [["", "", "", "1.0"]], True))
    story.append(Spacer(1, 5))
    story.append(pdf_table(columns, [["" for _ in columns] for _ in range(16)], True, data_row_height=30))
    story.append(Spacer(1, 4))
    story.append(p("Manager note: confirm evidence, owner, deadline and closure before filing. Adapt this educational template to local law, hotel policy and system permissions." if lang == "en" else "Note manager : confirmez la preuve, le responsable, l'échéance et la clôture avant archivage. Adaptez ce modèle pédagogique au droit local, à la politique de l'hôtel et aux droits système.", PDF_SMALL))
    add_signature_block_pdf(story, lang)
    doc.build(story, onFirstPage=lambda c, d: pdf_header_footer(c, d, title), onLaterPages=lambda c, d: pdf_header_footer(c, d, title))
    _finalize_output(temp, target)


def build_index(lang: str, catalog: list[dict], target_docx: Path, target_pdf: Path) -> None:
    headers = ["No.", "Department", "Appendix resource", "Type", "Downloads"] if lang == "en" else ["N°", "Service", "Ressource annexe", "Type", "Téléchargements"]
    rows = []
    for index, item in enumerate(catalog, 1):
        department = DEPARTMENTS[item["department"]][lang]
        title = item["en"] if lang == "en" else item["fr"]
        rows.append([str(index), department, title, item["kind"], "Word + PDF"])

    doc = Document()
    style_doc(doc, landscape_mode=True)
    add_doc_title(doc, "Hotel Operations Appendix Index" if lang == "en" else "Index des annexes opérations hôtelières", "112 individual bilingual appendix downloads | Version 1.0")
    doc.add_paragraph("This index lists every individual form, report, checklist, worksheet and tracker available from the academy resource library." if lang == "en" else "Cet index liste chaque formulaire, rapport, checklist, fiche et tableau de suivi disponible dans la bibliothèque de ressources de l'académie.")
    add_doc_table(doc, headers, rows, [0.5, 2.25, 4.6, 1.15, 1.3])
    temp_docx = _temporary_output_path(target_docx)
    doc.save(temp_docx.as_posix())
    _finalize_output(temp_docx, target_docx)

    temp_pdf = _temporary_output_path(target_pdf)
    pdf = SimpleDocTemplate(temp_pdf.as_posix(), pagesize=landscape(A4), rightMargin=15 * mm, leftMargin=15 * mm, topMargin=17 * mm, bottomMargin=15 * mm)
    story = [p("THE CONNECTED HOTEL", PDF_H2), p("Hotel Operations Appendix Index" if lang == "en" else "Index des annexes opérations hôtelières", PDF_TITLE), p("112 individual bilingual appendix downloads | Version 1.0", PDF_BODY), pdf_table(headers, rows, True)]
    pdf.build(story, onFirstPage=lambda c, d: pdf_header_footer(c, d, "Appendix Index"), onLaterPages=lambda c, d: pdf_header_footer(c, d, "Appendix Index"))
    _finalize_output(temp_pdf, target_pdf)


def main() -> None:
    RESOURCE_DIR.mkdir(parents=True, exist_ok=True)
    catalog = load_catalog()
    for item in catalog:
        for lang in ("en", "fr"):
            build_docx(item, lang, RESOURCE_DIR / f"appendix-{item['id']}-{lang}.docx")
            build_pdf(item, lang, RESOURCE_DIR / f"appendix-{item['id']}-{lang}.pdf")
    for lang in ("en", "fr"):
        build_index(lang, catalog, RESOURCE_DIR / f"hotel-operations-appendix-index-{lang}.docx", RESOURCE_DIR / f"hotel-operations-appendix-index-{lang}.pdf")
    print(f"Generated {len(catalog) * 4 + 4} appendix Word/PDF files in {RESOURCE_DIR}")


if __name__ == "__main__":
    main()
