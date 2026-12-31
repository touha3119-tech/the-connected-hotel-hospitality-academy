import type { Lang } from "../lib/locale";
import { visualLayoutForKind, visualModeLabel, visualModeSubline, type VisualLayout } from "./visual-diversity";

export type B2BWholesaleVisualKind =
  | "ecosystem"
  | "rate-architecture"
  | "contract-lifecycle"
  | "partner-economics"
  | "loading-workflow"
  | "allotment-controls"
  | "voucher-flow"
  | "settlement-reconciliation"
  | "mapping-leakage"
  | "portfolio-strategy"
  | "negotiation-waterfall"
  | "connectivity-governance"
  | "risk-controls"
  | "capstone-pack";

type Props = { kind: B2BWholesaleVisualKind; lang: Lang };

function Figure({ kind, lang, layout, title, description, children }: Props & { layout?: VisualLayout; title: string; description: string; children: React.ReactNode }) {
  const id = `b2b-visual-${kind}-${lang}`;
  const visualLayout = layout ?? visualLayoutForKind(kind);
  return (
    <figure className={`lesson-visual lesson-visual-b2b-${kind} lesson-visual-layout-${visualLayout}`} aria-labelledby={`${id}-title`}>
      <div className="lesson-visual-mode" aria-hidden="true"><span>{visualModeLabel(lang, visualLayout)}</span><i /><small>{visualModeSubline(lang, visualLayout)}</small></div>
      <div className="b2b-visual-art" role="img" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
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
  return <div className="b2b-visual-flow">{labels.map((label, index) => <div className={index === accent ? "b2b-visual-node accent" : "b2b-visual-node"} key={label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{label}</strong></div>)}</div>;
}

function Ecosystem({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Hotel", "Contract", "Wholesaler / bedbank", "Agency / tour operator", "Traveller"] : ["Hôtel", "Contrat", "Grossiste / bedbank", "Agence / tour-opérateur", "Voyageur"];
  return <Figure kind="ecosystem" lang={lang} title={lang === "en" ? "B2B demand travels through a value chain" : "La demande B2B traverse une chaîne de valeur"} description={lang === "en" ? "The hotel should know who buys, who resells and where the final promise is created." : "L'hôtel doit savoir qui achète, qui revend et où la promesse finale est créée."}><Flow labels={labels} accent={2} /></Figure>;
}

function RateArchitecture({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Public BAR", "€180", "Reference"], ["Commissionable", "€180", "Agency earns commission"], ["Net", "€135", "Partner adds markup"], ["Package net", "€120", "Inclusions / contract"], ["Guest price", "€195", "Downstream resale"]] : [["BAR public", "180 €", "Référence"], ["Commissionnable", "180 €", "L'agence reçoit une commission"], ["Net", "135 €", "Le partenaire ajoute sa marge"], ["Net package", "120 €", "Inclusions / contrat"], ["Prix client", "195 €", "Revente en aval"]];
  return <Figure kind="rate-architecture" lang={lang} title={lang === "en" ? "One stay can have several rate layers" : "Un séjour peut comporter plusieurs niveaux tarifaires"} description={lang === "en" ? "Always identify the hotel revenue, the partner remuneration and the final resale price separately." : "Il faut distinguer le revenu hôtel, la rémunération du partenaire et le prix final de revente."}><div className="b2b-visual-table">{rows.map((row, index) => <div className={index === 2 ? "b2b-visual-table-row accent" : "b2b-visual-table-row"} key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}</div></Figure>;
}

function ContractLifecycle({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Qualify partner", "Negotiate", "Approve", "Sign", "Load", "Review"] : ["Qualifier", "Négocier", "Approuver", "Signer", "Charger", "Revoir"];
  return <Figure kind="contract-lifecycle" lang={lang} title={lang === "en" ? "A contract is a controlled lifecycle" : "Un contrat est un cycle contrôlé"} description={lang === "en" ? "Commercial agreement is not complete until the operational data is loaded, tested and reviewed." : "L'accord commercial n'est pas terminé tant que les données ne sont pas chargées, testées et revues."}><Flow labels={labels} accent={4} /></Figure>;
}

function PartnerEconomics({ lang }: { lang: Lang }) {
  const items = lang === "en" ? [["Volume", "rooms / nights"], ["Margin", "net contribution"], ["Access", "source market"], ["Cost to serve", "work + risk"]] : [["Volume", "chambres / nuitées"], ["Marge", "contribution nette"], ["Accès", "marché source"], ["Coût de service", "travail + risque"]];
  return <Figure kind="partner-economics" lang={lang} title={lang === "en" ? "Partner value is multidimensional" : "La valeur d'un partenaire a plusieurs dimensions"} description={lang === "en" ? "A large production number is not enough: compare the value created with the cost and risk carried by the hotel." : "Un volume important ne suffit pas : comparez la valeur créée au coût et au risque supportés par l'hôtel."}><div className="b2b-visual-record">{items.map(([title, detail]) => <div className="b2b-visual-record-item" key={title}><strong>{title}</strong><span>{detail}</span></div>)}</div></Figure>;
}

function LoadingWorkflow({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Signed terms", "Rate matrix", "System load", "Test booking", "Partner sign-off"] : ["Conditions signées", "Matrice tarifaire", "Chargement système", "Réservation test", "Validation partenaire"];
  return <Figure kind="loading-workflow" lang={lang} title={lang === "en" ? "Load only after the commercial truth is approved" : "Charger seulement après validation de la vérité commerciale"} description={lang === "en" ? "Every loaded rate should be traceable to an approved term and a tested result." : "Chaque tarif chargé doit être rattaché à une condition approuvée et à un résultat testé."}><Flow labels={labels} accent={3} /></Figure>;
}

function AllotmentControls({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Inventory", "20 rooms"], ["Pickup", "12 rooms"], ["Release", "8 rooms"], ["Stop sale", "protect peak"]] : [["Inventaire", "20 chambres"], ["Pickup", "12 chambres"], ["Release", "8 chambres"], ["Stop sale", "protéger le pic"]];
  return <Figure kind="allotment-controls" lang={lang} title={lang === "en" ? "Allotment is inventory with a clock" : "L'allotement est un inventaire avec une échéance"} description={lang === "en" ? "Track the block, pickup, release date and stop-sale decision together." : "Suivez ensemble le bloc, le pickup, la date de release et la décision de stop sale."}><div className="b2b-visual-table">{rows.map((row, index) => <div className={index === 3 ? "b2b-visual-table-row accent" : "b2b-visual-table-row"} key={row[0]}><span>{row[0]}</span><strong>{row[1]}</strong></div>)}</div></Figure>;
}

function VoucherFlow({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Partner booking", "Voucher", "Hotel validation", "Arrival delivery", "Post-stay invoice"] : ["Réservation partenaire", "Voucher", "Validation hôtel", "Prestation à l'arrivée", "Facture après séjour"];
  return <Figure kind="voucher-flow" lang={lang} title={lang === "en" ? "The voucher links promise to delivery" : "Le voucher relie la promesse à l'exécution"} description={lang === "en" ? "Validate inclusions, payer, dates and special conditions before the guest arrives." : "Validez inclusions, payeur, dates et conditions spéciales avant l'arrivée du client."}><Flow labels={labels} accent={2} /></Figure>;
}

function SettlementReconciliation({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Hotel stay data", "Partner statement", "Match", "Investigate gaps", "Approve settlement"] : ["Données séjour hôtel", "Relevé partenaire", "Rapprocher", "Analyser écarts", "Valider règlement"];
  return <Figure kind="settlement-reconciliation" lang={lang} title={lang === "en" ? "Settlement closes the commercial loop" : "Le règlement ferme la boucle commerciale"} description={lang === "en" ? "Invoice, commission, payment and stay records should agree before the balance is closed." : "Facture, commission, paiement et données de séjour doivent concorder avant la clôture du solde."}><Flow labels={labels} accent={2} /></Figure>;
}

function MappingLeakage({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Partner room", "Hotel room", "Match"], ["Breakfast rate", "Room only", "Leak"], ["2 adults", "1 adult", "Risk"], ["Net price", "Public price", "Leak"]] : [["Chambre partenaire", "Chambre hôtel", "Correspond"], ["Tarif petit-déjeuner", "Chambre seule", "Fuite"], ["2 adultes", "1 adulte", "Risque"], ["Prix net", "Prix public", "Fuite"]];
  return <Figure kind="mapping-leakage" lang={lang} title={lang === "en" ? "Mapping errors change the promise" : "Les erreurs de mapping changent la promesse"} description={lang === "en" ? "Compare room, occupancy, rate, inclusions and restrictions—not only the code name." : "Comparez chambre, occupation, tarif, inclusions et restrictions, pas seulement le nom du code."}><div className="b2b-visual-table">{rows.map((row, index) => <div className={index > 0 ? "b2b-visual-table-row accent" : "b2b-visual-table-row"} key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}</div></Figure>;
}

function PortfolioStrategy({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Strategic", "Tactical", "Niche", "Low-value"] : ["Stratégique", "Tactique", "Niche", "Faible valeur"];
  return <Figure kind="portfolio-strategy" lang={lang} title={lang === "en" ? "Segment the portfolio before allocating attention" : "Segmentez le portefeuille avant d'allouer l'attention"} description={lang === "en" ? "Different partners deserve different service levels, terms, review cadence and growth expectations." : "Les partenaires ne méritent pas tous le même niveau de service, les mêmes conditions ou le même rythme de revue."}><div className="b2b-visual-funnel">{labels.map((label, index) => <div className={index === 0 ? "b2b-visual-funnel-step accent" : "b2b-visual-funnel-step"} key={label} style={{ width: `${95 - index * 16}%` }}>{label}</div>)}</div></Figure>;
}

function NegotiationWaterfall({ lang }: { lang: Lang }) {
  const rows = lang === "en" ? [["Gross room revenue", "€180"], ["Commission / discount", "−€27"], ["Payment + handling", "−€4"], ["Expected net contribution", "€149"]] : [["Revenu chambre brut", "180 €"], ["Commission / remise", "−27 €"], ["Paiement + traitement", "−4 €"], ["Contribution nette attendue", "149 €"]];
  return <Figure kind="negotiation-waterfall" lang={lang} title={lang === "en" ? "Negotiate from contribution, not volume alone" : "Négociez à partir de la contribution, pas seulement du volume"} description={lang === "en" ? "The walk-away point should be visible before a rate concession is offered." : "Le seuil de refus doit être visible avant d'accorder une concession tarifaire."}><div className="b2b-visual-table">{rows.map((row, index) => <div className={index === 3 ? "b2b-visual-table-row accent" : "b2b-visual-table-row"} key={row[0]}><span>{row[0]}</span><strong>{row[1]}</strong></div>)}</div></Figure>;
}

function ConnectivityGovernance({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Commercial owner", "Mapping owner", "System owner", "Operations owner", "Review log"] : ["Responsable commercial", "Responsable mapping", "Responsable système", "Responsable opération", "Journal de revue"];
  return <Figure kind="connectivity-governance" lang={lang} title={lang === "en" ? "Connectivity needs named ownership" : "La connectivité exige des responsabilités nommées"} description={lang === "en" ? "Technology reduces manual work only when exceptions, data ownership and reconciliation are governed." : "La technologie réduit le travail manuel seulement si exceptions, propriété des données et rapprochement sont gouvernés."}><Flow labels={labels} accent={4} /></Figure>;
}

function RiskControls({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Contract check", "Fraud signal", "Tax / legal review", "Escalate", "Document"] : ["Contrôle contrat", "Signal fraude", "Revue fiscale / juridique", "Escalader", "Documenter"];
  return <Figure kind="risk-controls" lang={lang} title={lang === "en" ? "Risk control is a repeatable decision path" : "Le contrôle du risque est un chemin de décision répétable"} description={lang === "en" ? "Frontline staff need clear triggers for when to stop, investigate and escalate." : "Les équipes terrain ont besoin de déclencheurs clairs pour arrêter, enquêter et escalader."}><Flow labels={labels} accent={3} /></Figure>;
}

function CapstonePack({ lang }: { lang: Lang }) {
  const labels = lang === "en" ? ["Partner map", "Term sheet", "Allotment log", "Loading checklist", "Profit decision"] : ["Carte partenaires", "Fiche conditions", "Journal allotement", "Checklist chargement", "Décision rentabilité"];
  return <Figure kind="capstone-pack" lang={lang} title={lang === "en" ? "The B2B pack turns learning into management" : "Le pack B2B transforme l'apprentissage en management"} description={lang === "en" ? "A good capstone leaves the hotel with documents that can be used in a real partner review." : "Un bon capstone laisse à l'hôtel des documents utilisables dans une vraie revue partenaire."}><Flow labels={labels} accent={4} /></Figure>;
}

export function B2BWholesaleVisual({ kind, lang }: Props) {
  switch (kind) {
    case "ecosystem": return <Ecosystem lang={lang} />;
    case "rate-architecture": return <RateArchitecture lang={lang} />;
    case "contract-lifecycle": return <ContractLifecycle lang={lang} />;
    case "partner-economics": return <PartnerEconomics lang={lang} />;
    case "loading-workflow": return <LoadingWorkflow lang={lang} />;
    case "allotment-controls": return <AllotmentControls lang={lang} />;
    case "voucher-flow": return <VoucherFlow lang={lang} />;
    case "settlement-reconciliation": return <SettlementReconciliation lang={lang} />;
    case "mapping-leakage": return <MappingLeakage lang={lang} />;
    case "portfolio-strategy": return <PortfolioStrategy lang={lang} />;
    case "negotiation-waterfall": return <NegotiationWaterfall lang={lang} />;
    case "connectivity-governance": return <ConnectivityGovernance lang={lang} />;
    case "risk-controls": return <RiskControls lang={lang} />;
    case "capstone-pack": return <CapstonePack lang={lang} />;
  }
}
