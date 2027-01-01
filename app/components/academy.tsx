"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Lang } from "../lib/locale";
import { RevenueManagementCourseBody } from "./revenue-management-course";
import { OnlineDistributionCourseBody } from "./online-distribution-course";
import { ReservationsManagementCourseBody } from "./reservations-management-course";
import { B2BWholesaleCourseBody } from "./b2b-wholesale-course";
import { FrontOfficeCourseBody } from "./front-office-course";
import { ForecastingBusinessAnalysisCourseBody } from "./forecasting-business-analysis-course";
import { HotelCommercialStrategyCourseBody } from "./hotel-commercial-strategy-course";
import { HotelManagementCourseBody } from "./hotel-management-course";
import { RestaurantManagementCourseBody } from "./restaurant-management-course";
import { LearningDashboard } from "./learning-system";
import { HotelDictionary } from "./hotel-dictionary";
import { ResourceLibrary } from "./resource-library";
import { AcademySearch } from "./academy-search";

const courseData = {
  en: [
    ["01", "Revenue Management", "Protect and optimize perishable hotel inventory.", "Beginner → Advanced"],
    ["02", "Reservations Management", "Build accurate, commercial and guest-centred reservation control.", "Beginner → Advanced"],
    ["03", "OTA Distribution", "Operate online channels with control, clarity and profitability.", "Beginner → Advanced"],
    ["04", "B2B & Wholesale Distribution", "Manage contracts, allotments, releases and partner economics.", "Intermediate → Advanced"],
    ["05", "Front Office Management", "Lead the guest journey and the daily hotel operation.", "Beginner → Advanced"],
    ["06", "Forecasting & Business Analysis", "Turn hotel data into transparent commercial decisions.", "Beginner → Advanced"],
    ["07", "Hotel Commercial Strategy", "Connect market, pricing, distribution, sales and profit.", "Intermediate → Executive"],
    ["08", "Hotel Management", "Lead the complete hotel operation from people and rooms to profit and guest trust.", "Beginner → Advanced"],
    ["09", "Restaurant Management", "Lead the complete F&B operation from concept and product to service, contribution and guest trust.", "Beginner → Advanced"],
  ],
  fr: [
    ["01", "Gestion des revenus hôteliers", "Protéger et optimiser un inventaire hôtelier périssable.", "Débutant → Avancé"],
    ["02", "Gestion des réservations", "Maîtriser les réservations avec précision et sens commercial.", "Débutant → Avancé"],
    ["03", "Distribution via les OTA", "Piloter les canaux en ligne avec contrôle et rentabilité.", "Débutant → Avancé"],
    ["04", "Distribution B2B et wholesale", "Gérer les contrats, allotements, releases et partenaires.", "Intermédiaire → Avancé"],
    ["05", "Gestion de la réception", "Piloter le parcours client et l’opération hôtelière quotidienne.", "Débutant → Avancé"],
    ["06", "Prévision et analyse commerciale", "Transformer les données hôtelières en décisions claires.", "Débutant → Avancé"],
    ["07", "Stratégie commerciale hôtelière", "Relier marché, prix, distribution, ventes et rentabilité.", "Intermédiaire → Direction"],
    ["08", "Management hôtelier", "Piloter toute l'opération hôtelière, des équipes et chambres au profit et à la confiance client.", "Débutant → Avancé"],
    ["09", "Management de la restauration", "Piloter toute l'opération F&B, du concept et du produit au service, à la contribution et à la confiance client.", "Débutant → Avancé"],
  ],
} as const;

