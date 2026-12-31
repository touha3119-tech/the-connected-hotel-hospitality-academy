import type { Lang } from "../lib/locale";
import { visualLayoutForKind, visualModeLabel, visualModeSubline, type VisualLayout } from "./visual-diversity";

export type ForecastVisualKind =
  | "forecast-purpose"
  | "forecast-calendar"
  | "booking-curve"
  | "pickup-flow"
  | "forecast-waterfall"
  | "forecast-methods"
  | "segment-mix"
  | "scenario-range"
  | "revenue-bridge"
  | "accuracy-bias"
  | "excel-workbook"
  | "unconstrained-demand"
  | "compression-calendar"
  | "rolling-forecast"
  | "human-review";

type Props = { kind: ForecastVisualKind; lang: Lang };

function Figure({ kind, lang, layout, title, description, children }: Props & { layout?: VisualLayout; title: string; description: string; children: React.ReactNode }) {
  const visualLayout = layout ?? visualLayoutForKind(kind);
  return <figure className={`lesson-visual forecast-visual forecast-visual-${kind} lesson-visual-layout-${visualLayout}`} aria-label={`${title}. ${description}`}>
    <div className="lesson-visual-mode" aria-hidden="true"><span>{visualModeLabel(lang, visualLayout)}</span><i /><small>{visualModeSubline(lang, visualLayout)}</small></div>
    <div className="forecast-visual-art">{children}</div>
    <figcaption><span className="lesson-visual-kicker">{lang === "en" ? "Visual guide" : "Guide visuel"}</span><span className="lesson-visual-title">{title}</span><span className="lesson-visual-caption">{description}</span></figcaption>
  </figure>;
}

function ForecastPurpose({ lang }: Props) {
  const labels = lang === "en" ? ["Evidence", "Method", "Range", "Decision"] : ["Preuves", "Methode", "Plage", "Decision"];
  return <Figure kind="forecast-purpose" lang={lang} title={lang === "en" ? "A forecast is a decision instrument" : "Une prevision est un outil de decision"} description={lang === "en" ? "The number becomes useful when its evidence, method, uncertainty and action are visible." : "Le chiffre devient utile quand preuves, methode, incertitude et action sont visibles."}>
    <div className="forecast-step-row">{labels.map((label, index) => <div className={index === 3 ? "forecast-step accent" : "forecast-step"} key={label}><span>0{index + 1}</span><strong>{label}</strong><small>{index === 0 ? "OTB / pickup" : index === 1 ? "curve / segment" : index === 2 ? "base / risk" : "owner / date"}</small></div>)}</div>
  </Figure>;
}

function ForecastCalendar({ lang }: Props) {
  const days = lang === "en" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const values = [1, 1, 2, 2, 3, 4, 2];
  return <Figure kind="forecast-calendar" lang={lang} title={lang === "en" ? "The stay-date calendar explains demand" : "Le calendrier explique la demande"} description={lang === "en" ? "Weekday, event and operating context help the analyst choose comparable dates." : "Jour, evenement et contexte operationnel aident a choisir les dates comparables."}>
    <div className="forecast-calendar-head">{days.map((day) => <span key={day}>{day}</span>)}</div><div className="forecast-calendar-grid">{values.map((value, index) => <div className={`forecast-calendar-cell level-${value}`} key={days[index]}><strong>{days[index]}</strong><span>{value === 4 ? (lang === "en" ? "Event" : "Evenement") : value === 3 ? (lang === "en" ? "Strong" : "Forte") : value === 2 ? (lang === "en" ? "Shoulder" : "Intermediaire") : (lang === "en" ? "Need" : "Besoin")}</span></div>)}</div>
  </Figure>;
}

