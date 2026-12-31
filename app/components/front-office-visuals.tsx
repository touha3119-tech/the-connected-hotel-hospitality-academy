import type { Lang } from "../lib/locale";
import { visualLayoutForKind, visualModeLabel, visualModeSubline, type VisualLayout } from "./visual-diversity";

export type FrontOfficeVisualKind =
  | "hotel-system"
  | "guest-journey"
  | "shift-structure"
  | "pms-record"
  | "arrival-control"
  | "check-in-sequence"
  | "room-assignment"
  | "cashier-cycle"
  | "service-recovery"
  | "service-recovery-decision"
  | "room-status"
  | "overbooking-decision"
  | "departure-cycle"
  | "night-audit"
  | "handover-kpis"
  | "capstone-shift";

type Props = { kind: FrontOfficeVisualKind; lang: Lang };

function Figure({ kind, lang, layout, title, description, children }: Props & { layout?: VisualLayout; title: string; description: string; children: React.ReactNode }) {
  const id = `front-office-visual-${kind}-${lang}`;
  const visualLayout = layout ?? visualLayoutForKind(kind);
  return (
    <figure className={`lesson-visual lesson-visual-front-office-${kind} lesson-visual-layout-${visualLayout}`} aria-labelledby={`${id}-title`}>
      <div className="lesson-visual-mode" aria-hidden="true"><span>{visualModeLabel(lang, visualLayout)}</span><i /><small>{visualModeSubline(lang, visualLayout)}</small></div>
      <div className="frontoffice-visual-art" role="img" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
        {children}
      </div>
      <figcaption>
        <span className="lesson-visual-kicker">{lang === "en" ? "Visual guide" : "Guide visuel"}</span>
        <span className="lesson-visual-title" id={`${id}-title`}>{title}</span>
        <span className="lesson-visual-caption" id={`${id}-description`}>{description}</span>
      </figcaption>
    </figure>
  );
}

