import type { Lang } from "../lib/locale";
import { DiverseLessonVisual, type VisualLayout } from "./visual-diversity";

export type RestaurantManagementVisualKind =
  | "restaurant-system"
  | "menu-engineering"
  | "kitchen-flow"
  | "service-cycle"
  | "food-safety"
  | "supply-chain"
  | "restaurant-finance"
  | "workforce-loop"
  | "guest-journey"
  | "revenue-management"
  | "multi-channel"
  | "sustainability-tech"
  | "executive-dashboard";

type Props = { kind: string; lang: Lang; layout?: VisualLayout };

const words = (lang: Lang, en: string[], fr: string[]) => lang === "en" ? en : fr;

export function RestaurantManagementVisual({ kind, lang, layout }: Props) {
  const data: Record<RestaurantManagementVisualKind, { title: string; description: string; labels: string[] }> = {
    "restaurant-system": {
      title: lang === "en" ? "The restaurant operating system" : "Le système opérationnel du restaurant",
      description: lang === "en" ? "Concept, product, people, service and profit must work as one operating promise." : "Concept, produit, équipes, service et profit doivent fonctionner comme une seule promesse opérationnelle.",
      labels: words(lang, ["Concept", "Product", "People", "Service", "Profit"], ["Concept", "Produit", "Équipes", "Service", "Profit"]),
    },
    "menu-engineering": {
      title: lang === "en" ? "A menu is a portfolio of decisions" : "Un menu est un portefeuille de décisions",
      description: lang === "en" ? "Popularity and contribution together show what to promote, redesign, price or remove." : "Popularité et contribution indiquent ensemble quoi promouvoir, repenser, tarifer ou retirer.",
      labels: words(lang, ["Cost", "Price", "Mix", "Margin", "Action"], ["Coût", "Prix", "Mix", "Marge", "Action"]),
    },
    "kitchen-flow": {
      title: lang === "en" ? "Mise en place protects the service" : "La mise en place protège le service",
      description: lang === "en" ? "Specification, preparation, production, pass control and learning turn ingredients into a consistent plate." : "Spécification, préparation, production, contrôle au passe et apprentissage transforment les ingrédients en assiette constante.",
      labels: words(lang, ["Spec", "Prep", "Cook", "Pass", "Learn"], ["Fiche", "Préparer", "Cuire", "Passe", "Apprendre"]),
    },
    "service-cycle": {
      title: lang === "en" ? "Service is a sequence, not a mood" : "Le service est une séquence, pas une humeur",
      description: lang === "en" ? "Welcome, guide, deliver, check and close each table with visible standards." : "Accueillir, guider, délivrer, vérifier et clôturer chaque table avec des standards visibles.",
      labels: words(lang, ["Welcome", "Guide", "Deliver", "Check", "Close"], ["Accueillir", "Guider", "Délivrer", "Vérifier", "Clôturer"]),
    },
    "food-safety": {
      title: lang === "en" ? "Food safety is a control chain" : "La sécurité alimentaire est une chaîne de contrôle",
      description: lang === "en" ? "Prevent, monitor, record, correct and verify: a safe kitchen makes evidence visible." : "Prévenir, surveiller, enregistrer, corriger et vérifier : une cuisine sûre rend les preuves visibles.",
      labels: words(lang, ["Prevent", "Monitor", "Record", "Correct", "Verify"], ["Prévenir", "Surveiller", "Enregistrer", "Corriger", "Vérifier"]),
    },
    "supply-chain": {
      title: lang === "en" ? "Control the product before it reaches the plate" : "Contrôler le produit avant l'assiette",
      description: lang === "en" ? "Specification, order, receive, store and issue protect quality, availability and cost." : "Spécifier, commander, réceptionner, stocker et sortir protègent qualité, disponibilité et coût.",
      labels: words(lang, ["Specify", "Order", "Receive", "Store", "Issue"], ["Spécifier", "Commander", "Réceptionner", "Stocker", "Sortir"]),
    },
    "restaurant-finance": {
      title: lang === "en" ? "Prime cost connects the P&L to the pass" : "Le prime cost relie le P&L au passe",
      description: lang === "en" ? "Sales, food, beverage and labor decisions determine contribution one service at a time." : "Les décisions de ventes, food, beverage et travail déterminent la contribution à chaque service.",
      labels: words(lang, ["Sales", "Food", "Labor", "Prime cost", "Contribution"], ["Ventes", "Food", "Travail", "Prime cost", "Contribution"]),
    },
    "workforce-loop": {
      title: lang === "en" ? "People capacity is service capacity" : "La capacité des équipes est la capacité de service",
      description: lang === "en" ? "Forecast covers, roster capability, coach the standard and retain the people who deliver it." : "Prévoir les couverts, planifier les compétences, coacher le standard et retenir les équipes qui le délivrent.",
      labels: words(lang, ["Covers", "Roster", "Train", "Coach", "Retain"], ["Couverts", "Planning", "Former", "Coacher", "Retenir"]),
    },
    "guest-journey": {
      title: lang === "en" ? "The guest journey is the quality map" : "Le parcours client est la carte de la qualité",
      description: lang === "en" ? "Moments of truth reveal where an operational detail becomes a remembered experience." : "Les moments de vérité montrent où un détail opérationnel devient une expérience mémorable.",
      labels: words(lang, ["Discover", "Book", "Arrive", "Dine", "Return"], ["Découvrir", "Réserver", "Arriver", "Dîner", "Revenir"]),
    },
    "revenue-management": {
      title: lang === "en" ? "Restaurant revenue management balances demand and capacity" : "Le revenue management restaurant équilibre demande et capacité",
      description: lang === "en" ? "Use daypart demand, table time, menu mix and occasion to improve total contribution." : "Utiliser demande par service, durée de table, mix menu et occasion pour améliorer la contribution totale.",
      labels: words(lang, ["Forecast", "Capacity", "Mix", "Price", "Yield"], ["Prévoir", "Capacité", "Mix", "Prix", "Yield"]),
    },
    "multi-channel": {
      title: lang === "en" ? "One brand, several demand channels" : "Une marque, plusieurs canaux de demande",
      description: lang === "en" ? "Dine-in, takeaway, delivery, events and partnerships need clear economics and one guest promise." : "Sur place, à emporter, livraison, événements et partenariats ont besoin d'une économie claire et d'une promesse unique.",
      labels: words(lang, ["Reach", "Convert", "Deliver", "Learn", "Retain"], ["Atteindre", "Convertir", "Délivrer", "Apprendre", "Retenir"]),
    },
    "sustainability-tech": {
      title: lang === "en" ? "Responsible operations need evidence" : "Une opération responsable a besoin de preuves",
      description: lang === "en" ? "Measure waste, energy, water and data quality before claiming improvement." : "Mesurer déchets, énergie, eau et qualité des données avant d'affirmer une amélioration.",
      labels: words(lang, ["Measure", "Reduce", "Reuse", "Digitise", "Verify"], ["Mesurer", "Réduire", "Réutiliser", "Digitaliser", "Vérifier"]),
    },
    "executive-dashboard": {
      title: lang === "en" ? "The restaurant dashboard creates choices" : "Le tableau de bord du restaurant crée des choix",
      description: lang === "en" ? "A few leading and outcome indicators turn service signals into accountable action." : "Quelques indicateurs avancés et de résultat transforment les signaux du service en actions responsables.",
      labels: words(lang, ["Signal", "Result", "Risk", "Owner", "Action"], ["Signal", "Résultat", "Risque", "Responsable", "Action"]),
    },
  };
  const [resolvedKind, encodedLayout] = kind.split(":");
  const item = data[resolvedKind as RestaurantManagementVisualKind];
  const resolvedLayout = layout ?? (encodedLayout as VisualLayout | undefined) ?? "flow";
  return <DiverseLessonVisual
    lang={lang}
    title={item.title}
    description={item.description}
    labels={item.labels}
    layout={resolvedLayout}
    className={`restaurant-management-visual-art restaurant-management-${resolvedKind}`}
    flowClassName="restaurant-management-flow"
  />;
}