function BookingCurve({ lang }: Props) {
  const labels = lang === "en" ? ["J-60", "J-30", "J-14", "J-7", "Stay"] : ["J-60", "J-30", "J-14", "J-7", "Sejour"];
  const heights = [28, 45, 62, 76, 94];
  return <Figure kind="booking-curve" lang={lang} title={lang === "en" ? "Booking curve and days out" : "Courbe de reservation et jours avant arrivee"} description={lang === "en" ? "Compare current OTB with the reference position at the same days-out point." : "Comparer OTB actuel et position historique au meme nombre de jours avant arrivee."}>
    <div className="forecast-chart"><div className="forecast-chart-line">{heights.map((height, index) => <span className={index === 2 ? "forecast-chart-dot accent" : "forecast-chart-dot"} style={{ bottom: `${height}%` }} key={labels[index]} />)}</div><div className="forecast-chart-labels">{labels.map((label) => <span key={label}>{label}</span>)}</div></div><div className="forecast-legend"><span className="forecast-legend-current" />{lang === "en" ? "Current curve" : "Courbe actuelle"}<span className="forecast-legend-reference" />{lang === "en" ? "Reference" : "Reference"}</div>
  </Figure>;
}

function PickupFlow({ lang }: Props) {
  const labels = lang === "en" ? ["Prior OTB", "New bookings", "Cancellations", "Current OTB"] : ["OTB precedent", "Nouvelles", "Annulations", "OTB actuel"];
  const values = [74, "+13", "-5", "82"];
  return <Figure kind="pickup-flow" lang={lang} title={lang === "en" ? "Pickup is a flow, not a total" : "Le pickup est un flux, pas un total"} description={lang === "en" ? "The movement is explained by what arrived and what washed between snapshots." : "Le mouvement s'explique par nouvelles reservations et wash entre snapshots."}>
    <div className="forecast-flow-row">{labels.map((label, index) => <div className={index === 3 ? "forecast-flow-card accent" : "forecast-flow-card"} key={label}><small>{label}</small><strong>{values[index]}</strong></div>)}</div>
  </Figure>;
}

function ForecastWaterfall({ lang }: Props) {
  const labels = lang === "en" ? ["OTB", "Pickup", "Cancel", "No-show", "Forecast"] : ["OTB", "Pickup", "Annul.", "No-show", "Prevision"];
  const values = [120, 35, -6, -2, 147];
  return <Figure kind="forecast-waterfall" lang={lang} title={lang === "en" ? "From OTB to rooms forecast" : "De l'OTB a la prevision chambres"} description={lang === "en" ? "A bridge makes every forecast adjustment visible and auditable." : "Un pont rend chaque ajustement visible et auditable."}>
    <div className="forecast-waterfall">{values.map((value, index) => <div className="forecast-waterfall-column" key={labels[index]}><div className={index === 4 ? "forecast-waterfall-bar final" : value < 0 ? "forecast-waterfall-bar negative" : "forecast-waterfall-bar"} style={{ height: `${Math.max(16, Math.abs(value) / 1.6)}px` }}><span>{value > 0 ? `+${value}` : value}</span></div><small>{labels[index]}</small></div>)}</div>
  </Figure>;
}

function ForecastMethods({ lang }: Props) {
  const labels = lang === "en" ? ["OTB + pickup", "Curve", "Weighted", "Scenario"] : ["OTB + pickup", "Courbe", "Ponderee", "Scenario"];
  return <Figure kind="forecast-methods" lang={lang} title={lang === "en" ? "Match the method to the horizon" : "Adapter la methode a l'horizon"} description={lang === "en" ? "Close dates rely on observed flow; longer horizons need history, mix and scenarios." : "Dates proches utilisent flux observe ; horizons longs exigent historique, mix et scenarios."}>
    <div className="forecast-method-grid">{labels.map((label, index) => <div className={index === 0 ? "forecast-method-card accent" : "forecast-method-card"} key={label}><span>{index === 0 ? "J-1" : index === 1 ? "J-30" : index === 2 ? "M+1" : "90d"}</span><strong>{label}</strong><small>{lang === "en" ? ["operational", "stable history", "recent weight", "risk range"][index] : ["operationnel", "historique", "poids recent", "plage risque"][index]}</small></div>)}</div>
  </Figure>;
}

function SegmentMix({ lang }: Props) {
  const labels = lang === "en" ? ["Corporate", "Direct leisure", "OTA", "Group", "Wholesale"] : ["Corporate", "Loisir direct", "OTA", "Groupe", "Wholesale"];
  const widths = [30, 22, 18, 16, 14];
  return <Figure kind="segment-mix" lang={lang} title={lang === "en" ? "Total rooms hide the mix" : "Le total chambres cache le mix"} description={lang === "en" ? "Forecast the source and value of rooms, not only the total volume." : "Prevoir origine et valeur des chambres, pas seulement volume total."}>
    <div className="forecast-mix-bar">{widths.map((width, index) => <span className={`mix-${index}`} style={{ width: `${width}%` }} key={labels[index]} />)}</div><div className="forecast-mix-legend">{labels.map((label, index) => <span key={label}><i className={`mix-${index}`} />{label}</span>)}</div>
  </Figure>;
}

