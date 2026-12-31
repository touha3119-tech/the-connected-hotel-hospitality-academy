import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the English academy home", async () => {
  const response = await render("/en");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /The Connected Hotel/i);
  assert.match(html, /Understand the hotel\. Connect the decisions\./i);
  assert.match(html, /course families/i);
  assert.match(html, /09/);
  assert.match(html, /Revenue Management/i);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview|SkeletonPreview/i);
});

test("server-renders the French academy home", async () => {
  const response = await render("/fr");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Comprendre l’hôtel\. Relier les décisions\./i);
  assert.match(html, /Gestion des revenus hôteliers/i);
  assert.match(html, /Français|English/i);
});

test("server-renders the bilingual interactive commercial toolbox", async () => {
  const english = await render("/en/tools");
  assert.equal(english.status, 200);
  const englishHtml = await english.text();
  assert.match(englishHtml, /Practice the numbers/i);
  assert.match(englishHtml, /Pickup &amp; pace/i);
  assert.match(englishHtml, /Channel contribution calculator/i);
  assert.match(englishHtml, /Pace index = Current OTB/i);
  assert.match(englishHtml, /Net contribution = Gross revenue/i);

  const french = await render("/fr/tools");
  assert.equal(french.status, 200);
  const frenchHtml = await french.text();
  assert.match(frenchHtml, /Pratiquer avec les chiffres/i);
  assert.match(frenchHtml, /Calculateur pickup et pace/i);
  assert.match(frenchHtml, /Calculateur de contribution par canal/i);
  assert.match(frenchHtml, /Indice de rythme/i);
  assert.match(frenchHtml, /Contribution nette/i);
});