const copy = {
  en: {
    nav: ["Learning paths", "Courses", "Tools", "Resources", "Dictionary", "About"],
    language: "Français",
    eyebrow: "Free bilingual hospitality education",
    title: "Understand the hotel. Connect the decisions.",
    intro: "Practical learning for the people who make hotel demand, distribution, reservations, revenue and guest experience work together.",
    start: "Start a learning path",
    coursesCta: "Explore the courses",
    plateTop: "The academy brief",
    plateTitle: "Commercial intelligence, made practical.",
    plateItems: ["Revenue & forecasting", "Distribution & reservations", "Front office & strategy"],
    stats: [["09", "course families"], ["02", "complete languages"], ["€0", "learner cost"]],
    pathKicker: "Recommended starting point",
    pathTitle: "Hotel Commercial Foundations",
    pathText: "A guided route from the guest journey and hotel vocabulary to the commercial decisions behind occupancy, rates and distribution.",
    pathSteps: ["Hospitality foundations", "Reservations management", "Front office management", "Distribution & revenue"],
    pathCta: "View the path",
    courseKicker: "The curriculum",
    courseTitle: "Nine connected disciplines",
    courseText: "Learn the function. Then see the handover, the trade-off and the decision that connects it to the rest of the hotel.",
    toolsKicker: "Practice tools",
    toolsTitle: "A calculator should teach, not only calculate.",
    toolsText: "Every tool is built around a formula, a worked example and the management meaning of the result.",
    toolNames: [["RevPAR calculator", "Occupancy, ADR and RevPAR in one view."], ["Pickup & pace", "Read demand movement before the stay date."], ["Channel contribution", "Compare gross revenue with net value."]],
    toolCta: "Open the tools",
    trustKicker: "Built from the workplace",
    trustTitle: "Created by a hospitality professional, for hospitality professionals.",
    trustText: "The academy is shaped by Touhami Mgafad, certified hospitality trainer and Cluster Revenue, Distribution & Reservations Manager with more than ten years of practical experience.",
    aboutCta: "Meet the trainer",
    footerTag: "A free academy for connected hotel thinking.",
    searchPlaceholder: "Search courses, tools and hospitality terms",
    searchLabel: "Search result",
    searchEmpty: "Try “revenue”, “OTA”, “reservations” or “forecasting”.",
    searchNav: "Search",
  },
  fr: {
    nav: ["Parcours", "Cours", "Outils", "Ressources", "Dictionnaire", "À propos"],
    language: "English",
    eyebrow: "Éducation hôtelière bilingue et gratuite",
    title: "Comprendre l’hôtel. Relier les décisions.",
    intro: "Une formation pratique pour relier demande, distribution, réservations, revenu et expérience client.",
    start: "Commencer un parcours",
    coursesCta: "Explorer les cours",
    plateTop: "Le brief de l’académie",
    plateTitle: "L’intelligence commerciale, rendue pratique.",
    plateItems: ["Revenu et prévision", "Distribution et réservations", "Réception et stratégie"],
    stats: [["09", "familles de cours"], ["02", "langues complètes"], ["0 €", "coût apprenant"]],
    pathKicker: "Point de départ recommandé",
    pathTitle: "Fondamentaux commerciaux de l’hôtellerie",
    pathText: "Un parcours guidé du parcours client et du vocabulaire hôtelier vers les décisions commerciales liées à l’occupation, aux tarifs et à la distribution.",
    pathSteps: ["Fondamentaux hôteliers", "Gestion des réservations", "Gestion de la réception", "Distribution et revenu"],
    pathCta: "Voir le parcours",
    courseKicker: "Le curriculum",
    courseTitle: "Neuf disciplines connectées",
    courseText: "Comprendre une fonction, puis son lien avec les autres services, ses arbitrages et ses décisions.",
    toolsKicker: "Outils pratiques",
    toolsTitle: "Un calculateur doit expliquer, pas seulement calculer.",
    toolsText: "Chaque outil relie une formule, un exemple et la signification managériale du résultat.",
    toolNames: [["Calculateur RevPAR", "Occupation, ADR et RevPAR dans une seule vue."], ["Pickup et pace", "Lire le mouvement de la demande avant l’arrivée."], ["Contribution par canal", "Comparer le revenu brut et la valeur nette."],],
    toolCta: "Ouvrir les outils",
    trustKicker: "Né du terrain",
    trustTitle: "Créé par un professionnel de l’hôtellerie, pour les professionnels de l’hôtellerie.",
    trustText: "L’académie est portée par Touhami Mgafad, formateur hôtelier certifié et Cluster Revenue, Distribution & Reservations Manager avec plus de dix années d’expérience pratique.",
    aboutCta: "Découvrir le formateur",
    footerTag: "Une académie gratuite pour penser l’hôtel comme un système connecté.",
    searchPlaceholder: "Rechercher un cours, un outil ou un terme hôtelier",
    searchLabel: "Résultat de recherche",
    searchEmpty: "Essayez « revenue », « OTA », « réservations » ou « prévision ». ",
    searchNav: "Recherche",
  },
} as const;

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const base = `/${lang}`;
  const links = [
    `${base}/learning-paths`,
    `${base}/courses`,
    `${base}/tools`,
    `${base}/resources`,
    `${base}/dictionary`,
    `${base}/about`,
  ];
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href={base} aria-label="The Connected Hotel home">
          <img className="brand-mark brand-logo" src="/logo-on-dark.svg" alt="" aria-hidden="true" />
          <span className="brand-copy"><strong>The Connected Hotel</strong><span>Hospitality Academy</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {t.nav.map((label, index) => <Link key={label} href={links[index]}>{label}</Link>)}
        </nav>
        <Link className="header-search-link" href={`${base}/search`} aria-label={t.searchNav}><span aria-hidden="true">⌕</span>{t.searchNav}</Link>
        <Link className="lang-switch" href={lang === "en" ? "/fr" : "/en"} hrefLang={lang === "en" ? "fr" : "en"}>{t.language}</Link>
      </div>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const base = `/${lang}`;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand"><img className="brand-mark brand-logo" src="/logo-on-dark.svg" alt="" aria-hidden="true" /><span className="brand-copy"><strong>The Connected Hotel</strong><span>Hospitality Academy</span></span></div>
            <p>{copy[lang].footerTag}</p>
          </div>
          <div><h3>{lang === "en" ? "Learn" : "Apprendre"}</h3><div className="footer-links"><Link href={`${base}/courses`}>{lang === "en" ? "Courses" : "Cours"}</Link><Link href={`${base}/tools`}>{lang === "en" ? "Tools" : "Outils"}</Link><Link href={`${base}/resources`}>{lang === "en" ? "Resources" : "Ressources"}</Link><Link href={`${base}/search`}>{lang === "en" ? "Search" : "Recherche"}</Link></div></div>
          <div><h3>{lang === "en" ? "Academy" : "Académie"}</h3><div className="footer-links"><Link href={`${base}/dictionary`}>{lang === "en" ? "Dictionary" : "Dictionnaire"}</Link><Link href={`${base}/about`}>{lang === "en" ? "About the trainer" : "À propos"}</Link><span>{lang === "en" ? "Free access · No account required" : "Accès gratuit · Sans compte obligatoire"}</span></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 The Connected Hotel – Hospitality Academy</span><span>{lang === "en" ? "Free bilingual hospitality education" : "Formation hôtelière bilingue gratuite"}</span></div>
      </div>
    </footer>
  );
}