function ScenarioRange({ lang }: Props) {
  return <Figure kind="scenario-range" lang={lang} title={lang === "en" ? "Publish a range when uncertainty matters" : "Publier une plage quand l'incertitude compte"} description={lang === "en" ? "Base, downside and upside cases show what could move the decision." : "Cas base, baisse et hausse montrent ce qui peut faire bouger la decision."}>
    <div className="forecast-range"><span className="range-low">140</span><div className="range-track"><i /><b /></div><span className="range-base">145 base</span><span className="range-high">151</span></div><div className="forecast-range-labels"><span>{lang === "en" ? "Downside" : "Baisse"}</span><span>{lang === "en" ? "Most likely" : "Probable"}</span><span>{lang === "en" ? "Upside" : "Hausse"}</span></div>
  </Figure>;
}

function RevenueBridge({ lang }: Props) {
  const labels = lang === "en" ? ["Rooms", "ADR", "Mix", "Revenue"] : ["Chambres", "ADR", "Mix", "Revenu"];
  const heights = [68, 42, 54, 80];
  return <Figure kind="revenue-bridge" lang={lang} title={lang === "en" ? "Revenue is a volume, rate and mix story" : "Le revenu est une histoire de volume, prix et mix"} description={lang === "en" ? "A bridge explains why the revenue forecast moved." : "Un pont explique pourquoi la prevision revenu a bouge."}>
    <div className="forecast-bridge">{heights.map((height, index) => <div key={labels[index]}><strong style={{ height: `${height}px` }} /> <small>{labels[index]}</small></div>)}</div>
  </Figure>;
}

function AccuracyBias({ lang }: Props) {
  const labels = lang === "en" ? ["Actual", "Forecast", "Error", "Bias"] : ["Reel", "Prevision", "Erreur", "Biais"];
  return <Figure kind="accuracy-bias" lang={lang} title={lang === "en" ? "Accuracy is a learning loop" : "L'exactitude est une boucle d'apprentissage"} description={lang === "en" ? "Measure direction and magnitude, then change the right input or method." : "Mesurer direction et grandeur puis corriger le bon input ou la bonne methode."}>
    <div className="forecast-score-row">{labels.map((label, index) => <div className={index === 3 ? "forecast-score-card accent" : "forecast-score-card"} key={label}><small>{label}</small><strong>{["76%", "80%", "-4 pts", "+5%"][index]}</strong></div>)}</div>
  </Figure>;
}

function ExcelWorkbook({ lang }: Props) {
  const labels = lang === "en" ? ["Inputs", "Calculations", "Management pack"] : ["Inputs", "Calculs", "Pack direction"];
  return <Figure kind="excel-workbook" lang={lang} title={lang === "en" ? "A workbook should show its logic" : "Un fichier doit montrer sa logique"} description={lang === "en" ? "Separate inputs, calculation layers and decision output." : "Separar inputs, couches calcul et sortie decision."}>
    <div className="forecast-workbook"><div className="forecast-sheet-tabs">{labels.map((label, index) => <span className={index === 1 ? "active" : ""} key={label}>{label}</span>)}</div><div className="forecast-sheet-grid">{Array.from({ length: 15 }, (_, index) => <i className={index % 5 === 0 ? "header" : index % 3 === 0 ? "gold" : ""} key={index} />)}</div></div>
  </Figure>;
}

function UnconstrainedDemand({ lang }: Props) {
  const labels = lang === "en" ? ["Accepted", "Waitlist", "Denied", "Search signal"] : ["Acceptee", "Waitlist", "Refusee", "Signal recherche"];
  return <Figure kind="unconstrained-demand" lang={lang} title={lang === "en" ? "Accepted demand is only the visible layer" : "La demande acceptee n'est que la couche visible"} description={lang === "en" ? "Reconstruct lost demand with evidence and confidence boundaries." : "Reconstituer demande perdue avec preuves et limites de confiance."}>
    <div className="forecast-funnel">{labels.map((label, index) => <div className={`funnel-${index}`} key={label}><strong>{label}</strong><small>{index === 0 ? "200" : index === 1 ? "+12" : index === 2 ? "+8" : "+?"}</small></div>)}</div>
  </Figure>;
}

