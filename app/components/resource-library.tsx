"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Lang } from "../lib/locale";
import appendixCatalog from "../lib/appendix-catalog.json";

type ResourceItem = {
  id: string;
  type: { en: string; fr: string };
  department: { en: string; fr: string };
  course: { en: string; fr: string };
  title: { en: string; fr: string };
  description: { en: string; fr: string };
  href: string;
  download?: boolean;
  formats?: Array<"pdf" | "docx" | "xlsx">;
};

export const resourceData: ResourceItem[] = [
  { id: "revenue-controls", type: { en: "Checklist", fr: "Checklist" }, department: { en: "Revenue", fr: "Revenue" }, course: { en: "Revenue Management", fr: "Gestion des revenus" }, title: { en: "Revenue controls starter checklist", fr: "Checklist de départ des contrôles de revenu" }, description: { en: "A practical daily and weekly control list for rates, inventory, pickup, parity and follow-up.", fr: "Une liste pratique de contrôles quotidiens et hebdomadaires pour les tarifs, l’inventaire, le pickup, la parité et le suivi." }, href: "/resources/revenue-controls-starter-" },
  { id: "revpar-practice", type: { en: "Worksheet", fr: "Fiche pratique" }, department: { en: "Revenue", fr: "Revenue" }, course: { en: "Revenue Management", fr: "Gestion des revenus" }, title: { en: "RevPAR practice example", fr: "Exemple de calcul RevPAR" }, description: { en: "A worked example that connects occupancy, ADR and RevPAR to a management decision.", fr: "Un exemple calculé qui relie occupation, ADR et RevPAR à une décision managériale." }, href: "/resources/revpar-practice-" },
  { id: "forecast-assumption-log", type: { en: "Forecast template", fr: "Template de prévision" }, department: { en: "Forecasting", fr: "Prévision" }, course: { en: "Forecasting & Business Analysis", fr: "Prévision et analyse" }, title: { en: "Forecast assumption log", fr: "Journal des hypothèses de prévision" }, description: { en: "Record the assumptions, risks, evidence and changes behind each forecast version.", fr: "Documentez les hypothèses, risques, preuves et changements qui soutiennent chaque version de prévision." }, href: "/resources/forecast-assumption-log-" },
  { id: "forecast-daily-template", type: { en: "Daily template", fr: "Template quotidien" }, department: { en: "Forecasting", fr: "Prévision" }, course: { en: "Forecasting & Business Analysis", fr: "Prévision et analyse" }, title: { en: "Daily forecast template", fr: "Template de prévision quotidienne" }, description: { en: "A daily operating sheet for OTB, pickup, pace, cancellations, demand signals and forecast actions.", fr: "Une fiche quotidienne pour l’OTB, le pickup, le rythme, les annulations, les signaux de demande et les actions." }, href: "/resources/forecast-daily-template-" },
  { id: "ota-commission", type: { en: "Calculator guide", fr: "Guide calculateur" }, department: { en: "Online distribution", fr: "Distribution en ligne" }, course: { en: "Online Distribution & OTAs", fr: "Distribution en ligne et OTA" }, title: { en: "OTA commission calculator", fr: "Calculateur de commission OTA" }, description: { en: "Compare agency and merchant economics, commission cost and net room revenue.", fr: "Comparez l’économie agence et merchant, le coût de commission et le revenu net chambre." }, href: "/resources/ota-commission-calculator-" },
  { id: "ota-checklist", type: { en: "Checklist", fr: "Checklist" }, department: { en: "Online distribution", fr: "Distribution en ligne" }, course: { en: "Online Distribution & OTAs", fr: "Distribution en ligne et OTA" }, title: { en: "OTA daily operating checklist", fr: "Checklist quotidienne OTA" }, description: { en: "Check rates, availability, restrictions, content, payments, parity and unresolved channel issues.", fr: "Contrôlez les tarifs, disponibilités, restrictions, contenus, paiements, parité et incidents de canal." }, href: "/resources/ota-daily-checklist-" },
  { id: "rate-meal-plan", type: { en: "Mapping matrix", fr: "Matrice de mapping" }, department: { en: "Online distribution", fr: "Distribution en ligne" }, course: { en: "Online Distribution & OTAs", fr: "Distribution en ligne et OTA" }, title: { en: "Rate-plan and meal-plan mapping", fr: "Mapping des plans tarifaires et repas" }, description: { en: "Map room types, rate plans, cancellation rules and meal inclusions consistently across channels.", fr: "Mappez de façon cohérente les types de chambres, plans tarifaires, règles d’annulation et repas par canal." }, href: "/resources/rate-meal-plan-mapping-" },
  { id: "distribution-incident", type: { en: "Incident log", fr: "Journal d’incidents" }, department: { en: "Online distribution", fr: "Distribution en ligne" }, course: { en: "Online Distribution & OTAs", fr: "Distribution en ligne et OTA" }, title: { en: "Distribution incident log", fr: "Journal des incidents de distribution" }, description: { en: "Capture the issue, guest impact, channel evidence, owner, action and closure time.", fr: "Capturez l’incident, l’impact client, les preuves du canal, le responsable, l’action et la clôture." }, href: "/resources/distribution-incident-log-" },
  { id: "b2b-segmentation", type: { en: "Partner worksheet", fr: "Fiche partenaire" }, department: { en: "B2B & wholesale", fr: "B2B et wholesale" }, course: { en: "B2B & Wholesale Distribution", fr: "Distribution B2B et wholesale" }, title: { en: "B2B partner segmentation worksheet", fr: "Fiche de segmentation partenaire B2B" }, description: { en: "Classify partners by market, production, payment behaviour, strategic value and operational risk.", fr: "Classez les partenaires par marché, production, comportement de paiement, valeur stratégique et risque opérationnel." }, href: "/resources/b2b-partner-segmentation-" },
  { id: "b2b-contract", type: { en: "Contract tool", fr: "Outil contrat" }, department: { en: "B2B & wholesale", fr: "B2B et wholesale" }, course: { en: "B2B & Wholesale Distribution", fr: "Distribution B2B et wholesale" }, title: { en: "B2B contract term sheet", fr: "Fiche de conditions du contrat B2B" }, description: { en: "Structure rates, release periods, payment terms, stop sales, clauses and approval points before signature.", fr: "Structurez tarifs, release, paiements, stop sales, clauses et validations avant signature." }, href: "/resources/b2b-contract-term-sheet-" },
  { id: "b2b-allotment", type: { en: "Control log", fr: "Journal de contrôle" }, department: { en: "B2B & wholesale", fr: "B2B et wholesale" }, course: { en: "B2B & Wholesale Distribution", fr: "Distribution B2B et wholesale" }, title: { en: "Allotment and stop-sale log", fr: "Journal allotement et stop sale" }, description: { en: "Control allotments, release deadlines, pickup, stop sales, reconfirmation and returned inventory.", fr: "Contrôlez allotements, deadlines de release, pickup, stop sales, reconfirmations et inventaire rendu." }, href: "/resources/b2b-allotment-stop-sale-log-" },
  { id: "b2b-reconciliation", type: { en: "Finance worksheet", fr: "Fiche finance" }, department: { en: "B2B & wholesale", fr: "B2B et wholesale" }, course: { en: "B2B & Wholesale Distribution", fr: "Distribution B2B et wholesale" }, title: { en: "B2B reconciliation sheet", fr: "Fiche de rapprochement B2B" }, description: { en: "Reconcile production, invoices, commissions, net rates, taxes, disputes and outstanding balances.", fr: "Rapprochez production, factures, commissions, tarifs nets, taxes, litiges et soldes ouverts." }, href: "/resources/b2b-reconciliation-sheet-" },
  { id: "reservation-audit", type: { en: "Audit sheet", fr: "Fiche audit" }, department: { en: "Reservations", fr: "Réservations" }, course: { en: "Reservations Management", fr: "Gestion des réservations" }, title: { en: "Reservation audit sheet", fr: "Fiche d’audit des réservations" }, description: { en: "Audit source, rate, guarantee, room type, notes, payment, correspondence and follow-up quality.", fr: "Auditez source, tarif, garantie, type de chambre, notes, paiement, correspondance et suivi." }, href: "/resources/reservation-audit-sheet-" },
  { id: "reservation-communication", type: { en: "Communication pack", fr: "Pack communication" }, department: { en: "Reservations", fr: "Réservations" }, course: { en: "Reservations Management", fr: "Gestion des réservations" }, title: { en: "Reservation communication templates", fr: "Modèles de communication réservation" }, description: { en: "Professional templates for confirmation, amendment, cancellation, payment request and pre-arrival contact.", fr: "Des modèles professionnels pour confirmation, modification, annulation, demande de paiement et pré-arrivée." }, href: "/resources/reservation-communication-templates-" },
  { id: "reservation-quality", type: { en: "Quality checklist", fr: "Checklist qualité" }, department: { en: "Reservations", fr: "Réservations" }, course: { en: "Reservations Management", fr: "Gestion des réservations" }, title: { en: "Reservations quality checklist", fr: "Checklist qualité des réservations" }, description: { en: "A repeatable control for accuracy, completeness, commercial opportunity and guest-ready information.", fr: "Un contrôle répétable de la précision, complétude, opportunités commerciales et informations prêtes pour le client." }, href: "/resources/reservations-quality-checklist-" },
  { id: "group-rooming", type: { en: "Group template", fr: "Template groupe" }, department: { en: "Reservations", fr: "Réservations" }, course: { en: "Reservations Management", fr: "Gestion des réservations" }, title: { en: "Group rooming list", fr: "Rooming list groupe" }, description: { en: "Organise names, room types, sharing, arrival, departure, payment and special requirements for groups.", fr: "Organisez noms, types de chambres, partage, arrivée, départ, paiement et besoins spéciaux des groupes." }, href: "/resources/group-rooming-list-" },
  { id: "arrival-control", type: { en: "Front office checklist", fr: "Checklist réception" }, department: { en: "Front office", fr: "Réception" }, course: { en: "Front Office Management", fr: "Gestion de la réception" }, title: { en: "Front office arrival control", fr: "Contrôle des arrivées réception" }, description: { en: "Prioritise VIP, groups, accessibility, early arrivals, payment gaps, room readiness and exceptions.", fr: "Priorisez VIP, groupes, accessibilité, arrivées matinales, écarts de paiement, chambres et exceptions." }, href: "/resources/front-office-arrival-control-" },
  { id: "cashier-balance", type: { en: "Cash control", fr: "Contrôle caisse" }, department: { en: "Front office", fr: "Réception" }, course: { en: "Front Office Management", fr: "Gestion de la réception" }, title: { en: "Front office cashier balance", fr: "Balance caisse réception" }, description: { en: "Reconcile opening float, receipts, postings, paid-outs, corrections, deposits and closing balance.", fr: "Rapprochez fond de caisse, encaissements, imputations, paid-outs, corrections, dépôts et solde de clôture." }, href: "/resources/front-office-cashier-balance-" },
  { id: "shift-handover", type: { en: "Shift template", fr: "Template transmission" }, department: { en: "Front office", fr: "Réception" }, course: { en: "Front Office Management", fr: "Gestion de la réception" }, title: { en: "Front office shift handover", fr: "Transmission de shift réception" }, description: { en: "Transfer open guest cases, room issues, money controls, arrivals, departures and follow-up ownership.", fr: "Transmettez dossiers clients, problèmes chambres, contrôles financiers, arrivées, départs et responsabilités." }, href: "/resources/front-office-shift-handover-" },
  { id: "commercial-plan", type: { en: "Strategy template", fr: "Template stratégie" }, department: { en: "Commercial", fr: "Commercial" }, course: { en: "Hotel Commercial Strategy", fr: "Stratégie commerciale hôtelière" }, title: { en: "Hotel commercial plan", fr: "Plan commercial hôtelier" }, description: { en: "Connect market position, segments, channels, pricing, sales, marketing, operations and profit.", fr: "Reliez positionnement marché, segments, canaux, prix, ventes, marketing, opérations et profit." }, href: "/resources/hotel-commercial-plan-" },
  { id: "meeting-pack", type: { en: "Meeting pack", fr: "Pack réunion" }, department: { en: "Commercial", fr: "Commercial" }, course: { en: "Hotel Commercial Strategy", fr: "Stratégie commerciale hôtelière" }, title: { en: "Commercial meeting pack", fr: "Pack de réunion commerciale" }, description: { en: "Prepare a disciplined meeting around performance, market signals, actions, owners, dates and decisions.", fr: "Préparez une réunion structurée autour de performance, signaux marché, actions, responsables, dates et décisions." }, href: "/resources/commercial-meeting-pack-" },
  { id: "thirty-sixty-ninety", type: { en: "Action plan", fr: "Plan d’action" }, department: { en: "Commercial", fr: "Commercial" }, course: { en: "Hotel Commercial Strategy", fr: "Stratégie commerciale hôtelière" }, title: { en: "30 / 60 / 90-day commercial plan", fr: "Plan commercial 30 / 60 / 90 jours" }, description: { en: "Turn a diagnosis into sequenced priorities, owners, measures and executive review points.", fr: "Transformez un diagnostic en priorités séquencées, responsables, mesures et points de revue direction." }, href: "/resources/30-60-90-commercial-plan-" },
  { id: "hotel-plan", type: { en: "Operating plan", fr: "Plan d’exploitation" }, department: { en: "Hotel management", fr: "Management hôtelier" }, course: { en: "Hotel Management", fr: "Management hôtelier" }, title: { en: "Hotel management operating plan", fr: "Plan d’exploitation hôtelier" }, description: { en: "A whole-hotel management frame covering people, rooms, F&B, engineering, finance, quality and risk.", fr: "Un cadre de management hôtelier couvrant équipes, chambres, F&B, technique, finance, qualité et risques." }, href: "/resources/hotel-management-plan-" },
  { id: "hotel-daily-brief", type: { en: "Daily brief", fr: "Brief quotidien" }, department: { en: "Hotel management", fr: "Management hôtelier" }, course: { en: "Hotel Management", fr: "Management hôtelier" }, title: { en: "Daily hotel management brief", fr: "Brief quotidien de management hôtelier" }, description: { en: "Align departments around today’s arrivals, departures, service risks, people, commercial priorities and follow-up.", fr: "Alignez les services sur les arrivées, départs, risques de service, équipes, priorités commerciales et suivi du jour." }, href: "/resources/hotel-management-daily-brief-" },
  { id: "restaurant-plan", type: { en: "Operating plan", fr: "Plan d’exploitation" }, department: { en: "Restaurant", fr: "Restauration" }, course: { en: "Restaurant Management", fr: "Management de la restauration" }, title: { en: "Restaurant management operating plan", fr: "Plan d’exploitation restaurant" }, description: { en: "Connect concept, menu, kitchen, service, safety, people, guest experience, revenue and contribution.", fr: "Reliez concept, carte, cuisine, service, sécurité, équipes, expérience client, revenu et contribution." }, href: "/resources/restaurant-management-plan-" },
  { id: "restaurant-brief", type: { en: "Service brief", fr: "Brief de service" }, department: { en: "Restaurant", fr: "Restauration" }, course: { en: "Restaurant Management", fr: "Management de la restauration" }, title: { en: "Daily restaurant service brief", fr: "Brief quotidien de service restaurant" }, description: { en: "Prepare the team for covers, bookings, menu risks, service standards, staffing, upselling and recovery.", fr: "Préparez l’équipe pour couverts, réservations, risques menu, standards, staffing, vente additionnelle et recovery." }, href: "/resources/restaurant-daily-brief-" },
  { id: "hotel-operations-toolkit", type: { en: "Operations toolkit", fr: "Boîte à outils opérationnelle" }, department: { en: "All departments", fr: "Tous les services" }, course: { en: "Whole-hotel operations", fr: "Opérations hôtelières" }, title: { en: "Hotel Operations Toolkit", fr: "Boîte à outils des opérations hôtelières" }, description: { en: "A practical collection of editable reports, forms, checklists and trackers for reception, housekeeping, maintenance, revenue, distribution, F&B, finance, security, HR and sales.", fr: "Une collection pratique de rapports, formulaires, checklists et tableaux éditables pour la réception, le housekeeping, la maintenance, le revenue, la distribution, la restauration, la finance, la sécurité, les RH et les ventes." }, href: "/resources/hotel-operations-toolkit-", formats: ["pdf", "docx", "xlsx"] },
  { id: "hotel-operations-appendix-index", type: { en: "Master index", fr: "Index principal" }, department: { en: "All departments", fr: "Tous les services" }, course: { en: "Whole-hotel operations", fr: "Opérations hôtelières" }, title: { en: "Hotel Operations Appendix Index", fr: "Index des annexes opérations hôtelières" }, description: { en: "A searchable and printable index of all 112 individual department forms, reports, checklists, worksheets and trackers.", fr: "Un index consultable et imprimable des 112 formulaires, rapports, checklists, fiches et tableaux de suivi par département." }, href: "/resources/hotel-operations-appendix-index-", formats: ["pdf", "docx"] },
  { id: "compression-case", type: { en: "Case study", fr: "Étude de cas" }, department: { en: "Integrated commercial", fr: "Commercial intégré" }, course: { en: "Revenue Management", fr: "Gestion des revenus" }, title: { en: "Compression-night decision case", fr: "Étude de cas : décision sur une nuit de compression" }, description: { en: "Test pricing, CTA, group displacement, total revenue and operational trade-offs in one realistic decision.", fr: "Testez prix, CTA, déplacement groupe, revenu total et arbitrages opérationnels dans une décision réaliste." }, href: "/courses/revenue-management", download: false },
];

