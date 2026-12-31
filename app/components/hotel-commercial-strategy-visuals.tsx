import type { ReactNode } from "react";
import type { Lang } from "../lib/locale";
import { visualLayoutForKind, visualModeLabel, visualModeSubline, type VisualLayout } from "./visual-diversity";

export type CommercialVisualKind =
  | "strategy-wheel" | "profit-balance" | "operating-rhythm" | "ecosystem-map" | "stakeholder-lens" | "definition-stack"
  | "positioning-map" | "customer-job" | "competitor-grid" | "objective-tree" | "kpi-chain" | "priority-matrix"
  | "segment-portfolio" | "market-map" | "concentration-gauge" | "channel-balance" | "distribution-calendar" | "governance-loop"
  | "price-ladder" | "package-economics" | "promotion-test" | "campaign-bridge" | "conversion-funnel" | "sales-pipeline"
  | "commercial-calendar" | "action-plan" | "event-curve" | "total-revenue" | "contribution-waterfall" | "risk-adjusted"
  | "dashboard-bridge" | "variance-bridge" | "market-indices" | "alignment-map" | "adoption-loop" | "decision-loop"
  | "crisis-scenarios" | "ethical-pricing" | "sustainability-meter" | "executive-story" | "risk-register" | "decision-request";

type Props = { kind: CommercialVisualKind; lang: Lang };

function Figure({ kind, lang, layout, title, description, children }: Props & { layout?: VisualLayout; title: string; description: string; children: ReactNode }) {
  const visualLayout = layout ?? visualLayoutForKind(kind);
  return <figure className={`commercial-visual-art commercial-${kind} lesson-visual-layout-${visualLayout}`} aria-label={title}>
    <div className="lesson-visual-mode" aria-hidden="true"><span>{visualModeLabel(lang, visualLayout)}</span><i /><small>{visualModeSubline(lang, visualLayout)}</small></div>
    <div className="commercial-visual-head"><span>{lang === "en" ? "VISUAL GUIDE" : "GUIDE VISUEL"}</span><strong>{title}</strong></div>
    <div className="commercial-visual-body">{children}</div>
    <figcaption>{description}</figcaption>
  </figure>;
}

const labels = (lang: Lang, en: string[], fr: string[]) => lang === "en" ? en : fr;