test("keeps the interactive learning layer across all course families", async () => {
  const courseFiles = [
    "revenue-management-course.tsx",
    "online-distribution-course.tsx",
    "reservations-management-course.tsx",
    "b2b-wholesale-course.tsx",
    "front-office-course.tsx",
    "forecasting-business-analysis-course.tsx",
    "hotel-commercial-strategy-course.tsx",
    "hotel-management-course.tsx",
    "restaurant-management-course.tsx",
  ];

  for (const filename of courseFiles) {
    const source = await readFile(new URL(`../app/components/${filename}`, import.meta.url), "utf8");
    assert.match(source, /LessonAssessment courseKey=/i, `${filename} has no lesson assessment`);
    assert.match(source, /CourseResume lang=/i, `${filename} has no resume control`);
    assert.match(source, /completed\.filter\(\(id\) => id\.startsWith/i, `${filename} has no module progress count`);
  }

  const english = await render("/en/courses/revenue-management");
  assert.equal(english.status, 200);
  const englishHtml = await english.text();
  assert.match(englishHtml, /Quick knowledge check/i);
  assert.match(englishHtml, /Resume learning/i);
  assert.match(englishHtml, /Open next module/i);

  const french = await render("/fr/courses/revenue-management");
  assert.equal(french.status, 200);
  const frenchHtml = await french.text();
  assert.match(frenchHtml, /Vérification rapide/i);
  assert.match(frenchHtml, /Reprendre l’apprentissage/i);
});

test("server-renders the academy-wide learner dashboard and learning paths", async () => {
  const english = await render("/en/learning-paths");
  assert.equal(english.status, 200);
  const englishHtml = await english.text();
  assert.match(englishHtml, /Your academy dashboard/i);
  assert.match(englishHtml, /One view of your connected learning/i);
  assert.match(englishHtml, /Academy progress/i);
  assert.match(englishHtml, /Revenue Management/i);
  assert.match(englishHtml, /Revenue &amp; Distribution Specialist/i);
  assert.match(englishHtml, /Hotel Operations &amp; Leadership/i);
  assert.match(englishHtml, /Continue learning/i);

  const french = await render("/fr/learning-paths");
  assert.equal(french.status, 200);
  const frenchHtml = await french.text();
  assert.match(frenchHtml, /Votre tableau de bord/i);
  assert.match(frenchHtml, /Une vue de votre apprentissage connecté/i);
  assert.match(frenchHtml, /Progression académie/i);
  assert.match(frenchHtml, /Spécialiste revenu et distribution/i);
  assert.match(frenchHtml, /Opérations et leadership hôtelier/i);
  assert.match(frenchHtml, /Continuer l’apprentissage/i);
});

test("server-renders the expanded bilingual hotel dictionary", async () => {
  const english = await render("/en/dictionary");
  assert.equal(english.status, 200);
  const englishHtml = await english.text();
  assert.match(englishHtml, /The language of the hotel/i);
  assert.match(englishHtml, /hotel terms/i);
  assert.match(englishHtml, /Search terms/i);
  assert.match(englishHtml, /All departments/i);
  assert.match(englishHtml, /HACCP/i);
  assert.match(englishHtml, /Night audit/i);
  assert.match(englishHtml, /See it in context/i);

  const french = await render("/fr/dictionary");
  assert.equal(french.status, 200);
  const frenchHtml = await french.text();
  assert.match(frenchHtml, /Le langage de l’hôtel/i);
  assert.match(frenchHtml, /termes hôteliers/i);
  assert.match(frenchHtml, /Rechercher un terme/i);
  assert.match(frenchHtml, /Tous les services/i);
  assert.match(frenchHtml, /Contrôle allergènes/i);
  assert.match(frenchHtml, /Night audit/i);
  assert.match(frenchHtml, /Voir en contexte/i);
});

test("server-renders the searchable bilingual resource library", async () => {
  const english = await render("/en/resources");
  assert.equal(english.status, 200);
  const englishHtml = await english.text();
  assert.match(englishHtml, /Download, adapt and use the tools behind the lessons/i);
  assert.match(englishHtml, /Search resources/i);
  assert.match(englishHtml, /All departments/i);
  assert.match(englishHtml, /OTA commission calculator/i);
  assert.match(englishHtml, /Front office shift handover/i);
  assert.match(englishHtml, /downloadable resources/i);
  assert.match(englishHtml, /Hotel Operations Toolkit/i);
  assert.match(englishHtml, /hotel-operations-toolkit-en\.pdf/i);
  assert.match(englishHtml, /hotel-operations-toolkit-en\.docx/i);
  assert.match(englishHtml, /hotel-operations-toolkit-en\.xlsx/i);
  assert.match(englishHtml, /Arrival and departure reports/i);
  assert.match(englishHtml, /appendix-arrival-departure-reports-en\.pdf/i);
  assert.match(englishHtml, /Hotel Operations Appendix Index/i);
  const appendixCatalog = JSON.parse(await readFile(new URL("../app/lib/appendix-catalog.json", import.meta.url), "utf8"));
  assert.equal(appendixCatalog.length, 112);

  const french = await render("/fr/resources");
  assert.equal(french.status, 200);
  const frenchHtml = await french.text();
  assert.match(frenchHtml, /Téléchargez, adaptez et utilisez les outils des leçons/i);
  assert.match(frenchHtml, /Rechercher une ressource/i);
  assert.match(frenchHtml, /Tous les services/i);
  assert.match(frenchHtml, /Calculateur de commission OTA/i);
  assert.match(frenchHtml, /Transmission de shift réception/i);
  assert.match(frenchHtml, /ressources téléchargeables/i);
  assert.match(frenchHtml, /Boîte à outils des opérations hôtelières/i);
  assert.match(frenchHtml, /hotel-operations-toolkit-fr\.pdf/i);
  assert.match(frenchHtml, /hotel-operations-toolkit-fr\.docx/i);
  assert.match(frenchHtml, /hotel-operations-toolkit-fr\.xlsx/i);
});

test("server-renders the academy-wide bilingual search page and index contract", async () => {
  const english = await render("/en/search");
  assert.equal(english.status, 200);
  const englishHtml = await english.text();
  assert.match(englishHtml, /Find the decision, lesson or tool you need/i);
  assert.match(englishHtml, /Search the academy/i);
  assert.match(englishHtml, /Structured index/i);
  assert.match(englishHtml, /Content type/i);

  const french = await render("/fr/search");
  assert.equal(french.status, 200);
  const frenchHtml = await french.text();
  assert.match(frenchHtml, /Trouvez la décision, la leçon ou l’outil utile/i);
  assert.match(frenchHtml, /Rechercher dans l’académie/i);
  assert.match(frenchHtml, /Index structuré/i);
  assert.match(frenchHtml, /Type de contenu/i);

  const searchSource = await readFile(new URL("../app/components/academy-search.tsx", import.meta.url), "utf8");
  assert.match(searchSource, /SearchRecord/);
  assert.match(searchSource, /dictionary\[lang\]/);
  assert.match(searchSource, /allResourceData\.map/);
});

test("keeps one gold-only logo treatment across the academy shell", async () => {
  const source = await readFile(new URL("../app/components/academy.tsx", import.meta.url), "utf8");
  const logo = await readFile(new URL("../public/logo.svg", import.meta.url), "utf8");
  const darkLogo = await readFile(new URL("../public/logo-on-dark.svg", import.meta.url), "utf8");
  const favicon = await readFile(new URL("../public/favicon.svg", import.meta.url), "utf8");
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(source, /src="\/logo-on-dark\.svg"/i);
  assert.match(logo, /The Connected Hotel monogram/i);
  assert.match(logo, /#C6A15B/i);
  assert.match(logo, /fill="#C6A15B"/i);
  assert.doesNotMatch(logo, /fill="#0B2134"/i);
  assert.match(logo, /M17 12H74/i);
  assert.doesNotMatch(logo, /#FFFDF9/i);
  assert.doesNotMatch(darkLogo, /#FFFDF9/i);
  assert.match(darkLogo, /fill="#C6A15B"/i);
  assert.doesNotMatch(darkLogo, /fill="#0B2134"/i);
  assert.match(styles, /\.desktop-nav a,[\s\S]*?\.lang-switch \{[\s\S]*?color: var\(--gold-300\)/i);
  assert.match(styles, /\.header-search-link \{[\s\S]*?color: var\(--gold-300\)/i);
  assert.doesNotMatch(logo, /<rect/i);
  assert.doesNotMatch(favicon, /<rect/i);
  assert.match(favicon, /#C6A15B/i);
});

test("server-renders the revenue management course route", async () => {
  const response = await render("/en/courses/revenue-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Revenue Management/i);
  assert.match(html, /CTA, CTD and length of stay/i);
  assert.match(html, /RevPAR = Occupancy × ADR/i);
  assert.match(html, /33 lessons across 8 modules/i);
  assert.match(html, /Market segmentation, booking source and demand classification/i);
  assert.match(html, /lesson-visual-course-cycle/i);
  assert.match(html, /Read the core metrics together/i);
  assert.match(html, /Management perspective/i);
});

test("keeps the bilingual forecast guide and calculation formulas in source", async () => {
  const source = await readFile(new URL("../app/components/revenue-management-course.tsx", import.meta.url), "utf8");
  const visuals = await readFile(new URL("../app/components/revenue-management-visuals.tsx", import.meta.url), "utf8");
  assert.match(source, /Forecast types, formulas and time-horizon selection/i);
  assert.match(source, /Types de prévisions, formules et choix de l'horizon/i);
  assert.match(source, /OTB rooms = confirmed rooms on the books/i);
  assert.match(source, /Chambres OTB = chambres confirmées/i);
  assert.match(source, /Weighted moving-average forecast/i);
  assert.match(source, /Prévision par lissage exponentiel/i);
  assert.match(source, /forecast-timeline/i);
  assert.match(source, /Market segmentation, booking source and demand classification/i);
  assert.match(source, /segment-source-flow/i);
  assert.match(visuals, /One booking, four commercial views/i);
  assert.match(visuals, /segment-source-flow/i);
});

test("keeps Revenue Management visuals aligned with the current module numbering", async () => {
  const source = await readFile(new URL("../app/components/revenue-management-course.tsx", import.meta.url), "utf8");
  const visuals = await readFile(new URL("../app/components/revenue-management-visuals.tsx", import.meta.url), "utf8");
  assert.match(source, /"03\.1": "segment-source-flow"/i);
  assert.match(source, /"04\.1": "pricing-ladder"/i);
  assert.match(source, /"05\.2": "cta-control"/i);
  assert.match(source, /"05\.3": "ctd-control"/i);
  assert.match(source, /"05\.4": "los-controls"/i);
  assert.match(source, /"06\.1": "total-revenue"/i);
  assert.match(source, /"06\.3": "group-conditions"/i);
  assert.doesNotMatch(source, /legacyModuleIds\[moduleId\].*lessonVisuals/s);
  assert.match(visuals, /Closed to Arrival blocks a new check-in/i);
  assert.match(visuals, /Closed to Departure blocks a new checkout/i);
  assert.match(visuals, /Length-of-stay controls shape the booking pattern/i);
});

test("server-renders French visual lesson guides", async () => {
  const response = await render("/fr/courses/revenue-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Guide visuel/i);
  assert.match(html, /Lire les indicateurs ensemble/i);
  assert.match(html, /Regard managérial/i);
});
test("server-renders the English online distribution and OTA course", async () => {
  const response = await render("/en/courses/online-distribution");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Online Distribution and OTA Management/i);
  assert.match(html, /58 lessons across 15 modules/i);
  assert.match(html, /Fifteen connected modules/i);
  assert.match(html, /The complete hotel distribution landscape/i);
  assert.match(html, /lesson-visual-ota-ecosystem/i);
  assert.match(html, /Management perspective/i);
});

test("server-renders the French online distribution and OTA course", async () => {
  const response = await render("/fr/courses/online-distribution");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Distribution en ligne et gestion des OTA/i);
  assert.match(html, /58 .*15 modules/i);
  assert.match(html, /Quinze modules/i);
  assert.match(html, /Guide visuel/i);
});

test("keeps the expanded OTA curriculum and operating topics in source", async () => {
  const source = await readFile(new URL("../app/components/online-distribution-course.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/^      L\(/gm) ?? []).length, 58);
  assert.equal((source.match(/^    number:/gm) ?? []).length, 15);
  assert.match(source, /The agency model/i);
  assert.match(source, /The merchant model/i);
  assert.match(source, /Meal-plan taxonomy used in online distribution/i);
  assert.match(source, /Virtual credit cards and payment reconciliation/i);
  assert.match(source, /CTA, CTD, MinLOS, MaxLOS and other restrictions/i);
  assert.match(source, /Promotion ROI = incremental contribution/i);
  assert.match(source, /OnlineDistributionVisual/);
});

test("server-renders the English reservations management course", async () => {
  const response = await render("/en/courses/reservations-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Reservations Management/i);
  assert.match(html, /39 lessons across 13 modules/i);
  assert.match(html, /The reservation function and guest journey/i);
  assert.match(html, /reservation-lifecycle/i);
  assert.match(html, /Management perspective/i);
});

test("server-renders the French reservations management course", async () => {
  const response = await render("/fr/courses/reservations-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Gestion des réservations/i);
  assert.match(html, /39 .*13 modules/i);
  assert.match(html, /Treize modules/i);
  assert.match(html, /Guide visuel/i);
});

test("keeps the complete reservations curriculum and operational coverage in source", async () => {
  const source = await readFile(new URL("../app/components/reservations-management-course.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/^      L\(/gm) ?? []).length, 39);
  assert.equal((source.match(/^    number:/gm) ?? []).length, 13);
  assert.match(source, /The reservation function and guest journey/i);
  assert.match(source, /PMS, CRS, channel manager and booking engine roles/i);
  assert.match(source, /Guarantees, deposits and payment coordination/i);
  assert.match(source, /Group blocks and rooming-list control/i);
  assert.match(source, /Designing reservation SOPs and escalation paths/i);
  assert.match(source, /ReservationsManagementVisual/);
});

test("server-renders the English B2B and wholesale distribution course", async () => {
  const response = await render("/en/courses/b2b-wholesale");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /B2B and Wholesale Distribution/i);
  assert.match(html, /39 lessons across 13 modules/i);
  assert.match(html, /The B2B distribution ecosystem/i);
  assert.match(html, /b2b-visual-ecosystem/i);
  assert.match(html, /Management perspective/i);
});

test("server-renders the French B2B and wholesale distribution course", async () => {
  const response = await render("/fr/courses/b2b-wholesale");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Distribution B2B et wholesale/i);
  assert.match(html, /39 .*13 modules/i);
  assert.match(html, /Treize modules/i);
  assert.match(html, /Guide visuel/i);
});

test("keeps the complete B2B curriculum and commercial coverage in source", async () => {
  const source = await readFile(new URL("../app/components/b2b-wholesale-course.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/^      L\(/gm) ?? []).length, 39);
  assert.equal((source.match(/^    number:/gm) ?? []).length, 13);
  assert.match(source, /The B2B distribution ecosystem/i);
  assert.match(source, /Gross, net, commissionable and marked-up rates/i);
  assert.match(source, /Allotment management and stop sales/i);
  assert.match(source, /Contract profitability and negotiation/i);
  assert.match(source, /B2B connectivity and operational governance/i);
  assert.match(source, /B2BWholesaleVisual/);
});

test("server-renders the English Front Office Management course", async () => {
  const response = await render("/en/courses/front-office");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Front Office Management/i);
  assert.match(html, /39 lessons across 13 modules/i);
  assert.match(html, /The Front Office purpose and guest journey/i);
  assert.match(html, /front-office-visual-hotel-system/i);
  assert.match(html, /Management perspective/i);
});

test("server-renders the French Front Office Management course", async () => {
  const response = await render("/fr/courses/front-office");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Gestion de la reception/i);
  assert.match(html, /39 .*13 modules/i);
  assert.match(html, /Treize modules connectes/i);
  assert.match(html, /Guide visuel/i);
});

test("keeps the complete Front Office curriculum and visual coverage in source", async () => {
  const source = await readFile(new URL("../app/components/front-office-course.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/^      L\(/gm) ?? []).length, 39);
  assert.equal((source.match(/^    number:/gm) ?? []).length, 13);
  assert.match(source, /The standard check-in sequence/i);
  assert.match(source, /Room status codes and physical truth/i);
  assert.match(source, /The night audit cycle/i);
  assert.match(source, /Designing useful Front Office SOPs/i);
  assert.match(source, /FrontOfficeVisual/);
});

test("server-renders the English Forecasting and Business Analysis course", async () => {
  const response = await render("/en/courses/forecasting-business-analysis");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Forecasting and Business Analysis/i);
  assert.match(html, /42 lessons across 14 modules/i);
  assert.match(html, /Fourteen connected modules/i);
  assert.match(html, /A forecast is a decision instrument/i);
  assert.match(html, /Forecast = evidence \+ assumptions \+ method \+ decision/i);
});

test("server-renders the French Forecasting and Business Analysis course", async () => {
  const response = await render("/fr/courses/forecasting-business-analysis");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Prevision et analyse commerciale/i);
  assert.match(html, /42 lecons reparties en 14 modules/i);
  assert.match(html, /Quatorze modules connectes/i);
  assert.match(html, /Guide visuel/i);
});

test("keeps the complete forecasting curriculum, formulas and visual coverage in source", async () => {
  const source = await readFile(new URL("../app/components/forecasting-business-analysis-course.tsx", import.meta.url), "utf8");
  const visuals = await readFile(new URL("../app/components/forecasting-business-analysis-visuals.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/^      L\(/gm) ?? []).length, 42);
  assert.equal((source.match(/^    number:/gm) ?? []).length, 14);
  assert.match(source, /What a hotel forecast is and is not/i);
  assert.match(source, /Forecast method library: formulas and when to use them/i);
  assert.match(source, /MAPE, WAPE, bias and absolute bias/i);
  assert.match(source, /Unconstrained demand and lost-demand reconstruction/i);
  assert.match(source, /ForecastingBusinessAnalysisCourseBody/i);
  assert.match(visuals, /forecast-waterfall/i);
  assert.match(visuals, /forecast-methods/i);
  assert.match(visuals, /human-review/i);
});

test("server-renders the English Hotel Commercial Strategy course", async () => {
  const response = await render("/en/courses/hotel-commercial-strategy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Hotel Commercial Strategy/i);
  assert.match(html, /42 lessons across 14 modules/i);
  assert.match(html, /Fourteen connected modules/i);
  assert.match(html, /Strategy is a choice, not a list of campaigns/i);
  assert.match(html, /Commercial strategy = position \+ demand \+ distribution \+ profit/i);
  assert.match(html, /Management perspective/i);
});

test("server-renders the French Hotel Commercial Strategy course", async () => {
  const response = await render("/fr/courses/hotel-commercial-strategy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Strategie commerciale hoteliere/i);
  assert.match(html, /42 leçons réparties en 14 modules/i);
  assert.match(html, /Quatorze modules connectés/i);
  assert.match(html, /Guide visuel/i);
});

test("keeps the complete commercial strategy curriculum, visuals and resources in source", async () => {
  const source = await readFile(new URL("../app/components/hotel-commercial-strategy-course.tsx", import.meta.url), "utf8");
  const visuals = await readFile(new URL("../app/components/hotel-commercial-strategy-visuals.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/^      L\(/gm) ?? []).length, 42);
  assert.equal((source.match(/^    number:/gm) ?? []).length, 14);
  assert.match(source, /What hotel commercial strategy means/i);
  assert.match(source, /Total revenue and profit strategy/i);
  assert.match(source, /Owner and executive commercial presentation/i);
  assert.match(source, /30\/60\/90-day implementation path/i);
  assert.match(source, /HotelCommercialStrategyCourseBody/);
  assert.match(visuals, /commercial-ecosystem/i);
  assert.match(visuals, /commercial-waterfall/i);
  assert.match(visuals, /commercial-request/i);
});

test("server-renders the English Hotel Management course", async () => {
  const response = await render("/en/courses/hotel-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Hotel Management/i);
  assert.match(html, /39 lessons across 13 modules/i);
  assert.match(html, /The hotel value chain and operating model/i);
  assert.match(html, /Hotel management = people \+ process \+ asset \+ guest \+ result/i);
  assert.match(html, /Management perspective/i);
});

test("server-renders the French Hotel Management course", async () => {
  const response = await render("/fr/courses/hotel-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Management hôtelier/i);
  assert.match(html, /39 leçons réparties en 13 modules/i);
  assert.match(html, /Treize modules connectés/i);
  assert.match(html, /Guide visuel/i);
});

test("keeps the complete Hotel Management curriculum, visuals and resources in source", async () => {
  const source = await readFile(new URL("../app/components/hotel-management-course.tsx", import.meta.url), "utf8");
  const visuals = await readFile(new URL("../app/components/hotel-management-visuals.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/^      L\(/gm) ?? []).length, 39);
  assert.equal((source.match(/^    number:/gm) ?? []).length, 13);
  assert.match(source, /The hotel value chain and operating model/i);
  assert.match(source, /Rooms division roles and handovers/i);
  assert.match(source, /F&B cost control, hygiene and contribution/i);
  assert.match(source, /The executive hotel dashboard/i);
  assert.match(source, /HotelManagementCourseBody/i);
  assert.match(visuals, /hotel-management-flow/i);
  assert.match(source, /hotel-management-plan-\$\{lang\}\.txt/i);
});

test("keeps the corrected Hotel Management Lesson 10 visual in source", async () => {
  const source = await readFile(new URL("../app/components/hotel-management-course.tsx", import.meta.url), "utf8");
  const visuals = await readFile(new URL("../app/components/hotel-management-visuals.tsx", import.meta.url), "utf8");
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(source, /Security, privacy and fraud controls/i);
  assert.match(source, /10\.2": "security-controls"/i);
  assert.match(visuals, /Protect information at every handover/i);
  assert.match(styles, /@container \(max-width: 700px\)/i);
});

test("server-renders the English Restaurant Management course", async () => {
  const response = await render("/en/courses/restaurant-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Restaurant Management/i);
  assert.match(html, /39 lessons across 13 modules/i);
  assert.match(html, /The restaurant operating system/i);
  assert.match(html, /Restaurant management = concept \+ people \+ product \+ service \+ profit/i);
  assert.match(html, /Management perspective/i);
});

test("server-renders the French Restaurant Management course", async () => {
  const response = await render("/fr/courses/restaurant-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Management de la restauration/i);
  assert.match(html, /39 leçons réparties en 13 modules/i);
  assert.match(html, /Treize modules connectés/i);
  assert.match(html, /Guide visuel/i);
});

test("keeps the complete Restaurant Management curriculum, visuals and resources in source", async () => {
  const source = await readFile(new URL("../app/components/restaurant-management-course.tsx", import.meta.url), "utf8");
  const visuals = await readFile(new URL("../app/components/restaurant-management-visuals.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/^      L\(/gm) ?? []).length, 39);
  assert.equal((source.match(/^    number:/gm) ?? []).length, 13);
  assert.match(source, /The restaurant concept and value proposition/i);
  assert.match(source, /Recipe costing, yield and portion control/i);
  assert.match(source, /Food safety, hygiene and allergens/i);
  assert.match(source, /Restaurant revenue management/i);
  assert.match(source, /Integrated restaurant capstone: from evidence to decision/i);
  assert.match(source, /RestaurantManagementCourseBody/i);
  assert.match(source, /restaurant-management-plan-\$\{lang\}\.txt/i);
  assert.match(visuals, /restaurant-management-flow/i);
});
