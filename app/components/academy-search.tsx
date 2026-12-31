"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Lang } from "../lib/locale";
import { dictionary } from "./hotel-dictionary";
import { allResourceData } from "./resource-library";

type SearchRecord = {
  id: string;
  kind: { en: string; fr: string };
  title: { en: string; fr: string };
  summary: { en: string; fr: string };
  keywords: { en: string; fr: string };
  href: string;
  download?: boolean;
};

const courseRecords: SearchRecord[] = [
  { id: "course-revenue", kind: { en: "Course", fr: "Cours" }, title: { en: "Revenue Management", fr: "Gestion des revenus hôteliers" }, summary: { en: "Protect and optimize perishable hotel inventory through demand, pricing, controls and commercial decisions.", fr: "Protéger et optimiser l’inventaire hôtelier périssable grâce à la demande, aux prix, aux contrôles et aux décisions commerciales." }, keywords: { en: "occupancy ADR RevPAR dynamic pricing CTA CTD forecast cluster", fr: "occupation ADR RevPAR tarification dynamique CTA CTD prévision cluster" }, href: "/courses/revenue-management" },
  { id: "course-reservations", kind: { en: "Course", fr: "Cours" }, title: { en: "Reservations Management", fr: "Gestion des réservations" }, summary: { en: "Build accurate, commercial and guest-centred reservation control from enquiry to arrival.", fr: "Maîtriser les réservations avec précision, sens commercial et orientation client, de la demande à l’arrivée." }, keywords: { en: "reservation lifecycle rooming list guarantee amendment cancellation audit", fr: "cycle réservation rooming list garantie modification annulation audit" }, href: "/courses/reservations-management" },
  { id: "course-ota", kind: { en: "Course", fr: "Cours" }, title: { en: "Online Distribution and OTAs", fr: "Distribution en ligne et gestion des OTA" }, summary: { en: "Operate OTA, direct, metasearch and connectivity channels with commercial and payment control.", fr: "Piloter les OTA, le direct, le metasearch et la connectivité avec maîtrise commerciale et financière." }, keywords: { en: "Booking Expedia Agoda agency merchant commission channel manager rate meal plan", fr: "Booking Expedia Agoda agence merchant commission channel manager plan tarifaire repas" }, href: "/courses/online-distribution" },
  { id: "course-b2b", kind: { en: "Course", fr: "Cours" }, title: { en: "B2B and Wholesale Distribution", fr: "Distribution B2B et wholesale" }, summary: { en: "Manage contracts, allotments, releases, partner economics, settlement and risk.", fr: "Gérer contrats, allotements, releases, économie partenaire, règlement et risques." }, keywords: { en: "FIT bedbank tour operator DMC net rate free sale stop sale contract", fr: "FIT bedbank tour opérateur DMC tarif net free sale stop sale contrat" }, href: "/courses/b2b-wholesale" },
  { id: "course-front-office", kind: { en: "Course", fr: "Cours" }, title: { en: "Front Office Management", fr: "Gestion de la réception" }, summary: { en: "Lead the guest journey and daily hotel operation through service, room and cash controls.", fr: "Piloter le parcours client et l’opération hôtelière quotidienne par les contrôles de service, chambres et caisse." }, keywords: { en: "check in checkout cashier night audit room discrepancy complaint recovery", fr: "check-in check-out caisse night audit différence chambre plainte recovery" }, href: "/courses/front-office" },
  { id: "course-forecasting", kind: { en: "Course", fr: "Cours" }, title: { en: "Forecasting and Business Analysis", fr: "Prévision et analyse commerciale" }, summary: { en: "Turn hotel data into transparent forecasts, scenarios, accuracy reviews and decisions.", fr: "Transformer les données hôtelières en prévisions, scénarios, revues de précision et décisions claires." }, keywords: { en: "OTB pickup pace booking curve MAPE WAPE Excel scenario unconstrained", fr: "OTB pickup rythme courbe réservation MAPE WAPE Excel scénario demande non contrainte" }, href: "/courses/forecasting-business-analysis" },
  { id: "course-commercial", kind: { en: "Course", fr: "Cours" }, title: { en: "Hotel Commercial Strategy", fr: "Stratégie commerciale hôtelière" }, summary: { en: "Connect market position, segments, channels, pricing, sales, marketing and profit.", fr: "Relier positionnement marché, segments, canaux, prix, ventes, marketing et rentabilité." }, keywords: { en: "positioning segments channels pricing sales marketing total revenue profit", fr: "positionnement segments canaux prix ventes marketing revenu total profit" }, href: "/courses/hotel-commercial-strategy" },
  { id: "course-hotel", kind: { en: "Course", fr: "Cours" }, title: { en: "Hotel Management", fr: "Management hôtelier" }, summary: { en: "Lead the complete hotel operating system from people and rooms to finance, quality and risk.", fr: "Piloter tout le système hôtelier, des équipes et chambres à la finance, la qualité et la gestion des risques." }, keywords: { en: "leadership housekeeping engineering finance procurement quality sustainability", fr: "leadership housekeeping technique finance achats qualité durabilité" }, href: "/courses/hotel-management" },
  { id: "course-restaurant", kind: { en: "Course", fr: "Cours" }, title: { en: "Restaurant Management", fr: "Management de la restauration" }, summary: { en: "Lead the F&B operation from concept and menu to service, contribution and guest trust.", fr: "Piloter l’opération F&B du concept et de la carte au service, à la contribution et à la confiance client." }, keywords: { en: "restaurant F&B menu kitchen service food safety covers contribution upselling", fr: "restaurant F&B carte cuisine service sécurité alimentaire couverts contribution vente additionnelle" }, href: "/courses/restaurant-management" },
];