function StrategyWheel({ lang }: Props) {
  const items = labels(lang, ["Position", "Demand", "Channel", "Price", "Profit"], ["Position", "Demande", "Canal", "Prix", "Profit"]);
  return <Figure kind="strategy-wheel" lang={lang} title={lang === "en" ? "The commercial decision wheel" : "La roue de décision commerciale"} description={lang === "en" ? "A strategy is coherent when each choice reinforces the next one." : "Une stratégie est cohérente quand chaque choix renforce le suivant."}><div className="commercial-wheel">{items.map((item, index) => <div className={`commercial-wheel-node node-${index}`} key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}<div className="commercial-wheel-core">{lang === "en" ? "Value" : "Valeur"}</div></div></Figure>;
}

function ProfitBalance({ lang }: Props) {
  const cards = labels(lang, ["Revenue", "Cost", "Service", "Trust"], ["Revenu", "Coût", "Service", "Confiance"]);
  return <Figure kind="profit-balance" lang={lang} title={lang === "en" ? "The result is balanced" : "Le résultat est équilibré"} description={lang === "en" ? "Commercial growth must be read with cost, capacity and guest value." : "La croissance commerciale se lit avec coût, capacité et valeur client."}><div className="commercial-balance">{cards.map((card, index) => <div className={index === 0 ? "accent" : ""} key={card}><strong>{card}</strong><small>{["+", "−", "fit", "long-term"][index]}</small></div>)}</div></Figure>;
}

function OperatingRhythm({ lang }: Props) {
  const items = labels(lang, ["Daily signal", "Weekly decision", "Monthly review", "Quarterly reset"], ["Signal quotidien", "Décision hebdo", "Revue mensuelle", "Réajustement trimestriel"]);
  return <Figure kind="operating-rhythm" lang={lang} title={lang === "en" ? "Strategy needs a rhythm" : "La stratégie a besoin d'un rythme"} description={lang === "en" ? "The cadence keeps the annual plan connected to current evidence." : "La cadence relie le plan annuel aux preuves actuelles."}><div className="commercial-rhythm">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function EcosystemMap({ lang }: Props) {
  const items = labels(lang, ["Guest", "Marketing", "Sales", "Revenue", "Distribution", "Operations"], ["Client", "Marketing", "Sales", "Revenue", "Distribution", "Opérations"]);
  return <Figure kind="ecosystem-map" lang={lang} title={lang === "en" ? "One guest journey, many owners" : "Un parcours client, plusieurs responsables"} description={lang === "en" ? "The handovers are part of the commercial product." : "Les transmissions font partie du produit commercial."}><div className="commercial-ecosystem">{items.map((item, index) => <div className={index === 0 ? "center" : ""} key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function StakeholderLens({ lang }: Props) {
  const items = labels(lang, ["Owner: return", "Brand: promise", "Operator: delivery", "Guest: value"], ["Propriétaire : rendement", "Marque : promesse", "Opérateur : réalisation", "Client : valeur"]);
  return <Figure kind="stakeholder-lens" lang={lang} title={lang === "en" ? "Four perspectives, one decision" : "Quatre perspectives, une décision"} description={lang === "en" ? "Translate stakeholder priorities into one evidence-based recommendation." : "Traduire les priorités en une recommandation fondée sur les preuves."}><div className="commercial-lens">{items.map((item, index) => <div key={item}><span>{index === 0 ? "01" : index === 1 ? "02" : index === 2 ? "03" : "04"}</span>{item}</div>)}</div></Figure>;
}

function DefinitionStack({ lang }: Props) {
  const items = labels(lang, ["Definition", "Formula", "Source", "Owner"], ["Définition", "Formule", "Source", "Responsable"]);
  return <Figure kind="definition-stack" lang={lang} title={lang === "en" ? "A KPI has a passport" : "Un KPI a un passeport"} description={lang === "en" ? "Shared definitions make meetings comparable and auditable." : "Les définitions communes rendent les réunions comparables et auditables."}><div className="commercial-stack">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function PositioningMap({ lang }: Props) {
  return <Figure kind="positioning-map" lang={lang} title={lang === "en" ? "Position is relative" : "Le positionnement est relatif"} description={lang === "en" ? "Price should follow value, demand and comparable alternatives." : "Le prix suit valeur, demande et alternatives comparables."}><div className="commercial-axis"><span className="axis-label top">{lang === "en" ? "Higher experience" : "Expérience supérieure"}</span><i className="dot dot-one" /><i className="dot dot-two" /><i className="dot dot-three accent" /><span className="axis-label bottom">{lang === "en" ? "Higher convenience" : "Commodité supérieure"}</span><b>{lang === "en" ? "Hotel position" : "Position hôtel"}</b></div></Figure>;
}

function CustomerJob({ lang }: Props) {
  const items = labels(lang, ["Trigger", "Job", "Proof", "Choice"], ["Déclencheur", "Mission", "Preuve", "Choix"]);
  return <Figure kind="customer-job" lang={lang} title={lang === "en" ? "From need to booking" : "Du besoin à la réservation"} description={lang === "en" ? "The guest buys confidence that the hotel will complete the job." : "Le client achète la certitude que l'hôtel accomplira la mission."}><div className="commercial-flow">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function CompetitorGrid({ lang }: Props) {
  const rows = labels(lang, ["Product", "Conditions", "Price", "Proof"], ["Produit", "Conditions", "Prix", "Preuve"]);
  return <Figure kind="competitor-grid" lang={lang} title={lang === "en" ? "Compare like for like" : "Comparer l'équivalent"} description={lang === "en" ? "A competitor view is only useful when the guest alternatives are genuinely comparable." : "La vue concurrentielle est utile si les alternatives client sont comparables."}><div className="commercial-grid-art">{rows.map((row, index) => <div key={row}><strong>{row}</strong><span className={index === 2 ? "accent" : ""} /><span /><span /></div>)}</div></Figure>;
}

function ObjectiveTree({ lang }: Props) {
  const items = labels(lang, ["Strategic choice", "Outcome", "Leading signal", "Guardrail"], ["Choix stratégique", "Résultat", "Signal avancé", "Garde-fou"]);
  return <Figure kind="objective-tree" lang={lang} title={lang === "en" ? "From choice to control" : "Du choix au contrôle"} description={lang === "en" ? "Every objective needs an outcome and a protection against unintended damage." : "Chaque objectif a un résultat et une protection contre les effets indésirables."}><div className="commercial-tree">{items.map((item, index) => <div key={item} className={index === 0 ? "root" : ""}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function KpiChain({ lang }: Props) {
  const items = labels(lang, ["Action", "Signal", "Conversion", "Revenue", "Profit"], ["Action", "Signal", "Conversion", "Revenu", "Profit"]);
  return <Figure kind="kpi-chain" lang={lang} title={lang === "en" ? "The KPI chain" : "La chaîne des KPI"} description={lang === "en" ? "Follow the path from what the team changes to what the hotel keeps." : "Suivre le chemin entre ce que l'équipe change et ce que l'hôtel conserve."}><div className="commercial-chain">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function PriorityMatrix({ lang }: Props) {
  return <Figure kind="priority-matrix" lang={lang} title={lang === "en" ? "Priority is contextual" : "La priorité dépend du contexte"} description={lang === "en" ? "Choose the primary KPI by date and protect it with guardrails." : "Choisir le KPI principal par date et le protéger par des garde-fous."}><div className="commercial-matrix"><span className="matrix-high">{lang === "en" ? "High demand" : "Forte demande"}</span><span className="matrix-low">{lang === "en" ? "Low demand" : "Faible demande"}</span><b>{lang === "en" ? "Rate + contribution" : "Prix + contribution"}</b><b>{lang === "en" ? "Incremental demand" : "Demande incrémentale"}</b></div></Figure>;
}

function SegmentPortfolio({ lang }: Props) {
  const items = labels(lang, ["Stable core", "Growth", "Defensive", "Test"], ["Cœur stable", "Croissance", "Défensif", "Test"]);
  return <Figure kind="segment-portfolio" lang={lang} title={lang === "en" ? "Segments are a portfolio" : "Les segments forment un portefeuille"} description={lang === "en" ? "Balance value, volume, fit and risk rather than chasing one segment." : "Équilibrer valeur, volume, adéquation et risque plutôt qu'un seul segment."}><div className="commercial-portfolio">{items.map((item, index) => <div className={`portfolio-${index}`} key={item}><strong>{item}</strong><small>{["repeat", "build", "protect", "learn"][index]}</small></div>)}</div></Figure>;
}

function MarketMap({ lang }: Props) {
  const items = labels(lang, ["Origin", "Occasion", "Access", "Value"], ["Origine", "Occasion", "Accès", "Valeur"]);
  return <Figure kind="market-map" lang={lang} title={lang === "en" ? "A source market has four lenses" : "Un marché source a quatre angles"} description={lang === "en" ? "A market becomes investable when demand, access and value line up." : "Un marché devient investissable quand demande, accès et valeur s'alignent."}><div className="commercial-market-map">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function ConcentrationGauge({ lang }: Props) {
  return <Figure kind="concentration-gauge" lang={lang} title={lang === "en" ? "Useful source, visible dependency" : "Source utile, dépendance visible"} description={lang === "en" ? "A large partner is not automatically a secure partner." : "Un grand partenaire n'est pas automatiquement un partenaire sécurisé."}><div className="commercial-gauge"><div><span style={{ width: "46%" }} /><b>46%</b></div><small>{lang === "en" ? "largest partner share" : "part du plus grand partenaire"}</small><strong>{lang === "en" ? "Build alternatives before the risk arrives" : "Créer des alternatives avant le risque"}</strong></div></Figure>;
}

function ChannelBalance({ lang }: Props) {
  const items = labels(lang, ["Direct", "OTA", "B2B", "Wholesale", "Sales"], ["Direct", "OTA", "B2B", "Wholesale", "Sales"]);
  return <Figure kind="channel-balance" lang={lang} title={lang === "en" ? "Each channel has a role" : "Chaque canal a un rôle"} description={lang === "en" ? "Reach, cost, control and relationship are balanced by date and segment." : "Portée, coût, contrôle et relation s'équilibrent par date et segment."}><div className="commercial-channel-bars">{items.map((item, index) => <div key={item}><span style={{ height: `${[78, 62, 48, 38, 70][index]}%` }} /><strong>{item}</strong></div>)}</div></Figure>;
}

function DistributionCalendar({ lang }: Props) {
  const days = labels(lang, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]);
  return <Figure kind="distribution-calendar" lang={lang} title={lang === "en" ? "Channel roles move by date" : "Les rôles canaux changent par date"} description={lang === "en" ? "A distribution calendar turns strategy into inventory rules." : "Le calendrier de distribution transforme la stratégie en règles d'inventaire."}><div className="commercial-calendar-grid">{days.map((day, index) => <div className={index > 3 ? "hot" : ""} key={day}><strong>{day}</strong><small>{index > 3 ? (lang === "en" ? "Protect" : "Protéger") : (lang === "en" ? "Develop" : "Développer")}</small></div>)}</div></Figure>;
}

function GovernanceLoop({ lang }: Props) {
  const items = labels(lang, ["Content", "Mapping", "Rate", "Guest", "Audit"], ["Contenu", "Mapping", "Tarif", "Client", "Audit"]);
  return <Figure kind="governance-loop" lang={lang} title={lang === "en" ? "Distribution governance loop" : "Boucle de gouvernance distribution"} description={lang === "en" ? "Accuracy and trust require repeated control, not one setup." : "Exactitude et confiance exigent un contrôle répété, pas un seul paramétrage."}><div className="commercial-loop">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function PriceLadder({ lang }: Props) {
  const items = labels(lang, ["Base", "Shoulder", "Strong", "Peak"], ["Base", "Épaule", "Forte", "Pic"]);
  return <Figure kind="price-ladder" lang={lang} title={lang === "en" ? "Price follows evidence" : "Le prix suit les preuves"} description={lang === "en" ? "Rate movement should respond to demand, value and remaining inventory." : "Le mouvement tarifaire répond à la demande, la valeur et l'inventaire restant."}><div className="commercial-ladder">{items.map((item, index) => <div key={item} style={{ width: `${54 + index * 11}%` }}><strong>{item}</strong><span>€{[110, 135, 165, 220][index]}</span></div>)}</div></Figure>;
}

function PackageEconomics({ lang }: Props) {
  const items = labels(lang, ["Room", "Breakfast", "Dinner", "Margin"], ["Chambre", "Petit déjeuner", "Dîner", "Marge"]);
  return <Figure kind="package-economics" lang={lang} title={lang === "en" ? "Cost every inclusion" : "Chiffrer chaque inclusion"} description={lang === "en" ? "A package is a product with a contribution, not a free list of extras." : "Un package est un produit avec contribution, pas une liste d'extras gratuits."}><div className="commercial-cost-stack">{items.map((item, index) => <div key={item}><span className={index === 3 ? "accent" : ""} /><strong>{item}</strong><small>{["€180", "−€18", "−€34", "€128"][index]}</small></div>)}</div></Figure>;
}

function PromotionTest({ lang }: Props) {
  const items = labels(lang, ["Baseline", "Offer", "Incremental", "Stop / scale"], ["Référence", "Offre", "Incrémental", "Arrêt / échelle"]);
  return <Figure kind="promotion-test" lang={lang} title={lang === "en" ? "A promotion is a test" : "Une promotion est un test"} description={lang === "en" ? "Measure what the offer created, not only what it sold." : "Mesurer ce que l'offre a créé, pas seulement ce qu'elle a vendu."}><div className="commercial-test-row">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function CampaignBridge({ lang }: Props) {
  const items = labels(lang, ["Demand need", "Inventory", "Message", "Booking", "Delivery"], ["Besoin demande", "Inventaire", "Message", "Réservation", "Réalisation"]);
  return <Figure kind="campaign-bridge" lang={lang} title={lang === "en" ? "Campaign-to-inventory bridge" : "Pont campagne-inventaire"} description={lang === "en" ? "Every campaign needs a bookable product and a deliverable promise." : "Chaque campagne a besoin d'un produit réservable et d'une promesse délivrable."}><div className="commercial-bridge">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function ConversionFunnel({ lang }: Props) {
  const items = labels(lang, ["Reach", "Visit", "Search", "Book", "Stay"], ["Portée", "Visite", "Recherche", "Réservation", "Séjour"]);
  return <Figure kind="conversion-funnel" lang={lang} title={lang === "en" ? "Content reduces friction" : "Le contenu réduit la friction"} description={lang === "en" ? "The best content moves qualified demand through the booking decision." : "Le meilleur contenu fait avancer la demande qualifiée vers la réservation."}><div className="commercial-funnel">{items.map((item, index) => <div key={item} style={{ width: `${92 - index * 13}%` }}><strong>{item}</strong><small>{[100, 72, 48, 25, 21][index]}%</small></div>)}</div></Figure>;
}

function SalesPipeline({ lang }: Props) {
  const items = labels(lang, ["Enquiry", "Qualified", "Proposal", "Tentative", "Definite"], ["Demande", "Qualifié", "Proposition", "Tentative", "Définitif"]);
  return <Figure kind="sales-pipeline" lang={lang} title={lang === "en" ? "Pipeline has evidence" : "Le pipeline a des preuves"} description={lang === "en" ? "Probability increases as dates, budget, decision stage and next action become credible." : "La probabilité augmente avec dates, budget, étape et prochaine action crédibles."}><div className="commercial-pipeline">{items.map((item, index) => <div key={item}><strong>{item}</strong><span>{[10, 30, 50, 70, 90][index]}%</span></div>)}</div></Figure>;
}

function CommercialCalendar({ lang }: Props) {
  const items = labels(lang, ["Market", "Contract", "Campaign", "Content", "Review"], ["Marché", "Contrat", "Campagne", "Contenu", "Revue"]);
  return <Figure kind="commercial-calendar" lang={lang} title={lang === "en" ? "The year has dependencies" : "L'année a des dépendances"} description={lang === "en" ? "Lead time makes commercial execution possible." : "Le délai rend l'exécution commerciale possible."}><div className="commercial-year">{items.map((item, index) => <div key={item}><span>{["Q1", "Q2", "Q2", "Q3", "Q4"][index]}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function ActionPlan({ lang }: Props) {
  const items = labels(lang, ["Outcome", "Owner", "Milestone", "Evidence", "Review"], ["Résultat", "Responsable", "Jalon", "Preuve", "Revue"]);
  return <Figure kind="action-plan" lang={lang} title={lang === "en" ? "One action, one owner" : "Une action, un responsable"} description={lang === "en" ? "A plan becomes executable when completion can be evidenced." : "Un plan devient exécutable lorsque la réalisation peut être prouvée."}><div className="commercial-action-grid">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function EventCurve({ lang }: Props) {
  const items = labels(lang, ["Shoulder", "Build", "Peak", "Shoulder"], ["Épaule", "Montée", "Pic", "Épaule"]);
  return <Figure kind="event-curve" lang={lang} title={lang === "en" ? "An event has a curve" : "Un événement a une courbe"} description={lang === "en" ? "Protect the peak and develop the nights around it." : "Protéger le pic et développer les nuits autour."}><div className="commercial-event-curve"><i /><i /><i className="accent" /><i /><div>{items.map((item) => <span key={item}>{item}</span>)}</div></div></Figure>;
}

function TotalRevenue({ lang }: Props) {
  const items = labels(lang, ["Rooms", "F&B", "Meetings", "Spa", "Total"], ["Chambres", "F&B", "Réunions", "Spa", "Total"]);
  return <Figure kind="total-revenue" lang={lang} title={lang === "en" ? "Read the whole property" : "Lire l'établissement dans son ensemble"} description={lang === "en" ? "Room decisions can change the value of several departments." : "Une décision chambre peut changer la valeur de plusieurs services."}><div className="commercial-revenue-bars">{items.map((item, index) => <div key={item}><span className={index === 4 ? "accent" : ""} style={{ height: `${[62, 30, 38, 22, 82][index]}%` }} /><strong>{item}</strong></div>)}</div></Figure>;
}

function ContributionWaterfall({ lang }: Props) {
  const items = labels(lang, ["Gross", "Commission", "Service", "Inclusions", "Net"], ["Brut", "Commission", "Service", "Inclusions", "Net"]);
  return <Figure kind="contribution-waterfall" lang={lang} title={lang === "en" ? "From gross to contribution" : "Du brut à la contribution"} description={lang === "en" ? "The hotel keeps what remains after the cost to sell and serve." : "L'hôtel conserve ce qui reste après coût de vente et de service."}><div className="commercial-waterfall">{items.map((item, index) => <div key={item}><span className={index === 4 ? "accent" : index > 0 ? "negative" : ""} style={{ height: `${[88, 22, 13, 16, 37][index]}%` }} /><strong>{item}</strong></div>)}</div></Figure>;
}

function RiskAdjusted({ lang }: Props) {
  const items = labels(lang, ["Value", "Probability", "Downside", "Decision"], ["Valeur", "Probabilité", "Baisse", "Décision"]);
  return <Figure kind="risk-adjusted" lang={lang} title={lang === "en" ? "Value needs a probability" : "La valeur a besoin d'une probabilité"} description={lang === "en" ? "Compare options on risk-adjusted contribution, not a best-case headline." : "Comparer les options sur contribution ajustée du risque, pas un chiffre optimiste."}><div className="commercial-risk-row">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong><small>{["€30k", "75%", "−€8k", "Choose"][index]}</small></div>)}</div></Figure>;
}

function DashboardBridge({ lang }: Props) {
  const items = labels(lang, ["Actual", "Budget", "Forecast", "Action"], ["Réel", "Budget", "Prévision", "Action"]);
  return <Figure kind="dashboard-bridge" lang={lang} title={lang === "en" ? "A dashboard explains movement" : "Un dashboard explique le mouvement"} description={lang === "en" ? "Show the bridge from number to meaning to action." : "Montrer le pont du chiffre vers le sens et l'action."}><div className="commercial-dashboard">{items.map((item, index) => <div key={item}><span>{["€1.1m", "€1.2m", "€1.16m", "−€40k"][index]}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function VarianceBridge({ lang }: Props) {
  const items = labels(lang, ["Volume", "Rate", "Mix", "Cost", "Result"], ["Volume", "Prix", "Mix", "Coût", "Résultat"]);
  return <Figure kind="variance-bridge" lang={lang} title={lang === "en" ? "Variance has a bridge" : "L'écart a un pont"} description={lang === "en" ? "Decompose the gap before deciding the response." : "Décomposer l'écart avant de décider la réponse."}><div className="commercial-variance">{items.map((item, index) => <div key={item}><span className={index === 4 ? "accent" : ""} style={{ height: `${[32, 52, 23, 18, 68][index]}%` }} /><strong>{item}</strong></div>)}</div></Figure>;
}

function MarketIndices({ lang }: Props) {
  const items = labels(lang, ["MPI 97.5", "ARI 109.1", "RGI 106.3"], ["MPI 97,5", "ARI 109,1", "RGI 106,3"]);
  return <Figure kind="market-indices" lang={lang} title={lang === "en" ? "Read volume, rate and RevPAR together" : "Lire volume, prix et RevPAR ensemble"} description={lang === "en" ? "An index is context for judgement, not a standalone strategy." : "Un indice est un contexte de jugement, pas une stratégie autonome."}><div className="commercial-indices">{items.map((item, index) => <div className={index > 0 ? "accent" : ""} key={item}><strong>{item}</strong><small>{["volume", "rate", "yield"][index]}</small></div>)}</div></Figure>;
}

function AlignmentMap({ lang }: Props) {
  const items = labels(lang, ["Why", "Behaviour", "Tool", "Measure", "Feedback"], ["Pourquoi", "Comportement", "Outil", "Mesure", "Feedback"]);
  return <Figure kind="alignment-map" lang={lang} title={lang === "en" ? "Alignment makes change practical" : "L'alignement rend le changement concret"} description={lang === "en" ? "Each department needs a visible behaviour and a reason to change." : "Chaque service a besoin d'un comportement visible et d'une raison."}><div className="commercial-alignment">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function AdoptionLoop({ lang }: Props) {
  const items = labels(lang, ["Listen", "Simplify", "Practice", "Observe", "Improve"], ["Écouter", "Simplifier", "Pratiquer", "Observer", "Améliorer"]);
  return <Figure kind="adoption-loop" lang={lang} title={lang === "en" ? "Adoption is a loop" : "L'adoption est une boucle"} description={lang === "en" ? "Capability grows when the team can practise and correct the new behaviour." : "La compétence grandit quand l'équipe pratique et corrige le comportement."}><div className="commercial-adoption">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function DecisionLoop({ lang }: Props) {
  const items = labels(lang, ["Facts", "Assumptions", "Options", "Trigger", "Decision"], ["Faits", "Hypothèses", "Options", "Trigger", "Décision"]);
  return <Figure kind="decision-loop" lang={lang} title={lang === "en" ? "Disciplined speed" : "Vitesse disciplinée"} description={lang === "en" ? "Make the next decision clear even when the future is not." : "Rendre la prochaine décision claire même si le futur ne l'est pas."}><div className="commercial-decision">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function CrisisScenarios({ lang }: Props) {
  const items = labels(lang, ["Downside", "Base", "Recovery"], ["Baisse", "Base", "Reprise"]);
  return <Figure kind="crisis-scenarios" lang={lang} title={lang === "en" ? "Three recovery views" : "Trois vues de reprise"} description={lang === "en" ? "Each scenario has a trigger, action and communication plan." : "Chaque scénario a un trigger, une action et un plan de communication."}><div className="commercial-scenarios">{items.map((item, index) => <div className={index === 1 ? "accent" : ""} key={item}><strong>{item}</strong><small>{["protect cash", "operate", "invest"][index]}</small></div>)}</div></Figure>;
}

function EthicalPricing({ lang }: Props) {
  const items = labels(lang, ["Real demand", "Clear terms", "Consistent policy", "Deliverable service"], ["Demande réelle", "Conditions claires", "Politique cohérente", "Service délivrable"]);
  return <Figure kind="ethical-pricing" lang={lang} title={lang === "en" ? "Responsible dynamic pricing" : "Pricing dynamique responsable"} description={lang === "en" ? "Price movement is commercial; transparency and delivery make it responsible." : "Le mouvement prix est commercial ; transparence et réalisation le rendent responsable."}><div className="commercial-ethics">{items.map((item, index) => <div key={item}><span>✓</span><strong>{item}</strong></div>)}</div></Figure>;
}

function SustainabilityMeter({ lang }: Props) {
  return <Figure kind="sustainability-meter" lang={lang} title={lang === "en" ? "Measure the claim" : "Mesurer la promesse"} description={lang === "en" ? "A sustainable commercial claim needs a baseline, action and evidence." : "Une promesse durable a besoin d'une référence, d'une action et d'une preuve."}><div className="commercial-meter"><div><span style={{ width: "62%" }} /><strong>62%</strong></div><small>{lang === "en" ? "energy intensity improvement target" : "objectif d'amélioration intensité énergie"}</small></div></Figure>;
}

function ExecutiveStory({ lang }: Props) {
  const items = labels(lang, ["Context", "Evidence", "Options", "Recommendation", "Ask"], ["Contexte", "Preuves", "Options", "Recommandation", "Demande"]);
  return <Figure kind="executive-story" lang={lang} title={lang === "en" ? "Executive story arc" : "Arc du récit exécutif"} description={lang === "en" ? "A decision pack leads the room from why to what next." : "Un pack mène la salle du pourquoi à la prochaine action."}><div className="commercial-story">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function RiskRegister({ lang }: Props) {
  const items = labels(lang, ["Risk", "Likelihood", "Impact", "Mitigation", "Owner"], ["Risque", "Probabilité", "Impact", "Mitigation", "Responsable"]);
  return <Figure kind="risk-register" lang={lang} title={lang === "en" ? "Risk becomes manageable when owned" : "Le risque devient gérable quand il est attribué"} description={lang === "en" ? "Visible risks can be mitigated; hidden risks become surprises." : "Les risques visibles peuvent être réduits ; les risques cachés deviennent surprises."}><div className="commercial-risk-register">{items.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

function DecisionRequest({ lang }: Props) {
  const items = labels(lang, ["Approve", "Resource", "Owner", "Measure", "Date"], ["Approuver", "Ressource", "Responsable", "Mesure", "Date"]);
  return <Figure kind="decision-request" lang={lang} title={lang === "en" ? "End with a decision" : "Terminer par une décision"} description={lang === "en" ? "A recommendation becomes governance when it has an owner and a review date." : "Une recommandation devient gouvernance avec responsable et date de revue."}><div className="commercial-request">{items.map((item, index) => <div className={index === 0 ? "accent" : ""} key={item}><span>{index + 1}</span><strong>{item}</strong></div>)}</div></Figure>;
}

export function CommercialVisual({ kind, lang }: Props) {
  switch (kind) {
    case "strategy-wheel": return <StrategyWheel kind={kind} lang={lang} />;
    case "profit-balance": return <ProfitBalance kind={kind} lang={lang} />;
    case "operating-rhythm": return <OperatingRhythm kind={kind} lang={lang} />;
    case "ecosystem-map": return <EcosystemMap kind={kind} lang={lang} />;
    case "stakeholder-lens": return <StakeholderLens kind={kind} lang={lang} />;
    case "definition-stack": return <DefinitionStack kind={kind} lang={lang} />;
    case "positioning-map": return <PositioningMap kind={kind} lang={lang} />;
    case "customer-job": return <CustomerJob kind={kind} lang={lang} />;
    case "competitor-grid": return <CompetitorGrid kind={kind} lang={lang} />;
    case "objective-tree": return <ObjectiveTree kind={kind} lang={lang} />;
    case "kpi-chain": return <KpiChain kind={kind} lang={lang} />;
    case "priority-matrix": return <PriorityMatrix kind={kind} lang={lang} />;
    case "segment-portfolio": return <SegmentPortfolio kind={kind} lang={lang} />;
    case "market-map": return <MarketMap kind={kind} lang={lang} />;
    case "concentration-gauge": return <ConcentrationGauge kind={kind} lang={lang} />;
    case "channel-balance": return <ChannelBalance kind={kind} lang={lang} />;
    case "distribution-calendar": return <DistributionCalendar kind={kind} lang={lang} />;
    case "governance-loop": return <GovernanceLoop kind={kind} lang={lang} />;
    case "price-ladder": return <PriceLadder kind={kind} lang={lang} />;
    case "package-economics": return <PackageEconomics kind={kind} lang={lang} />;
    case "promotion-test": return <PromotionTest kind={kind} lang={lang} />;
    case "campaign-bridge": return <CampaignBridge kind={kind} lang={lang} />;
    case "conversion-funnel": return <ConversionFunnel kind={kind} lang={lang} />;
    case "sales-pipeline": return <SalesPipeline kind={kind} lang={lang} />;
    case "commercial-calendar": return <CommercialCalendar kind={kind} lang={lang} />;
    case "action-plan": return <ActionPlan kind={kind} lang={lang} />;
    case "event-curve": return <EventCurve kind={kind} lang={lang} />;
    case "total-revenue": return <TotalRevenue kind={kind} lang={lang} />;
    case "contribution-waterfall": return <ContributionWaterfall kind={kind} lang={lang} />;
    case "risk-adjusted": return <RiskAdjusted kind={kind} lang={lang} />;
    case "dashboard-bridge": return <DashboardBridge kind={kind} lang={lang} />;
    case "variance-bridge": return <VarianceBridge kind={kind} lang={lang} />;
    case "market-indices": return <MarketIndices kind={kind} lang={lang} />;
    case "alignment-map": return <AlignmentMap kind={kind} lang={lang} />;
    case "adoption-loop": return <AdoptionLoop kind={kind} lang={lang} />;
    case "decision-loop": return <DecisionLoop kind={kind} lang={lang} />;
    case "crisis-scenarios": return <CrisisScenarios kind={kind} lang={lang} />;
    case "ethical-pricing": return <EthicalPricing kind={kind} lang={lang} />;
    case "sustainability-meter": return <SustainabilityMeter kind={kind} lang={lang} />;
    case "executive-story": return <ExecutiveStory kind={kind} lang={lang} />;
    case "risk-register": return <RiskRegister kind={kind} lang={lang} />;
    case "decision-request": return <DecisionRequest kind={kind} lang={lang} />;
  }
}
