import type { Lang } from "../lib/locale";
import { visualLayoutForKind, visualModeLabel, visualModeSubline, type VisualLayout } from "./visual-diversity";

export type OnlineDistributionVisualKind =
  | "ecosystem"
  | "booking-journey"
  | "agency-merchant"
  | "agency-merchant-cash-lane"
  | "agency-merchant-control-matrix"
  | "commission-waterfall"
  | "rate-meal-plans"
  | "rate-meal-fence"
  | "connectivity-flow"
  | "inventory-controls"
  | "promotion-tree"
  | "parity-workflow"
  | "conversion-funnel"
  | "profitability-waterfall"
  | "incident-flow";

type Props = { kind: OnlineDistributionVisualKind; lang: Lang };

function Figure({ kind, lang, layout, title, description, children }: Props & { layout?: VisualLayout; title: string; description: string; children: React.ReactNode }) {
  const id = `ota-visual-${kind}-${lang}`;
  const visualLayout = layout ?? visualLayoutForKind(kind);
  return (
    <figure className={`lesson-visual lesson-visual-ota-${kind} lesson-visual-layout-${visualLayout}`} aria-labelledby={`${id}-title`}>
      <div className="lesson-visual-mode" aria-hidden="true"><span>{visualModeLabel(lang, visualLayout)}</span><i /><small>{visualModeSubline(lang, visualLayout)}</small></div>
      <svg className="lesson-visual-art" viewBox="0 0 760 280" role="img" aria-labelledby={`${id}-title ${id}-description`}>
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-description`}>{description}</desc>
        {children}
      </svg>
      <figcaption>
        <span className="lesson-visual-kicker">{lang === "en" ? "Visual guide" : "Guide visuel"}</span>
        <span className="lesson-visual-title">{title}</span>
        <span className="lesson-visual-caption">{description}</span>
      </figcaption>
    </figure>
  );
}

function Ecosystem({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Hotel", "PMS / CRS", "Channel manager", "OTAs", "Guest"] : ["Hôtel", "PMS / CRS", "Gestionnaire de canaux", "OTA", "Client"];
  const note = lang === "en" ? "Each connection carries a commercial promise and an operational risk." : "Chaque connexion porte une promesse commerciale et un risque opérationnel.";
  return <Figure kind="ecosystem" lang={lang} title={lang === "en" ? "The online distribution ecosystem" : "L’écosystème de la distribution en ligne"} description={note}>
    <path className="visual-connector" d="M100 135 H660" />
    {labels.map((label, index) => { const x = 100 + index * 140; return <g key={label}><circle className={index === 3 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="135" r="31" /><text className="visual-node-number" x={x} y="141" textAnchor="middle">0{index + 1}</text><text className="visual-label" x={x} y="190" textAnchor="middle">{label}</text></g>; })}
    <text className="visual-muted" x="380" y="62" textAnchor="middle">{note}</text>
    <text className="visual-muted" x="380" y="238" textAnchor="middle">{lang === "en" ? "Content · rates · availability · booking · payment · data" : "Contenu · tarifs · disponibilité · réservation · paiement · données"}</text>
  </Figure>;
}

function BookingJourney({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Search", "Compare", "Book", "Confirm", "Stay", "Settle"] : ["Rechercher", "Comparer", "Réserver", "Confirmer", "Séjour", "Régler"];
  return <Figure kind="booking-journey" lang={lang} title={lang === "en" ? "The OTA booking journey" : "Le parcours d’une réservation OTA"} description={lang === "en" ? "The hotel's work continues after the click: the reservation must arrive, be controlled, delivered and reconciled." : "Le travail de l’hôtel continue après le clic : la réservation doit arriver, être contrôlée, exécutée et rapprochée."}>
    <path className="visual-connector" d="M70 134 H690" />
    {labels.map((label, index) => { const x = 70 + index * 124; return <g key={label}><circle className={index === 2 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="134" r="25" /><text className="visual-node-number" x={x} y="140" textAnchor="middle">{index + 1}</text><text className="visual-label" x={x} y="190" textAnchor="middle">{label}</text></g>; })}
    <text className="visual-muted" x="70" y="77">{lang === "en" ? "Demand creation" : "Création de demande"}</text><text className="visual-muted" x="690" y="77" textAnchor="end">{lang === "en" ? "Revenue received" : "Revenu reçu"}</text>
    <path className="visual-arrow" d="M86 98 C245 40 510 40 674 98" />
  </Figure>;
}

function AgencyMerchant({ lang }: { lang: Lang }) {
  const agency = lang === "en" ? ["Guest pays hotel", "OTA sends booking", "Hotel pays commission", "Hotel owns rate" ] : ["Le client paie l’hôtel", "L’OTA envoie la réservation", "L’hôtel paie la commission", "L’hôtel maîtrise le tarif"];
  const merchant = lang === "en" ? ["Guest pays OTA", "OTA remits net", "OTA controls display", "Hotel reconciles VCC" ] : ["Le client paie l’OTA", "L’OTA reverse le net", "L’OTA contrôle l’affichage", "L’hôtel rapproche la VCC"];
  return <Figure kind="agency-merchant" lang={lang} title={lang === "en" ? "Agency and merchant money flows" : "Flux financiers agency et merchant"} description={lang === "en" ? "The commercial model changes who collects the guest payment, who owns the displayed price and when the hotel receives cash." : "Le modèle commercial change qui encaisse le client, qui maîtrise le prix affiché et quand l’hôtel reçoit la trésorerie."}>
    <rect className="visual-step" x="35" y="54" width="325" height="166" rx="5" /><rect className="visual-step visual-step-accent" x="400" y="54" width="325" height="166" rx="5" />
    <text className="visual-label" x="197" y="83" textAnchor="middle">{lang === "en" ? "AGENCY" : "AGENCY"}</text><text className="visual-label" x="562" y="83" textAnchor="middle">{lang === "en" ? "MERCHANT" : "MERCHANT"}</text>
    {agency.map((line, index) => <text className="visual-muted" key={line} x="58" y={112 + index * 25}>• {line}</text>)}
    {merchant.map((line, index) => <text className="visual-muted" key={line} x="423" y={112 + index * 25}>• {line}</text>)}
  </Figure>;
}

function AgencyMerchantCashLane({ lang }: { lang: Lang }) {
  const labels = lang === "en"
    ? ["Guest payment", "OTA collection", "Hotel settlement", "Reconciliation"]
    : ["Paiement client", "Encaissement OTA", "Reglement hotel", "Rapprochement"];
  return <Figure kind="agency-merchant-cash-lane" lang={lang} title={lang === "en" ? "Agency and merchant cash timing" : "Timing de tresorerie agency et merchant"} description={lang === "en" ? "The same room sale creates different cash events depending on who collects, remits and reconciles the stay." : "La meme vente de chambre cree des evenements de tresorerie differents selon l'encaisseur, le reversement et le rapprochement."}>
    <line className="visual-axis" x1="80" y1="145" x2="680" y2="145" />
    {labels.map((label, index) => { const x = 110 + index * 180; return <g key={label}><circle className={index === 2 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="145" r="29" /><text className="visual-node-number" x={x} y="151" textAnchor="middle">0{index + 1}</text><text className="visual-label" x={x} y="207" textAnchor="middle">{label}</text></g>; })}
    <text className="visual-muted" x="110" y="77" textAnchor="middle">{lang === "en" ? "Agency: hotel collects" : "Agency : hotel encaisse"}</text>
    <text className="visual-muted" x="650" y="77" textAnchor="end">{lang === "en" ? "Merchant: OTA remits" : "Merchant : OTA reverse"}</text>
    <path className="visual-arrow" d="M112 96 C260 42 500 42 648 96" />
  </Figure>;
}

function AgencyMerchantControlMatrix({ lang }: { lang: Lang }) {
  const rows = lang === "en"
    ? [["Who collects", "Hotel / OTA"], ["Displayed price", "Hotel / OTA"], ["Payment risk", "Guest / platform"], ["Control point", "Reconcile / dispute"]]
    : [["Qui encaisse", "Hotel / OTA"], ["Prix affiche", "Hotel / OTA"], ["Risque paiement", "Client / plateforme"], ["Point controle", "Rapprocher / litige"]];
  return <Figure kind="agency-merchant-control-matrix" lang={lang} title={lang === "en" ? "Agency and merchant control matrix" : "Matrice de controle agency et merchant"} description={lang === "en" ? "Use the matrix before loading a model so commercial responsibility, cash exposure and operational ownership are explicit." : "Utiliser la matrice avant chargement pour rendre explicites responsabilite commerciale, exposition cash et ownership operationnel."}>
    <rect className="visual-step visual-step-accent" x="48" y="34" width="664" height="34" rx="3" />
    <text className="visual-label" x="112" y="56">{lang === "en" ? "Control question" : "Question de controle"}</text><text className="visual-label" x="580" y="56">{lang === "en" ? "Owner / exposure" : "Responsable / exposition"}</text>
    {rows.map((row, index) => { const y = 78 + index * 43; return <g key={row[0]}><rect className="visual-step" x="48" y={y} width="310" height="32" rx="3" /><rect className={index === 3 ? "visual-step visual-step-accent" : "visual-step"} x="374" y={y} width="338" height="32" rx="3" /><text className="visual-label" x="64" y={y + 21}>{row[0]}</text><text className="visual-label" x="390" y={y + 21}>{row[1]}</text></g>; })}
  </Figure>;
}

function CommissionWaterfall({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Gross room revenue", "OTA commission", "Payment fee", "Promotion cost", "Net contribution"] : ["Revenu chambres brut", "Commission OTA", "Frais de paiement", "Coût promotion", "Contribution nette"];
  const values = [100, -18, -2, -5, 75];
  return <Figure kind="commission-waterfall" lang={lang} title={lang === "en" ? "From gross revenue to channel contribution" : "Du revenu brut à la contribution du canal"} description={lang === "en" ? "The rate shown to the guest is not the hotel's economic result. Read every distribution cost before comparing channels." : "Le tarif affiché au client n’est pas le résultat économique de l’hôtel. Lire chaque coût de distribution avant de comparer les canaux."}>
    <line className="visual-axis" x1="70" y1="222" x2="700" y2="222" />
    {values.map((value, index) => { const x = 82 + index * 126; const height = Math.abs(value) * 1.25; const y = value > 0 ? 222 - height : 222 - 90; return <g key={labels[index]}><rect className={index === 4 ? "visual-bar visual-bar-accent" : index === 0 ? "visual-bar" : "visual-bar-muted"} x={x} y={y} width="76" height={height} rx="3" /><text className="visual-value" x={x + 38} y={value > 0 ? y - 9 : y - 9} textAnchor="middle">{value > 0 ? "100" : value}</text><text className="visual-label" x={x + 38} y="248" textAnchor="middle">{labels[index]}</text></g>; })}
  </Figure>;
}

function RateMealPlans({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["BAR", "Flexible", "Room only"], ["NRF", "Non-refundable", "Breakfast"], ["Mobile", "Fenced", "Half board"], ["Package", "Opaque", "All-inclusive"]] : [["BAR", "Flexible", "Chambre seule"], ["NRF", "Non remboursable", "Petit-déjeuner"], ["Mobile", "Fermé", "Demi-pension"], ["Package", "Opaque", "Tout compris"]];
  return <Figure kind="rate-meal-plans" lang={lang} title={lang === "en" ? "Rate plans and meal plans are separate dimensions" : "Les plans tarifaires et repas sont deux dimensions distinctes"} description={lang === "en" ? "A sellable offer combines price conditions, cancellation rules, occupancy and a meal inclusion. Mapping errors create guest dissatisfaction and revenue leakage." : "Une offre vendable combine conditions tarifaires, annulation, occupation et inclusion repas. Les erreurs de mapping créent de l’insatisfaction et des fuites de revenu."}>
    <text className="visual-muted" x="72" y="37">{lang === "en" ? "Rate condition" : "Condition tarifaire"}</text><text className="visual-muted" x="350" y="37">{lang === "en" ? "Cancellation / fence" : "Annulation / cible"}</text><text className="visual-muted" x="630" y="37">{lang === "en" ? "Meal inclusion" : "Repas inclus"}</text>
    {rows.map((row, index) => { const y = 62 + index * 45; return <g key={row[0]}><rect className={index === 1 ? "visual-step visual-step-accent" : "visual-step"} x="48" y={y} width="126" height="31" rx="3" /><rect className="visual-step" x="317" y={y} width="160" height="31" rx="3" /><rect className="visual-step" x="591" y={y} width="126" height="31" rx="3" /><text className="visual-label" x="111" y={y + 20} textAnchor="middle">{row[0]}</text><text className="visual-label" x="397" y={y + 20} textAnchor="middle">{row[1]}</text><text className="visual-label" x="654" y={y + 20} textAnchor="middle">{row[2]}</text></g>; })}
  </Figure>;
}

function RateMealFence({ lang }: { lang: Lang }) {
  const labels = lang === "en"
    ? ["Base rate", "Cancellation fence", "Meal inclusion", "Sellable offer"]
    : ["Tarif de base", "Condition annulation", "Inclusion repas", "Offre vendable"];
  return <Figure kind="rate-meal-fence" lang={lang} title={lang === "en" ? "Build a sellable offer from separate controls" : "Construire une offre vendable avec des controles distincts"} description={lang === "en" ? "Rate, cancellation and meal choices combine into an offer only after the fences and operational delivery have been checked." : "Tarif, annulation et repas deviennent une offre seulement apres verification des conditions et de la faisabilite operationnelle."}>
    <rect className="visual-step visual-step-accent" x="52" y="111" width="138" height="50" rx="4" /><text className="visual-label" x="121" y="141" textAnchor="middle">{labels[0]}</text>
    <path className="visual-connector" d="M190 136 H250 M250 136 V72 H302 M250 136 V200 H302" />
    <rect className="visual-step" x="302" y="47" width="176" height="50" rx="4" /><rect className="visual-step" x="302" y="175" width="176" height="50" rx="4" /><text className="visual-label" x="390" y="77" textAnchor="middle">{labels[1]}</text><text className="visual-label" x="390" y="205" textAnchor="middle">{labels[2]}</text>
    <path className="visual-connector" d="M478 72 H530 M478 200 H530 M530 72 V136 H568 M530 200 V136 H568" />
    <rect className="visual-step visual-step-accent" x="568" y="111" width="142" height="50" rx="4" /><text className="visual-label" x="639" y="141" textAnchor="middle">{labels[3]}</text>
    <text className="visual-muted" x="380" y="25" textAnchor="middle">{lang === "en" ? "Do not treat a meal plan as a rate plan" : "Ne pas confondre plan repas et plan tarifaire"}</text>
  </Figure>;
}

function ConnectivityFlow({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["PMS", "CRS", "Channel manager", "OTA extranet", "Guest" ] : ["PMS", "CRS", "Gestionnaire de canaux", "Extranet OTA", "Client"];
  return <Figure kind="connectivity-flow" lang={lang} title={lang === "en" ? "Connectivity is a controlled data flow" : "La connectivité est un flux de données contrôlé"} description={lang === "en" ? "Availability, rates, restrictions and reservations travel through connected systems. Every mapping and alert needs an owner." : "Disponibilité, tarifs, restrictions et réservations circulent entre des systèmes connectés. Chaque mapping et chaque alerte doivent avoir un responsable."}>
    <path className="visual-connector" d="M82 116 H678" /><path className="visual-arrow" d="M82 91 H678" /><path className="visual-arrow" d="M678 141 H82" />
    {labels.map((label, index) => { const x = 82 + index * 149; return <g key={label}><rect className={index === 2 ? "visual-step visual-step-accent" : "visual-step"} x={x - 48} y="94" width="96" height="46" rx="4" /><text className="visual-label" x={x} y="122" textAnchor="middle">{label}</text></g>; })}
    <text className="visual-muted" x="380" y="66" textAnchor="middle">{lang === "en" ? "Outbound: inventory · rates · restrictions" : "Sortant : inventaire · tarifs · restrictions"}</text><text className="visual-muted" x="380" y="194" textAnchor="middle">{lang === "en" ? "Inbound: reservations · amendments · cancellations" : "Entrant : réservations · modifications · annulations"}</text>
  </Figure>;
}

function InventoryControls({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  return <Figure kind="inventory-controls" lang={lang} title={lang === "en" ? "Stay controls act on different dates" : "Les restrictions agissent sur des dates différentes"} description={lang === "en" ? "CTA controls arrival, CTD controls departure, MinLOS protects a stay pattern and stop sell closes a product or channel." : "Le CTA contrôle l’arrivée, le CTD le départ, le MinLOS protège un schéma de séjour et le stop sell ferme un produit ou un canal."}>
    {labels.map((label, index) => { const x = 55 + index * 96; return <g key={label}><rect className={index === 5 ? "visual-day visual-day-accent" : "visual-day"} x={x} y="64" width="78" height="65" rx="3" /><text className="visual-label" x={x + 39} y="91" textAnchor="middle">{label}</text><text className="visual-value" x={x + 39} y="113" textAnchor="middle">{index === 5 ? "HIGH" : "OPEN"}</text></g>; })}
    <text className="visual-label" x="92" y="170">CTA</text><text className="visual-muted" x="140" y="170">{lang === "en" ? "arrivals" : "arrivées"}</text><text className="visual-label" x="270" y="170">CTD</text><text className="visual-muted" x="318" y="170">{lang === "en" ? "departures" : "départs"}</text><text className="visual-label" x="448" y="170">MinLOS</text><text className="visual-muted" x="520" y="170">{lang === "en" ? "stay pattern" : "schéma de séjour"}</text><text className="visual-label" x="92" y="210">Stop sell</text><text className="visual-muted" x="180" y="210">{lang === "en" ? "close a channel or product only when the reason is documented" : "fermer un canal ou produit avec une raison documentée"}</text>
  </Figure>;
}

function PromotionTree({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Objective", "Target segment", "Fence", "Net contribution", "Review date"] : ["Objectif", "Segment cible", "Condition", "Contribution nette", "Date de revue"];
  return <Figure kind="promotion-tree" lang={lang} title={lang === "en" ? "A promotion is a decision tree" : "Une promotion est un arbre de décision"} description={lang === "en" ? "Start with an objective and a target, then test the fence, cost and review point before publishing." : "Commencer par un objectif et une cible, puis tester la condition, le coût et le point de revue avant publication."}>
    <path className="visual-connector" d="M90 137 H670" />
    {labels.map((label, index) => { const x = 90 + index * 145; return <g key={label}><circle className={index === 3 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="137" r="27" /><text className="visual-node-number" x={x} y="143" textAnchor="middle">0{index + 1}</text><text className="visual-label" x={x} y="190" textAnchor="middle">{label}</text></g>; })}
    <text className="visual-muted" x="380" y="71" textAnchor="middle">{lang === "en" ? "If incremental contribution is not proven, do not extend the offer." : "Si la contribution incrémentale n’est pas démontrée, ne pas prolonger l’offre."}</text>
  </Figure>;
}

function ParityWorkflow({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Match product", "Match policy", "Match tax / currency", "Compare", "Correct or explain"] : ["Comparer le produit", "Comparer la politique", "Comparer taxes / devise", "Comparer", "Corriger ou expliquer"];
  return <Figure kind="parity-workflow" lang={lang} title={lang === "en" ? "Parity investigation workflow" : "Workflow d’investigation de parité"} description={lang === "en" ? "A visible rate difference is not automatically a parity breach. Compare the full offer before escalating." : "Une différence de tarif visible n’est pas automatiquement une rupture de parité. Comparer l’offre complète avant d’escalader."}>
    <path className="visual-connector" d="M76 130 H680" />
    {labels.map((label, index) => { const x = 76 + index * 151; return <g key={label}><circle className={index === 4 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="130" r="28" /><text className="visual-node-number" x={x} y="136" textAnchor="middle">{index + 1}</text><text className="visual-label" x={x} y="184" textAnchor="middle">{label}</text></g>; })}
    <text className="visual-muted" x="380" y="70" textAnchor="middle">{lang === "en" ? "Room type · occupancy · meal plan · cancellation · taxes · currency" : "Type de chambre · occupation · repas · annulation · taxes · devise"}</text>
  </Figure>;
}

function ConversionFunnel({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Lookers", "Property views", "Rate views", "Bookings", "Stayed"] : ["Visiteurs", "Vues hôtel", "Vues tarif", "Réservations", "Séjours réalisés"];
  const widths = [540, 450, 350, 240, 145];
  return <Figure kind="conversion-funnel" lang={lang} title={lang === "en" ? "The OTA conversion funnel" : "L’entonnoir de conversion OTA"} description={lang === "en" ? "Conversion falls when demand, content, value, price, availability or policy creates friction. Diagnose the stage before changing the rate." : "La conversion baisse lorsque la demande, le contenu, la valeur, le prix, la disponibilité ou la politique créent une friction. Diagnostiquer l’étape avant de modifier le tarif."}>
    {labels.map((label, index) => { const width = widths[index]; const x = 380 - width / 2; const y = 37 + index * 43; return <g key={label}><rect className={index === 3 ? "visual-step visual-step-accent" : "visual-step"} x={x} y={y} width={width} height="30" rx="3" /><text className="visual-label" x="380" y={y + 20} textAnchor="middle">{label}</text></g>; })}
  </Figure>;
}

function ProfitabilityWaterfall({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Gross ADR", "Commission", "Payment", "Recovery", "Net ADR"] : ["ADR brut", "Commission", "Paiement", "Récupération", "ADR net"];
  const values = [180, -32, -4, -6, 138];
  return <Figure kind="profitability-waterfall" lang={lang} title={lang === "en" ? "Channel profitability is a waterfall" : "La rentabilité du canal est un waterfall"} description={lang === "en" ? "Compare channels using net ADR and contribution after commission, payment, promotion and service-recovery costs." : "Comparer les canaux avec l’ADR net et la contribution après commission, paiement, promotion et coûts de récupération."}>
    <line className="visual-axis" x1="60" y1="220" x2="700" y2="220" />
    {values.map((value, index) => { const x = 78 + index * 126; const height = Math.abs(value) * 0.68; const y = value > 0 ? 220 - height : 220 - 100; return <g key={labels[index]}><rect className={index === 4 ? "visual-bar visual-bar-accent" : index === 0 ? "visual-bar" : "visual-bar-muted"} x={x} y={y} width="78" height={height} rx="3" /><text className="visual-value" x={x + 39} y={y - 9} textAnchor="middle">€{Math.abs(value)}</text><text className="visual-label" x={x + 39} y="247" textAnchor="middle">{labels[index]}</text></g>; })}
  </Figure>;
}

function IncidentFlow({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Detect", "Contain", "Validate", "Communicate", "Review"] : ["Détecter", "Contenir", "Valider", "Communiquer", "Revoir"];
  return <Figure kind="incident-flow" lang={lang} title={lang === "en" ? "Distribution incident escalation" : "Escalade d’un incident de distribution"} description={lang === "en" ? "Protect the guest promise and revenue first, then establish the root cause and the permanent control." : "Protéger d’abord la promesse client et le revenu, puis établir la cause racine et le contrôle permanent."}>
    <path className="visual-connector" d="M78 135 H682" />
    {labels.map((label, index) => { const x = 78 + index * 151; return <g key={label}><circle className={index === 1 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="135" r="28" /><text className="visual-node-number" x={x} y="141" textAnchor="middle">0{index + 1}</text><text className="visual-label" x={x} y="190" textAnchor="middle">{label}</text></g>; })}
    <text className="visual-muted" x="380" y="72" textAnchor="middle">{lang === "en" ? "Owner · timestamp · evidence · guest impact · follow-up" : "Responsable · horodatage · preuve · impact client · suivi"}</text>
  </Figure>;
}

export function OnlineDistributionVisual({ kind, lang }: Props) {
  switch (kind) {
    case "ecosystem": return <Ecosystem lang={lang} />;
    case "booking-journey": return <BookingJourney lang={lang} />;
    case "agency-merchant": return <AgencyMerchant lang={lang} />;
    case "agency-merchant-cash-lane": return <AgencyMerchantCashLane lang={lang} />;
    case "agency-merchant-control-matrix": return <AgencyMerchantControlMatrix lang={lang} />;
    case "commission-waterfall": return <CommissionWaterfall lang={lang} />;
    case "rate-meal-plans": return <RateMealPlans lang={lang} />;
    case "rate-meal-fence": return <RateMealFence lang={lang} />;
    case "connectivity-flow": return <ConnectivityFlow lang={lang} />;
    case "inventory-controls": return <InventoryControls lang={lang} />;
    case "promotion-tree": return <PromotionTree lang={lang} />;
    case "parity-workflow": return <ParityWorkflow lang={lang} />;
    case "conversion-funnel": return <ConversionFunnel lang={lang} />;
    case "profitability-waterfall": return <ProfitabilityWaterfall lang={lang} />;
    case "incident-flow": return <IncidentFlow lang={lang} />;
  }
}