const toolRecords: SearchRecord[] = [
  { id: "tool-revpar", kind: { en: "Tool", fr: "Outil" }, title: { en: "RevPAR calculator", fr: "Calculateur RevPAR" }, summary: { en: "Calculate occupancy, ADR and RevPAR and read the management meaning of the result.", fr: "Calculer occupation, ADR et RevPAR puis comprendre la signification managériale du résultat." }, keywords: { en: "occupancy ADR rooms revenue available rooms", fr: "occupation ADR revenu chambres chambres disponibles" }, href: "/tools" },
  { id: "tool-pickup", kind: { en: "Tool", fr: "Outil" }, title: { en: "Pickup and pace calculator", fr: "Calculateur pickup et pace" }, summary: { en: "Compare current on-the-books rooms with a reference pace at the same booking horizon.", fr: "Comparer les chambres OTB actuelles à un rythme de référence au même horizon de réservation." }, keywords: { en: "OTB pickup pace index booking horizon", fr: "OTB pickup indice rythme horizon réservation" }, href: "/tools" },
  { id: "tool-contribution", kind: { en: "Tool", fr: "Outil" }, title: { en: "Channel contribution calculator", fr: "Calculateur de contribution par canal" }, summary: { en: "Bridge gross room revenue to net contribution after commission and variable channel costs.", fr: "Relier le revenu brut chambre à la contribution nette après commission et coûts variables." }, keywords: { en: "commission payment promotion net contribution cost of sale", fr: "commission paiement promotion contribution nette coût de vente" }, href: "/tools" },
];