function SearchBox({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [term, setTerm] = useState("");
  const matches = useMemo(() => {
    const q = term.trim().toLowerCase();
    if (!q) return [];
    return courseData[lang].filter((course) => course.join(" ").toLowerCase().includes(q));
  }, [lang, term]);
  return <>
    <label className="search-box"><span aria-hidden="true">⌕</span><input value={term} onChange={(event) => setTerm(event.target.value)} placeholder={t.searchPlaceholder} aria-label={t.searchPlaceholder} /></label>
    {term && <div className="search-results"><strong>{t.searchLabel}</strong>{matches.length ? matches.map((course) => <p key={course[0]}>{course[1]} — {course[2]}</p>) : <p>{t.searchEmpty}</p>}</div>}
  </>;
}

export function AcademyHome({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const base = `/${lang}`;
  return <div className="site-shell"><SiteHeader lang={lang} />
    <main>
      <section className="hero"><div className="container hero-grid"><div><div className="eyebrow">{t.eyebrow}</div><h1>{t.title}</h1><p className="hero-copy">{t.intro}</p><div className="hero-actions"><Link className="button button-primary" href={`${base}/learning-paths`}>{t.start}</Link><Link className="button button-ghost" href={`${base}/courses`}>{t.coursesCta}</Link></div><SearchBox lang={lang} /></div><div className="hero-plate"><div className="hero-plate-top"><span>{t.plateTop}</span><span className="plate-number">01 / 09</span></div><div><h2>{t.plateTitle}</h2><ul className="plate-list">{t.plateItems.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="hero-plate-top"><span>English / Français</span><span>Free access</span></div></div></div></section>
      <div className="stats-strip"><div className="container stats-grid">{t.stats.map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></div>
      <section className="section"><div className="container"><div className="section-heading"><div><div className="section-kicker">{t.pathKicker}</div><h2>{t.pathTitle}</h2></div><p>{t.pathText}</p></div><div className="path-card"><div><h3>{lang === "en" ? "A connected route through the hotel" : "Un parcours connecté dans l’hôtel"}</h3><p>{lang === "en" ? "Start with the shared language of hospitality, then follow the handovers between reservations, front office, distribution and revenue." : "Commencez par le langage commun de l’hôtellerie, puis suivez les passerelles entre réservations, réception, distribution et revenu."}</p><Link className="card-link" href={`${base}/learning-paths`}>{t.pathCta}</Link></div><div className="path-map">{t.pathSteps.map((step) => <span key={step}>{step}</span>)}</div></div></div></section>
      <section className="section section-light" id="courses"><div className="container"><div className="section-heading"><div><div className="section-kicker">{t.courseKicker}</div><h2>{t.courseTitle}</h2></div><p>{t.courseText}</p></div><div className="course-grid">{courseData[lang].map(([number, title, description, level]) => <Link className="course-card" href={number === "01" ? `${base}/courses/revenue-management` : number === "02" ? `${base}/courses/reservations-management` : number === "03" ? `${base}/courses/online-distribution` : number === "04" ? `${base}/courses/b2b-wholesale` : number === "05" ? `${base}/courses/front-office` : number === "06" ? `${base}/courses/forecasting-business-analysis` : number === "07" ? `${base}/courses/hotel-commercial-strategy` : number === "08" ? `${base}/courses/hotel-management` : `${base}/courses/restaurant-management`} key={number}><div className="course-meta"><span className="card-number">{number}</span><span>{level}</span></div><h3>{title}</h3><p>{description}</p><span className="card-link">{lang === "en" ? "View course" : "Voir le cours"}</span></Link>)}</div></div></section>
      <section className="section section-dark"><div className="container"><div className="section-heading"><div><div className="section-kicker">{t.toolsKicker}</div><h2>{t.toolsTitle}</h2></div><p>{t.toolsText}</p></div><div className="tool-grid">{t.toolNames.map(([title, description], index) => <Link className="tool-card" href={index === 0 ? `${base}/tools` : `${base}/tools`} key={title}><div className="course-meta"><span className="card-number">0{index + 1}</span><span>{lang === "en" ? "Interactive" : "Interactif"}</span></div><h3>{title}</h3><p>{description}</p><span className="card-link">{t.toolCta}</span></Link>)}</div></div></section>
      <section className="section"><div className="container"><div className="path-card"><div><div className="section-kicker">{t.trustKicker}</div><h3>{t.trustTitle}</h3><p>{t.trustText}</p><Link className="card-link" href={`${base}/about`}>{t.aboutCta}</Link></div><div className="hero-plate" style={{ minHeight: 240, background: "var(--navy-900)" }}><div className="hero-plate-top"><span>TM</span><span>10+ years</span></div><h2 style={{ fontSize: "2rem", margin: 0 }}>{lang === "en" ? "From the operation to the decision." : "De l’opération à la décision."}</h2><div className="hero-plate-top"><span>Trainer</span><span>Revenue · Distribution · Reservations</span></div></div></div></div></section>
    </main><Footer lang={lang} /></div>;
}

const rmModules = {
  en: ["Hotel commercial ecosystem and the revenue role", "Core hotel metrics: occupancy, ADR, RevPAR and RGI", "Segmentation, rate architecture and demand", "Pricing decisions and dynamic rate movement", "Inventory controls, CTA, CTD and LOS restrictions", "Group evaluation, displacement and revenue meetings", "Budget preparation and cluster revenue management"],
  fr: ["Écosystème commercial de l’hôtel et rôle du revenue", "Indicateurs clés : occupation, ADR, RevPAR et RGI", "Segmentation, architecture tarifaire et demande", "Décisions tarifaires et évolution dynamique", "Contrôles d’inventaire, CTA, CTD et restrictions de séjour", "Groupes, displacement et réunions de revenu", "Préparation du budget et revenue management multi-hôtels"],
} as const;

function ProgressCard({ lang }: { lang: Lang }) {
  const [complete, setComplete] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        setComplete(window.localStorage.getItem("tch-rm-lesson-01") === "complete");
      } catch {
        // Progress remains usable when browser storage is unavailable.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const toggle = () => { const next = !complete; setComplete(next); window.localStorage.setItem("tch-rm-lesson-01", next ? "complete" : "open"); };
  return <div className="progress-box"><div className="course-meta"><span>{lang === "en" ? "Your local progress" : "Votre progression locale"}</span><span>{complete ? "100%" : "14%"}</span></div><h3>{complete ? (lang === "en" ? "Lesson completed" : "Leçon terminée") : (lang === "en" ? "Revenue foundations" : "Fondamentaux du revenu")}</h3><p>{lang === "en" ? "Progress is saved in this browser without requiring an account." : "La progression est enregistrée dans ce navigateur, sans compte obligatoire."}</p><div className="progress-track"><div className="progress-fill" style={{ width: complete ? "100%" : "14%" }} /></div><button className="button button-primary" onClick={toggle}>{complete ? (lang === "en" ? "Mark as open" : "Marquer comme ouverte") : (lang === "en" ? "Mark lesson complete" : "Marquer la leçon terminée")}</button></div>;
}

function RevparCalculator({ lang }: { lang: Lang }) {
  const [available, setAvailable] = useState("100");
  const [sold, setSold] = useState("70");
  const [revenue, setRevenue] = useState("8400");
  const a = Number(available) || 0;
  const s = Number(sold) || 0;
  const r = Number(revenue) || 0;
  const occupancy = a ? (s / a) * 100 : 0;
  const adr = s ? r / s : 0;
  const revpar = a ? r / a : 0;
  const currency = lang === "en" ? "€" : "€";
  return <div className="panel"><div className="course-meta"><span>{lang === "en" ? "Interactive tool" : "Outil interactif"}</span><span>RevPAR</span></div><h2>{lang === "en" ? "RevPAR calculator" : "Calculateur RevPAR"}</h2><p>{lang === "en" ? "Enter a simple operating day to see how occupancy, ADR and RevPAR connect." : "Saisissez une journée d’exploitation pour voir le lien entre occupation, ADR et RevPAR."}</p><div className="calculator-grid"><div className="field"><label htmlFor="available">{lang === "en" ? "Available room nights" : "Nuitées disponibles"}</label><input id="available" inputMode="decimal" value={available} onChange={(e) => setAvailable(e.target.value)} /></div><div className="field"><label htmlFor="sold">{lang === "en" ? "Sold room nights" : "Nuitées vendues"}</label><input id="sold" inputMode="decimal" value={sold} onChange={(e) => setSold(e.target.value)} /></div><div className="field"><label htmlFor="revenue">{lang === "en" ? "Room revenue" : "Revenu chambres"}</label><input id="revenue" inputMode="decimal" value={revenue} onChange={(e) => setRevenue(e.target.value)} /></div></div><div className="formula">RevPAR = Room revenue ÷ Available room nights</div><div className="result-row"><div className="result"><span>{lang === "en" ? "Occupancy" : "Occupation"}</span><strong>{occupancy.toFixed(1)}%</strong></div><div className="result"><span>ADR</span><strong>{currency}{adr.toFixed(2)}</strong></div><div className="result"><span>RevPAR</span><strong>{currency}{revpar.toFixed(2)}</strong></div></div></div>;
}

function PickupPaceCalculator({ lang }: { lang: Lang }) {
  const [current, setCurrent] = useState("58");
  const [reference, setReference] = useState("52");
  const [daysOut, setDaysOut] = useState("21");
  const currentNumber = Number(current) || 0;
  const referenceNumber = Number(reference) || 0;
  const paceIndex = referenceNumber ? (currentNumber / referenceNumber) * 100 : 0;
  const pickupVariance = currentNumber - referenceNumber;
  const status = referenceNumber === 0
    ? (lang === "en" ? "Add a reference" : "Ajoutez une référence")
    : paceIndex >= 105
      ? (lang === "en" ? "Ahead of reference" : "En avance sur la référence")
      : paceIndex <= 95
        ? (lang === "en" ? "Behind reference" : "En retard sur la référence")
        : (lang === "en" ? "Broadly on pace" : "Rythme globalement conforme");

  return <div className="panel"><div className="course-meta"><span>{lang === "en" ? "Interactive tool" : "Outil interactif"}</span><span>Pickup &amp; pace</span></div><h2>{lang === "en" ? "Pickup & pace calculator" : "Calculateur pickup et pace"}</h2><p>{lang === "en" ? "Compare current on-the-books rooms with a comparable reference at the same booking horizon." : "Comparez les chambres actuellement réservées à une référence comparable au même horizon de réservation."}</p><div className="calculator-grid"><div className="field"><label htmlFor="pickup-current">{lang === "en" ? "Current OTB rooms" : "Chambres OTB actuelles"}</label><input id="pickup-current" inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} /></div><div className="field"><label htmlFor="pickup-reference">{lang === "en" ? "Reference OTB rooms" : "Chambres OTB de référence"}</label><input id="pickup-reference" inputMode="decimal" value={reference} onChange={(e) => setReference(e.target.value)} /></div><div className="field"><label htmlFor="pickup-days">{lang === "en" ? "Days before arrival" : "Jours avant arrivée"}</label><input id="pickup-days" inputMode="decimal" value={daysOut} onChange={(e) => setDaysOut(e.target.value)} /></div></div><div className="formula">{lang === "en" ? "Pace index = Current OTB ÷ Reference OTB × 100" : "Indice de rythme = OTB actuel ÷ OTB de référence × 100"}</div><div className="result-row"><div className="result"><span>{lang === "en" ? "Pace index" : "Indice de rythme"}</span><strong>{paceIndex.toFixed(1)}%</strong></div><div className="result"><span>{lang === "en" ? "Pickup variance" : "Écart pickup"}</span><strong>{pickupVariance >= 0 ? "+" : ""}{pickupVariance.toFixed(0)}</strong></div><div className="result"><span>{lang === "en" ? "Decision signal" : "Signal décision"}</span><strong className="result-text">{status}</strong></div></div><p className="tool-note">{lang === "en" ? `At ${daysOut || "0"} days out, a positive pace is a signal to protect value only after checking conversion, remaining inventory, segment mix and cancellation risk.` : `À ${daysOut || "0"} jours de l’arrivée, un rythme positif invite à protéger la valeur après contrôle de la conversion, de l’inventaire restant, du mix segments et du risque d’annulation.`}</p></div>;
}

function ChannelContributionCalculator({ lang }: { lang: Lang }) {
  const [gross, setGross] = useState("10000");
  const [commission, setCommission] = useState("18");
  const [paymentCost, setPaymentCost] = useState("2");
  const [promotionCost, setPromotionCost] = useState("300");
  const grossNumber = Number(gross) || 0;
  const commissionNumber = Number(commission) || 0;
  const paymentCostNumber = Number(paymentCost) || 0;
  const promotionCostNumber = Number(promotionCost) || 0;
  const commissionValue = grossNumber * commissionNumber / 100;
  const paymentValue = grossNumber * paymentCostNumber / 100;
  const netContribution = grossNumber - commissionValue - paymentValue - promotionCostNumber;
  const contributionRate = grossNumber ? (netContribution / grossNumber) * 100 : 0;
  const currency = "€";

  return <div className="panel"><div className="course-meta"><span>{lang === "en" ? "Interactive tool" : "Outil interactif"}</span><span>{lang === "en" ? "Channel economics" : "Économie canal"}</span></div><h2>{lang === "en" ? "Channel contribution calculator" : "Calculateur de contribution par canal"}</h2><p>{lang === "en" ? "Move from headline room revenue to the value left after commission, payment and promotion costs." : "Passez du revenu chambres affiché à la valeur restante après commissions, paiements et coûts promotionnels."}</p><div className="calculator-grid"><div className="field"><label htmlFor="channel-gross">{lang === "en" ? "Gross room revenue" : "Revenu chambres brut"}</label><input id="channel-gross" inputMode="decimal" value={gross} onChange={(e) => setGross(e.target.value)} /></div><div className="field"><label htmlFor="channel-commission">{lang === "en" ? "Commission rate %" : "Taux commission %"}</label><input id="channel-commission" inputMode="decimal" value={commission} onChange={(e) => setCommission(e.target.value)} /></div><div className="field"><label htmlFor="channel-payment">{lang === "en" ? "Payment cost %" : "Coût paiement %"}</label><input id="channel-payment" inputMode="decimal" value={paymentCost} onChange={(e) => setPaymentCost(e.target.value)} /></div><div className="field"><label htmlFor="channel-promotion">{lang === "en" ? "Promotion / other cost" : "Promotion / autres coûts"}</label><input id="channel-promotion" inputMode="decimal" value={promotionCost} onChange={(e) => setPromotionCost(e.target.value)} /></div></div><div className="formula">{lang === "en" ? "Net contribution = Gross revenue − commission − payment cost − promotion cost" : "Contribution nette = revenu brut − commission − coût paiement − coût promotion"}</div><div className="result-row"><div className="result"><span>{lang === "en" ? "Gross revenue" : "Revenu brut"}</span><strong>{currency}{grossNumber.toFixed(2)}</strong></div><div className="result"><span>{lang === "en" ? "Net contribution" : "Contribution nette"}</span><strong>{currency}{netContribution.toFixed(2)}</strong></div><div className="result"><span>{lang === "en" ? "Contribution rate" : "Taux contribution"}</span><strong>{contributionRate.toFixed(1)}%</strong></div></div><p className="tool-note">{lang === "en" ? "Management meaning: compare channels on net contribution and incremental demand, not only on gross ADR or room-night volume." : "Sens managérial : comparez les canaux sur la contribution nette et la demande incrémentale, pas seulement sur l’ADR brut ou le volume de nuitées."}</p></div>;
}

function QuizCard({ lang }: { lang: Lang }) {
  const [choice, setChoice] = useState<number | null>(null);
  const options = lang === "en" ? ["€70", "€84", "€120", "€8,400"] : ["70 €", "84 €", "120 €", "8 400 €"];
  return <div className="panel"><div className="course-meta"><span>{lang === "en" ? "Knowledge check" : "Vérification"}</span><span>01 / 03</span></div><h2>{lang === "en" ? "Test the decision" : "Testez la décision"}</h2><p>{lang === "en" ? "A hotel has 100 available room nights, 70 sold room nights and €8,400 in room revenue. What is RevPAR?" : "Un hôtel dispose de 100 nuitées disponibles, en vend 70 et réalise 8 400 € de revenu chambres. Quel est le RevPAR ?"}</p><div className="quiz-options">{options.map((option, index) => <button className={`quiz-option ${choice !== null && index === 1 ? "correct" : ""} ${choice === index && index !== 1 ? "incorrect" : ""}`} key={option} onClick={() => setChoice(index)}>{option}</button>)}</div>{choice !== null && <p className="feedback">{choice === 1 ? (lang === "en" ? "Correct. RevPAR = €8,400 ÷ 100 available room nights = €84. ADR is €120, but RevPAR uses available inventory as its denominator." : "Correct. RevPAR = 8 400 € ÷ 100 nuitées disponibles = 84 €. L’ADR est de 120 €, mais le RevPAR utilise l’inventaire disponible comme dénominateur.") : (lang === "en" ? "Review the denominator. RevPAR uses room revenue divided by available room nights, not sold room nights." : "Revoyez le dénominateur. Le RevPAR utilise le revenu chambres divisé par les nuitées disponibles, et non les nuitées vendues.")}</p>}</div>;
}

function LegacyRevenueManagementPage({ lang }: { lang: Lang }) {
  const base = `/${lang}`;
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Revenue Management" : "Cours / Gestion des revenus"}</div><h1>{lang === "en" ? "Revenue Management" : "Gestion des revenus hôteliers"}</h1><p>{lang === "en" ? "Learn how demand, pricing, inventory, distribution and management decisions connect to protect hotel performance." : "Apprenez comment la demande, les prix, l’inventaire, la distribution et les décisions managériales se relient pour protéger la performance hôtelière."}</p></div></section><section className="section"><div className="container"><div className="content-two-column"><div className="panel"><div className="section-kicker">{lang === "en" ? "Approved course structure" : "Structure approuvée du cours"}</div><h2>{lang === "en" ? "From the room night to the commercial decision" : "De la nuitée à la décision commerciale"}</h2><p>{lang === "en" ? "This first course slice introduces the vocabulary, metrics and controls that make revenue management a connected hotel discipline." : "Cette première partie introduit le vocabulaire, les indicateurs et les contrôles qui font du revenue management une discipline hôtelière connectée."}</p><ul className="module-list">{rmModules[lang].map((module, index) => <li key={module}><strong>0{index + 1}</strong><span>{module}<small>{lang === "en" ? "Lesson sequence · practical examples · decision exercise" : "Séquence de leçons · exemples pratiques · exercice de décision"}</small></span></li>)}</ul><div className="inline-actions"><Link className="button button-dark" href={`${base}/tools`}>{lang === "en" ? "Practice the calculator" : "Pratiquer avec le calculateur"}</Link><Link className="card-link" href={`${base}/courses`}>{lang === "en" ? "Back to courses" : "Retour aux cours"}</Link></div></div><ProgressCard lang={lang} /></div></div></section><section className="section section-light"><div className="container"><div className="content-two-column"><div><div className="section-kicker">{lang === "en" ? "Pilot lesson" : "Leçon pilote"}</div><div className="lesson-card"><div className="lesson-meta"><span>{lang === "en" ? "RM.02.01" : "RM.02.01"}</span><span>{lang === "en" ? "12 min" : "12 min"}</span></div><h3>{lang === "en" ? "Occupancy, ADR and RevPAR: three views of the same night" : "Occupation, ADR et RevPAR : trois lectures de la même nuitée"}</h3><p>{lang === "en" ? "Occupancy tells you how much inventory was sold. ADR tells you the average room price achieved. RevPAR connects both by measuring room revenue against the total available inventory." : "L’occupation indique la part d’inventaire vendue. L’ADR indique le prix moyen obtenu. Le RevPAR relie les deux en mesurant le revenu chambres par rapport à tout l’inventaire disponible."}</p><div className="formula">RevPAR = Occupancy × ADR</div><div className="notice">{lang === "en" ? "Management perspective: a higher ADR does not automatically mean stronger performance if the hotel has sacrificed too much occupancy. Always read the three metrics together." : "Perspective managériale : un ADR plus élevé ne signifie pas automatiquement une meilleure performance si l’hôtel a trop sacrifié d’occupation. Lisez toujours les trois indicateurs ensemble."}</div></div></div><QuizCard lang={lang} /></div></div></section></main><Footer lang={lang} /></div>;
}

export function RevenueManagementPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Revenue Management" : "Cours / Revenue Management"}</div><h1>{lang === "en" ? "Revenue Management" : "Revenue Management hôtelier"}</h1><p>{lang === "en" ? "A complete professional course from revenue fundamentals to cluster strategy, with practical decisions at every level." : "Un cours professionnel complet, des fondamentaux du revenu à la stratégie multi-hôtels, avec des décisions pratiques à chaque niveau."}</p></div></section><RevenueManagementCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function OnlineDistributionPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Online Distribution and OTAs" : "Cours / Distribution en ligne et OTA"}</div><h1>{lang === "en" ? "Online Distribution and OTA Management" : "Distribution en ligne et gestion des OTA"}</h1><p>{lang === "en" ? "A complete professional course from OTA business models and commission economics to extranet operations, connectivity, payments, parity and profitable channel strategy." : "Un cours professionnel complet des modèles OTA et de l’économie des commissions jusqu’aux extranets, à la connectivité, aux paiements, à la parité et à la stratégie rentable des canaux."}</p></div></section><OnlineDistributionCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function ReservationsManagementPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Reservations Management" : "Cours / Gestion des réservations"}</div><h1>{lang === "en" ? "Reservations Management" : "Gestion des réservations"}</h1><p>{lang === "en" ? "A complete professional course from the first enquiry to a confident arrival, covering systems, products, communication, payments, groups, controls and SOP leadership." : "Un cours professionnel complet de la première demande à l'arrivée maîtrisée, couvrant systèmes, produits, communication, paiements, groupes, contrôles et management des SOP."}</p></div></section><ReservationsManagementCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function B2BWholesalePage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / B2B and Wholesale Distribution" : "Cours / Distribution B2B et wholesale"}</div><h1>{lang === "en" ? "B2B and Wholesale Distribution" : "Distribution B2B et wholesale"}</h1><p>{lang === "en" ? "A complete professional course from partner models and rate structures to contracting, allotments, vouchers, reconciliation, profitability, connectivity and risk governance." : "Un cours professionnel complet des modèles partenaires et structures tarifaires jusqu’aux contrats, allotements, vouchers, rapprochements, rentabilité, connectivité et gouvernance des risques."}</p></div></section><B2BWholesaleCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function FrontOfficePage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Front Office Management" : "Cours / Gestion de la reception"}</div><h1>{lang === "en" ? "Front Office Management" : "Gestion de la reception"}</h1><p>{lang === "en" ? "A complete professional course from guest journey and PMS discipline to check-in, cashiering, service recovery, night audit, SOPs and Front Office leadership." : "Un cours professionnel complet du parcours client et du PMS jusqu'au check-in, a la caisse, au recovery, a l'audit de nuit, aux SOP et au leadership reception."}</p></div></section><FrontOfficeCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function ForecastingBusinessAnalysisPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Forecasting and Business Analysis" : "Cours / Prevision et analyse commerciale"}</div><h1>{lang === "en" ? "Forecasting and Business Analysis" : "Prevision et analyse commerciale"}</h1><p>{lang === "en" ? "A complete professional course for turning hotel demand data into transparent forecasts, accuracy learning and decision-ready commercial analysis." : "Un cours professionnel complet pour transformer les donnees de demande en previsions transparentes, apprentissage d'exactitude et analyse commerciale exploitable."}</p></div></section><ForecastingBusinessAnalysisCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function HotelCommercialStrategyPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Hotel Commercial Strategy" : "Cours / Strategie commerciale hoteliere"}</div><h1>{lang === "en" ? "Hotel Commercial Strategy" : "Strategie commerciale hoteliere"}</h1><p>{lang === "en" ? "A complete executive course for connecting market position, segments, channels, pricing, sales, marketing, operations and profit into one practical commercial plan." : "Un cours executif complet pour relier positionnement, segments, canaux, prix, ventes, marketing, operations et profit dans un plan commercial pratique."}</p></div></section><HotelCommercialStrategyCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function HotelManagementPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Hotel Management" : "Cours / Management hôtelier"}</div><h1>{lang === "en" ? "Hotel Management" : "Management hôtelier"}</h1><p>{lang === "en" ? "A complete professional course for leading the hotel operating system across people, rooms, F&B, engineering, finance, quality, risk, sustainability and executive planning." : "Un cours professionnel complet pour piloter le système hôtelier : équipes, chambres, F&B, engineering, finance, qualité, risques, durabilité et planification exécutive."}</p></div></section><HotelManagementCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function RestaurantManagementPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses / Restaurant Management" : "Cours / Management de la restauration"}</div><h1>{lang === "en" ? "Restaurant Management" : "Management de la restauration"}</h1><p>{lang === "en" ? "A complete professional course for leading the restaurant operating system across concept, menu, kitchen, service, safety, finance, people, guest experience, revenue and multi-channel growth." : "Un cours professionnel complet pour piloter le système restaurant : concept, menu, cuisine, service, sécurité, finance, équipes, expérience client, revenu et croissance multi-canal."}</p></div></section><RestaurantManagementCourseBody lang={lang} /></main><Footer lang={lang} /></div>;
}