const appendixDepartments: Record<string, { en: string; fr: string; courseEn: string; courseFr: string }> = {
  reception: { en: "Reception and Front Office", fr: "Réception et Front Office", courseEn: "Front Office Management", courseFr: "Gestion de la réception" },
  reservations: { en: "Reservations", fr: "Réservations", courseEn: "Reservations Management", courseFr: "Gestion des réservations" },
  housekeeping: { en: "Housekeeping", fr: "Housekeeping", courseEn: "Housekeeping Operations", courseFr: "Opérations housekeeping" },
  maintenance: { en: "Maintenance and Engineering", fr: "Maintenance et Technique", courseEn: "Hotel Operations", courseFr: "Opérations hôtelières" },
  revenue: { en: "Revenue and Commercial", fr: "Revenue et Commercial", courseEn: "Revenue Management", courseFr: "Gestion des revenus" },
  distribution: { en: "Online Distribution and OTAs", fr: "Distribution en ligne et OTA", courseEn: "Online Distribution and OTAs", courseFr: "Distribution en ligne et OTA" },
  b2b: { en: "B2B and Wholesale", fr: "B2B et Wholesale", courseEn: "B2B and Wholesale Distribution", courseFr: "Distribution B2B et wholesale" },
  fb: { en: "Food and Beverage", fr: "Restauration", courseEn: "Restaurant Management", courseFr: "Management de la restauration" },
  finance: { en: "Finance and Cashiering", fr: "Finance et Caisse", courseEn: "Hotel Management", courseFr: "Management hôtelier" },
  security: { en: "Security and Emergencies", fr: "Sécurité et Urgences", courseEn: "Hotel Management", courseFr: "Management hôtelier" },
  hr: { en: "Human Resources and Training", fr: "Ressources humaines et Formation", courseEn: "Hotel Management", courseFr: "Management hôtelier" },
  sales: { en: "Sales, Groups and Events", fr: "Ventes, Groupes et Événements", courseEn: "Hotel Commercial Strategy", courseFr: "Stratégie commerciale hôtelière" },
};