function buildSearchRecords(lang: Lang): SearchRecord[] {
  const dictionaryRecords = dictionary[lang].map((entry) => ({
    id: `dictionary-${entry.term.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    kind: { en: "Dictionary", fr: "Dictionnaire" },
    title: { en: entry.term, fr: entry.term },
    summary: { en: entry.definition, fr: entry.definition },
    keywords: { en: `${entry.category} hotel terminology`, fr: `${entry.category} terminologie hôtelière` },
    href: "/dictionary",
  }));
  const resources = allResourceData.map((resource) => {
    const downloadable = resource.download !== false;
    const format = resource.formats?.[0] ?? "pdf";
    return {
    id: `resource-${resource.id}`,
    kind: resource.type,
    title: resource.title,
    summary: resource.description,
    keywords: resource.department,
    href: downloadable ? `${resource.href}${lang}.${format}` : resource.href,
    download: downloadable,
  }; });
  return [...courseRecords, ...toolRecords, ...dictionaryRecords, ...resources];
}

export function AcademySearch({ lang }: { lang: Lang }) {
  const [term, setTerm] = useState("");
  const [kind, setKind] = useState("all");
  const records = useMemo(() => buildSearchRecords(lang), [lang]);
  const labels = lang === "en" ? {
    kicker: "Academy search",
    title: "Find the decision, lesson or tool you need",
    intro: "Search the connected academy across courses, interactive tools, the hotel dictionary and practical resources.",
    search: "Search the academy",
    placeholder: "Try “CTA”, “forecast”, “OTA commission” or “rooming list”",
    filter: "Content type",
    all: "All content",
    showing: "Showing",
    results: "results",
    open: "Open",
    download: "Download",
    start: "Start typing to search the academy.",
    empty: "No result matches this search. Try a broader hotel term.",
  } : {
    kicker: "Recherche académie",
    title: "Trouvez la décision, la leçon ou l’outil utile",
    intro: "Recherchez dans toute l’académie : cours, outils interactifs, dictionnaire hôtelier et ressources pratiques.",
    search: "Rechercher dans l’académie",
    placeholder: "Essayez « CTA », « prévision », « commission OTA » ou « rooming list »",
    filter: "Type de contenu",
    all: "Tout le contenu",
    showing: "Résultats",
    results: "résultats",
    open: "Ouvrir",
    download: "Télécharger",
    start: "Commencez à saisir pour rechercher dans l’académie.",
    empty: "Aucun résultat ne correspond à cette recherche. Essayez un terme hôtelier plus large.",
  };
  const kinds = [...new Set(records.map((record) => record.kind[lang]))];
  const filtered = useMemo(() => {
    const query = term.trim().toLowerCase();
    if (!query) return [];
    return records.filter((record) => {
      const haystack = [record.title[lang], record.summary[lang], record.keywords[lang], record.kind[lang]].join(" ").toLowerCase();
      return haystack.includes(query) && (kind === "all" || record.kind[lang] === kind);
    });
  }, [kind, lang, records, term]);

  return <section className="section academy-search" aria-labelledby="academy-search-title"><div className="container">
    <div className="academy-search-intro"><div><div className="section-kicker">{labels.kicker}</div><h2 id="academy-search-title">{labels.title}</h2><p>{labels.intro}</p></div><div className="academy-search-schema"><span>{lang === "en" ? "Structured index" : "Index structuré"}</span><strong>{records.length}</strong><span>{lang === "en" ? "searchable records" : "enregistrements indexés"}</span></div></div>
    <div className="academy-search-toolbar"><label><span>{labels.search}</span><input type="search" value={term} onChange={(event) => setTerm(event.target.value)} placeholder={labels.placeholder} /></label><label><span>{labels.filter}</span><select value={kind} onChange={(event) => setKind(event.target.value)}><option value="all">{labels.all}</option>{kinds.map((item) => <option key={item} value={item}>{item}</option>)}</select></label></div>
    {!term.trim() ? <div className="academy-search-hint">{labels.start}</div> : <div className="academy-search-results-meta" role="status">{labels.showing} {filtered.length} {labels.results}</div>}
    {term.trim() && (filtered.length ? <div className="academy-search-grid">{filtered.map((record) => <article className="academy-search-card" key={record.id}><div className="academy-search-card-top"><span>{record.kind[lang]}</span><span>{record.download ? (lang === "en" ? "Free download" : "Téléchargement gratuit") : (lang === "en" ? "Academy" : "Académie")}</span></div><h3>{record.title[lang]}</h3><p>{record.summary[lang]}</p>{record.download ? <a className="academy-search-action" href={record.href} download>{labels.download}</a> : <Link className="academy-search-action" href={`/${lang}${record.href}`}>{labels.open}</Link>}</article>)}</div> : <div className="empty-state">{labels.empty}</div>)}
  </div></section>;
}