function Flow({ labels, accent = 1 }: { labels: string[]; accent?: number }) {
  return <div className="frontoffice-visual-flow">{labels.map((label, index) => <div className={index === accent ? "frontoffice-visual-node accent" : "frontoffice-visual-node"} key={label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{label}</strong></div>)}</div>;
}

function HotelSystem({ lang }: { lang: Lang }) {
  const items = lang === "en" ? [["Guest", "Welcome and trust"], ["Rooms", "Status and readiness"], ["Money", "Folio and control"], ["Information", "Handover and decisions"]] : [["Client", "Accueil et confiance"], ["Chambres", "Statut et preparation"], ["Argent", "Folio et controle"], ["Information", "Transmission et decisions"]];
  return <Figure kind="hotel-system" lang={lang} title={lang === "en" ? "Front Office is the hotel's live control point" : "La reception est le point de controle vivant de l'hotel"} description={lang === "en" ? "The desk connects guest experience, room readiness, financial accuracy and operational communication." : "La reception relie experience client, disponibilite des chambres, exactitude financiere et communication operationnelle."}><div className="frontoffice-visual-record">{items.map(([title, detail]) => <div className="frontoffice-visual-record-item" key={title}><strong>{title}</strong><span>{detail}</span></div>)}</div></Figure>;
}

function GuestJourney({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Pre-arrival", "Arrival", "Stay", "Request", "Departure", "Post-stay"] : ["Avant arrivee", "Arrivee", "Sejour", "Demande", "Depart", "Apres sejour"];
  return <Figure kind="guest-journey" lang={lang} title={lang === "en" ? "The guest journey is one connected promise" : "Le parcours client est une promesse connectee"} description={lang === "en" ? "Front Office protects continuity as the guest moves through the hotel." : "La reception protege la continuite lorsque le client avance dans l'hotel."}><Flow labels={labels} accent={2} /></Figure>;
}

function ShiftStructure({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Supervisor", "Priorities / escalation"], ["Reception", "Arrivals / departures"], ["Concierge", "Information / requests"], ["Cashier", "Folio / payments"], ["Night team", "Audit / security"]] : [["Superviseur", "Priorites / escalade"], ["Reception", "Arrivees / departs"], ["Conciergerie", "Informations / demandes"], ["Caissier", "Folio / paiements"], ["Equipe de nuit", "Audit / securite"]];
  return <Figure kind="shift-structure" lang={lang} title={lang === "en" ? "Roles overlap, accountability does not" : "Les roles se completent, la responsabilite reste claire"} description={lang === "en" ? "A shift plan names the owner for every guest, room and financial exception." : "Un planning de shift nomme le responsable de chaque client, chambre et exception financiere."}><div className="frontoffice-visual-table">{rows.map((row, index) => <div className={index === 0 ? "frontoffice-visual-table-row accent" : "frontoffice-visual-table-row"} key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span></div>)}</div></Figure>;
}

function PmsRecord({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Identity", "Name / contact / profile"], ["Stay", "Dates / occupancy / room"], ["Money", "Rate / folio / payer"], ["Action", "Preference / owner / deadline"]] : [["Identite", "Nom / contact / profil"], ["Sejour", "Dates / occupation / chambre"], ["Argent", "Tarif / folio / payeur"], ["Action", "Preference / responsable / echeance"]];
  return <Figure kind="pms-record" lang={lang} title={lang === "en" ? "The PMS record should answer the next question" : "Le dossier PMS doit repondre a la prochaine question"} description={lang === "en" ? "A reliable record tells the next colleague what was promised, what is due and what must happen next." : "Un dossier fiable indique la promesse, ce qui est du et la prochaine action."}><div className="frontoffice-visual-table">{rows.map((row, index) => <div className={index === 3 ? "frontoffice-visual-table-row accent" : "frontoffice-visual-table-row"} key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span></div>)}</div></Figure>;
}

function ArrivalControl({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Arrival report", "Exceptions", "Room readiness", "Briefing", "Welcome"] : ["Liste arrivees", "Exceptions", "Chambre prete", "Briefing", "Accueil"];
  return <Figure kind="arrival-control" lang={lang} title={lang === "en" ? "Arrival control converts data into readiness" : "Le controle des arrivees transforme les donnees en preparation"} description={lang === "en" ? "Review the list, solve exceptions and brief the team before the guest reaches the desk." : "Relisez la liste, resolvez les exceptions et briefez l'equipe avant l'arrivee du client."}><Flow labels={labels} accent={2} /></Figure>;
}

function CheckInSequence({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Welcome", "Verify", "Explain", "Settle", "Key and orient"] : ["Accueillir", "Verifier", "Expliquer", "Regler", "Cle et orientation"];
  return <Figure kind="check-in-sequence" lang={lang} title={lang === "en" ? "A confident check-in is structured, not rushed" : "Un check-in maitrise est structure, pas precipite"} description={lang === "en" ? "The sequence protects identity, payment, room promise and the first impression." : "La sequence protege identite, paiement, promesse chambre et premiere impression."}><Flow labels={labels} accent={3} /></Figure>;
}

function RoomAssignment({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Demand", "Room type / need"], ["Inventory", "Clean / inspected"], ["Guest", "Profile / preference"], ["Decision", "Best fit / backup"]] : [["Demande", "Type chambre / besoin"], ["Inventaire", "Propre / controle"], ["Client", "Profil / preference"], ["Decision", "Meilleur choix / secours"]];
  return <Figure kind="room-assignment" lang={lang} title={lang === "en" ? "Room assignment is a matching decision" : "L'affectation est une decision de correspondance"} description={lang === "en" ? "Assign the room that best satisfies the confirmed product and the operational reality." : "Affectez la chambre qui respecte le produit confirme et la realite operationnelle."}><div className="frontoffice-visual-table">{rows.map((row, index) => <div className={index === 3 ? "frontoffice-visual-table-row accent" : "frontoffice-visual-table-row"} key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span></div>)}</div></Figure>;
}

function CashierCycle({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Open folio", "Post charge", "Validate", "Collect", "Reconcile"] : ["Ouvrir folio", "Enregistrer charge", "Valider", "Encaisser", "Rapprocher"];
  return <Figure kind="cashier-cycle" lang={lang} title={lang === "en" ? "Cashiering is a control cycle" : "La caisse est un cycle de controle"} description={lang === "en" ? "Every transaction should be supported by a source, an authorised posting and a closing balance." : "Chaque transaction doit avoir une source, une saisie autorisee et un solde de cloture."}><Flow labels={labels} accent={3} /></Figure>;
}

function ServiceRecovery({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Listen", "Own", "Recover", "Record", "Learn"] : ["Ecouter", "Prendre en charge", "Recuperer", "Tracer", "Apprendre"];
  return <Figure kind="service-recovery" lang={lang} title={lang === "en" ? "Service recovery needs ownership" : "La recuperation de service exige une prise en charge"} description={lang === "en" ? "The guest should not have to repeat the problem while the team decides who owns the next action." : "Le client ne doit pas repeter le probleme pendant que l'equipe cherche un responsable."}><Flow labels={labels} accent={2} /></Figure>;
}

function ServiceRecoveryDecision({ lang }: { lang: Lang }) {
  const rows = lang === "en"
    ? [["Guest signal", "Listen and acknowledge"], ["Authority", "Choose a safe recovery"], ["Owner", "Name the next action"], ["Learning", "Record and prevent repeat"]]
    : [["Signal client", "Ecouter et reconnaitre"], ["Autorite", "Choisir une recuperation sure"], ["Responsable", "Nommer la prochaine action"], ["Apprentissage", "Tracer et prevenir la repetition"]];
  return <Figure kind="service-recovery-decision" lang={lang} title={lang === "en" ? "Service recovery decision board" : "Tableau de decision pour recuperation"} description={lang === "en" ? "A recovery decision should connect the guest signal to authority, ownership and prevention rather than end with an apology alone." : "Une decision de recuperation relie le signal client, l'autorite, le responsable et la prevention au lieu de s'arreter a des excuses."}><div className="frontoffice-visual-table">{rows.map((row, index) => <div className={index === 3 ? "frontoffice-visual-table-row accent" : "frontoffice-visual-table-row"} key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span></div>)}</div></Figure>;
}

function RoomStatus({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Clean / inspected", "Sellable"], ["Dirty", "Housekeeping action"], ["Out of order", "Engineering / inventory"], ["Discrepant", "Investigate before promise"]] : [["Propre / controlee", "Vendable"], ["Sale", "Action menage"], ["Hors service", "Technique / inventaire"], ["Discrepante", "Enqueter avant promesse"]];
  return <Figure kind="room-status" lang={lang} title={lang === "en" ? "Room status is shared operational truth" : "Le statut chambre est une verite operationnelle partagee"} description={lang === "en" ? "The Front Office should never promise from an unverified status or silently correct a discrepancy." : "La reception ne doit jamais promettre a partir d'un statut non verifie ni corriger silencieusement une discrepance."}><div className="frontoffice-visual-table">{rows.map((row, index) => <div className={index === 3 ? "frontoffice-visual-table-row accent" : "frontoffice-visual-table-row"} key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span></div>)}</div></Figure>;
}

function OverbookingDecision({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Check forecast", "Protect confirmed guests", "Prioritise alternatives", "Relocate safely", "Review root cause"] : ["Verifier prevision", "Proteger confirmes", "Prioriser alternatives", "Reloger surement", "Revoir cause racine"];
  return <Figure kind="overbooking-decision" lang={lang} title={lang === "en" ? "Overbooking is an escalation path" : "Le surbooking est un chemin d'escalade"} description={lang === "en" ? "Use evidence, guest priority and a prepared relocation plan; never improvise at arrival." : "Utilisez les preuves, la priorite client et un plan de relogement prepare ; n'improvisez pas a l'arrivee."}><Flow labels={labels} accent={2} /></Figure>;
}

function DepartureCycle({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Confirm folio", "Ask / explain", "Collect", "Close record", "Thank and learn"] : ["Verifier folio", "Demander / expliquer", "Encaisser", "Cloturer dossier", "Remercier et apprendre"];
  return <Figure kind="departure-cycle" lang={lang} title={lang === "en" ? "Checkout closes the stay without closing the relationship" : "Le check-out clot le sejour sans cloturer la relation"} description={lang === "en" ? "Accuracy, speed and a warm final contact should work together." : "Exactitude, rapidite et dernier contact chaleureux doivent fonctionner ensemble."}><Flow labels={labels} accent={2} /></Figure>;
}

function NightAudit({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Freeze day", "Post revenue", "Reconcile", "Run reports", "Open new day"] : ["Figer la journee", "Saisir revenus", "Rapprocher", "Lancer rapports", "Ouvrir nouveau jour"];
  return <Figure kind="night-audit" lang={lang} title={lang === "en" ? "Night audit is the hotel's daily reset" : "L'audit de nuit est la remise a zero quotidienne de l'hotel"} description={lang === "en" ? "The audit moves the hotel from operational activity to a trusted business day." : "L'audit transforme l'activite operationnelle en journee commerciale fiable."}><Flow labels={labels} accent={3} /></Figure>;
}

function HandoverKpis({ lang }: { lang: Lang }) {
  const items = lang === "en" ? [["Guest", "Open request"], ["Room", "Status risk"], ["Money", "Unbalanced folio"], ["Team", "Owner / deadline"]] : [["Client", "Demande ouverte"], ["Chambre", "Risque statut"], ["Argent", "Folio non equilibre"], ["Equipe", "Responsable / echeance"]];
  return <Figure kind="handover-kpis" lang={lang} title={lang === "en" ? "A handover is an action list, not a diary" : "Une transmission est une liste d'actions, pas un journal"} description={lang === "en" ? "The next shift needs facts, priority, owner, deadline and the expected guest outcome." : "Le shift suivant a besoin des faits, priorite, responsable, echeance et resultat client attendu."}><div className="frontoffice-visual-record">{items.map(([title, detail], index) => <div className={index === 3 ? "frontoffice-visual-record-item accent" : "frontoffice-visual-record-item"} key={title}><strong>{title}</strong><span>{detail}</span></div>)}</div></Figure>;
}

function CapstoneShift({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Plan arrivals", "Assign rooms", "Protect payments", "Recover exceptions", "Handover results"] : ["Planifier arrivees", "Affecter chambres", "Proteger paiements", "Traiter exceptions", "Transmettre resultats"];
  return <Figure kind="capstone-shift" lang={lang} title={lang === "en" ? "The Front Office shift is a connected operating system" : "Le shift reception est un systeme operationnel connecte"} description={lang === "en" ? "Strong shifts balance welcome, control, coordination and decision-making under pressure." : "Les bons shifts equilibrent accueil, controle, coordination et decision sous pression."}><Flow labels={labels} accent={3} /></Figure>;
}

export function FrontOfficeVisual({ kind, lang }: Props) {
  switch (kind) {
    case "hotel-system": return <HotelSystem lang={lang} />;
    case "guest-journey": return <GuestJourney lang={lang} />;
    case "shift-structure": return <ShiftStructure lang={lang} />;
    case "pms-record": return <PmsRecord lang={lang} />;
    case "arrival-control": return <ArrivalControl lang={lang} />;
    case "check-in-sequence": return <CheckInSequence lang={lang} />;
    case "room-assignment": return <RoomAssignment lang={lang} />;
    case "cashier-cycle": return <CashierCycle lang={lang} />;
    case "service-recovery": return <ServiceRecovery lang={lang} />;
    case "service-recovery-decision": return <ServiceRecoveryDecision lang={lang} />;
    case "room-status": return <RoomStatus lang={lang} />;
    case "overbooking-decision": return <OverbookingDecision lang={lang} />;
    case "departure-cycle": return <DepartureCycle lang={lang} />;
    case "night-audit": return <NightAudit lang={lang} />;
    case "handover-kpis": return <HandoverKpis lang={lang} />;
    case "capstone-shift": return <CapstoneShift lang={lang} />;
  }
}