const appendixKindFr: Record<string, string> = {
  report: "Rapport",
  form: "Formulaire",
  sheet: "Fiche",
  log: "Journal",
  checklist: "Checklist",
  template: "Template",
  "audit sheet": "Fiche audit",
  "follow-up": "Suivi",
  templates: "Modèles",
  tracker: "Suivi",
  "meeting pack": "Pack réunion",
  dashboard: "Tableau de bord",
  worksheet: "Fiche pratique",
  calendar: "Calendrier",
  calculator: "Calculateur",
  comparison: "Comparaison",
  reconciliation: "Rapprochement",
  "mapping sheet": "Fiche mapping",
  audit: "Audit",
  analysis: "Analyse",
  schedule: "Planning",
  control: "Contrôle",
  record: "Compte rendu",
  briefing: "Briefing",
  "function sheet": "Fiche fonction",
  summary: "Synthèse",
  "term sheet": "Fiche conditions",
  review: "Revue",
};

function titleCase(value: string) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const appendixResourceData: ResourceItem[] = appendixCatalog.map((item) => {
  const department = appendixDepartments[item.department];
  const kindEn = titleCase(item.kind);
  const kindFr = appendixKindFr[item.kind] ?? "Ressource";
  return {
    id: `appendix-${item.id}`,
    type: { en: kindEn, fr: kindFr },
    department: { en: department.en, fr: department.fr },
    course: { en: department.courseEn, fr: department.courseFr },
    title: { en: item.en, fr: item.fr },
    description: {
      en: `Printable and editable ${item.kind} for ${department.en}. Record the evidence, owner, deadline and closure required for professional hotel operations.`,
      fr: `${kindFr} imprimable et éditable pour ${department.fr}. Notez la preuve, le responsable, l'échéance et la clôture nécessaires aux opérations hôtelières professionnelles.`,
    },
    href: `/resources/appendix-${item.id}-`,
    formats: ["pdf", "docx"],
  };
});