export function ToolsPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Tools" : "Outils"}</div><h1>{lang === "en" ? "Practice the numbers" : "Pratiquer avec les chiffres"}</h1><p>{lang === "en" ? "Interactive hospitality calculators with the formula, the result and the decision behind it." : "Des calculateurs hôteliers interactifs avec la formule, le résultat et la décision qui en découle."}</p></div></section><section className="section"><div className="container"><div className="tool-suite"><div className="tool-suite-grid"><RevparCalculator lang={lang} /><PickupPaceCalculator lang={lang} /></div><ChannelContributionCalculator lang={lang} /></div></div></section></main><Footer lang={lang} /></div>;
}

export function DictionaryPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Dictionary" : "Dictionnaire"}</div><h1>{lang === "en" ? "The language of the hotel" : "Le langage de l’hôtel"}</h1><p>{lang === "en" ? "A practical hospitality glossary with definitions, workplace meaning and links back to the decision." : "Un glossaire hôtelier pratique avec définitions, sens professionnel et liens vers la décision."}</p></div></section><HotelDictionary lang={lang} /></main><Footer lang={lang} /></div>;
}

export function SearchPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Search" : "Recherche"}</div><h1>{lang === "en" ? "Search the connected academy" : "Rechercher dans l’académie connectée"}</h1><p>{lang === "en" ? "Move quickly from a hotel question to the course, definition, tool or resource that can help you answer it." : "Passez rapidement d’une question hôtelière au cours, à la définition, à l’outil ou à la ressource qui peut vous aider."}</p></div></section><AcademySearch lang={lang} /></main><Footer lang={lang} /></div>;
}

