import type { Lang } from "../lib/locale";
import { visualLayoutForKind, visualModeLabel, visualModeSubline, type VisualLayout } from "./visual-diversity";

export type RevenueVisualKind =
  | "course-cycle"
  | "kpi-dashboard"
  | "demand-calendar"
  | "rate-positioning"
  | "pricing-ladder"
  | "inventory-controls"
  | "overbooking-tree"
  | "displacement"
  | "booking-curve"
  | "forecast-timeline"
  | "forecast-dashboard"
  | "cluster-cycle"
  | "segment-source-flow"
  | "cta-control"
  | "ctd-control"
  | "los-controls"
  | "total-revenue"
  | "group-conditions";

type VisualFigureProps = {
  kind: RevenueVisualKind;
  lang: Lang;
  layout?: VisualLayout;
};

function VisualFigure({
  kind,
  lang,
  layout,
  title,
  description,
  children,
}: VisualFigureProps & { title: string; description: string; children: React.ReactNode }) {
  const id = `rm-visual-${kind}-${lang}`;
  const visualLayout = layout ?? visualLayoutForKind(kind);

  return (
    <figure className={`lesson-visual lesson-visual-${kind} lesson-visual-layout-${visualLayout}`} aria-labelledby={`${id}-title`}>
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

function CourseCycle({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Demand", "Price", "Inventory", "Channel", "Result"] : ["Demande", "Prix", "Inventaire", "Canal", "Résultat"];
  const note = lang === "en" ? "Revenue management links every commercial decision." : "La gestion des revenus relie chaque décision commerciale.";

  return (
    <VisualFigure kind="course-cycle" lang={lang} title={lang === "en" ? "The commercial decision cycle" : "Le cycle de décision commerciale"} description={note}>
      <path className="visual-connector" d="M145 118 H615" />
      {[0, 1, 2, 3, 4].map((index) => {
        const x = 115 + index * 132;
        return <g key={labels[index]}><circle className="visual-node" cx={x} cy="118" r="31" /><text className="visual-node-number" x={x} y="124" textAnchor="middle">0{index + 1}</text><text className="visual-label" x={x} y="181" textAnchor="middle">{labels[index]}</text></g>;
      })}
      <path className="visual-arrow" d="M610 74 C690 40 690 196 610 162" />
      <text className="visual-muted" x="380" y="232" textAnchor="middle">{note}</text>
    </VisualFigure>
  );
}

function KpiDashboard({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Occupancy", "ADR", "RevPAR", "RGI"] : ["Occupation", "ADR", "RevPAR", "RGI"];
  const values = ["70%", "120 €", "84 €", "105"];

  return (
    <VisualFigure kind="kpi-dashboard" lang={lang} title={lang === "en" ? "Read the core metrics together" : "Lire les indicateurs ensemble"} description={lang === "en" ? "Occupancy, ADR, RevPAR and RGI answer different questions and should be interpreted as one commercial picture." : "L’occupation, l’ADR, le RevPAR et le RGI répondent à des questions différentes et doivent être interprétés comme une seule lecture commerciale."}>
      <line className="visual-axis" x1="80" y1="215" x2="680" y2="215" />
      {[0, 1, 2, 3].map((index) => {
        const x = 125 + index * 165;
        const height = [118, 156, 93, 132][index];
        return <g key={labels[index]}><rect className="visual-bar" x={x} y={215 - height} width="74" height={height} rx="4" /><text className="visual-value" x={x + 37} y={195 - height} textAnchor="middle">{values[index]}</text><text className="visual-label" x={x + 37} y="246" textAnchor="middle">{labels[index]}</text></g>;
      })}
      <text className="visual-muted" x="80" y="54">{lang === "en" ? "A strong occupancy result can still hide weak value capture." : "Une forte occupation peut encore cacher une faible capture de valeur."}</text>
    </VisualFigure>
  );
}

function DemandCalendar({ lang }: { lang: Lang }) {
  const rowLabels = lang === "en" ? ["60 days", "30 days", "14 days", "7 days"] : ["60 jours", "30 jours", "14 jours", "7 jours"];
  const columns = lang === "en" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const values = [[0, 0, 1, 1, 2, 2, 1], [0, 1, 1, 2, 2, 3, 2], [1, 1, 2, 2, 3, 3, 2], [1, 2, 2, 3, 3, 3, 2]];
  const colors = ["#fbf7ef", "#ead5a7", "#c28d3d", "#09243a"];

  return (
    <VisualFigure kind="demand-calendar" lang={lang} title={lang === "en" ? "Demand calendar" : "Calendrier de la demande"} description={lang === "en" ? "Demand intensity changes by stay date and by booking horizon; the same weekday does not always have the same value." : "L’intensité de la demande change selon la date de séjour et l’horizon de réservation ; le même jour de semaine n’a pas toujours la même valeur."}>
      <text className="visual-muted" x="76" y="38">{lang === "en" ? "Booking horizon" : "Horizon de réservation"}</text>
      {columns.map((column, index) => <text className="visual-label" key={column} x={208 + index * 68} y="38" textAnchor="middle">{column}</text>)}
      {rowLabels.map((label, row) => <g key={label}><text className="visual-muted" x="76" y={86 + row * 43}>{label}</text>{values[row].map((value, column) => <rect key={`${label}-${column}`} x={177 + column * 68} y={64 + row * 43} width="61" height="28" rx="3" fill={colors[value]} />)}</g>)}
      <circle cx="180" cy="255" r="5" fill={colors[0]} /><text className="visual-muted" x="193" y="259">{lang === "en" ? "soft" : "faible"}</text><circle cx="265" cy="255" r="5" fill={colors[1]} /><text className="visual-muted" x="278" y="259">{lang === "en" ? "shoulder" : "intermédiaire"}</text><circle cx="390" cy="255" r="5" fill={colors[2]} /><text className="visual-muted" x="403" y="259">{lang === "en" ? "strong" : "forte"}</text><circle cx="485" cy="255" r="5" fill={colors[3]} /><text className="visual-muted" x="498" y="259">{lang === "en" ? "compression" : "compression"}</text>
    </VisualFigure>
  );
}

function RatePositioning({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Value", "Hotel", "Comp set A", "Comp set B"] : ["Valeur", "Hôtel", "Set comp. A", "Set comp. B"];
  return (
    <VisualFigure kind="rate-positioning" lang={lang} title={lang === "en" ? "Rate positioning is a market decision" : "Le positionnement tarifaire est une décision de marché"} description={lang === "en" ? "Price should be read with product value, availability and competitor context—not as an isolated number." : "Le prix doit être lu avec la valeur du produit, la disponibilité et le contexte concurrentiel — pas comme un chiffre isolé."}>
      <line className="visual-axis" x1="105" y1="220" x2="670" y2="220" /><text className="visual-muted" x="105" y="251">{lang === "en" ? "lower rate" : "tarif inférieur"}</text><text className="visual-muted" x="670" y="251" textAnchor="end">{lang === "en" ? "higher rate" : "tarif supérieur"}</text>
      {[260, 420, 535, 640].map((x, index) => <g key={labels[index]}><circle className={index === 1 ? "visual-node visual-node-accent" : "visual-node-light"} cx={x} cy={220} r="12" /><text className="visual-label" x={x} y={184} textAnchor="middle">{labels[index]}</text><text className="visual-muted" x={x} y={206} textAnchor="middle">{["€145", "€170", "€185", "€205"][index]}</text></g>)}
      <path className="visual-arrow" d="M245 143 H585" /><text className="visual-muted" x="415" y="132" textAnchor="middle">{lang === "en" ? "position against value and demand" : "positionner selon la valeur et la demande"}</text>
    </VisualFigure>
  );
}

function SegmentSourceFlow({ lang }: { lang: Lang }) {
  const labels = lang === "en"
    ? ["Market segment", "Booking source", "Channel", "Decision"]
    : ["Segment marché", "Source", "Canal", "Décision"];
  const values = lang === "en"
    ? ["Corporate", "Metasearch", "Direct website", "Protect / grow"]
    : ["Corporate", "Metasearch", "Site direct", "Protéger / développer"];
  const note = lang === "en"
    ? "Keep the fields separate so one booking can be read from every commercial angle."
    : "Garder les champs séparés permet de lire une réservation sous chaque angle commercial.";

  return (
    <VisualFigure kind="segment-source-flow" lang={lang} title={lang === "en" ? "One booking, four commercial views" : "Une réservation, quatre lectures commerciales"} description={note}>
      <path className="visual-connector" d="M112 130 H648" />
      {[0, 1, 2, 3].map((index) => {
        const x = 112 + index * 178;
        return <g key={labels[index]}><circle className={index === 3 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="130" r="26" /><text className="visual-node-number" x={x} y="136" textAnchor="middle">0{index + 1}</text><text className="visual-label" x={x} y="72" textAnchor="middle">{labels[index]}</text><rect className={index === 3 ? "visual-step visual-step-accent" : "visual-step"} x={x - 67} y="168" width="134" height="38" rx="4" /><text className="visual-label" x={x} y="192" textAnchor="middle">{values[index]}</text></g>;
      })}
      <text className="visual-muted" x="380" y="250" textAnchor="middle">{note}</text>
    </VisualFigure>
  );
}

function PricingLadder({ lang }: { lang: Lang }) {
  const stages = lang === "en" ? ["Base", "Shoulder", "Strong", "Compression", "Peak"] : ["Base", "Intermédiaire", "Forte", "Compression", "Pic"];
  const prices = [110, 135, 160, 190, 230];
  return (
    <VisualFigure kind="pricing-ladder" lang={lang} title={lang === "en" ? "Dynamic pricing ladder" : "Échelle de tarification dynamique"} description={lang === "en" ? "A rate ladder gives the hotel a controlled way to move price as demand, pickup and remaining inventory change." : "Une échelle tarifaire donne à l’hôtel un cadre contrôlé pour faire évoluer le prix selon la demande, le pickup et l’inventaire restant."}>
      {stages.map((stage, index) => { const x = 82 + index * 120; const y = 214 - index * 29; return <g key={stage}><rect className={index === 3 ? "visual-step visual-step-accent" : "visual-step"} x={x} y={y} width="112" height={38 + index * 0} rx="3" /><text className="visual-label" x={x + 56} y={y + 16} textAnchor="middle">{stage}</text><text className="visual-value" x={x + 56} y={y + 32} textAnchor="middle">€{prices[index]}</text></g>; })}
      <path className="visual-arrow" d="M96 88 C260 58 470 58 654 88" /><text className="visual-muted" x="375" y="48" textAnchor="middle">{lang === "en" ? "increase when the evidence supports it" : "augmenter lorsque les faits le justifient"}</text>
    </VisualFigure>
  );
}

function InventoryControls({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Arrival day", "Stay night", "Departure day"] : ["Jour d’arrivée", "Nuitée", "Jour de départ"];
  return (
    <VisualFigure kind="inventory-controls" lang={lang} title={lang === "en" ? "Inventory controls protect the right stay pattern" : "Les contrôles d’inventaire protègent le bon schéma de séjour"} description={lang === "en" ? "CTA protects an arrival date, CTD protects a departure date, and length-of-stay controls protect the complete pattern." : "Le CTA protège une date d’arrivée, le CTD protège une date de départ et les contrôles de durée protègent le schéma de séjour complet."}>
      <text className="visual-muted" x="380" y="34" textAnchor="middle">{lang === "en" ? "Example: a high-demand Saturday" : "Exemple : un samedi à forte demande"}</text>
      {[0, 1, 2].map((index) => <g key={labels[index]}><rect className={index === 1 ? "visual-day visual-day-accent" : "visual-day"} x={205 + index * 175} y="74" width="145" height="86" rx="4" /><text className="visual-label" x={277 + index * 175} y="107" textAnchor="middle">{labels[index]}</text><text className="visual-value" x={277 + index * 175} y="136" textAnchor="middle">{index === 1 ? "SAT" : index === 0 ? "FRI" : "SUN"}</text></g>)}
      <path className="visual-connector" d="M278 185 H630" /><text className="visual-label" x="330" y="214" textAnchor="middle">CTA</text><text className="visual-muted" x="330" y="233" textAnchor="middle">{lang === "en" ? "protect arrival" : "protéger l’arrivée"}</text><text className="visual-label" x="505" y="214" textAnchor="middle">CTD</text><text className="visual-muted" x="505" y="233" textAnchor="middle">{lang === "en" ? "protect departure" : "protéger le départ"}</text>
    </VisualFigure>
  );
}

function CtaControl({ lang }: { lang: Lang }) {
  const dates = lang === "en" ? ["FRI", "SAT", "SUN", "MON"] : ["VEN", "SAM", "DIM", "LUN"];
  return (
    <VisualFigure kind="cta-control" lang={lang} title={lang === "en" ? "CTA closes new arrivals on one date" : "Le CTA ferme les nouvelles arrivees sur une date"} description={lang === "en" ? "Closed to Arrival blocks a new check-in on the control date while allowing an existing stay to continue through it." : "Closed to Arrival bloque une nouvelle arrivee a la date controlee tout en permettant a un sejour existant de la traverser."}>
      <text className="visual-muted" x="380" y="32" textAnchor="middle">{lang === "en" ? "Arrival control for a high-demand Saturday" : "Controle des arrivees pour un samedi a forte demande"}</text>
      {dates.map((date, index) => {
        const x = 93 + index * 190;
        const active = index === 1;
        return <g key={date}><rect className={active ? "visual-day visual-day-accent" : "visual-day"} x={x} y="72" width="138" height="76" rx="4" /><text className="visual-label" x={x + 69} y="101" textAnchor="middle">{date}</text><text className="visual-value" x={x + 69} y="128" textAnchor="middle">{active ? "CTA" : lang === "en" ? "OPEN" : "OUVERT"}</text></g>;
      })}
      <path className="visual-connector" d="M162 183 H598" /><path className="visual-arrow" d="M548 183 H640" /><text className="visual-label" x="380" y="213" textAnchor="middle">{lang === "en" ? "Existing stays may continue" : "Les sejours existants peuvent continuer"}</text><text className="visual-muted" x="380" y="238" textAnchor="middle">{lang === "en" ? "Only new arrivals on SAT are blocked" : "Seules les nouvelles arrivees du SAM sont bloquees"}</text>
    </VisualFigure>
  );
}

function CtdControl({ lang }: { lang: Lang }) {
  const dates = lang === "en" ? ["FRI", "SAT", "SUN", "MON"] : ["VEN", "SAM", "DIM", "LUN"];
  return (
    <VisualFigure kind="ctd-control" lang={lang} title={lang === "en" ? "CTD protects the departure date" : "Le CTD protege la date de depart"} description={lang === "en" ? "Closed to Departure blocks a new checkout on the control date while allowing the reservation to arrive and stay beyond it." : "Closed to Departure bloque un nouveau depart a la date controlee tout en permettant une arrivee et un sejour au-dela de cette date."}>
      <text className="visual-muted" x="380" y="32" textAnchor="middle">{lang === "en" ? "Departure control for a high-demand Sunday" : "Controle des departs pour un dimanche a forte demande"}</text>
      {dates.map((date, index) => {
        const x = 93 + index * 190;
        const active = index === 2;
        return <g key={date}><rect className={active ? "visual-day visual-day-accent" : "visual-day"} x={x} y="72" width="138" height="76" rx="4" /><text className="visual-label" x={x + 69} y="101" textAnchor="middle">{date}</text><text className="visual-value" x={x + 69} y="128" textAnchor="middle">{active ? "CTD" : lang === "en" ? "OPEN" : "OUVERT"}</text></g>;
      })}
      <path className="visual-connector" d="M162 183 H598" /><path className="visual-arrow" d="M162 183 H72" /><text className="visual-label" x="380" y="213" textAnchor="middle">{lang === "en" ? "New departures on SUN are blocked" : "Les nouveaux departs du DIM sont bloques"}</text><text className="visual-muted" x="380" y="238" textAnchor="middle">{lang === "en" ? "Arrival and stay-through options remain available" : "Les options d arrivee et de prolongation restent ouvertes"}</text>
    </VisualFigure>
  );
}

function LosControls({ lang }: { lang: Lang }) {
  const nights = lang === "en" ? ["FRI", "SAT", "SUN", "MON", "TUE"] : ["VEN", "SAM", "DIM", "LUN", "MAR"];
  return (
    <VisualFigure kind="los-controls" lang={lang} title={lang === "en" ? "Length-of-stay controls shape the booking pattern" : "Les controles de duree structurent le sejour"} description={lang === "en" ? "MLOS, MinLOS and MaxLOS are different controls. Choose the one that protects the target pattern without blocking more demand than necessary." : "MLOS, MinLOS et MaxLOS sont des controles differents. Choisir celui qui protege le schema cible sans bloquer plus de demande que necessaire."}>
      <text className="visual-muted" x="380" y="31" textAnchor="middle">{lang === "en" ? "Example: minimum stay of 3 nights across compression" : "Exemple : sejour minimum de 3 nuits en compression"}</text>
      {nights.map((night, index) => { const x = 80 + index * 150; const active = index > 0 && index < 4; return <g key={night}><rect className={active ? "visual-day visual-day-accent" : "visual-day"} x={x} y="72" width="112" height="70" rx="4" /><text className="visual-label" x={x + 56} y="101" textAnchor="middle">{night}</text><text className="visual-value" x={x + 56} y="126" textAnchor="middle">{active ? "STAY" : "ALT"}</text></g>; })}
      <path className="visual-connector" d="M136 178 H672" /><text className="visual-label" x="150" y="209">MLOS / MinLOS</text><text className="visual-muted" x="150" y="234">{lang === "en" ? "require or protect a minimum pattern" : "imposer ou proteger un schema minimum"}</text><text className="visual-label" x="595" y="209" textAnchor="end">MaxLOS</text><text className="visual-muted" x="595" y="234" textAnchor="end">{lang === "en" ? "cap the maximum stay" : "plafonner la duree maximale"}</text>
    </VisualFigure>
  );
}

function TotalRevenue({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Rooms", "Meetings", "F&B", "Costs", "Net contribution"] : ["Chambres", "Reunions", "F&B", "Couts", "Contribution nette"];
  return (
    <VisualFigure kind="total-revenue" lang={lang} title={lang === "en" ? "Group evaluation starts with total contribution" : "L evaluation d un groupe commence par la contribution totale"} description={lang === "en" ? "Compare room revenue, ancillary contribution, operational costs and displacement before accepting a group." : "Comparer le revenu chambres, les revenus annexes, les couts operationnels et le displacement avant d accepter un groupe."}>
      <line className="visual-axis" x1="78" y1="224" x2="682" y2="224" />
      {[112, 238, 364, 490, 616].map((x, index) => { const heights = [132, 72, 88, 64, 158]; return <g key={labels[index]}><rect className={index === 4 ? "visual-bar visual-bar-accent" : index === 3 ? "visual-bar visual-bar-muted" : "visual-bar"} x={x - 36} y={224 - heights[index]} width="72" height={heights[index]} rx="3" /><text className="visual-value" x={x} y={210 - heights[index]} textAnchor="middle">{index === 4 ? "NET" : index === 3 ? "-" : "+"}</text><text className="visual-label" x={x} y="252" textAnchor="middle">{labels[index]}</text></g>; })}
      <text className="visual-muted" x="380" y="40" textAnchor="middle">{lang === "en" ? "Room rate is only one part of the decision" : "Le tarif chambre n est qu une partie de la decision"}</text>
    </VisualFigure>
  );
}

function GroupConditions({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Block", "Cutoff", "Guarantee", "Review"] : ["Bloc", "Cutoff", "Garantie", "Revue"];
  return (
    <VisualFigure kind="group-conditions" lang={lang} title={lang === "en" ? "Group terms protect future flexibility" : "Les conditions groupe protegent la flexibilite future"} description={lang === "en" ? "A group offer should define the block, release date, guarantee and review trigger before the hotel gives away scarce inventory." : "Une offre groupe doit definir le bloc, la date de release, la garantie et le point de revue avant de ceder un inventaire rare."}>
      <path className="visual-connector" d="M105 135 H655" />
      {labels.map((label, index) => { const x = 105 + index * 183; return <g key={label}><circle className={index === 3 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="135" r="28" /><text className="visual-node-number" x={x} y="141" textAnchor="middle">0{index + 1}</text><text className="visual-label" x={x} y="79" textAnchor="middle">{label}</text><text className="visual-muted" x={x} y="190" textAnchor="middle">{["size", "date", "risk", "action"][index]}</text></g>; })}
      <text className="visual-muted" x="380" y="242" textAnchor="middle">{lang === "en" ? "Better terms can be more valuable than a higher headline rate." : "De meilleures conditions peuvent valoir plus qu un tarif affiche superieur."}</text>
    </VisualFigure>
  );
}

function OverbookingTree({ lang }: { lang: Lang }) {
  const text = lang === "en" ? { q: "Is expected demand above sellable inventory?", yes: "Yes: set a controlled limit", no: "No: keep inventory open", protect: "Protect service with walk plan, room types and recovery budget" } : { q: "La demande attendue dépasse-t-elle l’inventaire vendable ?", yes: "Oui : fixer une limite contrôlée", no: "Non : garder l’inventaire ouvert", protect: "Protéger le service avec un plan de relogement, les types de chambres et un budget de récupération" };
  return (
    <VisualFigure kind="overbooking-tree" lang={lang} title={lang === "en" ? "Overbooking is a controlled risk decision" : "Le surbooking est une décision de risque contrôlée"} description={lang === "en" ? "The decision combines expected cancellations, no-shows, room availability and the cost of service recovery." : "La décision combine les annulations attendues, les no-shows, la disponibilité des chambres et le coût de récupération du service."}>
      <rect className="visual-decision" x="230" y="36" width="300" height="54" rx="4" /><text className="visual-label" x="380" y="59" textAnchor="middle">{text.q}</text><text className="visual-muted" x="380" y="77" textAnchor="middle">{lang === "en" ? "Use evidence, not a fixed percentage" : "Utiliser les faits, pas un pourcentage fixe"}</text>
      <path className="visual-connector" d="M305 90 V132 M455 90 V132" /><text className="visual-label" x="305" y="119" textAnchor="middle">{lang === "en" ? "No" : "Non"}</text><text className="visual-label" x="455" y="119" textAnchor="middle">{lang === "en" ? "Yes" : "Oui"}</text>
      <rect className="visual-step" x="170" y="136" width="270" height="48" rx="4" /><rect className="visual-step visual-step-accent" x="455" y="136" width="270" height="48" rx="4" /><text className="visual-label" x="305" y="165" textAnchor="middle">{text.no}</text><text className="visual-label" x="590" y="157" textAnchor="middle">{text.yes}</text><text className="visual-muted" x="590" y="174" textAnchor="middle">{lang === "en" ? "then validate recovery" : "puis valider la récupération"}</text>
      <path className="visual-connector" d="M590 184 V210" /><text className="visual-muted" x="590" y="237" textAnchor="middle">{text.protect}</text>
    </VisualFigure>
  );
}

function Displacement({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Transient", "Group net", "Opportunity cost"] : ["Transient", "Groupe net", "Coût d’opportunité"];
  return (
    <VisualFigure kind="displacement" lang={lang} title={lang === "en" ? "Displacement compares contribution, not only rate" : "Le displacement compare la contribution, pas seulement le tarif"} description={lang === "en" ? "A group decision should compare the net group contribution with the transient revenue and contribution likely to be displaced." : "Une décision groupe doit comparer la contribution nette du groupe avec le revenu et la contribution transient susceptibles d’être déplacés."}>
      <line className="visual-axis" x1="112" y1="218" x2="680" y2="218" /><line className="visual-grid-line" x1="112" y1="158" x2="680" y2="158" /><line className="visual-grid-line" x1="112" y1="98" x2="680" y2="98" /><text className="visual-muted" x="80" y="222">0</text><text className="visual-muted" x="55" y="162">€4k</text><text className="visual-muted" x="55" y="102">€8k</text>
      <rect className="visual-bar" x="180" y="88" width="92" height="130" rx="3" /><rect className="visual-bar visual-bar-accent" x="345" y="130" width="92" height="88" rx="3" /><rect className="visual-bar visual-bar-muted" x="510" y="160" width="92" height="58" rx="3" /><text className="visual-value" x="226" y="78" textAnchor="middle">€8.6k</text><text className="visual-value" x="391" y="120" textAnchor="middle">€5.9k</text><text className="visual-value" x="556" y="150" textAnchor="middle">€3.8k</text>{labels.map((label, index) => <text className="visual-label" key={label} x={226 + index * 165} y="247" textAnchor="middle">{label}</text>)}
    </VisualFigure>
  );
}

function BookingCurve({ lang }: { lang: Lang }) {
  return (
    <VisualFigure kind="booking-curve" lang={lang} title={lang === "en" ? "Booking curves show pace and pickup" : "Les courbes de réservation montrent le rythme et le pickup"} description={lang === "en" ? "Compare on-the-books rooms at the same days-out point to see whether demand is building faster or slower than the reference." : "Comparez les chambres déjà réservées au même nombre de jours avant l’arrivée pour voir si la demande progresse plus vite ou plus lentement que la référence."}>
      <line className="visual-axis" x1="95" y1="222" x2="680" y2="222" /><line className="visual-axis" x1="95" y1="222" x2="95" y2="52" /><polyline className="visual-curve visual-curve-muted" points="95,205 190,195 285,174 380,145 475,105 570,78 680,62" /><polyline className="visual-curve visual-curve-accent" points="95,207 190,190 285,160 380,122 475,84 570,62 680,52" /><polyline className="visual-curve visual-curve-gold" points="95,212 190,203 285,188 380,160 475,124 570,98 680,85" /><text className="visual-muted" x="95" y="248">60 {lang === "en" ? "days out" : "jours avant"}</text><text className="visual-muted" x="680" y="248" textAnchor="end">0</text><text className="visual-muted" x="95" y="40">{lang === "en" ? "Rooms booked" : "Chambres réservées"}</text><line className="visual-legend-line visual-curve-accent" x1="470" y1="32" x2="500" y2="32" /><text className="visual-muted" x="508" y="36">{lang === "en" ? "Current pace" : "Rythme actuel"}</text><line className="visual-legend-line visual-curve-gold" x1="470" y1="54" x2="500" y2="54" /><text className="visual-muted" x="508" y="58">{lang === "en" ? "Last year" : "Année précédente"}</text>
    </VisualFigure>
  );
}

function ForecastDashboard({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["OTB", "Pickup", "Forecast"] : ["OTB", "Pickup", "Prévision"];
  return (
    <VisualFigure kind="forecast-dashboard" lang={lang} title={lang === "en" ? "A forecast combines three views" : "Une prévision combine trois lectures"} description={lang === "en" ? "OTB shows what is already booked, pickup shows the recent flow, and the forecast adds a reasoned view of what is still likely to happen." : "L’OTB montre ce qui est déjà réservé, le pickup montre le flux récent et la prévision ajoute une lecture raisonnée de ce qui peut encore se produire."}>
      <line className="visual-connector" x1="180" y1="135" x2="580" y2="135" />
      {[0, 1, 2].map((index) => { const x = 180 + index * 200; return <g key={labels[index]}><circle className={index === 2 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="135" r="39" /><text className="visual-node-number" x={x} y="142" textAnchor="middle">{index === 0 ? "01" : index === 1 ? "+" : "="}</text><text className="visual-label" x={x} y="203" textAnchor="middle">{labels[index]}</text></g>; })}
      <text className="visual-muted" x="380" y="69" textAnchor="middle">{lang === "en" ? "Use the same stay-date and segment definitions in every view." : "Utiliser les mêmes définitions de date de séjour et de segment dans chaque lecture."}</text>
    </VisualFigure>
  );
}

function ForecastTimeline({ lang }: { lang: Lang }) {
  const horizons = lang === "en" ? ["0-7 days", "8-42 days", "43-90 days", "91-365 days"] : ["0-7 jours", "8-42 jours", "43-90 jours", "91-365 jours"];
  const stages = lang === "en" ? ["Operational", "Short term", "Medium term", "Strategic"] : ["Opérationnel", "Court terme", "Moyen terme", "Stratégique"];
  const methods = lang === "en" ? ["OTB + pickup", "Rolling + segment", "Curve + scenarios", "History + budget"] : ["OTB + pickup", "Glissante + segment", "Courbe + scénarios", "Historique + budget"];

  return (
    <VisualFigure kind="forecast-timeline" lang={lang} title={lang === "en" ? "Match the method to the horizon" : "Adapter la méthode à l’horizon"} description={lang === "en" ? "The closer the stay date, the more the forecast relies on OTB and actual pickup. Longer horizons require history, market assumptions and scenarios." : "Plus la date de séjour est proche, plus la prévision s’appuie sur l’OTB et le pickup réel. Les horizons longs nécessitent historique, hypothèses marché et scénarios."}>
      <line className="visual-connector" x1="84" y1="145" x2="676" y2="145" />
      {[0, 1, 2, 3].map((index) => {
        const x = 88 + index * 196;
        return <g key={horizons[index]}><circle className={index === 1 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="145" r="24" /><text className="visual-node-number" x={x} y="151" textAnchor="middle">0{index + 1}</text><text className="visual-label" x={x} y="66" textAnchor="middle">{stages[index]}</text><text className="visual-value" x={x} y="96" textAnchor="middle">{horizons[index]}</text><rect className={index === 1 ? "visual-step visual-step-accent" : "visual-step"} x={x - 70} y="178" width="140" height="37" rx="4" /><text className="visual-label" x={x} y="201" textAnchor="middle">{methods[index]}</text></g>;
      })}
      <text className="visual-muted" x="380" y="252" textAnchor="middle">{lang === "en" ? "Use the shortest reliable horizon and refresh as new bookings arrive." : "Utiliser l’horizon fiable le plus court et actualiser à l’arrivée de nouvelles réservations."}</text>
    </VisualFigure>
  );
}

function ClusterCycle({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Shared data", "Local decision", "Cluster view", "Action"] : ["Données partagées", "Décision locale", "Vue cluster", "Action"];
  return (
    <VisualFigure kind="cluster-cycle" lang={lang} title={lang === "en" ? "Cluster revenue management creates leverage" : "La gestion des revenus en cluster crée un effet de levier"} description={lang === "en" ? "The cluster standardizes definitions and tools while preserving property-level decisions that reflect each market." : "Le cluster harmonise les définitions et les outils tout en préservant les décisions locales adaptées à chaque marché."}>
      <path className="visual-connector" d="M145 132 H615" />
      {[0, 1, 2, 3].map((index) => { const x = 145 + index * 157; return <g key={labels[index]}><circle className={index === 2 ? "visual-node visual-node-accent" : "visual-node"} cx={x} cy="132" r="29" /><text className="visual-node-number" x={x} y="138" textAnchor="middle">{index + 1}</text><text className="visual-label" x={x} y="190" textAnchor="middle">{labels[index]}</text></g>; })}
      <path className="visual-arrow" d="M600 88 C680 48 680 215 600 174" />
    </VisualFigure>
  );
}

export function RevenueManagementVisual({ kind, lang }: VisualFigureProps) {
  switch (kind) {
    case "course-cycle":
      return <CourseCycle lang={lang} />;
    case "kpi-dashboard":
      return <KpiDashboard lang={lang} />;
    case "demand-calendar":
      return <DemandCalendar lang={lang} />;
    case "rate-positioning":
      return <RatePositioning lang={lang} />;
    case "pricing-ladder":
      return <PricingLadder lang={lang} />;
    case "inventory-controls":
      return <InventoryControls lang={lang} />;
    case "cta-control":
      return <CtaControl lang={lang} />;
    case "ctd-control":
      return <CtdControl lang={lang} />;
    case "los-controls":
      return <LosControls lang={lang} />;
    case "overbooking-tree":
      return <OverbookingTree lang={lang} />;
    case "displacement":
      return <Displacement lang={lang} />;
    case "total-revenue":
      return <TotalRevenue lang={lang} />;
    case "group-conditions":
      return <GroupConditions lang={lang} />;
    case "booking-curve":
      return <BookingCurve lang={lang} />;
    case "forecast-timeline":
      return <ForecastTimeline lang={lang} />;
    case "forecast-dashboard":
      return <ForecastDashboard lang={lang} />;
    case "cluster-cycle":
      return <ClusterCycle lang={lang} />;
    case "segment-source-flow":
      return <SegmentSourceFlow lang={lang} />;
  }
}