export const allResourceData: ResourceItem[] = [...resourceData, ...appendixResourceData];

export function ResourceLibrary({ lang }: { lang: Lang }) {
  const [term, setTerm] = useState("");
  const [department, setDepartment] = useState("all");
  const [type, setType] = useState("all");
  const items = allResourceData;
  const labels = lang === "en" ? {
    search: "Search resources",
    placeholder: "Search by title, department or topic",
    department: "Department",
    type: "Resource type",
    allDepartments: "All departments",
    allTypes: "All types",
    showing: "Showing",
    resources: "resources",
    free: "Free educational resource",
    download: "Download",
    open: "Open case",
    file: "PDF and editable Word download",
    pdf: "PDF",
    word: "Word",
    excel: "Excel",
    case: "Course case study",
    empty: "No resources match this search. Try another term or clear a filter.",
  } : {
    search: "Rechercher une ressource",
    placeholder: "Rechercher par titre, service ou sujet",
    department: "Service",
    type: "Type de ressource",
    allDepartments: "Tous les services",
    allTypes: "Tous les types",
    showing: "Résultats",
    resources: "ressources",
    free: "Ressource pédagogique gratuite",
    download: "Télécharger",
    open: "Ouvrir l’étude",
    file: "Téléchargement PDF et Word éditable",
    pdf: "PDF",
    word: "Word",
    excel: "Excel",
    case: "Étude de cas du cours",
    empty: "Aucune ressource ne correspond à cette recherche. Essayez un autre terme ou effacez un filtre.",
  };
  const departments = [...new Set(items.map((item) => item.department[lang]))];
  const types = [...new Set(items.map((item) => item.type[lang]))];
  const filtered = useMemo(() => {
    const query = term.trim().toLowerCase();
    return items.filter((item) => {
      const haystack = [item.title[lang], item.description[lang], item.department[lang], item.course[lang], item.type[lang]].join(" ").toLowerCase();
      return (!query || haystack.includes(query)) && (department === "all" || item.department[lang] === department) && (type === "all" || item.type[lang] === type);
    });
  }, [department, items, lang, term, type]);

  return <section className="section resource-library" aria-labelledby="resource-library-title">
    <div className="container">
      <div className="resource-library-intro">
        <div>
          <div className="section-kicker">{lang === "en" ? "Practical library" : "Bibliothèque pratique"}</div>
          <h2 id="resource-library-title">{lang === "en" ? "Download, adapt and use the tools behind the lessons" : "Téléchargez, adaptez et utilisez les outils des leçons"}</h2>
          <p>{lang === "en" ? "Every file is bilingual, free and designed as a starting point for coaching or property-level adaptation. Course pages link back here so learners can move from explanation to workplace practice." : "Chaque fichier est bilingue, gratuit et conçu comme un point de départ pour le coaching ou l’adaptation à l’établissement. Les pages de cours renvoient ici pour passer de l’explication à la pratique terrain."}</p>
        </div>
        <div className="resource-library-count"><strong>{appendixCatalog.length}</strong><span>{lang === "en" ? "individual appendices" : "annexes individuelles"}</span><strong>{items.filter((item) => item.download !== false).length}</strong><span>{lang === "en" ? "downloadable resources" : "ressources téléchargeables"}</span></div>
      </div>
      <div className="resource-toolbar">
        <label className="resource-search"><span>{labels.search}</span><input type="search" value={term} onChange={(event) => setTerm(event.target.value)} placeholder={labels.placeholder} /></label>
        <label><span>{labels.department}</span><select value={department} onChange={(event) => setDepartment(event.target.value)}><option value="all">{labels.allDepartments}</option>{departments.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
        <label><span>{labels.type}</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="all">{labels.allTypes}</option>{types.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
      </div>
      <div className="resource-results-meta" role="status">{labels.showing} {filtered.length} {labels.resources}</div>
      {filtered.length ? <div className="resource-grid">{filtered.map((item) => {
        const downloadable = item.download !== false;
        const formats = item.formats ?? ["pdf", "docx"];
        const formatLabels = { pdf: labels.pdf, docx: labels.word, xlsx: labels.excel };
        return <article className="resource-card resource-library-card" key={item.id}>
        <div className="resource-card-top"><span className="resource-type">{item.type[lang]}</span><span className="resource-course">{item.course[lang]}</span></div>
        <h3>{item.title[lang]}</h3>
        <p>{item.description[lang]}</p>
        <div className="resource-card-foot"><span className="resource-format">{downloadable ? labels.file : labels.case}</span>{downloadable ? <div className="resource-actions">{formats.map((format) => <a className="resource-action" key={format} href={`${item.href}${lang}.${format}`} download>{formatLabels[format]} <span aria-hidden="true">↓</span></a>)}</div> : <Link className="resource-action" href={`/${lang}${item.href}`}>{labels.open}</Link>}</div>
      </article>;
      })}</div> : <div className="empty-state">{labels.empty}</div>}
    </div>
  </section>;
}