export function ResourcesPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Resources" : "Ressources"}</div><h1>{lang === "en" ? "Resources for the working hotel" : "Ressources pour l’hôtel en activité"}</h1><p>{lang === "en" ? "Downloadable starting points for practice, coaching and department conversations. Adapt them to your property policy and local requirements." : "Des supports téléchargeables pour la pratique, le coaching et les échanges entre services. Adaptez-les aux procédures de votre établissement et aux exigences locales."}</p></div></section><ResourceLibrary lang={lang} /></main><Footer lang={lang} /></div>;
}

export function AboutPage({ lang }: { lang: Lang }) {
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "About the trainer" : "À propos du formateur"}</div><h1>{lang === "en" ? "The person behind the academy" : "La personne derrière l’académie"}</h1><p>{lang === "en" ? "The Connected Hotel turns practical hotel experience into structured, free learning for the next generation of hospitality professionals." : "The Connected Hotel transforme l’expérience hôtelière pratique en apprentissage structuré et gratuit pour la nouvelle génération de professionnels."}</p></div></section><section className="section"><div className="container"><div className="content-two-column"><div className="panel"><div className="section-kicker">Touhami Mgafad</div><h2>{lang === "en" ? "Hospitality trainer and commercial operator" : "Formateur hôtelier et opérateur commercial"}</h2><p>{lang === "en" ? "Touhami is a certified hospitality trainer and Cluster Revenue, Distribution & Reservations Manager with more than ten years of practical hospitality experience." : "Touhami est formateur hôtelier certifié et Cluster Revenue, Distribution & Reservations Manager avec plus de dix années d’expérience pratique dans l’hôtellerie."}</p><p>{lang === "en" ? "The academy’s approach is deliberately practical: explain the concept, show the workplace application, test the calculation and make the management trade-off visible." : "L’approche de l’académie est volontairement pratique : expliquer le concept, montrer l’application terrain, tester le calcul et rendre visible l’arbitrage managérial."}</p></div><div className="progress-box"><div className="section-kicker">{lang === "en" ? "Academy promise" : "Promesse de l’académie"}</div><h3>{lang === "en" ? "Free. Bilingual. Practical." : "Gratuite. Bilingue. Pratique."}</h3><p>{lang === "en" ? "No mandatory account. No advertising. No paid subscription. Just structured hospitality learning in English and French." : "Pas de compte obligatoire. Pas de publicité. Pas d’abonnement payant. Une formation hôtelière structurée en anglais et en français."}</p></div></div></div></section></main><Footer lang={lang} /></div>;
}