function CompressionCalendar({ lang }: Props) {
  const labels = lang === "en" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  return <Figure kind="compression-calendar" lang={lang} title={lang === "en" ? "Compression changes the decision calendar" : "La compression change le calendrier decisionnel"} description={lang === "en" ? "Event pressure, pickup and remaining inventory guide controls by date." : "Pression evenement, pickup et inventaire restant guident les controles par date."}>
    <div className="forecast-compression-grid">{labels.map((label, index) => <div className={index > 3 ? "hot" : index === 3 ? "warm" : ""} key={label}><strong>{label}</strong><span>{index > 3 ? "CTA / LOS" : index === 3 ? "Review" : "Open"}</span></div>)}</div>
  </Figure>;
}

function RollingForecast({ lang }: Props) {
  const labels = lang === "en" ? ["Version 01", "Actuals", "Version 02", "Action"] : ["Version 01", "Reel", "Version 02", "Action"];
  return <Figure kind="rolling-forecast" lang={lang} title={lang === "en" ? "Rolling forecasts create memory" : "Les previsions glissantes creent une memoire"} description={lang === "en" ? "Archive the prior view, explain movement and carry forward the next decision." : "Archiver vue precedente, expliquer mouvement et porter la decision suivante."}>
    <div className="forecast-roll-row">{labels.map((label, index) => <div className={index === 3 ? "forecast-roll-step accent" : "forecast-roll-step"} key={label}><span>{index + 1}</span><strong>{label}</strong></div>)}</div>
  </Figure>;
}

function HumanReview({ lang }: Props) {
  return <Figure kind="human-review" lang={lang} title={lang === "en" ? "Automation supports judgement; it does not replace ownership" : "L'automatisation soutient le jugement sans remplacer le responsable"} description={lang === "en" ? "Automate repeatable calculations and keep context-heavy decisions human." : "Automatiser calculs repetitifs et garder decisions contextuelles humaines."}>
    <div className="forecast-review-columns"><div><strong>{lang === "en" ? "Automate" : "Automatiser"}</strong><span>{lang === "en" ? "Extract, reconcile, alert, calculate" : "Extraire, rapprocher, alerter, calculer"}</span></div><div className="accent"><strong>{lang === "en" ? "Review" : "Revoir"}</strong><span>{lang === "en" ? "Events, risk, mix, action" : "Evenements, risque, mix, action"}</span></div></div>
  </Figure>;
}

export function ForecastVisual({ kind, lang }: Props) {
  switch (kind) {
    case "forecast-purpose": return <ForecastPurpose kind={kind} lang={lang} />;
    case "forecast-calendar": return <ForecastCalendar kind={kind} lang={lang} />;
    case "booking-curve": return <BookingCurve kind={kind} lang={lang} />;
    case "pickup-flow": return <PickupFlow kind={kind} lang={lang} />;
    case "forecast-waterfall": return <ForecastWaterfall kind={kind} lang={lang} />;
    case "forecast-methods": return <ForecastMethods kind={kind} lang={lang} />;
    case "segment-mix": return <SegmentMix kind={kind} lang={lang} />;
    case "scenario-range": return <ScenarioRange kind={kind} lang={lang} />;
    case "revenue-bridge": return <RevenueBridge kind={kind} lang={lang} />;
    case "accuracy-bias": return <AccuracyBias kind={kind} lang={lang} />;
    case "excel-workbook": return <ExcelWorkbook kind={kind} lang={lang} />;
    case "unconstrained-demand": return <UnconstrainedDemand kind={kind} lang={lang} />;
    case "compression-calendar": return <CompressionCalendar kind={kind} lang={lang} />;
    case "rolling-forecast": return <RollingForecast kind={kind} lang={lang} />;
    case "human-review": return <HumanReview kind={kind} lang={lang} />;
  }
}
