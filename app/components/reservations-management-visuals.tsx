import type { Lang } from "../lib/locale";
import { visualLayoutForKind, visualModeLabel, visualModeSubline, type VisualLayout } from "./visual-diversity";

export type ReservationsVisualKind =
  | "guest-journey"
  | "reservation-lifecycle"
  | "system-record"
  | "communication-sequence"
  | "availability-alternatives"
  | "change-cancel-no-show"
  | "payment-guarantee"
  | "group-rooming-list"
  | "prearrival-handover"
  | "conversion-funnel"
  | "audit-control"
  | "sop-escalation"
  | "capstone-cycle";

type Props = { kind: ReservationsVisualKind; lang: Lang };

function Figure({ kind, lang, layout, title, description, children }: Props & { layout?: VisualLayout; title: string; description: string; children: React.ReactNode }) {
  const id = `reservations-visual-${kind}-${lang}`;
  const visualLayout = layout ?? visualLayoutForKind(kind);
  return (
    <figure className={`lesson-visual lesson-visual-reservations-${kind} lesson-visual-layout-${visualLayout}`} aria-labelledby={`${id}-title`}>
      <div className="lesson-visual-mode" aria-hidden="true"><span>{visualModeLabel(lang, visualLayout)}</span><i /><small>{visualModeSubline(lang, visualLayout)}</small></div>
      <div className="reservation-visual-art" role="img" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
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
  return <div className="reservation-visual-flow">{labels.map((label, index) => <div className={index === accent ? "reservation-visual-node accent" : "reservation-visual-node"} key={label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{label}</strong></div>)}</div>;
}

function GuestJourney({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Discover", "Enquire", "Book", "Prepare", "Arrive", "Stay"] : ["Découvrir", "Demander", "Réserver", "Préparer", "Arriver", "Séjourner"];
  return <Figure kind="guest-journey" lang={lang} title={lang === "en" ? "Reservations connect the guest journey" : "Les réservations relient le parcours client"} description={lang === "en" ? "Every reservation decision changes the promise delivered by the next department." : "Chaque décision de réservation modifie la promesse transmise au service suivant."}><Flow labels={labels} accent={2} /></Figure>;
}

function ReservationLifecycle({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Enquiry", "Option", "Confirmed", "Amended", "Cancelled / stayed", "Archived"] : ["Demande", "Option", "Confirmée", "Modifiée", "Annulée / réalisée", "Archivée"];
  return <Figure kind="reservation-lifecycle" lang={lang} title={lang === "en" ? "The reservation lifecycle" : "Le cycle de vie d’une réservation"} description={lang === "en" ? "A reservation is a controlled record that changes status while its commercial and operational history remains traceable." : "Une réservation est un dossier contrôlé qui change de statut tout en conservant une histoire commerciale et opérationnelle traçable."}><Flow labels={labels} accent={2} /></Figure>;
}

function SystemRecord({ lang }: { lang: Lang }) {
  const blocks = lang === "en" ? [["Guest", "identity · contact · preferences"], ["Stay", "dates · occupancy · room · rate"], ["Payment", "guarantee · deposit · payer"], ["Source", "channel · company · trace"]] : [["Client", "identité · contact · préférences"], ["Séjour", "dates · occupation · chambre · tarif"], ["Paiement", "garantie · acompte · payeur"], ["Source", "canal · entreprise · trace"]];
  return <Figure kind="system-record" lang={lang} title={lang === "en" ? "A complete reservation record" : "Un dossier de réservation complet"} description={lang === "en" ? "The record must tell the next colleague what was sold, to whom, under which conditions and with what action required." : "Le dossier doit indiquer au collègue suivant ce qui a été vendu, à qui, sous quelles conditions et avec quelle action attendue."}><div className="reservation-visual-record">{blocks.map(([title, detail]) => <div className="reservation-visual-record-item" key={title}><strong>{title}</strong><span>{detail}</span></div>)}</div></Figure>;
}

function CommunicationSequence({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Listen", "Clarify", "Quote", "Confirm", "Trace"] : ["Écouter", "Clarifier", "Proposer", "Confirmer", "Tracer"];
  return <Figure kind="communication-sequence" lang={lang} title={lang === "en" ? "Professional reservation communication" : "La communication professionnelle en réservation"} description={lang === "en" ? "Good communication reduces rework because the guest and the hotel share the same written promise." : "Une bonne communication réduit les reprises car le client et l’hôtel partagent la même promesse écrite."}><Flow labels={labels} accent={3} /></Figure>;
}

function AvailabilityAlternatives({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Requested", "Unavailable", "Do not promise"], ["Alternative date", "Open", "Offer with reason"], ["Alternative room", "Open", "Explain value"], ["Waitlist", "Possible", "Set expectation"]] : [["Demandée", "Indisponible", "Ne pas promettre"], ["Date alternative", "Ouverte", "Proposer avec raison"], ["Chambre alternative", "Ouverte", "Expliquer la valeur"], ["Liste d’attente", "Possible", "Fixer l’attente"]];
  return <Figure kind="availability-alternatives" lang={lang} title={lang === "en" ? "Sell the best available alternative" : "Vendre la meilleure alternative disponible"} description={lang === "en" ? "Availability is a decision: protect the truth of the inventory while helping the guest find a credible next option." : "La disponibilité est une décision : protéger la vérité de l’inventaire tout en aidant le client à trouver une option crédible."}><div className="reservation-visual-table">{rows.map((row, index) => <div className={index === 1 ? "reservation-visual-table-row accent" : "reservation-visual-table-row"} key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}</div></Figure>;
}

function ChangeCancelNoShow({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Receive request", "Check policy", "Amend / cancel", "Confirm outcome", "Audit trail"] : ["Recevoir la demande", "Vérifier la politique", "Modifier / annuler", "Confirmer le résultat", "Trace d’audit"];
  return <Figure kind="change-cancel-no-show" lang={lang} title={lang === "en" ? "Exception handling needs a sequence" : "Le traitement des exceptions suit une séquence"} description={lang === "en" ? "The policy, payment and communication record must agree before the case is closed." : "La politique, le paiement et la trace de communication doivent être cohérents avant de clôturer le dossier."}><Flow labels={labels} accent={1} /></Figure>;
}

function PaymentGuarantee({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Guarantee", "Deadline", "Validate", "Charge / release", "Reconcile"] : ["Garantie", "Échéance", "Valider", "Débiter / libérer", "Rapprocher"];
  return <Figure kind="payment-guarantee" lang={lang} title={lang === "en" ? "Payment control follows the stay" : "Le contrôle du paiement suit le séjour"} description={lang === "en" ? "A guarantee is a controlled promise, not permission to charge without checking the agreed conditions." : "Une garantie est une promesse contrôlée, pas une permission de débiter sans vérifier les conditions convenues."}><Flow labels={labels} accent={3} /></Figure>;
}

function GroupRoomingList({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Block", "Contract", "Rooming list", "Changes", "Final release"] : ["Bloc", "Contrat", "Rooming list", "Modifications", "Libération finale"];
  return <Figure kind="group-rooming-list" lang={lang} title={lang === "en" ? "A group reservation is a project" : "Une réservation de groupe est un projet"} description={lang === "en" ? "The block, names, deadlines and release conditions must move together between Sales, Reservations and Operations." : "Le bloc, les noms, les échéances et les conditions de release doivent avancer ensemble entre Ventes, Réservations et Opérations."}><Flow labels={labels} accent={2} /></Figure>;
}

function PrearrivalHandover({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Arrival list", "Exceptions", "Preferences", "Allocation", "Handover"] : ["Liste arrivées", "Exceptions", "Préférences", "Affectation", "Transmission"];
  return <Figure kind="prearrival-handover" lang={lang} title={lang === "en" ? "Pre-arrival turns data into readiness" : "Le contrôle avant arrivée transforme les données en préparation"} description={lang === "en" ? "The handover is complete only when the receiving department knows the guest promise and the action owner." : "La transmission est complète lorsque le service destinataire connaît la promesse client et le responsable de l’action."}><Flow labels={labels} accent={4} /></Figure>;
}

function ConversionFunnel({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Qualified enquiries", "Quotes sent", "Follow-up", "Bookings", "Stayed guests"] : ["Demandes qualifiées", "Offres envoyées", "Relance", "Réservations", "Clients réalisés"];
  return <Figure kind="conversion-funnel" lang={lang} title={lang === "en" ? "Reservation conversion is a managed funnel" : "La conversion réservation est un funnel piloté"} description={lang === "en" ? "Loss at each stage needs a different diagnosis: speed, clarity, price, availability, trust or follow-up." : "Chaque perte demande un diagnostic différent : rapidité, clarté, prix, disponibilité, confiance ou relance."}><div className="reservation-visual-funnel">{labels.map((label, index) => <div className={index === 3 ? "reservation-visual-funnel-step accent" : "reservation-visual-funnel-step"} key={label} style={{ width: `${92 - index * 15}%` }}>{label}</div>)}</div></Figure>;
}

function AuditControl({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Detect", "Classify", "Correct", "Verify", "Prevent"] : ["Détecter", "Classer", "Corriger", "Vérifier", "Prévenir"];
  return <Figure kind="audit-control" lang={lang} title={lang === "en" ? "An audit closes the control loop" : "L’audit ferme la boucle de contrôle"} description={lang === "en" ? "The useful output is not a list of errors; it is a corrected record and a stronger process." : "Le résultat utile n’est pas une liste d’erreurs ; c’est un dossier corrigé et un processus renforcé."}><Flow labels={labels} accent={4} /></Figure>;
}

function SopEscalation({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Agent authority", "Supervisor review", "Manager decision", "Cross-department action", "Close and learn"] : ["Autorité agent", "Revue superviseur", "Décision manager", "Action interservices", "Clôturer et apprendre"];
  return <Figure kind="sop-escalation" lang={lang} title={lang === "en" ? "Escalation protects consistency" : "L’escalade protège la cohérence"} description={lang === "en" ? "An escalation path makes the right decision visible, timely and repeatable across shifts." : "Un circuit d’escalade rend la bonne décision visible, rapide et reproductible entre les équipes."}><Flow labels={labels} accent={2} /></Figure>;
}

function CapstoneCycle({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Promise", "Record", "Control", "Deliver", "Review"] : ["Promesse", "Dossier", "Contrôle", "Exécution", "Revue"];
  return <Figure kind="capstone-cycle" lang={lang} title={lang === "en" ? "The reservations operating cycle" : "Le cycle opérationnel des réservations"} description={lang === "en" ? "A professional reservations department keeps the guest promise visible from first contact to post-stay review." : "Un service réservations professionnel garde la promesse client visible du premier contact à la revue après séjour."}><Flow labels={labels} accent={3} /></Figure>;
}

export function ReservationsManagementVisual({ kind, lang }: Props) {
  switch (kind) {
    case "guest-journey": return <GuestJourney lang={lang} />;
    case "reservation-lifecycle": return <ReservationLifecycle lang={lang} />;
    case "system-record": return <SystemRecord lang={lang} />;
    case "communication-sequence": return <CommunicationSequence lang={lang} />;
    case "availability-alternatives": return <AvailabilityAlternatives lang={lang} />;
    case "change-cancel-no-show": return <ChangeCancelNoShow lang={lang} />;
    case "payment-guarantee": return <PaymentGuarantee lang={lang} />;
    case "group-rooming-list": return <GroupRoomingList lang={lang} />;
    case "prearrival-handover": return <PrearrivalHandover lang={lang} />;
    case "conversion-funnel": return <ConversionFunnel lang={lang} />;
    case "audit-control": return <AuditControl lang={lang} />;
    case "sop-escalation": return <SopEscalation lang={lang} />;
    case "capstone-cycle": return <CapstoneCycle lang={lang} />;
  }
}