export function CoursesPage({ lang }: { lang: Lang }) {
  const base = `/${lang}`;
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Courses" : "Cours"}</div><h1>{lang === "en" ? "Connected hotel disciplines" : "Les disciplines connectées de l'hôtel"}</h1><p>{copy[lang].courseText}</p></div></section><section className="section"><div className="container"><div className="course-grid">{courseData[lang].map(([number, title, description, level]) => <Link className="course-card" href={number === "01" ? `${base}/courses/revenue-management` : number === "02" ? `${base}/courses/reservations-management` : number === "03" ? `${base}/courses/online-distribution` : number === "04" ? `${base}/courses/b2b-wholesale` : number === "05" ? `${base}/courses/front-office` : number === "06" ? `${base}/courses/forecasting-business-analysis` : number === "07" ? `${base}/courses/hotel-commercial-strategy` : number === "08" ? `${base}/courses/hotel-management` : `${base}/courses/restaurant-management`} key={number}><div className="course-meta"><span className="card-number">{number}</span><span>{level}</span></div><h3>{title}</h3><p>{description}</p><span className="card-link">{lang === "en" ? "Open course" : "Ouvrir le cours"}</span></Link>)}</div></div></section></main><Footer lang={lang} /></div>;
}

export function LearningPathsPage({ lang }: { lang: Lang }) {
  const base = `/${lang}`;
  const t = copy[lang];
  return <div className="site-shell"><SiteHeader lang={lang} /><main><section className="page-hero"><div className="container page-heading"><div className="breadcrumb">{lang === "en" ? "Learning paths" : "Parcours"}</div><h1>{t.pathTitle}</h1><p>{t.pathText}</p></div></section><section className="section"><div className="container"><div className="path-card"><div><div className="section-kicker">{lang === "en" ? "Path A · Foundations" : "Parcours A · Fondamentaux"}</div><h3>{lang === "en" ? "Hotel Commercial Foundations" : "Fondamentaux commerciaux de l’hôtellerie"}</h3><p>{lang === "en" ? "A beginner-friendly route that makes the hotel ecosystem visible before specialization." : "Un parcours accessible aux débutants qui rend visible l’écosystème hôtelier avant la spécialisation."}</p><Link className="button button-dark" href={`${base}/courses/revenue-management`}>{lang === "en" ? "Start with Revenue Management" : "Commencer par le Revenue Management"}</Link></div><div className="path-map">{t.pathSteps.map((step) => <span key={step}>{step}</span>)}</div></div></div></section><section className="section"><div className="container"><div className="path-route-grid"><article className="path-route-card"><div className="section-kicker">{lang === "en" ? "Path B · Commercial specialist" : "Parcours B · Spécialiste commercial"}</div><h3>{lang === "en" ? "Revenue & Distribution Specialist" : "Spécialiste revenu et distribution"}</h3><p>{lang === "en" ? "Build the analytical and channel skills needed to connect demand, pricing, forecasting, OTA, B2B and profitability." : "Développez les compétences analytiques et canaux pour relier demande, prix, prévision, OTA, B2B et rentabilité."}</p><div className="path-route-links"><Link href={`${base}/courses/revenue-management`}>Revenue Management</Link><Link href={`${base}/courses/forecasting-business-analysis`}>{lang === "en" ? "Forecasting & Business Analysis" : "Prévision et analyse"}</Link><Link href={`${base}/courses/online-distribution`}>{lang === "en" ? "Online Distribution" : "Distribution en ligne"}</Link><Link href={`${base}/courses/b2b-wholesale`}>{lang === "en" ? "B2B & Wholesale" : "B2B et wholesale"}</Link></div></article><article className="path-route-card"><div className="section-kicker">{lang === "en" ? "Path C · Operations leader" : "Parcours C · Leader opérationnel"}</div><h3>{lang === "en" ? "Hotel Operations & Leadership" : "Opérations et leadership hôtelier"}</h3><p>{lang === "en" ? "Move from the guest journey to whole-hotel and restaurant leadership, with the controls that protect service, people and contribution." : "Passez du parcours client au leadership de l’hôtel et de la restauration, avec les contrôles qui protègent service, équipes et contribution."}</p><div className="path-route-links"><Link href={`${base}/courses/reservations-management`}>{lang === "en" ? "Reservations Management" : "Gestion des réservations"}</Link><Link href={`${base}/courses/front-office`}>{lang === "en" ? "Front Office Management" : "Gestion de la réception"}</Link><Link href={`${base}/courses/hotel-management`}>{lang === "en" ? "Hotel Management" : "Management hôtelier"}</Link><Link href={`${base}/courses/restaurant-management`}>{lang === "en" ? "Restaurant Management" : "Management restauration"}</Link></div></article></div></div></section><LearningDashboard lang={lang} /></main><Footer lang={lang} /></div>;
}

