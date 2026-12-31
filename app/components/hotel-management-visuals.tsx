import type { Lang } from "../lib/locale";
import { DiverseLessonVisual, type VisualLayout } from "./visual-diversity";

export type HotelManagementVisualKind =
  | "hotel-system"
  | "leadership-rhythm"
  | "rooms-division"
  | "housekeeping-flow"
  | "food-service"
  | "engineering-cycle"
  | "finance-bridge"
  | "workforce-loop"
  | "guest-journey"
  | "risk-response"
  | "security-controls"
  | "sustainability-meter"
  | "supply-chain"
  | "executive-dashboard";

type Props = { kind: string; lang: Lang; layout?: VisualLayout };

const words = (lang: Lang, en: string[], fr: string[]) => lang === "en" ? en : fr;

export function HotelManagementVisual({ kind, lang, layout }: Props) {
  const data: Record<HotelManagementVisualKind, { title: string; description: string; labels: string[] }> = {
    "hotel-system": {
      title: lang === "en" ? "The hotel is one operating system" : "L'hôtel est un seul système opérationnel",
      description: lang === "en" ? "The guest experience and the financial result are created across connected departments." : "L'expérience client et le résultat financier sont créés par des services connectés.",
      labels: words(lang, ["Guest", "Rooms", "F&B", "People", "Finance"], ["Client", "Chambres", "F&B", "Équipes", "Finance"]),
    },
    "leadership-rhythm": {
      title: lang === "en" ? "Leadership becomes a rhythm" : "Le leadership devient un rythme",
      description: lang === "en" ? "Daily visibility, weekly decisions and monthly review keep the operation aligned." : "La visibilité quotidienne, les décisions hebdomadaires et la revue mensuelle alignent l'opération.",
      labels: words(lang, ["Brief", "Observe", "Decide", "Coach", "Review"], ["Brief", "Observer", "Décider", "Coacher", "Revoir"]),
    },
    "rooms-division": {
      title: lang === "en" ? "Rooms division connects demand to delivery" : "La division chambres relie demande et réalisation",
      description: lang === "en" ? "Reservations, Front Office and Housekeeping must share one version of room truth." : "Réservations, Réception et Housekeeping doivent partager une même vérité sur les chambres.",
      labels: words(lang, ["Book", "Prepare", "Sell", "Service", "Close"], ["Réserver", "Préparer", "Vendre", "Servir", "Clôturer"]),
    },
    "housekeeping-flow": {
      title: lang === "en" ? "Room readiness is a controlled flow" : "La disponibilité chambre est un flux contrôlé",
      description: lang === "en" ? "Status, priority, inspection and release protect both arrival experience and room revenue." : "Statut, priorité, inspection et libération protègent l'arrivée et le revenu chambre.",
      labels: words(lang, ["Dirty", "Clean", "Inspect", "Release", "Maintain"], ["Sale", "Nettoyer", "Inspecter", "Libérer", "Maintenir"]),
    },
    "food-service": {
      title: lang === "en" ? "F&B balances service, speed and cost" : "Le F&B équilibre service, vitesse et coût",
      description: lang === "en" ? "A good outlet protects the guest promise while managing covers, labor, waste and contribution." : "Un bon point de vente protège la promesse client tout en gérant couverts, travail, pertes et contribution.",
      labels: words(lang, ["Concept", "Menu", "Service", "Cost", "Review"], ["Concept", "Menu", "Service", "Coût", "Revue"]),
    },
    "engineering-cycle": {
      title: lang === "en" ? "Protect the asset before failure" : "Protéger l'actif avant la panne",
      description: lang === "en" ? "Preventive maintenance reduces disruption, emergency cost and guest-facing defects." : "La maintenance préventive réduit les interruptions, les coûts d'urgence et les défauts visibles par le client.",
      labels: words(lang, ["Inspect", "Plan", "Repair", "Verify", "Learn"], ["Inspecter", "Planifier", "Réparer", "Vérifier", "Apprendre"]),
    },
    "finance-bridge": {
      title: lang === "en" ? "From operating action to profit" : "De l'action opérationnelle au profit",
      description: lang === "en" ? "Managers improve profit by understanding revenue, variable cost, labor and controllable expense together." : "Les managers améliorent le profit en comprenant ensemble revenu, coût variable, travail et charges contrôlables.",
      labels: words(lang, ["Revenue", "Labor", "Cost", "GOP", "Cash"], ["Revenu", "Travail", "Coût", "GOP", "Trésorerie"]),
    },
    "workforce-loop": {
      title: lang === "en" ? "People planning is service planning" : "Planifier les équipes, c'est planifier le service",
      description: lang === "en" ? "Forecast demand, roster capability, coach the standard and learn from turnover." : "Prévoir la demande, planifier les compétences, coacher le standard et apprendre du turnover.",
      labels: words(lang, ["Demand", "Roster", "Train", "Coach", "Retain"], ["Demande", "Planning", "Former", "Coacher", "Retenir"]),
    },
    "guest-journey": {
      title: lang === "en" ? "Quality follows the guest journey" : "La qualité suit le parcours client",
      description: lang === "en" ? "Standards should be visible at each moment, not only measured after a complaint." : "Les standards doivent être visibles à chaque moment, pas seulement mesurés après une plainte.",
      labels: words(lang, ["Discover", "Book", "Arrive", "Stay", "Return"], ["Découvrir", "Réserver", "Arriver", "Séjourner", "Revenir"]),
    },
    "risk-response": {
      title: lang === "en" ? "A calm response protects people first" : "Une réponse calme protège d'abord les personnes",
      description: lang === "en" ? "Recognise, stabilise, communicate, document and recover in that order." : "Reconnaître, stabiliser, communiquer, documenter puis rétablir, dans cet ordre.",
      labels: words(lang, ["Recognise", "Stabilise", "Communicate", "Document", "Recover"], ["Reconnaître", "Stabiliser", "Communiquer", "Documenter", "Rétablir"]),
    },
    "security-controls": {
      title: lang === "en" ? "Protect information at every handover" : "Protéger l'information à chaque transmission",
      description: lang === "en" ? "Verify identity, limit access, protect privacy, record the signal and escalate safely." : "Vérifier l'identité, limiter l'accès, protéger la confidentialité, documenter le signal et escalader avec sécurité.",
      labels: words(lang, ["Identity", "Access", "Privacy", "Signal", "Escalate"], ["Identité", "Accès", "Confidentialité", "Signal", "Escalader"]),
    },
    "sustainability-meter": {
      title: lang === "en" ? "Sustainability needs a measurable baseline" : "La durabilité a besoin d'une base mesurable",
      description: lang === "en" ? "Measure the resource, change the process, engage the guest and verify the result." : "Mesurer la ressource, changer le processus, engager le client et vérifier le résultat.",
      labels: words(lang, ["Baseline", "Target", "Action", "Engage", "Verify"], ["Référence", "Objectif", "Action", "Engager", "Vérifier"]),
    },
    "supply-chain": {
      title: lang === "en" ? "Control the supply chain at each handover" : "Contrôler la chaîne d'approvisionnement à chaque transmission",
      description: lang === "en" ? "Specification, order, receive, store and issue are one control chain." : "Spécification, commande, réception, stockage et sortie forment une chaîne de contrôle.",
      labels: words(lang, ["Specify", "Source", "Order", "Receive", "Issue"], ["Spécifier", "Sourcer", "Commander", "Réceptionner", "Sortir"]),
    },
    "executive-dashboard": {
      title: lang === "en" ? "The executive dashboard turns signals into choices" : "Le tableau de bord exécutif transforme les signaux en choix",
      description: lang === "en" ? "A small set of leading and outcome indicators creates a shared management conversation." : "Un petit ensemble d'indicateurs avancés et de résultats crée une conversation managériale commune.",
      labels: words(lang, ["Signal", "Result", "Risk", "Owner", "Action"], ["Signal", "Résultat", "Risque", "Responsable", "Action"]),
    },
  };
  const [resolvedKind, encodedLayout] = kind.split(":");
  const item = data[resolvedKind as HotelManagementVisualKind];
  const resolvedLayout = layout ?? (encodedLayout as VisualLayout | undefined) ?? "flow";
  return <DiverseLessonVisual
    lang={lang}
    title={item.title}
    description={item.description}
    labels={item.labels}
    layout={resolvedLayout}
    className={`hotel-management-${resolvedKind}`}
    flowClassName="hotel-management-flow"
  />;
}
