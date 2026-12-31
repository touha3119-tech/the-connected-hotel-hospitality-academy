"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lang } from "../lib/locale";
import { CourseResume, LessonAssessment } from "./learning-system";
import { RevenueManagementVisual, type RevenueVisualKind } from "./revenue-management-visuals";

type Lesson = {
  title: string;
  duration: string;
  objective: string;
  explanation: string;
  terminology: string[];
  formula?: string;
  formulas?: string[];
  example: string;
  procedure: string[];
  mistakes: string[];
  exercise: string;
  answer: string;
};

type Module = {
  number: string;
  title: string;
  summary: string;
  lessons: Lesson[];
};

type CourseContent = {
  title: string;
  subtitle: string;
  level: string;
  duration: string;
  lessonCount: string;
  outcomes: string[];
  howToUse: string;
  modules: Module[];
  caseStudyTitle: string;
  caseStudy: string;
  caseStudySteps: string[];
  caseStudyAnswer: string;
  resourceLabel: string;
  resourceText: string;
  complete: string;
  open: string;
};

const courseContent: Record<Lang, CourseContent> = {
  en: {
    title: "Revenue Management: from demand to profitable decisions",
    subtitle:
      "A complete practical course for understanding demand, pricing, segmentation, inventory controls, forecasting, group evaluation and cluster revenue leadership.",
    level: "Beginner to advanced",
    duration: "10–12 hours of guided study",
    lessonCount: "33 lessons across 8 modules",
    outcomes: [
      "Explain the purpose, limits and operating rhythm of hotel revenue management.",
      "Calculate and interpret occupancy, ADR, RevPAR, RGI, pickup, pace and forecast accuracy.",
      "Build a segmentation and rate-positioning view using demand, competitors and channel economics.",
      "Classify market segments, booking sources and channels so reporting and commercial decisions use reliable data.",
      "Apply dynamic pricing, CTA, CTD, LOS controls and overbooking decisions safely.",
      "Evaluate groups through displacement, total revenue and operational trade-offs.",
      "Prepare a usable forecast, budget and revenue meeting decision pack.",
      "Translate property-level revenue decisions into a cluster commercial strategy.",
    ],
    howToUse:
      "Study one lesson at a time, complete the calculation or decision exercise, then mark the lesson complete. The progress is saved locally in this browser and does not require registration.",
    modules: [
      {
        number: "01",
        title: "Revenue Management fundamentals",
        summary: "The commercial logic, roles, data and core hotel metrics behind every revenue decision.",
        lessons: [
          {
            title: "What Revenue Management is designed to achieve",
            duration: "25 min",
            objective: "Define revenue management and distinguish it from simply raising or lowering prices.",
            explanation:
              "Revenue Management is the disciplined process of selling the right room, to the right customer, through the right channel, at the right price and under the right conditions. The objective is not maximum occupancy or maximum ADR in isolation. The objective is the best commercial result from perishable inventory while protecting guest value, operational feasibility and long-term market position.",
            terminology: ["Perishable inventory", "Demand", "Willingness to pay", "Inventory protection", "Total revenue"],
            example:
              "A 100-room hotel has only 24 hours to sell tonight's unsold rooms. A room not sold tonight cannot be carried forward. A revenue manager therefore balances price, demand timing, segment value, channel cost and the risk of rejecting business that may not return.",
            procedure: [
              "Define the stay date, room inventory and booking horizon.",
              "Review demand signals before changing price: pickup, pace, events, competitors and remaining inventory.",
              "Compare the value of the next booking with the value of protecting inventory for later demand.",
              "Record the decision, the assumption and the expected result.",
            ],
            mistakes: [
              "Treating revenue management as a last-minute discounting function.",
              "Optimizing occupancy without checking ADR, channel cost or displacement risk.",
              "Changing rates without documenting the demand signal behind the change.",
            ],
            exercise: "Your hotel is 92% occupied for a Saturday in three weeks. What three questions should be answered before increasing the BAR?",
            answer: "Check remaining room types and sellable inventory, current pickup and pace versus comparable dates, and market evidence such as events and competitor availability. The decision should also consider restrictions, group business and channel cost.",
          },
          {
            title: "The hotel commercial ecosystem and the revenue role",
            duration: "25 min",
            objective: "Map how revenue, sales, reservations, distribution, front office and finance exchange information.",
            explanation:
              "Revenue decisions are cross-functional. Sales may create group demand, reservations converts and controls bookings, distribution exposes inventory, front office protects the guest promise, finance validates the result and marketing shapes demand. The revenue manager connects these functions through shared data, clear rules and decision meetings.",
            terminology: ["PMS", "CRS", "Channel manager", "RMS", "Commercial meeting", "Handover"],
            example:
              "A group contract appears attractive to sales, but it overlaps with a citywide compression period. Revenue must quantify the transient demand that could be displaced, while reservations checks deposit terms and front office confirms rooming-list feasibility.",
            procedure: [
              "Identify the decision owner and every department affected.",
              "Use one stay-date view of inventory, demand and restrictions.",
              "Separate facts, assumptions and recommendations in the communication.",
              "Close the loop by recording the decision and the follow-up metric.",
            ],
            mistakes: [
              "Holding revenue meetings without a decision agenda.",
              "Using different versions of occupancy or revenue data across departments.",
              "Escalating a commercial issue without giving a recommended action.",
            ],
            exercise: "Create a five-line handover for a high-demand date that reservations, front office and sales can all use.",
            answer: "Include stay date, OTB occupancy, pickup/pace, current restrictions and the decision required. Add the source time and the owner of the next action so the note becomes operational rather than informational only.",
          },
          {
            title: "Core metrics: occupancy, ADR, RevPAR and RGI",
            duration: "35 min",
            objective: "Calculate the four core room metrics and explain what each one can and cannot tell management.",
            explanation:
              "Occupancy measures the proportion of available room nights sold. ADR measures the average room rate achieved on sold room nights. RevPAR connects price and volume by dividing room revenue by available room nights. RGI, or Revenue Generation Index, compares the hotel's RevPAR with its competitive set and shows whether the hotel is capturing its fair share of room revenue.",
            terminology: ["Occupancy", "ADR", "RevPAR", "RGI", "Competitive set", "Fair share"],
            formula: "Occupancy = rooms sold ÷ available rooms × 100. ADR = room revenue ÷ rooms sold. RevPAR = room revenue ÷ available rooms = occupancy × ADR. RGI = hotel RevPAR ÷ comp-set RevPAR × 100.",
            example:
              "With 100 available rooms, 70 sold rooms and €8,400 room revenue: occupancy is 70%, ADR is €120 and RevPAR is €84. If the comp set achieves €80 RevPAR, RGI is 105, meaning the hotel is producing 5% more RevPAR than the reference set.",
            procedure: [
              "Confirm the available-room denominator and remove out-of-order inventory according to the property policy.",
              "Confirm room revenue is comparable and excludes taxes, fees and non-room revenue where appropriate.",
              "Calculate occupancy, ADR and RevPAR together, then compare the index to the comp set.",
              "Explain the operational reason behind any change rather than reporting the number alone.",
            ],
            mistakes: [
              "Using sold rooms as the RevPAR denominator.",
              "Comparing hotel ADR with comp-set RevPAR or mixing inconsistent revenue definitions.",
              "Celebrating high occupancy when RGI and rate position are declining.",
            ],
            exercise: "A hotel sells 84 of 120 available rooms and earns €11,760 in room revenue. Calculate occupancy, ADR and RevPAR.",
            answer: "Occupancy = 84 ÷ 120 = 70%. ADR = €11,760 ÷ 84 = €140. RevPAR = €11,760 ÷ 120 = €98, which also equals 70% × €140.",
          },
          {
            title: "Data quality and the revenue decision calendar",
            duration: "20 min",
            objective: "Build a reliable daily, weekly and monthly rhythm for revenue work.",
            explanation:
              "Revenue management is a repeated decision system. Daily work protects immediate inventory and rate integrity. Weekly work tests the forecast, upcoming demand and commercial actions. Monthly work connects performance to budget, strategy and market position. Good decisions depend on clean mapping between PMS, CRS, channel manager, RMS and reports.",
            terminology: ["Data cut-off", "Snapshot", "OTB", "Wash", "Pickup", "Decision calendar"],
            example:
              "If the daily report is extracted at 08:00 but the revenue meeting uses a 14:00 pickup file, the team may interpret the same date differently. A fixed data cut-off and timestamp should be shown on every commercial report.",
            procedure: [
              "Set the daily extraction time and define the official source for each metric.",
              "Check mapping, room status, cancellations, no-shows and out-of-order rooms before interpreting trends.",
              "Keep a dated snapshot so yesterday's position can be compared with today's position.",
              "Escalate data anomalies before making a pricing or inventory decision.",
            ],
            mistakes: [
              "Changing the report definition without telling stakeholders.",
              "Treating a data error as a demand signal.",
              "Keeping a forecast without recording when it was last updated.",
            ],
            exercise: "List the daily checks you would complete before a revenue meeting begins.",
            answer: "Check data cut-off, available inventory, OTB rooms, pickup, cancellations, no-shows, group blocks, rate loading, channel mapping, major events and any unusual PMS or CRS errors.",
          },
        ],
      },
      {
        number: "02",
        title: "Demand analysis, segmentation and rate positioning",
        summary: "Read the market, understand customer value and position rates against demand and competitors.",
        lessons: [
          {
            title: "Demand analysis and the booking horizon",
            duration: "30 min",
            objective: "Identify the demand drivers and booking-horizon signals that should influence a stay-date decision.",
            explanation:
              "Demand is not one number. It is the volume, timing, value and certainty of potential bookings for a specific stay date. Analyse day of week, season, events, holidays, flight patterns, weather sensitivity, group calendars and historical booking windows. The booking horizon shows how early different segments usually book and how much time remains to react.",
            terminology: ["Demand calendar", "Booking horizon", "Compression", "Need period", "Shoulder date"],
            example:
              "A Tuesday may look soft at 60 days out but accelerate because a trade fair announces its final dates. A Saturday may be 80% occupied but still have high-value demand because the booking curve is strong and competitors are closing inventory.",
            procedure: [
              "Build a 365-day demand calendar with events and recurring patterns.",
              "Compare the current booking curve with historical and budget curves.",
              "Separate observed demand from unconstrained demand that was rejected or restricted.",
              "Translate the signal into rate, inventory, channel or sales action.",
            ],
            mistakes: [
              "Using last year's occupancy as the only forecast.",
              "Ignoring the booking horizon of the relevant segment.",
              "Confusing a high OTB position with proof that no more demand exists.",
            ],
            exercise: "A date has 45% occupancy at 30 days out, versus 35% last year, but only 4 rooms of pickup in the last seven days. What would you investigate next?",
            answer: "Check whether last year's curve is comparable, the segment mix, current rates, competitor availability, cancellations, event information and channel visibility. The stronger OTB position may be healthy, but the slowing pickup could signal price resistance or a change in demand timing.",
          },
          {
            title: "Market segmentation and segment value",
            duration: "30 min",
            objective: "Use segments to compare booking behaviour, price sensitivity, cost and strategic value.",
            explanation:
              "Segmentation groups demand with similar booking behaviour and commercial characteristics. Common segments include transient retail, negotiated corporate, wholesale, tour operator, groups, government, crew and loyalty. A segment is not valuable simply because it fills rooms; evaluate net rate, cancellation and no-show risk, length of stay, lead time, ancillary spend, operational cost and repeat potential.",
            terminology: ["Transient", "Negotiated", "Wholesale", "Group", "FIT", "Net ADR"],
            example:
              "A wholesale booking at €85 net with a four-night stay may be more useful on a soft midweek period than a one-night retail booking at €100 gross. On a compressed Saturday, the one-night retail booking may be more valuable because it protects a high BAR and avoids a lower net opportunity cost.",
            procedure: [
              "Define each segment using a consistent source code and rate code.",
              "Measure production, ADR, length of stay, cancellation, cost and lead time.",
              "Compare segment value by stay date rather than using one annual average.",
              "Open, close or target segments according to demand and inventory strategy.",
            ],
            mistakes: [
              "Treating all corporate, OTA or wholesale business as one segment.",
              "Comparing gross rates without distribution cost.",
              "Accepting a segment without checking its cancellation and displacement behaviour.",
            ],
            exercise: "Which segment questions should be asked before closing a low-rate wholesale offer?",
            answer: "Ask whether the date is expected to compress, whether the wholesale booking is refundable, its length of stay and release terms, the net rate after fees, the room type and whether the partner can produce demand on need dates.",
          },
          {
            title: "Competitor analysis and rate positioning",
            duration: "30 min",
            objective: "Use a consistent competitor set and rate-shop process to support, not replace, hotel judgment.",
            explanation:
              "Competitor analysis asks how the hotel is positioned for a comparable product, date, room type, conditions and channel. A comp set should be commercially relevant, not simply nearby. Rate shops must compare cancellation, breakfast, taxes, room category, restrictions and availability. The hotel's price position should reflect product value, demand strength and target segments.",
            terminology: ["Comp set", "Rate shop", "Price index", "Rate parity", "Value proposition"],
            example:
              "If a competitor is €20 cheaper but includes breakfast, free cancellation and a larger room, matching its headline rate may not be necessary. The hotel can protect a higher rate if it clearly explains the value or can adjust inclusions for the target segment.",
            procedure: [
              "Define the comp set and the rate-shop sources used by the property.",
              "Shop the same dates, occupancy, room type, cancellation terms and inclusions.",
              "Record the hotel's price rank and value difference, not just the cheapest rate.",
              "Recommend a rate or content action and set a time to review the result.",
            ],
            mistakes: [
              "Following the cheapest competitor without checking comparability.",
              "Rate shopping only one OTA and assuming it represents the full market.",
              "Moving rates repeatedly because of small, irrelevant differences.",
            ],
            exercise: "Your hotel is third-highest in a five-hotel comp set but has stronger reviews and a better location. What should be assessed before moving to the highest rate?",
            answer: "Assess demand strength, conversion, room-type comparability, content quality, review gap, channel mix and price elasticity. A stronger product may support a higher position, but the evidence should be tested through pickup, conversion and revenue results.",
          },
          {
            title: "Rate architecture and rate positioning",
            duration: "30 min",
            objective: "Build a logical rate ladder that is transparent to staff, systems and guests.",
            explanation:
              "Rate architecture is the relationship between BAR levels, room types, packages, member rates, negotiated rates and promotional offers. A sound ladder protects price fences: the guest receives a lower price only when a condition changes, such as advance purchase, non-refundable terms, mobile eligibility or a specific market. The architecture should be simple enough for reservations and front office to explain.",
            terminology: ["BAR", "Rate ladder", "Price fence", "Room-type differential", "Advance purchase", "Package"],
            example:
              "BAR 3 is €160, BAR 2 is €150 and BAR 1 is €140. A non-refundable rate at €130 has a clear condition. If a mobile rate is €125 and is visible to every shopper, the fence is broken and the hotel may create disparity without gaining incremental demand.",
            procedure: [
              "Define the public BAR ladder and the decision rules for each level.",
              "Set room-type differentials based on value, demand and inventory.",
              "Document fences for discounts and packages.",
              "Audit display, mapping and parity after every rate change.",
            ],
            mistakes: [
              "Creating too many rate plans for the same product.",
              "Discounting without a qualifying condition or end date.",
              "Changing a parent BAR without checking dependent channels and packages.",
            ],
            exercise: "Design a simple three-level BAR ladder for a normal, strong and compression demand day.",
            answer: "For example: BAR 1 for normal demand, BAR 2 when pickup and occupancy strengthen, and BAR 3 for compression. Define thresholds, room-type differentials, review time and any restrictions so the ladder is operational rather than only theoretical.",
          },
        ],
      },
      {
        number: "03",
        title: "Market segmentation, booking source and demand classification",
        summary: "Create a shared commercial language for who books, where the demand originates and how the data should guide decisions.",
        lessons: [
          {
            title: "Why market and source classification matters",
            duration: "25 min",
            objective: "Explain why a hotel must classify demand consistently before it can price, forecast or evaluate channels correctly.",
            explanation: "A market segment describes the commercial nature of the business, while a booking source describes where the business originated or how the guest reached the hotel. These fields are not administrative decoration. They determine how the hotel measures mix, compares ADR, estimates future demand, evaluates acquisition cost and decides which business to protect. A reservation can be direct but corporate, OTA but leisure, or a travel agency booking for a group. The classification must describe the business accurately without forcing one label to answer every question.",
            terminology: ["Market segment", "Booking source", "Booking channel", "Business purpose", "Segment mix", "Data taxonomy"],
            formulas: ["Segment mix = segment room nights ÷ total room nights × 100", "Segment ADR = segment room revenue ÷ segment room nights", "Net segment contribution = room revenue − commission − transaction cost − funded incentives"],
            example: "A 120-room city hotel sees 40% of room nights classified as OTA. That number alone is not enough. The team separates leisure OTA, corporate OTA, mobile bookings and package bookings, then compares net ADR, cancellation behaviour and stay dates before deciding whether the channel should receive more inventory.",
            procedure: [
              "Define the questions the reporting must answer: who is the guest, where did the demand originate and how was the booking delivered?",
              "Create a controlled list of segments, sources and channels with plain-language definitions.",
              "Assign one primary segment and one primary source to every reservation, with additional fields for channel, rate plan and purpose.",
              "Review the mix and net contribution before changing price, inventory or acquisition strategy.",
            ],
            mistakes: [
              "Using channel as a substitute for market segment.",
              "Putting every unclear reservation into Other without investigating the source.",
              "Comparing segment ADR without checking commission, cancellation and room-type mix.",
            ],
            exercise: "A reservation arrives through an OTA using a corporate negotiated rate. Which fields should be recorded separately?",
            answer: "Record the market segment as corporate, the booking source or channel as OTA, the applicable rate plan as the negotiated corporate rate, and any business-purpose or account field available. Do not classify the entire reservation only as OTA because the channel does not explain the customer value.",
          },
          {
            title: "The hotel market-segment framework",
            duration: "30 min",
            objective: "Build a practical segment framework that reflects how the hotel sells rooms and makes commercial decisions.",
            explanation: "A useful segment framework is specific enough to support action and simple enough for every department to use. Common segments include transient corporate negotiated, transient corporate retail, leisure retail, group, wholesale, tour operator, government, crew, long stay, contract and complimentary or house-use business where the property reports those categories. The correct list depends on the hotel. An airport hotel may need crew and airline contract segments; a resort may need FIT leisure, groups, wholesale and long-stay distinctions. The purpose is not to collect labels. It is to reveal different booking behaviour, value, lead time, cancellation risk and operational needs.",
            terminology: ["Transient", "Corporate negotiated", "Leisure retail", "Group", "Wholesale", "Contract segment"],
            example: "A resort combines wholesale and direct leisure into one leisure segment and concludes that both segments have the same ADR. After separating them, the hotel sees that wholesale books earlier and at a lower net value, while direct leisure produces higher ADR and longer stays. The pricing and inventory decision changes because the behaviour is visible.",
            procedure: [
              "List the business types that materially affect demand, price, cost or operations.",
              "Write a definition and inclusion rule for each segment.",
              "Set a primary segment hierarchy so one reservation cannot be counted twice.",
              "Review the framework with Revenue, Sales, Reservations, Distribution and Finance before loading it into systems.",
            ],
            mistakes: [
              "Copying a generic segment list without adapting it to the property.",
              "Creating too many small segments that no report user can interpret.",
              "Changing segment definitions mid-year and making historical comparisons unreliable.",
            ],
            exercise: "Which segment distinctions are especially useful for an airport hotel and why?",
            answer: "Crew and airline contract, transient corporate, leisure retail, group, wholesale and perhaps long stay are often useful because their booking windows, rate structures, cancellation patterns and operational requirements differ. The final list should reflect the hotel's actual business rather than a standard template.",
          },
          {
            title: "Booking sources, channels and business origin",
            duration: "30 min",
            objective: "Distinguish the source of demand from the channel used to complete the reservation.",
            explanation: "Booking source answers where the business came from or who generated it. Booking channel answers the route through which the reservation was delivered. Examples include hotel website, brand call centre, property email, walk-in, OTA, GDS, travel agency, tour operator, DMC, bedbank, corporate booking tool, metasearch and direct sales account. A metasearch click may lead to a direct booking; a travel agency may book through a GDS; a bedbank may distribute to another retailer. If the hotel records only the final interface, it loses part of the commercial story. Use source, channel, segment and rate plan as separate but connected fields.",
            terminology: ["Direct booking", "OTA", "GDS", "Travel agency", "Tour operator", "DMC", "Bedbank", "Metasearch"],
            formulas: ["Channel mix = room nights from channel ÷ total room nights × 100", "Gross-to-net retention = net room revenue ÷ gross room revenue × 100"],
            example: "A guest clicks a metasearch advertisement and completes the booking on the hotel's website. The source is metasearch, the booking channel is direct website, the segment may be leisure retail and the rate plan is public BAR. Recording only Direct hides the acquisition cost and makes the metasearch investment look free.",
            procedure: [
              "Define source, channel, segment, rate plan and business-purpose fields separately.",
              "Map each integration and manual booking process to the agreed taxonomy.",
              "Check how assisted, package, opaque and redirected bookings should be reported.",
              "Compare volume, gross revenue, net revenue, cancellation and operational effort by source and channel.",
            ],
            mistakes: [
              "Treating OTA, GDS and direct website as market segments.",
              "Ignoring metasearch or affiliate acquisition because the final booking was direct.",
              "Counting a wholesaler's downstream retail customer as direct hotel demand.",
            ],
            exercise: "Why should a hotel keep the metasearch source when the reservation is completed on the hotel website?",
            answer: "Because the source explains the acquisition cost and demand-generation route, while the direct channel explains the booking interface and settlement. Keeping both allows the hotel to measure direct conversion after metasearch cost and compare it fairly with OTA acquisition.",
          },
          {
            title: "PMS, CRS and channel mapping rules",
            duration: "35 min",
            objective: "Create mapping and audit rules that keep segment and source data reliable across the hotel technology stack.",
            explanation: "The PMS, CRS, booking engine, channel manager, GDS and revenue system may each use different codes. The hotel needs one master taxonomy and a controlled mapping table. Every code should have an owner, a definition and a destination in reporting. Reservations should be able to correct an obvious error without inventing a new code, while Revenue or Finance should approve structural changes. Good mapping prevents an unknown source from becoming a large hidden segment and allows historical reports to remain comparable.",
            terminology: ["PMS", "CRS", "Booking engine", "Channel manager", "Mapping table", "Unknown code", "Data audit"],
            formulas: ["Unclassified rate = unknown or unmapped room nights ÷ total room nights × 100", "Mapping accuracy = correctly classified audited reservations ÷ audited reservations × 100"],
            example: "A channel-manager update creates a new source code called Web-02. The hotel does not map it, so 18% of future bookings appear as Unknown in the revenue report. The team traces the code, maps it to the direct website source and documents the change before using the data for a forecast.",
            procedure: [
              "Maintain a master dictionary of segment, source, channel, rate-plan and purpose codes.",
              "Map every external code to one approved internal value and record the system owner.",
              "Run a weekly unknown and exception report by arrival date, source and creator.",
              "Correct current reservations, document the root cause and test the mapping after every connectivity change.",
            ],
            mistakes: [
              "Allowing free-text source names in operational systems.",
              "Fixing a report label without correcting the underlying reservation mapping.",
              "Using a high unknown rate as if it were a valid segment trend.",
            ],
            exercise: "A hotel has 2,000 room nights and 80 are coded Unknown. What is the unclassified rate, and what should management do?",
            answer: "The unclassified rate is 80 ÷ 2,000 × 100 = 4%. Management should identify the affected codes and dates, correct the records where possible, assign a mapping owner and set a threshold that triggers investigation before the data is used for pricing or forecasting.",
          },
          {
            title: "Using segment and source data in revenue decisions",
            duration: "35 min",
            objective: "Turn classification into segment mix, profitability, pricing, inventory and commercial action.",
            explanation: "Once the data is classified consistently, the hotel can see more than total occupancy. It can see which segments are producing the rooms, at which rate, through which source, with what cancellation and cost profile, and on which dates. Revenue can protect a high-value direct corporate segment, limit a low-net wholesale source on compression dates, build a need-period offer for leisure, or investigate a sudden shift from direct to OTA. Segment and source reporting should support decisions, not become a monthly description of what already happened.",
            terminology: ["Segment mix", "Net ADR", "Contribution", "Acquisition cost", "Displacement", "Action threshold"],
            formulas: ["Net ADR = net room revenue ÷ room nights", "Segment contribution per available room = segment net contribution ÷ available room nights", "Source displacement risk = protected high-value room nights rejected ÷ total rejected room nights × 100"],
            example: "On a Saturday at 85% OTB, wholesale bookings represent 22% of rooms at a low net ADR while direct corporate demand is accelerating. Revenue reviews the contract, protects the remaining inventory for higher-value demand, and sets a source-specific restriction rather than closing every channel.",
            procedure: [
              "Review segment and source mix by stay date, booking window, room type and rate plan.",
              "Compare gross ADR with net ADR and include cancellation, payment, commission and operational cost.",
              "Set a decision threshold, such as net ADR, pickup, remaining inventory or unknown-rate tolerance.",
              "Record the action, expected effect, owner and review date, then measure the result against the original classification.",
            ],
            mistakes: [
              "Growing the largest segment without checking contribution or displacement.",
              "Closing an entire channel when only one source, rate or segment needs protection.",
              "Reporting mix without connecting the result to a price, inventory, distribution or sales action.",
            ],
            exercise: "A low-net wholesale source is 25% of a compression Saturday's OTB, while direct corporate pickup is accelerating. What is the first management question?",
            answer: "Ask how many remaining rooms and future booking opportunities the wholesale source is occupying or likely to displace, then compare its contractual net contribution and release conditions with the expected direct corporate value. The likely action is a controlled source or rate restriction, subject to the contract and a documented review.",
          },
        ],
      },
      {
        number: "04",
        title: "Dynamic pricing and revenue optimization",
        summary: "Convert demand information into controlled price movement and profitable channel decisions.",
        lessons: [
          {
            title: "Dynamic pricing: when and why rates move",
            duration: "30 min",
            objective: "Apply a repeatable pricing decision rather than relying on intuition or competitor copying.",
            explanation:
              "Dynamic pricing changes the price opportunity as demand, inventory, time to arrival, segment mix and market conditions change. The rate move should answer four questions: what changed, how confident are we, what inventory remains and what behaviour do we want to create? Rate changes need guardrails, not constant reaction.",
            terminology: ["Dynamic pricing", "BAR level", "Price elasticity", "Booking curve", "Rate trigger"],
            example:
              "At 21 days out, a hotel is 55% occupied with strong pickup and the comp set is tightening. Moving from BAR 1 to BAR 2 may protect value. If pickup is weak and conversion falls after the move, the hotel should diagnose rate resistance before reversing the price.",
            procedure: [
              "Review OTB, pickup, pace, remaining inventory and segment mix.",
              "Check market evidence, events, competitor position and conversion.",
              "Select the BAR level and any complementary restriction.",
              "Set a review trigger based on occupancy, pickup or time to arrival.",
            ],
            mistakes: [
              "Moving rates every day without a defined trigger.",
              "Using a competitor rate as the only pricing input.",
              "Raising the rate without checking room-type and channel availability.",
            ],
            exercise: "A date is 70% occupied at 14 days out, pickup is above the historical curve and two competitors have limited availability. What is the likely action and what must be checked?",
            answer: "The likely action is to move up the rate ladder or close a low-value offer. Check remaining room types, group blocks, cancellations, parity, conversion and whether a stay restriction is needed to protect the peak.",
          },
          {
            title: "Revenue optimization and net contribution",
            duration: "35 min",
            objective: "Compare opportunities using net contribution instead of headline room rate alone.",
            explanation:
              "Revenue optimization is the process of choosing the combination of price, segment, room type, channel and restriction that produces the strongest acceptable result. A €120 OTA booking with a 18% commission is not equivalent to a €110 direct booking, and neither may be better than a €100 booking that stays four nights in a soft period. Read gross revenue, net room revenue, stay pattern and operational impact together.",
            terminology: ["Net ADR", "Contribution", "Commission", "Acquisition cost", "Total revenue", "Ancillary revenue"],
            formula: "Net room revenue = gross room revenue − commission − transaction cost − applicable acquisition cost. Net ADR = net room revenue ÷ sold room nights.",
            example:
              "A €120 OTA booking with an 18% commission generates €98.40 before other costs. A €112 direct booking with a €2 payment cost generates €110. The direct booking has lower gross ADR but stronger net contribution.",
            procedure: [
              "List the booking's gross value, channel costs, payment costs and expected ancillary value.",
              "Check cancellation, no-show, length-of-stay and room-type conditions.",
              "Compare the opportunity with the likely next-best demand for the stay dates.",
              "Choose the channel or segment action and document the net logic.",
            ],
            mistakes: [
              "Calling gross room revenue profit.",
              "Ignoring the cost of a high-commission channel during compression.",
              "Using annual averages to decide a specific stay-date opportunity.",
            ],
            exercise: "Compare a €100 direct booking with €2 payment cost and a €110 OTA booking with 18% commission. Which produces higher net room revenue?",
            answer: "Direct produces €98 net. OTA produces €90.20 net. Direct is stronger by €7.80 before considering ancillary value, cancellation risk or other costs.",
          },
          {
            title: "Room-type optimization and upsell logic",
            duration: "25 min",
            objective: "Protect room-type value and use upselling without damaging the rate structure.",
            explanation:
              "Optimization applies to room types as well as total rooms. A hotel can be full overall but have an unhealthy room-type mix, expensive upgrades or a blocked premium category. Set room-type differentials from demand, product value, availability and displacement risk. Upsell offers should create incremental value and be operationally deliverable.",
            terminology: ["Room-type inventory", "Upgrade", "Upsell", "Sell limit", "Overbooking by room type"],
            example:
              "Standard rooms are sold out while suites remain available. The hotel should not automatically close the property. It can close standard inventory, protect premium rooms for high-value demand and offer controlled upgrades if the guest value and operational capacity are clear.",
            procedure: [
              "Review room-type demand, remaining inventory and forecasted arrivals.",
              "Set room-type sell limits and upgrade rules.",
              "Coordinate with reservations and front office before overselling a category.",
              "Track upgrade conversion, room-type ADR and guest satisfaction.",
            ],
            mistakes: [
              "Treating every room type as interchangeable.",
              "Selling upgrades without checking the physical inventory or service promise.",
              "Using free upgrades to solve a pricing or mapping problem.",
            ],
            exercise: "A premium room category has six rooms left, but a high-value event is expected. What evidence should guide the sell limit?",
            answer: "Review expected premium demand, historical pickup, room-type conversion, group blocks, upgrade patterns, cancellation risk and the cost of walking or downgrading guests. Set a protected buffer and a review time.",
          },
          {
            title: "Channel and promotion optimization",
            duration: "30 min",
            objective: "Use promotions and channels to stimulate incremental demand without creating unnecessary discounting.",
            explanation:
              "A promotion should solve a defined problem: a need period, a target market, a booking window or a specific conversion barrier. Mobile, country, member, last-minute and early-booker rates are commercial tools, not permanent discounts. Always check eligibility, visibility, parity, commission, cannibalization and whether the promotion produces bookings that would have arrived anyway.",
            terminology: ["Mobile rate", "Country rate", "Member rate", "Metasearch", "Cannibalization", "Incremental demand"],
            example:
              "A country-specific offer may be useful for a low-demand market during a shoulder period, but it should not leak into the hotel's primary market or compress a date that is already pacing above target.",
            procedure: [
              "Define the target date, market, channel, customer and booking window.",
              "Calculate gross and net economics before launch.",
              "Set eligibility, budget, end date and a success metric.",
              "Review production against a control period and close the promotion when the need ends.",
            ],
            mistakes: [
              "Launching a promotion because a competitor launched one.",
              "Leaving a country or mobile rate open on peak dates.",
              "Measuring bookings without measuring incremental net revenue.",
            ],
            exercise: "A mobile promotion produces 40 bookings, but the same dates also show strong direct demand. What should be tested before calling it successful?",
            answer: "Test whether the bookings were incremental, the discount and channel cost, the net ADR, cancellation behaviour, displacement of direct bookings and the change in conversion. A higher booking count alone is not proof of success.",
          },
        ],
      },
      {
        number: "05",
        title: "Inventory controls, CTA, CTD and length of stay",
        summary: "Protect high-value dates through restrictions that shape arrival, departure and stay patterns.",
        lessons: [
          {
            title: "Inventory controls and availability logic",
            duration: "25 min",
            objective: "Explain how availability, sell limits, room types and channel controls work together.",
            explanation:
              "Inventory control is the practical side of protecting a perishable product. The hotel decides how much inventory is available, which room types or rates remain open, which channels can sell and what conditions apply. Controls must be visible to reservations and accurately transmitted through the CRS and channel manager.",
            terminology: ["Availability", "Sell limit", "Stop sell", "Room pool", "Channel control", "Inventory protection"],
            example:
              "The hotel may keep rooms available on its direct channel while closing a high-cost OTA, or close a low BAR while leaving higher BAR levels open. The action should be deliberate and checked for parity and mapping.",
            procedure: [
              "Confirm total physical and sellable inventory by room type.",
              "Review group blocks, maintenance rooms, out-of-order rooms and expected arrivals.",
              "Apply the control at the correct system level and verify transmission.",
              "Record the reason, owner and expiry or review time.",
            ],
            mistakes: [
              "Closing the entire hotel when only one rate or room type needs protection.",
              "Applying a restriction without checking future departure patterns.",
              "Forgetting to remove a temporary stop sell or sell limit.",
            ],
            exercise: "A low-rate plan is selling quickly for a peak date, but higher rate plans remain open. What control would you consider first?",
            answer: "Close or limit the low-rate plan while preserving higher-value availability, then verify the restriction has transmitted correctly and review whether the remaining rate ladder is logical.",
          },
          {
            title: "CTA: Closed to Arrival",
            duration: "25 min",
            objective: "Use CTA to prevent new arrivals on a date while protecting acceptable continuing stays.",
            explanation:
              "CTA means Closed to Arrival. It prevents a new reservation from beginning on the selected date, but it can allow a reservation that arrived earlier to continue through that date. CTA is useful when the hotel wants to protect a peak date from one-night arrivals while accepting longer stays that began before the peak.",
            terminology: ["CTA", "Arrival date", "Stay-through", "Peak date", "Restriction audit"],
            example:
              "If Friday is a compression night, CTA on Friday can stop a new Friday–Saturday one-night booking while still allowing a Thursday–Saturday two-night stay. The restriction must be used carefully because it can reduce visibility and frustrate guests if the stay pattern is not clear.",
            procedure: [
              "Confirm the exact peak date and the demand problem CTA is solving.",
              "Check existing bookings, group patterns and competitor restrictions.",
              "Apply CTA to the intended room, rate or channel level.",
              "Test a new-arrival search and review the effect on multi-night demand.",
            ],
            mistakes: [
              "Using CTA to solve a total inventory problem when a rate close would be enough.",
              "Applying CTA without checking whether it blocks high-value multi-night demand.",
              "Failing to explain the restriction to reservations and distribution teams.",
            ],
            exercise: "A hotel wants to protect Saturday but still accept Friday–Sunday stays. Which restriction could support this objective?",
            answer: "CTA on Saturday can prevent new Saturday arrivals while allowing stays that arrive Friday to continue. Confirm system behaviour, rate scope and whether a minimum length of stay would better protect the pattern.",
          },
          {
            title: "CTD: Closed to Departure",
            duration: "25 min",
            objective: "Use CTD to protect a peak date from departures that would create avoidable one-night demand patterns.",
            explanation:
              "CTD means Closed to Departure. It prevents a reservation from ending on the selected date, encouraging guests to stay through a high-demand night. CTD is usually considered when the hotel wants to avoid a Saturday departure that leaves a room available for a weak Sunday or to protect a peak night inside a longer stay pattern.",
            terminology: ["CTD", "Departure date", "Stay-through", "Minimum stay", "Shoulder night"],
            example:
              "If Saturday is the peak and Sunday is a strong shoulder night, CTD on Saturday can encourage Friday–Sunday or Saturday–Monday stays rather than allowing a Friday–Saturday departure that prevents the hotel from capturing Sunday demand.",
            procedure: [
              "Assess the peak and shoulder-night demand together.",
              "Estimate how many reservations could be lost or shifted by CTD.",
              "Apply CTD only to the required room, rate, channel or date range.",
              "Monitor conversion, length of stay and post-restriction pickup.",
            ],
            mistakes: [
              "Applying CTD without enough demand to support the restricted pattern.",
              "Confusing CTD with a stop sell or CTA.",
              "Ignoring the guest-service and cancellation implications of a restricted departure.",
            ],
            exercise: "A peak Saturday has strong demand, but Sunday is soft. Would CTD on Saturday automatically be appropriate?",
            answer: "Not automatically. CTD may protect Saturday but create a Sunday problem or reject one-night demand that has high value. Compare the expected total revenue and stay pattern before applying it; a different control or targeted offer may be better.",
          },
          {
            title: "LOS controls: MLOS, MinLOS and MaxLOS",
            duration: "30 min",
            objective: "Select a length-of-stay restriction that protects total stay-date value without overconstraining demand.",
            explanation:
              "Minimum Length of Stay, often written MLOS or MinLOS, requires a booking to stay at least a defined number of nights. Maximum Length of Stay, or MaxLOS, limits the number of nights. These controls are most useful when demand is concentrated on a peak date and the hotel needs to protect the nights before or after it. The best restriction is based on total revenue across the whole stay, not the peak date alone.",
            terminology: ["LOS", "MLOS", "MinLOS", "MaxLOS", "Stay pattern", "Shoulder night"],
            formula: "Total stay revenue = nightly rate × nights stayed, adjusted for room type, channel cost, cancellation risk and expected ancillary value.",
            example:
              "A two-night MLOS on Friday requires a Friday–Sunday stay and can protect Saturday demand, but it may reject a valuable Friday one-night booking. Compare the expected two-night value and the probability of filling the shoulder night before using the restriction.",
            procedure: [
              "Map demand strength by each night of the proposed stay pattern.",
              "Estimate unconstrained demand and the risk of creating an empty shoulder night.",
              "Choose CTA, CTD, MinLOS, MaxLOS or no restriction based on the objective.",
              "Set an expiry, monitor pickup and remove the restriction when it is no longer needed.",
            ],
            mistakes: [
              "Using MLOS because the peak date is busy without checking the shoulder.",
              "Leaving a restriction open after demand conditions change.",
              "Evaluating a restriction using occupancy only instead of total stay contribution.",
            ],
            exercise: "A hotel has 90% demand on Saturday but only 35% on Sunday. What must be proven before applying a two-night MLOS on Saturday?",
            answer: "The hotel must estimate whether the MLOS will create enough additional Sunday occupancy and total stay revenue to offset rejected Saturday one-night demand. If Sunday cannot be filled, the restriction may reduce total contribution.",
          },
          {
            title: "Overbooking management and service protection",
            duration: "35 min",
            objective: "Balance the expected cost of empty rooms against the operational and guest cost of a walk.",
            explanation:
              "Overbooking is a controlled response to expected wash from cancellations, no-shows and early departures. It is never a reason to ignore guest protection. The decision requires a reliable wash history, room-type controls, payment and guarantee rules, a walk policy, communication ownership and a plan for transportation, compensation and recovery if the hotel cannot accommodate an arriving guest.",
            terminology: ["Overbooking", "Wash", "No-show", "Walk", "Protection policy", "Guaranteed booking"],
            formula: "Expected overbooking value = probability of a no-show or cancellation × value of avoiding an empty room − probability of a walk × total walk and recovery cost.",
            example:
              "If historical wash is 5 rooms but the current date contains guaranteed bookings and a major event, applying the usual overbook level may be unsafe. Use date-specific wash, segment behaviour, arrival visibility and room-type protection instead of a single annual average.",
            procedure: [
              "Review historical wash by segment, rate, room type and day of week.",
              "Separate guaranteed, prepaid, loyalty, group and high-risk bookings.",
              "Set an overbook limit and identify the next-best room or partner options.",
              "Brief front office, reservations and duty management before arrival day.",
              "Reconcile actual arrivals, no-shows and compensation after the date.",
            ],
            mistakes: [
              "Using a fixed overbook number on every date.",
              "Overbooking a room type without a viable upgrade or relocation plan.",
              "Leaving front office to discover the overbooking problem at check-in.",
            ],
            exercise: "What five controls should be checked before increasing an overbook limit for a high-demand date?",
            answer: "Check guaranteed bookings, current cancellation and no-show risk, room-type inventory, upgrade and partner capacity, guest value and compensation policy, plus the arrival timing and management coverage for the date.",
          },
        ],
      },
      {
        number: "06",
        title: "Groups, displacement and commercial evaluation",
        summary: "Decide when group and wholesale opportunities create value and when they displace stronger demand.",
        lessons: [
          {
            title: "Group evaluation and total revenue thinking",
            duration: "30 min",
            objective: "Evaluate a group using rooms, meeting space, ancillary revenue, cost and opportunity cost.",
            explanation:
              "A group decision is not simply a room-night calculation. Consider room revenue, meeting-room hire, food and beverage, ancillary spend, commissions, concessions, operational cost, payment risk, wash, cancellation terms and the value of the dates. A group can be strategically attractive on a need period and commercially destructive on a compression period.",
            terminology: ["Group block", "Concessions", "Ancillary revenue", "Pickup clause", "Attrition", "Total revenue"],
            example:
              "A group requests 40 rooms for three nights at €110 with €6,000 in meeting and F&B revenue. Its value may be attractive on midweek need dates, but the same block during a citywide event could reject transient demand at €220 and create a large displacement cost.",
            procedure: [
              "List rooms, rates, dates, meeting and ancillary revenue.",
              "Add commission, concessions, operating cost, wash and cancellation exposure.",
              "Compare the group with expected transient and other segment demand.",
              "Set conditions such as deposit, cutoff, release, attrition and review dates.",
            ],
            mistakes: [
              "Accepting a group because the total room nights look large.",
              "Ignoring concessions and meeting-space opportunity cost.",
              "Using an annual average transient ADR for a peak-date comparison.",
            ],
            exercise: "What information should sales provide before revenue can evaluate a group?",
            answer: "Provide dates, room nights by type, rate, occupancy pattern, meeting and F&B spend, concessions, commission, deposit, cancellation and attrition terms, pickup deadline, expected wash and operational requirements.",
          },
          {
            title: "Displacement analysis",
            duration: "35 min",
            objective: "Calculate the revenue opportunity cost of accepting a group instead of protecting transient demand.",
            explanation:
              "Displacement analysis estimates the transient and other business that may be displaced by a group block. It compares the group's net contribution with the expected net contribution of the rooms and space if the group is not accepted. The analysis should be made by date because a group may displace demand on one night and help fill another.",
            terminology: ["Displacement", "Opportunity cost", "Transient demand", "Group contribution", "Wash", "Acceptance threshold"],
            formula: "Displacement cost = displaced room nights × expected transient net ADR + displaced ancillary contribution. Accept when group net contribution + strategic value exceeds displacement cost.",
            example:
              "A group requests 30 rooms for two nights at €120 net. The hotel expects 24 transient rooms on night one at €190 net and 12 on night two at €130 net. The group may be useful on night two but creates significant displacement on night one; evaluate the combined stay rather than one average ADR.",
            procedure: [
              "Forecast unconstrained transient demand by date and segment.",
              "Estimate actual group pickup and wash rather than using the contracted block only.",
              "Calculate displaced room nights and net contribution for each date.",
              "Add ancillary, strategic and operational factors before recommending accept, decline or negotiate.",
            ],
            mistakes: [
              "Comparing group gross ADR with transient gross ADR without costs.",
              "Assuming every blocked room will displace a transient booking.",
              "Ignoring that a group can create or fill shoulder-night demand.",
            ],
            exercise: "A group produces €7,200 net room revenue. Expected displaced transient contribution is €6,000 and incremental F&B contribution is €1,000. What is the simple commercial conclusion before risk adjustments?",
            answer: "The group produces €8,200 of identified contribution versus €6,000 of displaced room contribution, creating a €2,200 positive difference before cancellation, operational, payment and strategic adjustments.",
          },
          {
            title: "Negotiating group conditions and protecting flexibility",
            duration: "25 min",
            objective: "Translate revenue analysis into contract conditions that protect the hotel after signature.",
            explanation:
              "Revenue management continues after a group is accepted. Cutoff dates, rooming-list deadlines, release periods, deposits, attrition, cancellation charges, rate validity, upgrades, complimentary rooms and stop-sell rights determine the hotel's actual exposure. Good conditions create flexibility to resell rooms that the group will not use.",
            terminology: ["Cutoff", "Release period", "Attrition", "Deposit", "Cancellation schedule", "Rooming list"],
            example:
              "A group with a 60-room block and a 30-day cutoff should release unused rooms back into inventory on a documented schedule. If the hotel waits until arrival week, it may have lost the chance to sell the rooms at a stronger rate.",
            procedure: [
              "Align conditions with the forecasted demand risk by date.",
              "Define pickup checkpoints and who reviews them.",
              "Write release, attrition, cancellation and deposit terms clearly.",
              "Update the forecast as actual pickup replaces the original assumption.",
            ],
            mistakes: [
              "Signing a block without a release mechanism.",
              "Treating the contracted block as guaranteed production.",
              "Failing to communicate contract conditions to reservations and finance.",
            ],
            exercise: "What should happen when a group's pickup is below the agreed threshold at the review date?",
            answer: "The team should review the contract, release unused rooms where permitted, update the forecast, contact the client with a clear action plan and reopen the inventory under an agreed commercial strategy.",
          },
        ],
      },
      {
        number: "07",
        title: "Forecasting, budget preparation and revenue meetings",
        summary: "Turn data into a forward-looking commercial plan and a disciplined management conversation.",
        lessons: [
          {
            title: "Forecasting fundamentals: OTB, pickup, pace and booking curves",
            duration: "35 min",
            objective: "Build a forecast that combines current bookings, expected future demand and known risks.",
            explanation:
              "OTB is the reservation position already on the books for a future stay date. Pickup is the new business added between two snapshots. Pace compares the current booking movement with a historical or budget reference. A booking curve shows how reservations accumulate as the stay date approaches. A credible forecast combines these signals with events, segment behaviour, cancellations, no-shows and unconstrained demand.",
            terminology: ["OTB", "Pickup", "Pace", "Booking curve", "Wash", "Unconstrained demand"],
            formula: "Forecast occupancy = OTB rooms + expected future pickup − expected cancellations and wash, divided by available rooms.",
            example:
              "A date has 60 OTB rooms, expected future pickup of 25 and expected wash of 3 against 100 available rooms. The simple forecast is 82% occupancy. The revenue manager must still test whether 25 future rooms is realistic for the booking horizon and demand context.",
            procedure: [
              "Take a dated OTB snapshot and validate inventory.",
              "Measure pickup and pace by segment, channel and room type.",
              "Apply cancellation, no-show and wash assumptions based on comparable demand.",
              "Add event, competitor and market intelligence, then publish the forecast with confidence notes.",
            ],
            mistakes: [
              "Adding historical occupancy to current OTB without considering timing.",
              "Using one wash percentage for every segment and date.",
              "Publishing a forecast without stating assumptions or confidence.",
            ],
            exercise: "A date is 50% OTB at 21 days out. The historical curve normally adds 30 rooms after this point, but current pickup is 20% below normal. How would you frame the forecast?",
            answer: "Start with 50 OTB rooms, then adjust the expected future pickup below 30 based on current pace, demand signals and segment mix. State the base case, downside case and assumptions instead of presenting 80% as a certainty.",
          },
          {
            title: "Forecast types, formulas and time-horizon selection",
            duration: "50 min",
            objective: "Recognize the main hotel forecasting methods, calculate each one correctly and select the method that fits the stay-date horizon, data quality and decision being made.",
            explanation:
              "There is no single forecast that is correct for every horizon. A short-term operational forecast should begin with OTB and recent pickup because the stay date is close and the booking position is visible. A medium-term forecast can combine booking curves, weighted pickup, segment behaviour and demand-calendar adjustments. A long-term forecast normally uses historical demand, market intelligence, events, budget assumptions and scenarios because the hotel has less on-the-books information. A professional forecast is transparent: it shows the base method, the assumptions, the risks, the confidence range and the action that would change the result.",
            terminology: ["Operational forecast", "Rolling forecast", "Historical forecast", "Segment forecast", "Scenario forecast", "Unconstrained demand", "Forecast horizon"],
            formula: "Core forecast equation = current OTB + expected future pickup - expected cancellations - expected no-shows and wash.",
            formulas: [
              "OTB rooms = confirmed rooms on the books for the stay date.",
              "Pickup = current OTB - OTB at the previous snapshot.",
              "Average pickup = total pickup across comparable snapshots / number of snapshots.",
              "Moving-average forecast = sum of the last n comparable periods / n.",
              "Weighted moving-average forecast = sum of each comparable period x its weight / sum of weights.",
              "Weighted pickup forecast = (recent pickup x recent weight) + (older pickup x older weight) + ...; weights should total 1.",
              "OTB plus pickup forecast = current OTB + expected future pickup.",
              "Booking-curve forecast = current OTB / historical percentage on books at the same days-out.",
              "Historical index forecast = reference-period demand x current demand index, where current demand index = current market signal / reference market signal.",
              "Run-rate forecast = actual rooms or revenue to date / elapsed days x total days in the period; use only when demand is reasonably stable.",
              "Exponential-smoothing forecast = alpha x latest actual + (1 - alpha) x previous forecast; a higher alpha reacts faster to new information.",
              "Cancellation-adjusted forecast = OTB + expected new bookings - expected cancellations - expected no-shows and wash.",
              "Group consumed-room forecast = contracted group block x expected pickup factor; group wash = contracted block - expected consumed rooms.",
              "Segment forecast = sum of forecast rooms for transient, group, wholesale, corporate and other relevant segments.",
              "Occupancy forecast = forecast rooms sold / available rooms x 100.",
              "ADR forecast = forecast room revenue / forecast rooms sold.",
              "RevPAR forecast = forecast room revenue / available rooms = occupancy rate x ADR.",
              "Unconstrained demand = accepted forecast demand + estimated rejected, closed-out or displaced demand when evidence exists.",
              "Scenario forecast = base forecast + upside or downside adjustment supported by a documented assumption.",
              "Forecast error = actual - forecast; absolute error = |actual - forecast|; accuracy = 1 - absolute error / actual.",
            ],
            example:
              "A 200-room hotel is 120 rooms OTB at J-30. Comparable dates normally add 35 rooms after J-30, but current pace is 15% below normal. The base pickup is 35 x 0.85 = 29.75, so the base rooms forecast before wash is about 150. If expected cancellations and no-shows total 5 rooms, the final rooms-sold forecast is 145 and occupancy is 145 / 200 = 72.5%. The revenue manager should publish a range, for example 140 downside, 145 base and 151 upside, with the assumptions that would move the hotel between scenarios.",
            procedure: [
              "Define the stay date, room inventory, segment scope and decision horizon before selecting a method.",
              "Take a dated OTB snapshot and compare it with at least one prior snapshot to calculate pickup and pace.",
              "Select the primary method: OTB plus pickup for near-term operations, booking curve or weighted pickup for the medium term, and historical or scenario methods for longer horizons.",
              "Calculate the base forecast, then adjust for cancellations, no-shows, group wash, room-type limits, events, competitor movement and known distribution changes.",
              "Build the forecast by segment and room type before rolling it up to occupancy, ADR, RevPAR and room revenue.",
              "Separate accepted demand from unconstrained demand and record any rooms that may have been rejected, closed out or displaced.",
              "Publish base, downside and upside scenarios with the assumptions, confidence level, owner and next review date.",
              "Compare the forecast with actual results after the stay date and classify the variance as demand, mix, execution, data or assumption error.",
            ],
            mistakes: [
              "Mixing booking date, stay date and snapshot date in the same calculation.",
              "Double-counting pickup by adding the same reservations to both OTB and future demand.",
              "Using last year's total occupancy without adjusting for events, calendar shifts, inventory or market change.",
              "Applying one cancellation or wash percentage to every segment, channel and lead time.",
              "Using a sophisticated statistical method when the hotel has weak or inconsistent data definitions.",
              "Treating a target or budget as the most likely forecast instead of separating target, base case and risk cases.",
              "Ignoring unconstrained demand and then concluding that the hotel had no opportunity because it was sold out.",
              "Presenting a very precise number without explaining the assumptions or confidence range.",
            ],
            exercise: "Choose a suitable method and calculate the core result for each horizon: tomorrow has 92 OTB rooms, 2 expected new bookings and 1 room of wash; a date 21 days out has 120 OTB rooms and historically reaches 60% OTB at this point; the next quarter has limited OTB but last year's comparable demand was 240 rooms and the current demand index is 1.10.",
            answer: "For tomorrow, use OTB plus pickup less wash: 92 + 2 - 1 = 93 rooms. For the date 21 days out, use a booking curve: 120 / 60% = 200 rooms before further cancellation and market adjustments. For the next quarter, use a historical-index or scenario forecast: 240 x 1.10 = 264 rooms as a starting point, then adjust by segment, events, capacity and channel strategy. The method should become more assumption-driven as the horizon gets longer.",
          },
          {
            title: "Demand and revenue forecasting by segment",
            duration: "35 min",
            objective: "Separate occupancy, ADR and revenue forecasts so the commercial decision is visible.",
            explanation:
              "A hotel can forecast rooms without forecasting value, but management needs to know how the mix will affect ADR and revenue. Forecast each important segment and room type by stay date. Use OTB, pickup, pace, rate movement and expected mix to build occupancy, ADR and room-revenue scenarios. Identify where the forecast is constrained by current inventory or restrictions.",
            terminology: ["Segment forecast", "ADR forecast", "Room-revenue forecast", "Mix", "Scenario", "Confidence range"],
            formula: "Room revenue forecast = forecast rooms sold by segment and room type × expected ADR for each segment and room type.",
            example:
              "A date may forecast 85% occupancy, but if the remaining demand is mostly low-rate wholesale, ADR may fall below budget. Conversely, 78% occupancy with a strong retail and premium-room mix can produce higher RevPAR.",
            procedure: [
              "Forecast rooms by segment and room type.",
              "Assign a realistic ADR using OTB rates, expected future rates and mix.",
              "Calculate occupancy, ADR and RevPAR scenarios.",
              "Explain the actions required to improve the forecast, such as closing low rates or stimulating a need segment.",
            ],
            mistakes: [
              "Forecasting revenue by applying one average ADR to all future rooms.",
              "Ignoring mix changes caused by groups, wholesale or premium rooms.",
              "Confusing an optimistic target with the most likely forecast.",
            ],
            exercise: "What is more useful for management: an 80% occupancy forecast or an 80% occupancy forecast with expected ADR, segment mix and risks? Why?",
            answer: "The second is more useful because it connects volume to value and shows which actions can change the result. Occupancy without ADR, mix and risk can hide a weak revenue outcome.",
          },
          {
            title: "Budget preparation and target setting",
            duration: "35 min",
            objective: "Prepare a budget that is commercially ambitious, operationally credible and explainable.",
            explanation:
              "The budget is a forward plan, not a wish list. Build it from market demand, historical performance, planned room inventory, events, segment strategy, rate positioning, distribution cost and operational assumptions. Monthly occupancy, ADR and RevPAR targets should be connected to room revenue, channel mix and the actions required to achieve them.",
            terminology: ["Budget", "Target", "Business plan", "Seasonality", "Bridge", "Variance"],
            formula: "Budget room revenue = budget available rooms × budget occupancy × budget ADR. Budget RevPAR = budget room revenue ÷ budget available rooms.",
            example:
              "If 10,000 room nights are available, budget occupancy is 72% and budget ADR is €125, budget room revenue is €900,000 and budget RevPAR is €90. The bridge should show how the hotel expects to reach 72% and €125 by month and segment.",
            procedure: [
              "Set available inventory and calendar assumptions.",
              "Build segment, room-type and channel production assumptions.",
              "Set occupancy, ADR, RevPAR and revenue targets by month.",
              "Document risks, commercial actions, cost assumptions and review triggers.",
            ],
            mistakes: [
              "Rolling last year's result forward without market analysis.",
              "Setting a revenue target without a segment and channel plan.",
              "Changing the budget silently instead of recording a reforecast and the reason.",
            ],
            exercise: "A budget targets €1,200,000 room revenue with 12,000 available room nights. What RevPAR does that require? If target occupancy is 75%, what ADR is required?",
            answer: "Required RevPAR is €1,200,000 ÷ 12,000 = €100. At 75% occupancy, required ADR is €100 ÷ 75% = €133.33.",
          },
          {
            title: "Revenue meetings, KPIs and forecast accuracy",
            duration: "35 min",
            objective: "Run a revenue meeting that ends with decisions, owners and measurable follow-up.",
            explanation:
              "A revenue meeting should move from performance to forward risk, then to action. Review actual versus budget and last year, OTB and pickup, forecast, demand calendar, competitor position, segments, inventory controls and channel cost. KPIs should be used to diagnose decisions: occupancy, ADR, RevPAR, RGI, MPI, ARI, net ADR, cancellation, no-show, forecast accuracy and contribution.",
            terminology: ["MPI", "ARI", "RGI", "Forecast accuracy", "Variance", "Action owner"],
            formula: "Forecast accuracy can be expressed as 1 − |actual − forecast| ÷ actual. Always define whether the comparison is made on rooms, occupancy, ADR or revenue.",
            example:
              "If forecast occupancy was 80% and actual occupancy was 76%, the absolute error is 4 percentage points. Management should investigate whether the issue was cancellations, weak pickup, an event change, a pricing decision or a data error.",
            procedure: [
              "Circulate a dated pre-read with one definition for each KPI.",
              "Start with the forward calendar and the largest commercial risks.",
              "Make each action specific: what, who, by when and expected impact.",
              "Review the previous actions and close the meeting with the next checkpoint.",
            ],
            mistakes: [
              "Using the meeting to read reports aloud without making decisions.",
              "Blaming a forecast variance without separating demand, execution and data causes.",
              "Recording actions without an owner or due date.",
            ],
            exercise: "Create an agenda for a 45-minute weekly revenue meeting.",
            answer: "Use: 5 minutes performance and data validation; 10 minutes forward demand calendar; 10 minutes OTB/pickup/forecast; 10 minutes pricing, inventory and channel actions; 5 minutes groups and sales decisions; 5 minutes owners, deadlines and follow-up.",
          },
        ],
      },
      {
        number: "08",
        title: "Cluster revenue management and executive strategy",
        summary: "Scale revenue thinking across multiple hotels while protecting local market differences and execution quality.",
        lessons: [
          {
            title: "The cluster revenue operating model",
            duration: "30 min",
            objective: "Define what should be centralized at cluster level and what must remain property-specific.",
            explanation:
              "Cluster revenue management creates leverage across hotels through shared standards, data, commercial calendars, rate governance, reporting and talent. It does not mean applying one rate strategy to every property. Each hotel retains its own market, product, demand pattern, inventory, comp set and operational constraints. The cluster manager aligns priorities and makes cross-property trade-offs visible.",
            terminology: ["Cluster", "Portfolio", "Shared services", "Property strategy", "Governance", "Escalation"],
            example:
              "Two hotels in the same city may share a revenue analyst and commercial calendar, but one is an airport hotel with crew and short lead time while the other is a resort with long-lead leisure demand. Shared standards improve control; local assumptions determine the decision.",
            procedure: [
              "Define common data, report and meeting standards.",
              "Create a property strategy sheet for each hotel.",
              "Set decision rights for pricing, groups, restrictions and escalation.",
              "Review cluster performance and property-level exceptions together.",
            ],
            mistakes: [
              "Treating cluster standardization as identical pricing.",
              "Allowing one property's urgent issue to consume all cluster capacity.",
              "Comparing properties without normalizing inventory, market and product differences.",
            ],
            exercise: "What three items should be standardized across a cluster first?",
            answer: "Standardize data definitions, reporting and meeting rhythm first. Then standardize decision templates and governance, while keeping pricing, segment and inventory decisions specific to each hotel's market.",
          },
          {
            title: "Portfolio strategy, market positioning and resource allocation",
            duration: "30 min",
            objective: "Use portfolio information to prioritize demand, pricing and commercial resources.",
            explanation:
              "At cluster level, the question is not only how each hotel performs but how the portfolio can win demand profitably. Identify shared demand sources, cannibalization, cross-selling opportunities, displacement between properties, channel cost differences and resource gaps. The cluster strategy should clarify which hotel leads on which segment and how the portfolio responds to citywide compression or need periods.",
            terminology: ["Cannibalization", "Portfolio yield", "Cross-sell", "Market share", "Resource allocation", "Demand transfer"],
            example:
              "When one hotel is full, reservations can offer a sister property, but the transfer should be evaluated for guest value, rate integrity, commission, transportation and long-term loyalty. A portfolio can protect the relationship without hiding the true demand signal.",
            procedure: [
              "Map demand sources, comp sets and channel economics by property.",
              "Identify dates when one hotel's inventory can substitute for another.",
              "Set cross-selling rules and a consistent guest handover.",
              "Allocate analyst, sales and distribution effort to the highest commercial opportunity.",
            ],
            mistakes: [
              "Maximizing one property while weakening the portfolio result.",
              "Moving guests between hotels without clear commercial and service rules.",
              "Assuming shared ownership automatically means shared guest value.",
            ],
            exercise: "A citywide event fills the premium hotel while the sister hotel has inventory. What should the cluster decision pack include before redirecting demand?",
            answer: "Include inventory and rate position at both hotels, guest requirements, transfer or transportation cost, channel and commission impact, service promise, expected length of stay, cancellation terms and the portfolio contribution.",
          },
          {
            title: "Executive revenue strategy and the annual commercial plan",
            duration: "35 min",
            objective: "Translate revenue analysis into an executive plan with priorities, risks and accountability.",
            explanation:
              "An executive revenue strategy explains where the hotel or cluster will compete, which demand it will target, how it will position rate and product, which channels it will use, what inventory controls will protect value and how success will be measured. It should connect revenue outcomes to profit, guest experience, people capability and operational feasibility.",
            terminology: ["Commercial strategy", "Strategic segment", "Profit optimization", "Scenario plan", "Risk register", "Executive dashboard"],
            example:
              "A strategy may choose to grow direct corporate demand, reduce low-net wholesale on compression dates, improve premium-room conversion and use cluster cross-sell during citywide events. Each priority needs an owner, a metric and a quarterly review.",
            procedure: [
              "Summarize market position, demand risks and property strengths.",
              "Select three to five commercial priorities rather than listing every possible action.",
              "Attach targets, owners, milestones, risks and required resources.",
              "Review the strategy against actual market movement and reforecast when assumptions change.",
            ],
            mistakes: [
              "Writing a strategy with no measurable actions.",
              "Optimizing room revenue while ignoring profit and guest experience.",
              "Keeping an annual plan unchanged when the market has materially shifted.",
            ],
            exercise: "Write three strategic priorities for a hotel that has strong occupancy but declining ADR and RGI.",
            answer: "Possible priorities are: rebuild rate positioning and close unnecessary discounts; improve high-value segment and direct-channel mix; and strengthen competitor, content and conversion analysis. Each priority should have a target, owner and review date.",
          },
        ],
      },
    ],
    caseStudyTitle: "Integrated case study: the Saturday compression decision",
    caseStudy:
      "A 120-room city hotel is 78% occupied for a Saturday in 21 days. Pickup is accelerating, two competitors have fewer than 10 rooms left and a 30-room group is asking for €115 net. The hotel's current BAR is €165, the expected transient ADR is €205 and the group would also produce €2,400 of net meeting and F&B contribution. The group requests Friday and Saturday, but its room block is not guaranteed.",
    caseStudySteps: [
      "Calculate the likely transient room revenue for the displaced rooms.",
      "Estimate group production using a realistic pickup and wash assumption.",
      "Compare group contribution, displacement and shoulder-night impact.",
      "Recommend accept, decline or negotiate, then select the inventory controls and follow-up actions.",
    ],
    caseStudyAnswer:
      "A sound answer will not compare €115 with €205 mechanically. It will estimate group pickup, net terms, the number of rooms genuinely displaced, Friday and Saturday demand, the value of the €2,400 contribution and the risk of the group block. The likely recommendation is to negotiate a smaller or higher-value block, protect Saturday transient inventory, set a firm cutoff and use CTA/LOS controls only if the full stay pattern supports them. The final decision should be recorded in the revenue meeting with an owner and review date.",
    resourceLabel: "Downloadable course resources",
    resourceText: "Use the starter checklist and RevPAR practice sheet while studying. The files are educational resources and should be adapted to your hotel's policies before operational use.",
    complete: "Mark lesson complete",
    open: "Mark lesson open",
  },
  fr: {
    title: "Revenue Management : de la demande aux décisions rentables",
    subtitle:
      "Un cours pratique complet pour comprendre la demande, les prix, la segmentation, les contrôles d'inventaire, la prévision, les groupes et le pilotage multi-hôtels.",
    level: "Du débutant à l'avancé",
    duration: "10 à 12 heures d'étude guidée",
    lessonCount: "33 leçons réparties en 8 modules",
    outcomes: [
      "Expliquer l'objectif, les limites et le rythme opérationnel du revenue management hôtelier.",
      "Calculer et interpréter l'occupation, l'ADR, le RevPAR, le RGI, le pickup, le pace et la précision de prévision.",
      "Construire une lecture de segmentation et de positionnement tarifaire à partir de la demande et des concurrents.",
      "Classer les segments de marché, les sources et les canaux de réservation afin de fiabiliser le reporting et les décisions commerciales.",
      "Appliquer le pricing dynamique, les restrictions CTA, CTD, LOS et les décisions de surbooking de façon maîtrisée.",
      "Évaluer les groupes avec le displacement, le revenu total et les arbitrages opérationnels.",
      "Préparer une prévision, un budget et un support de réunion de revenu utilisables.",
      "Traduire les décisions de l'hôtel en stratégie commerciale multi-hôtels.",
    ],
    howToUse:
      "Étudiez une leçon à la fois, réalisez le calcul ou l'exercice de décision, puis marquez la leçon comme terminée. La progression est enregistrée localement dans ce navigateur, sans inscription.",
    modules: [
      {
        number: "01",
        title: "Fondamentaux du Revenue Management",
        summary: "La logique commerciale, les rôles, les données et les indicateurs hôteliers essentiels.",
        lessons: [
          {
            title: "L'objectif du Revenue Management",
            duration: "25 min",
            objective: "Définir le revenue management et le distinguer d'une simple hausse ou baisse des prix.",
            explanation:
              "Le Revenue Management est un processus discipliné qui consiste à vendre la bonne chambre, au bon client, par le bon canal, au bon prix et avec les bonnes conditions. L'objectif n'est pas de maximiser l'occupation ou l'ADR isolément. Il s'agit d'obtenir le meilleur résultat commercial possible à partir d'un inventaire périssable, tout en protégeant la valeur client, la faisabilité opérationnelle et la position de l'hôtel sur son marché.",
            terminology: ["Inventaire périssable", "Demande", "Disposition à payer", "Protection d'inventaire", "Revenu total"],
            example:
              "Un hôtel de 100 chambres ne dispose que de 24 heures pour vendre les chambres invendues de ce soir. Une chambre non vendue ce soir ne peut pas être reportée. Le revenue manager doit donc équilibrer le prix, le moment de la demande, la valeur du segment, le coût du canal et le risque de refuser une demande qui aurait pu revenir.",
            procedure: [
              "Définir la date de séjour, l'inventaire et l'horizon de réservation.",
              "Analyser les signaux de demande avant de modifier le prix : pickup, pace, événements, concurrents et inventaire restant.",
              "Comparer la valeur de la prochaine réservation avec la valeur de protéger l'inventaire pour une demande future.",
              "Noter la décision, l'hypothèse et le résultat attendu.",
            ],
            mistakes: [
              "Réduire le revenue management à une fonction de remise de dernière minute.",
              "Optimiser l'occupation sans vérifier l'ADR, le coût du canal ou le risque de displacement.",
              "Modifier les tarifs sans documenter le signal de demande qui justifie le changement.",
            ],
            exercise: "Votre hôtel est occupé à 92 % pour un samedi dans trois semaines. Quelles sont les trois questions à résoudre avant d'augmenter le BAR ?",
            answer: "Vérifiez les types de chambres et l'inventaire vendable, le pickup et le pace par rapport aux dates comparables, ainsi que les éléments de marché comme les événements et la disponibilité des concurrents. La décision doit également considérer les restrictions, les groupes et le coût des canaux.",
          },
          {
            title: "L'écosystème commercial et le rôle du revenue manager",
            duration: "25 min",
            objective: "Cartographier les échanges entre revenue, ventes, réservations, distribution, réception et finance.",
            explanation:
              "Les décisions de revenu sont transversales. Les ventes créent parfois la demande groupe, les réservations la convertissent et la contrôlent, la distribution expose l'inventaire, la réception protège la promesse client, la finance valide le résultat et le marketing influence la demande. Le revenue manager relie ces fonctions grâce à des données partagées, des règles claires et des réunions de décision.",
            terminology: ["PMS", "CRS", "Channel manager", "RMS", "Réunion commerciale", "Passation"],
            example:
              "Un contrat groupe paraît intéressant pour les ventes, mais il chevauche une période de compression. Le revenue manager doit chiffrer la demande transitoire qui pourrait être déplacée, tandis que les réservations vérifient le dépôt et la réception confirme la faisabilité du rooming list.",
            procedure: [
              "Identifier le responsable de la décision et chaque service concerné.",
              "Utiliser une même lecture de la date de séjour, de l'inventaire et des restrictions.",
              "Séparer les faits, les hypothèses et la recommandation dans la communication.",
              "Clôturer le suivi en notant la décision et l'indicateur à contrôler.",
            ],
            mistakes: [
              "Organiser une réunion de revenu sans ordre du jour de décision.",
              "Utiliser des définitions différentes de l'occupation ou du revenu selon les services.",
              "Escalader un problème commercial sans proposer d'action.",
            ],
            exercise: "Rédigez une passation de cinq lignes pour une date de forte demande, utilisable par les réservations, la réception et les ventes.",
            answer: "Incluez la date de séjour, l'occupation OTB, le pickup ou pace, les restrictions actuelles et la décision attendue. Ajoutez l'heure de la source et le responsable de la prochaine action pour rendre la note opérationnelle.",
          },
          {
            title: "Indicateurs clés : occupation, ADR, RevPAR et RGI",
            duration: "35 min",
            objective: "Calculer les quatre indicateurs chambres essentiels et expliquer leur utilité managériale.",
            explanation:
              "L'occupation mesure la part des nuitées disponibles vendue. L'ADR mesure le prix moyen obtenu sur les nuitées vendues. Le RevPAR relie prix et volume en divisant le revenu chambres par les nuitées disponibles. Le RGI, ou Revenue Generation Index, compare le RevPAR de l'hôtel à celui de son comp set et indique si l'hôtel capte sa juste part de revenu chambres.",
            terminology: ["Occupation", "ADR", "RevPAR", "RGI", "Comp set", "Juste part"],
            formula: "Occupation = chambres vendues ÷ chambres disponibles × 100. ADR = revenu chambres ÷ chambres vendues. RevPAR = revenu chambres ÷ chambres disponibles = occupation × ADR. RGI = RevPAR hôtel ÷ RevPAR comp set × 100.",
            example:
              "Avec 100 chambres disponibles, 70 chambres vendues et 8 400 € de revenu chambres : l'occupation est de 70 %, l'ADR de 120 € et le RevPAR de 84 €. Si le comp set réalise 80 € de RevPAR, le RGI est de 105, soit 5 % de RevPAR supplémentaire par rapport au groupe de référence.",
            procedure: [
              "Confirmer le dénominateur des chambres disponibles et retirer les chambres hors service selon la politique de l'établissement.",
              "Vérifier que le revenu chambres est comparable et exclut les taxes, frais et revenus non chambres lorsque nécessaire.",
              "Calculer occupation, ADR et RevPAR ensemble, puis comparer l'index au comp set.",
              "Expliquer la cause opérationnelle de la variation au lieu de communiquer uniquement le chiffre.",
            ],
            mistakes: [
              "Utiliser les chambres vendues comme dénominateur du RevPAR.",
              "Comparer l'ADR de l'hôtel au RevPAR du comp set ou mélanger des définitions de revenu.",
              "Se satisfaire d'une forte occupation alors que le RGI et le positionnement tarifaire baissent.",
            ],
            exercise: "Un hôtel vend 84 chambres sur 120 disponibles et réalise 11 760 € de revenu chambres. Calculez l'occupation, l'ADR et le RevPAR.",
            answer: "Occupation = 84 ÷ 120 = 70 %. ADR = 11 760 € ÷ 84 = 140 €. RevPAR = 11 760 € ÷ 120 = 98 €, ce qui correspond également à 70 % × 140 €.",
          },
          {
            title: "Qualité des données et calendrier de décision",
            duration: "20 min",
            objective: "Construire un rythme quotidien, hebdomadaire et mensuel fiable pour le revenue management.",
            explanation:
              "Le revenue management est un système de décisions répétées. Le travail quotidien protège l'inventaire et les tarifs immédiats. Le travail hebdomadaire teste la prévision, la demande à venir et les actions commerciales. Le travail mensuel relie les résultats au budget, à la stratégie et au positionnement marché. La qualité dépend du bon mapping entre PMS, CRS, channel manager, RMS et rapports.",
            terminology: ["Heure de coupure", "Snapshot", "OTB", "Wash", "Pickup", "Calendrier de décision"],
            example:
              "Si le rapport quotidien est extrait à 08 h 00 mais que la réunion utilise un fichier de pickup extrait à 14 h 00, l'équipe peut interpréter différemment la même date. Chaque rapport commercial doit afficher une heure de coupure et un horodatage.",
            procedure: [
              "Fixer l'heure d'extraction et la source officielle de chaque indicateur.",
              "Vérifier le mapping, le statut des chambres, les annulations, les no-shows et les chambres hors service.",
              "Conserver un snapshot daté pour comparer la position d'hier à celle d'aujourd'hui.",
              "Signaler les anomalies de données avant toute décision de prix ou d'inventaire.",
            ],
            mistakes: [
              "Changer la définition d'un rapport sans informer les utilisateurs.",
              "Interpréter une erreur de données comme un signal de demande.",
              "Conserver une prévision sans noter sa date de mise à jour.",
            ],
            exercise: "Listez les contrôles quotidiens à terminer avant le début d'une réunion de revenu.",
            answer: "Vérifiez l'heure de coupure, l'inventaire disponible, les chambres OTB, le pickup, les annulations, les no-shows, les blocs groupes, le chargement tarifaire, le mapping des canaux, les grands événements et les erreurs PMS ou CRS.",
          },
        ],
      },
      {
        number: "02",
        title: "Analyse de la demande, segmentation et positionnement",
        summary: "Lire le marché, comprendre la valeur client et positionner les tarifs face à la demande et aux concurrents.",
        lessons: [
          {
            title: "Analyse de la demande et horizon de réservation",
            duration: "30 min",
            objective: "Identifier les moteurs de demande et les signaux d'horizon qui influencent une date de séjour.",
            explanation:
              "La demande n'est pas un seul chiffre. Elle correspond au volume, au moment, à la valeur et à la certitude des réservations potentielles pour une date donnée. Analysez le jour de la semaine, la saison, les événements, les vacances, les flux aériens, la météo, les calendriers groupes et les fenêtres de réservation. L'horizon indique à quel moment les différents segments réservent et le temps restant pour agir.",
            terminology: ["Calendrier de demande", "Horizon de réservation", "Compression", "Période creuse", "Date d'épaule"],
            example: "Un mardi peut sembler faible à J-60 puis accélérer lorsqu'un salon confirme ses dates. Un samedi peut être à 80 % d'occupation tout en gardant une demande de valeur si la courbe de réservation est forte et que les concurrents ferment leurs disponibilités.",
            procedure: [
              "Construire un calendrier de demande sur 365 jours avec les événements et les habitudes récurrentes.",
              "Comparer la courbe actuelle aux courbes historiques et budgétaires.",
              "Séparer la demande observée de la demande non contrainte refusée ou limitée.",
              "Traduire le signal en action de prix, d'inventaire, de canal ou de vente.",
            ],
            mistakes: [
              "Utiliser l'occupation de l'année précédente comme seule prévision.",
              "Ignorer l'horizon du segment concerné.",
              "Confondre une position OTB élevée avec la preuve qu'il n'existe plus de demande.",
            ],
            exercise: "Une date affiche 45 % d'occupation à J-30 contre 35 % l'an dernier, mais seulement 4 chambres de pickup sur les sept derniers jours. Que devez-vous analyser ?",
            answer: "Vérifiez la comparabilité de l'année précédente, le mix segments, les tarifs actuels, la disponibilité des concurrents, les annulations, les événements et la visibilité des canaux. La meilleure position OTB peut être saine, mais le ralentissement du pickup peut indiquer une résistance au prix ou un changement de timing.",
          },
          {
            title: "Segmentation et valeur des segments",
            duration: "30 min",
            objective: "Comparer les comportements, les coûts et la valeur stratégique des segments.",
            explanation: "La segmentation regroupe les demandes qui ont des comportements et des caractéristiques commerciales proches. Les segments courants sont le retail individuel, le corporate négocié, le wholesale, le tour opérateur, les groupes, le gouvernement, les équipages et la fidélité. Un segment n'est pas précieux uniquement parce qu'il remplit des chambres : mesurez le tarif net, le risque d'annulation, la durée de séjour, l'avance de réservation, le revenu additionnel, le coût opérationnel et la récurrence.",
            terminology: ["Transient", "Corporate négocié", "Wholesale", "Groupe", "FIT", "ADR net"],
            example: "Une réservation wholesale à 85 € nets pour quatre nuits peut être plus utile en milieu de semaine creux qu'une réservation retail d'une nuit à 100 €. Un samedi en compression, la réservation retail peut être préférable car elle protège un BAR élevé et évite le coût d'opportunité d'un tarif net inférieur.",
            procedure: [
              "Définir chaque segment avec un code source et un code tarifaire cohérents.",
              "Mesurer production, ADR, durée, annulation, coût et avance de réservation.",
              "Comparer la valeur par date de séjour plutôt qu'avec une moyenne annuelle.",
              "Ouvrir, fermer ou cibler les segments selon la demande et la stratégie d'inventaire.",
            ],
            mistakes: [
              "Traiter tout le corporate, toute l'OTA ou tout le wholesale comme un seul segment.",
              "Comparer les tarifs bruts sans les coûts de distribution.",
              "Accepter un segment sans analyser ses annulations et son comportement de displacement.",
            ],
            exercise: "Quelles questions poser avant de fermer une offre wholesale à bas tarif ?",
            answer: "Demandez si la date va se comprimer, si la réservation est remboursable, sa durée et ses conditions de release, le tarif net après frais, le type de chambre et la capacité du partenaire à produire sur les dates creuses.",
          },
          {
            title: "Analyse des concurrents et positionnement tarifaire",
            duration: "30 min",
            objective: "Utiliser un comp set et un rate shop cohérents pour éclairer le jugement hôtelier.",
            explanation: "L'analyse concurrentielle observe la position de l'hôtel pour un produit, une date, un type de chambre, des conditions et un canal comparables. Un comp set doit être commercialement pertinent, pas uniquement proche géographiquement. Le rate shop doit comparer annulation, petit-déjeuner, taxes, catégorie, restrictions et disponibilité. Le prix doit refléter la valeur produit, la force de la demande et les segments ciblés.",
            terminology: ["Comp set", "Rate shop", "Price index", "Rate parity", "Proposition de valeur"],
            example: "Si un concurrent est 20 € moins cher mais inclut le petit-déjeuner, l'annulation gratuite et une chambre plus grande, il n'est pas nécessaire de copier son prix. L'hôtel peut conserver un prix supérieur s'il explique clairement sa valeur ou adapte ses inclusions.",
            procedure: [
              "Définir le comp set et les sources de rate shop utilisées.",
              "Comparer les mêmes dates, occupation, type de chambre, conditions d'annulation et inclusions.",
              "Noter le rang tarifaire et l'écart de valeur, pas seulement le tarif le plus bas.",
              "Recommander une action de prix ou de contenu et fixer un moment de contrôle.",
            ],
            mistakes: [
              "Suivre le concurrent le moins cher sans vérifier la comparabilité.",
              "Observer une seule OTA et supposer qu'elle représente tout le marché.",
              "Modifier les tarifs à répétition pour de petits écarts sans importance.",
            ],
            exercise: "Votre hôtel est le troisième plus cher d'un comp set de cinq établissements, mais il a de meilleurs avis et une meilleure localisation. Que faut-il analyser avant de devenir le plus cher ?",
            answer: "Analysez la force de la demande, la conversion, la comparabilité des chambres, la qualité du contenu, l'écart d'avis, le mix de canaux et l'élasticité. Un produit plus fort peut justifier une position supérieure, mais il faut tester le pickup, la conversion et le revenu.",
          },
          {
            title: "Architecture tarifaire et positionnement",
            duration: "30 min",
            objective: "Construire une échelle tarifaire logique pour les équipes, les systèmes et les clients.",
            explanation: "L'architecture tarifaire relie les niveaux BAR, les types de chambres, les packages, les tarifs membres, négociés et promotionnels. Une échelle saine protège les fences : le client obtient un prix inférieur lorsqu'une condition change, par exemple l'achat anticipé, le non-remboursable, l'éligibilité mobile ou un marché précis. L'architecture doit rester assez simple pour être expliquée par les réservations et la réception.",
            terminology: ["BAR", "Échelle tarifaire", "Fence tarifaire", "Différentiel de chambre", "Achat anticipé", "Package"],
            example: "BAR 3 est à 160 €, BAR 2 à 150 € et BAR 1 à 140 €. Un tarif non remboursable à 130 € possède une condition claire. Si un tarif mobile à 125 € est visible par tout le monde, la fence est cassée et l'hôtel crée une disparité sans gain de demande.",
            procedure: [
              "Définir l'échelle BAR publique et les règles de décision de chaque niveau.",
              "Fixer les différentiels de chambres selon la valeur, la demande et l'inventaire.",
              "Documenter les conditions des remises et packages.",
              "Auditer l'affichage, le mapping et la parité après chaque changement tarifaire.",
            ],
            mistakes: [
              "Créer trop de plans tarifaires pour le même produit.",
              "Remiser sans condition ou sans date de fin.",
              "Modifier un BAR parent sans contrôler les canaux et packages dépendants.",
            ],
            exercise: "Concevez une échelle BAR à trois niveaux pour une date normale, une date forte et une date de compression.",
            answer: "Par exemple : BAR 1 pour une demande normale, BAR 2 lorsque le pickup et l'occupation progressent, BAR 3 en compression. Définissez les seuils, les différentiels, l'heure de revue et les restrictions pour rendre l'échelle opérationnelle.",
          },
        ],
      },
      {
        number: "03",
        title: "Segmentation marché, source de réservation et classification de la demande",
        summary: "Créer un langage commercial commun pour identifier qui réserve, d'où vient la demande et comment la donnée doit guider les décisions.",
        lessons: [
          {
            title: "Pourquoi classer le marché et la source",
            duration: "25 min",
            objective: "Expliquer pourquoi un hôtel doit classer la demande de façon cohérente avant de fixer les prix, prévoir ou évaluer les canaux.",
            explanation: "Un segment de marché décrit la nature commerciale du business, tandis que la source de réservation indique d'où vient le business ou comment le client a atteint l'hôtel. Ces champs ne sont pas de simples informations administratives. Ils déterminent la lecture du mix, la comparaison des ADR, l'estimation de la demande future, le coût d'acquisition et les décisions de protection des chambres. Une réservation peut être directe mais corporate, OTA mais loisirs, ou agence mais groupe. La classification doit décrire correctement le business sans demander à une seule étiquette de répondre à toutes les questions.",
            terminology: ["Segment de marché", "Source de réservation", "Canal de réservation", "Motif du séjour", "Mix segment", "Taxonomie de données"],
            formulas: ["Mix segment = nuitées du segment ÷ nuitées totales × 100", "ADR segment = revenu chambres du segment ÷ nuitées du segment", "Contribution nette segment = revenu chambres − commission − coût transaction − incentives financés"],
            example: "Un hôtel urbain de 120 chambres voit 40 % de ses nuitées classées OTA. Ce chiffre ne suffit pas. L'équipe sépare loisirs OTA, corporate OTA, mobile et packages, puis compare ADR net, annulations et dates de séjour avant de décider si le canal doit recevoir davantage d'inventaire.",
            procedure: [
              "Définir les questions du reporting : qui est le client, d'où vient la demande et comment la réservation a-t-elle été délivrée ?",
              "Créer une liste contrôlée de segments, sources et canaux avec des définitions simples.",
              "Attribuer un segment principal et une source principale à chaque réservation, avec des champs séparés pour le canal, le tarif et le motif.",
              "Revoir le mix et la contribution nette avant de modifier prix, inventaire ou stratégie d'acquisition.",
            ],
            mistakes: [
              "Utiliser le canal comme remplacement du segment de marché.",
              "Mettre toute réservation peu claire dans Other sans rechercher la source.",
              "Comparer un ADR segment sans vérifier commission, annulation et mix de types de chambres.",
            ],
            exercise: "Une réservation arrive par une OTA avec un tarif corporate négocié. Quels champs faut-il enregistrer séparément ?",
            answer: "Enregistrer le segment corporate, la source ou le canal OTA, le plan tarifaire corporate négocié et le motif du séjour lorsque le champ existe. Il ne faut pas classer toute la réservation uniquement comme OTA, car le canal n'explique pas la valeur du client.",
          },
          {
            title: "Le cadre des segments de marché de l'hôtel",
            duration: "30 min",
            objective: "Construire un cadre de segments pratique qui reflète la façon dont l'hôtel vend ses chambres et prend ses décisions commerciales.",
            explanation: "Un cadre de segments utile est suffisamment précis pour permettre une action et suffisamment simple pour être utilisé par tous les services. Les segments courants comprennent corporate négocié, corporate retail, loisirs retail, groupes, wholesale, tour-opérateur, gouvernement, équipages, long séjour, contrats et business gratuit ou house use selon les règles de l'établissement. La liste dépend de l'hôtel. Un établissement aéroport peut avoir besoin des segments équipages et contrats compagnies ; un resort peut distinguer FIT loisirs, groupes, wholesale et long séjour. L'objectif n'est pas d'accumuler des labels, mais de rendre visibles les comportements de réservation, la valeur, le lead time, le risque d'annulation et les besoins opérationnels.",
            terminology: ["Transient", "Corporate négocié", "Loisirs retail", "Groupe", "Wholesale", "Segment contractuel"],
            example: "Un resort regroupe wholesale et loisirs directs dans un seul segment loisirs et conclut que les deux ont le même ADR. Après séparation, l'hôtel constate que le wholesale réserve plus tôt et à une valeur nette plus faible, alors que le direct loisirs produit un ADR supérieur et des séjours plus longs. La décision tarifaire change parce que le comportement devient visible.",
            procedure: [
              "Lister les types de business qui influencent réellement demande, prix, coût ou opérations.",
              "Rédiger une définition et une règle d'inclusion pour chaque segment.",
              "Fixer une hiérarchie de segment principal afin qu'une réservation ne soit pas comptée deux fois.",
              "Faire valider le cadre par Revenue, Sales, Réservations, Distribution et Finance avant le chargement système.",
            ],
            mistakes: [
              "Copier une liste générique sans l'adapter à l'établissement.",
              "Créer trop de petits segments que personne ne peut interpréter.",
              "Modifier les définitions en cours d'année et rendre les comparaisons historiques fragiles.",
            ],
            exercise: "Quelles distinctions de segments sont particulièrement utiles pour un hôtel aéroport et pourquoi ?",
            answer: "Les équipages et contrats compagnies, le corporate transient, le loisirs retail, les groupes, le wholesale et parfois le long séjour sont souvent utiles car leurs fenêtres de réservation, tarifs, annulations et contraintes opérationnelles diffèrent. La liste finale doit représenter le business réel de l'hôtel.",
          },
          {
            title: "Sources de réservation, canaux et origine du business",
            duration: "30 min",
            objective: "Distinguer la source de la demande du canal utilisé pour finaliser la réservation.",
            explanation: "La source répond à la question : d'où vient le business ou qui l'a généré ? Le canal répond à la question : par quel chemin la réservation a-t-elle été délivrée ? Les exemples comprennent site hôtel, call center, email de l'hôtel, walk-in, OTA, GDS, agence, tour-opérateur, DMC, bedbank, outil corporate, metasearch et vente directe. Un clic metasearch peut conduire à une réservation directe ; une agence peut utiliser un GDS ; un bedbank peut redistribuer à un autre retailer. Si l'hôtel enregistre uniquement la dernière interface, il perd une partie de l'histoire commerciale. Utiliser source, canal, segment et plan tarifaire comme champs séparés mais reliés.",
            terminology: ["Réservation directe", "OTA", "GDS", "Agence de voyages", "Tour-opérateur", "DMC", "Bedbank", "Metasearch"],
            formulas: ["Mix canal = nuitées du canal ÷ nuitées totales × 100", "Rétention brut-net = revenu chambres net ÷ revenu chambres brut × 100"],
            example: "Un client clique sur une publicité metasearch et réserve sur le site de l'hôtel. La source est metasearch, le canal est le site direct, le segment peut être loisirs retail et le tarif est le BAR public. Enregistrer uniquement Direct masque le coût d'acquisition et rend l'investissement metasearch artificiellement gratuit.",
            procedure: [
              "Définir séparément les champs source, canal, segment, plan tarifaire et motif.",
              "Mapper chaque intégration et chaque processus manuel à la taxonomie approuvée.",
              "Définir le traitement des réservations assistées, packages, opaque et redirigées.",
              "Comparer volume, revenu brut, revenu net, annulation et effort opérationnel par source et canal.",
            ],
            mistakes: [
              "Traiter OTA, GDS et site direct comme des segments de marché.",
              "Ignorer le coût metasearch ou affilié parce que la réservation finale est directe.",
              "Compter le client retail aval d'un grossiste comme une demande directe de l'hôtel.",
            ],
            exercise: "Pourquoi conserver la source metasearch lorsque la réservation est finalisée sur le site de l'hôtel ?",
            answer: "Parce que la source explique le coût d'acquisition et le chemin de génération de la demande, tandis que le canal explique l'interface et le règlement. Garder les deux permet de mesurer la conversion directe après coût metasearch et de la comparer aux coûts OTA.",
          },
          {
            title: "Règles de mapping PMS, CRS et canaux",
            duration: "35 min",
            objective: "Créer des règles de mapping et d'audit qui maintiennent la fiabilité des données de segment et de source dans la chaîne technologique.",
            explanation: "Le PMS, le CRS, le booking engine, le channel manager, le GDS et le système de revenue peuvent utiliser des codes différents. L'hôtel a besoin d'une taxonomie maître et d'une table de mapping contrôlée. Chaque code doit avoir un responsable, une définition et une destination dans le reporting. Les réservations doivent pouvoir corriger une erreur évidente sans inventer un nouveau code, tandis que Revenue ou Finance valide les changements structurels. Un bon mapping évite qu'une source inconnue devienne un grand segment caché et protège les comparaisons historiques.",
            terminology: ["PMS", "CRS", "Booking engine", "Channel manager", "Table de mapping", "Code inconnu", "Audit data"],
            formulas: ["Taux non classé = nuitées inconnues ou non mappées ÷ nuitées totales × 100", "Précision mapping = réservations correctement classées dans l'audit ÷ réservations auditées × 100"],
            example: "Une mise à jour du channel manager crée le code Web-02. L'hôtel ne le mappe pas et 18 % des réservations futures apparaissent Unknown dans le rapport revenue. L'équipe retrouve le code, le mappe vers la source site direct et documente le changement avant d'utiliser la donnée pour la prévision.",
            procedure: [
              "Maintenir un dictionnaire maître des codes segment, source, canal, tarif et motif.",
              "Mapper chaque code externe vers une valeur interne approuvée et enregistrer le responsable système.",
              "Lancer chaque semaine un rapport des inconnus et exceptions par date d'arrivée, source et créateur.",
              "Corriger les réservations, documenter la cause et tester le mapping après chaque changement de connectivité.",
            ],
            mistakes: [
              "Autoriser des noms source en texte libre dans les systèmes opérationnels.",
              "Corriger un libellé de rapport sans corriger le mapping de la réservation.",
              "Interpréter un taux d'inconnus élevé comme une tendance de demande valide.",
            ],
            exercise: "Un hôtel compte 2 000 nuitées dont 80 sont codées Unknown. Quel est le taux non classé et que doit faire le management ?",
            answer: "Le taux non classé est 80 ÷ 2 000 × 100 = 4 %. Le management doit identifier les codes et dates concernés, corriger les dossiers lorsque possible, nommer un responsable de mapping et fixer un seuil d'investigation avant d'utiliser ces données pour le pricing ou la prévision.",
          },
          {
            title: "Utiliser les données segment et source dans les décisions revenue",
            duration: "35 min",
            objective: "Transformer la classification en actions sur le mix, la profitabilité, le prix, l'inventaire et le commercial.",
            explanation: "Une fois les données classées de façon cohérente, l'hôtel voit plus que son occupation totale. Il voit quels segments produisent les chambres, à quel tarif, par quelle source, avec quelles annulations et quels coûts, et sur quelles dates. Revenue peut protéger un corporate direct à forte valeur, limiter une source wholesale à faible valeur nette en compression, construire une offre de besoin pour le loisirs ou rechercher un déplacement soudain du direct vers l'OTA. Le reporting segment et source doit soutenir les décisions, pas devenir une simple description mensuelle de ce qui s'est déjà passé.",
            terminology: ["Mix segment", "ADR net", "Contribution", "Coût acquisition", "Displacement", "Seuil d'action"],
            formulas: ["ADR net = revenu chambres net ÷ nuitées", "Contribution segment par chambre disponible = contribution nette segment ÷ chambres disponibles", "Risque de displacement source = nuitées haute valeur refusées ÷ nuitées refusées totales × 100"],
            example: "Un samedi à 85 % OTB comporte 22 % de réservations wholesale à faible ADR net, alors que le pickup corporate direct accélère. Revenue relit le contrat, protège l'inventaire restant pour la demande à plus forte valeur et applique une restriction par source plutôt que de fermer tous les canaux.",
            procedure: [
              "Revoir mix segment et source par date de séjour, fenêtre de réservation, type de chambre et plan tarifaire.",
              "Comparer ADR brut et ADR net en intégrant annulation, paiement, commission et coût opérationnel.",
              "Fixer un seuil de décision : ADR net, pickup, inventaire restant ou tolérance d'inconnus.",
              "Enregistrer l'action, l'effet attendu, le responsable et la date de revue, puis mesurer le résultat.",
            ],
            mistakes: [
              "Faire croître le segment le plus grand sans vérifier contribution ou displacement.",
              "Fermer un canal entier alors qu'une seule source, un tarif ou un segment doit être protégé.",
              "Présenter le mix sans relier le résultat à une action de prix, d'inventaire, de distribution ou de ventes.",
            ],
            exercise: "Une source wholesale à faible valeur représente 25 % de l'OTB d'un samedi en compression, tandis que le pickup corporate direct accélère. Quelle est la première question managériale ?",
            answer: "Demander combien de chambres restantes et d'opportunités futures la source wholesale occupe ou risque de déplacer, puis comparer sa contribution contractuelle nette avec la valeur corporate directe attendue. L'action probable est une restriction contrôlée de source ou de tarif, selon le contrat et une revue documentée.",
          },
        ],
      },
      {
        number: "04",
        title: "Pricing dynamique et optimisation du revenu",
        summary: "Transformer les informations de demande en mouvements tarifaires maîtrisés et en choix de canaux rentables.",
        lessons: [
          {
            title: "Pricing dynamique : quand et pourquoi les tarifs évoluent",
            duration: "30 min",
            objective: "Appliquer une décision tarifaire répétable plutôt qu'une réaction intuitive.",
            explanation: "Le pricing dynamique fait évoluer le prix lorsque la demande, l'inventaire, l'avance de réservation, le mix et le marché changent. Le mouvement doit répondre à quatre questions : qu'est-ce qui a changé, avec quel niveau de confiance, quel inventaire reste-t-il et quel comportement veut-on créer ? Les mouvements tarifaires ont besoin de garde-fous, pas d'une réaction permanente.",
            terminology: ["Pricing dynamique", "Niveau BAR", "Élasticité prix", "Courbe de réservation", "Déclencheur tarifaire"],
            example: "À J-21, un hôtel est occupé à 55 %, le pickup dépasse la courbe historique et le comp set se resserre. Passer de BAR 1 à BAR 2 peut protéger la valeur. Si la conversion chute après le changement, il faut analyser la résistance au prix avant de revenir en arrière.",
            procedure: [
              "Analyser OTB, pickup, pace, inventaire restant et mix segment.",
              "Contrôler événements, position concurrentielle et conversion.",
              "Choisir le niveau BAR et la restriction complémentaire éventuelle.",
              "Fixer un seuil de contrôle selon l'occupation, le pickup ou la date d'arrivée.",
            ],
            mistakes: [
              "Modifier les tarifs chaque jour sans déclencheur défini.",
              "Utiliser le tarif d'un concurrent comme seule donnée de pricing.",
              "Augmenter le prix sans contrôler les types de chambres et les canaux.",
            ],
            exercise: "Une date est occupée à 70 % à J-14, le pickup est supérieur à l'historique et deux concurrents ont peu de chambres. Quelle action envisager et que contrôler ?",
            answer: "Envisagez une montée dans l'échelle tarifaire ou la fermeture d'une offre à faible valeur. Contrôlez les types de chambres, les blocs, les annulations, la parité, la conversion et la nécessité d'une restriction de séjour.",
          },
          {
            title: "Optimisation et contribution nette",
            duration: "35 min",
            objective: "Comparer les opportunités sur la contribution nette plutôt que sur le tarif affiché.",
            explanation: "L'optimisation consiste à choisir la combinaison de prix, segment, type de chambre, canal et restriction qui produit le meilleur résultat acceptable. Une réservation OTA à 120 € avec 18 % de commission n'est pas équivalente à une réservation directe à 110 €, et aucune des deux n'est automatiquement supérieure à une réservation de 100 € pour quatre nuits en période creuse. Lisez revenu brut, revenu net, durée et impact opérationnel ensemble.",
            terminology: ["ADR net", "Contribution", "Commission", "Coût d'acquisition", "Revenu total", "Revenu additionnel"],
            formula: "Revenu chambres net = revenu chambres brut − commission − frais de transaction − coût d'acquisition applicable. ADR net = revenu chambres net ÷ nuitées vendues.",
            example: "Une réservation OTA à 120 € avec 18 % de commission produit 98,40 € avant les autres frais. Une réservation directe à 112 € avec 2 € de frais de paiement produit 110 €. La réservation directe a un ADR brut inférieur mais une meilleure contribution nette.",
            procedure: [
              "Lister le revenu brut, les commissions, les frais de paiement et le revenu additionnel attendu.",
              "Vérifier annulation, no-show, durée et type de chambre.",
              "Comparer l'opportunité avec la prochaine demande probable sur les dates.",
              "Choisir l'action de canal ou de segment et noter le raisonnement net.",
            ],
            mistakes: [
              "Appeler le revenu chambres brut un bénéfice.",
              "Ignorer le coût d'un canal à commission élevée en compression.",
              "Utiliser une moyenne annuelle pour décider d'une opportunité de date précise.",
            ],
            exercise: "Comparez une réservation directe à 100 € avec 2 € de frais de paiement et une réservation OTA à 110 € avec 18 % de commission. Laquelle génère le meilleur revenu net ?",
            answer: "La réservation directe produit 98 € nets. L'OTA produit 90,20 € nets. Le direct est supérieur de 7,80 € avant le revenu additionnel, le risque d'annulation ou les autres coûts.",
          },
          {
            title: "Optimisation des types de chambres et upsell",
            duration: "25 min",
            objective: "Protéger la valeur par type de chambre et utiliser l'upsell sans abîmer l'architecture tarifaire.",
            explanation: "L'optimisation concerne aussi les types de chambres. Un hôtel peut être complet globalement mais avoir un mix déséquilibré, des upgrades coûteux ou une catégorie premium bloquée. Les différentiels doivent reposer sur la demande, la valeur produit, la disponibilité et le risque de displacement. Les upsells doivent créer une valeur additionnelle réellement livrable.",
            terminology: ["Inventaire par type", "Upgrade", "Upsell", "Limite de vente", "Overbooking par catégorie"],
            example: "Les chambres standard sont complètes tandis que les suites restent disponibles. L'hôtel ne doit pas automatiquement fermer toute la propriété. Il peut fermer le standard, protéger les chambres premium pour la demande de valeur et proposer des upgrades contrôlés.",
            procedure: [
              "Analyser la demande, l'inventaire restant et les arrivées par type.",
              "Fixer des limites de vente et des règles d'upgrade.",
              "Coordonner réservations et réception avant de sur-vendre une catégorie.",
              "Suivre conversion d'upgrade, ADR par type et satisfaction client.",
            ],
            mistakes: [
              "Considérer tous les types de chambres comme interchangeables.",
              "Vendre des upgrades sans contrôler l'inventaire physique et la promesse de service.",
              "Utiliser des upgrades gratuits pour corriger un problème de prix ou de mapping.",
            ],
            exercise: "Il reste six chambres premium, mais un événement de forte valeur est attendu. Quelles données doivent guider la limite de vente ?",
            answer: "Analysez la demande premium attendue, le pickup historique, la conversion par type, les blocs, les upgrades, les annulations et le coût d'un déplacement ou d'un déclassement. Protégez un buffer et fixez une heure de revue.",
          },
          {
            title: "Optimisation des canaux et promotions",
            duration: "30 min",
            objective: "Utiliser les promotions pour une difficulté définie sans créer de remise inutile.",
            explanation: "Une promotion doit répondre à un problème précis : période creuse, marché cible, fenêtre de réservation ou barrière de conversion. Les tarifs mobile, country, membre, dernière minute et achat anticipé sont des outils commerciaux, pas des remises permanentes. Contrôlez l'éligibilité, la visibilité, la parité, la commission, la cannibalisation et l'incrémentalité.",
            terminology: ["Tarif mobile", "Tarif pays", "Tarif membre", "Métamoteur", "Cannibalisation", "Demande incrémentale"],
            example: "Une offre réservée à un marché peut soutenir une période d'épaule faible, mais elle ne doit pas fuiter vers le marché principal ni comprimer une date déjà au-dessus de la cible.",
            procedure: [
              "Définir la date, le marché, le canal, la cible et la fenêtre de réservation.",
              "Calculer l'économie brute et nette avant le lancement.",
              "Fixer l'éligibilité, le budget, la date de fin et l'indicateur de succès.",
              "Comparer la production à une période témoin et fermer l'offre lorsque le besoin disparaît.",
            ],
            mistakes: [
              "Lancer une promotion parce qu'un concurrent en a lancé une.",
              "Laisser un tarif mobile ou pays ouvert sur les dates de pointe.",
              "Mesurer le nombre de réservations sans mesurer le revenu net incrémental.",
            ],
            exercise: "Une promotion mobile génère 40 réservations, mais les dates montrent aussi une forte demande directe. Que faut-il tester avant de la considérer comme réussie ?",
            answer: "Testez l'incrémentalité, la remise et le coût du canal, l'ADR net, les annulations, le déplacement de réservations directes et la variation de conversion. Le volume seul ne suffit pas.",
          },
        ],
      },
      {
        number: "05",
        title: "Contrôles d'inventaire, CTA, CTD et durée de séjour",
        summary: "Protéger les dates de forte valeur avec des restrictions sur les arrivées, départs et durées.",
        lessons: [
          {
            title: "Contrôles d'inventaire et logique de disponibilité",
            duration: "25 min",
            objective: "Expliquer comment disponibilité, limites de vente, types de chambres et canaux fonctionnent ensemble.",
            explanation: "Le contrôle d'inventaire est la traduction opérationnelle de la protection d'un produit périssable. L'hôtel décide quel volume est ouvert, quels types de chambres et plans tarifaires restent disponibles, quels canaux peuvent vendre et quelles conditions s'appliquent. Les contrôles doivent être visibles pour les réservations et transmis correctement par le CRS et le channel manager.",
            terminology: ["Disponibilité", "Limite de vente", "Stop sell", "Pool de chambres", "Contrôle de canal", "Protection d'inventaire"],
            example: "L'hôtel peut garder des chambres ouvertes en direct tout en fermant une OTA coûteuse, ou fermer un BAR bas en laissant les niveaux supérieurs ouverts. L'action doit être volontaire et vérifiée pour la parité et le mapping.",
            procedure: [
              "Confirmer l'inventaire physique et vendable par type de chambre.",
              "Vérifier blocs, maintenance, chambres hors service et arrivées attendues.",
              "Appliquer le contrôle au bon niveau système et vérifier sa transmission.",
              "Noter la raison, le responsable et l'heure d'expiration ou de revue.",
            ],
            mistakes: [
              "Fermer tout l'hôtel alors qu'un seul tarif ou type de chambre doit être protégé.",
              "Appliquer une restriction sans analyser les départs futurs.",
              "Oublier de retirer un stop sell ou une limite temporaire.",
            ],
            exercise: "Un plan bas tarif se vend rapidement pour une date de pointe, mais les plans plus chers restent ouverts. Quel contrôle envisager en premier ?",
            answer: "Fermez ou limitez le plan bas tarif tout en conservant la disponibilité de valeur, puis vérifiez la transmission et la cohérence de l'échelle tarifaire restante.",
          },
          {
            title: "CTA : Closed to Arrival",
            duration: "25 min",
            objective: "Utiliser CTA pour empêcher les nouvelles arrivées à une date tout en protégeant les séjours qui ont commencé avant.",
            explanation: "CTA signifie Closed to Arrival. La restriction empêche une nouvelle réservation de commencer à la date sélectionnée, mais elle peut permettre à une réservation arrivée plus tôt de continuer pendant cette date. CTA est utile lorsque l'hôtel veut protéger un pic contre les arrivées d'une nuit tout en acceptant les séjours plus longs déjà commencés.",
            terminology: ["CTA", "Date d'arrivée", "Stay-through", "Date de pointe", "Audit de restriction"],
            example: "Si vendredi est une nuit de compression, CTA le vendredi peut bloquer une réservation vendredi-samedi d'une seule nuit tout en autorisant un séjour jeudi-samedi de deux nuits. La restriction doit être contrôlée car elle peut réduire la visibilité des séjours longs.",
            procedure: [
              "Confirmer la date de pointe et le problème que CTA doit résoudre.",
              "Contrôler les réservations existantes, les groupes et les restrictions concurrentes.",
              "Appliquer CTA au type de chambre, tarif ou canal prévu.",
              "Tester une recherche avec arrivée nouvelle et analyser l'effet sur les séjours multiples.",
            ],
            mistakes: [
              "Utiliser CTA pour un problème d'inventaire total alors qu'une fermeture de tarif suffit.",
              "Appliquer CTA sans vérifier la demande de valeur sur plusieurs nuits.",
              "Ne pas expliquer la restriction aux réservations et à la distribution.",
            ],
            exercise: "L'hôtel veut protéger samedi tout en acceptant les séjours vendredi-dimanche. Quelle restriction peut soutenir cet objectif ?",
            answer: "CTA le samedi peut empêcher les nouvelles arrivées le samedi tout en laissant les séjours arrivés vendredi continuer. Contrôlez le comportement du système, le périmètre tarifaire et l'intérêt d'un MinLOS.",
          },
          {
            title: "CTD : Closed to Departure",
            duration: "25 min",
            objective: "Utiliser CTD pour empêcher les départs à une date et protéger la nuit de forte demande.",
            explanation: "CTD signifie Closed to Departure. La restriction empêche une réservation de se terminer à la date choisie, et encourage le client à rester à travers une nuit forte. CTD est souvent considéré lorsqu'un départ le samedi rendrait une chambre disponible pour un dimanche faible, ou lorsqu'il faut protéger une nuit de pointe au milieu d'un séjour.",
            terminology: ["CTD", "Date de départ", "Stay-through", "Séjour minimum", "Nuit d'épaule"],
            example: "Si samedi est le pic et dimanche une bonne nuit d'épaule, CTD le samedi peut encourager un séjour vendredi-dimanche ou samedi-lundi au lieu d'un départ vendredi-samedi qui empêche de capter dimanche.",
            procedure: [
              "Analyser ensemble la demande du pic et de la nuit d'épaule.",
              "Estimer les réservations qui pourraient être perdues ou déplacées.",
              "Appliquer CTD uniquement au type, tarif, canal ou intervalle requis.",
              "Suivre conversion, durée de séjour et pickup après la restriction.",
            ],
            mistakes: [
              "Appliquer CTD sans demande suffisante pour soutenir le séjour visé.",
              "Confondre CTD avec stop sell ou CTA.",
              "Ignorer l'effet service client et annulation d'une restriction de départ.",
            ],
            exercise: "Un samedi de pointe affiche une forte demande, mais le dimanche est faible. CTD le samedi est-il automatiquement pertinent ?",
            answer: "Non. CTD peut protéger samedi mais créer un problème dimanche ou refuser une demande d'une nuit de grande valeur. Comparez le revenu total attendu et envisagez un autre contrôle ou une offre ciblée.",
          },
          {
            title: "Contrôles LOS : MLOS, MinLOS et MaxLOS",
            duration: "30 min",
            objective: "Choisir une restriction de durée qui protège la valeur totale du séjour sans bloquer la demande.",
            explanation: "La durée minimale de séjour, souvent MLOS ou MinLOS, impose un nombre minimal de nuits. La durée maximale, MaxLOS, limite le nombre de nuits. Ces contrôles sont utiles lorsque la demande se concentre sur une nuit forte et qu'il faut protéger les nuits avant ou après. La décision doit se baser sur la valeur totale du séjour, pas uniquement sur la nuit de pointe.",
            terminology: ["LOS", "MLOS", "MinLOS", "MaxLOS", "Profil de séjour", "Nuit d'épaule"],
            formula: "Revenu total du séjour = tarif par nuit × nombre de nuits, ajusté du type de chambre, du coût du canal, du risque d'annulation et du revenu additionnel.",
            example: "Un MLOS de deux nuits le vendredi impose un séjour vendredi-dimanche et peut protéger samedi, mais il peut refuser une réservation intéressante d'une seule nuit vendredi. Comparez la valeur des deux nuits et la probabilité de remplir la nuit d'épaule.",
            procedure: [
              "Cartographier la force de la demande sur chaque nuit du séjour.",
              "Estimer la demande non contrainte et le risque de créer une nuit vide.",
              "Choisir CTA, CTD, MinLOS, MaxLOS ou aucune restriction.",
              "Fixer une date d'expiration, surveiller le pickup et retirer la restriction lorsqu'elle n'est plus utile.",
            ],
            mistakes: [
              "Utiliser MLOS parce que la nuit de pointe est forte sans analyser l'épaule.",
              "Laisser une restriction ouverte après un changement de demande.",
              "Évaluer la restriction sur l'occupation seule au lieu de la contribution totale.",
            ],
            exercise: "Un hôtel prévoit 90 % de demande le samedi mais 35 % le dimanche. Que faut-il démontrer avant d'appliquer un MLOS de deux nuits le samedi ?",
            answer: "Il faut estimer si le MLOS créera suffisamment d'occupation et de revenu dimanche pour compenser les réservations d'une nuit refusées samedi. Si dimanche reste difficile à remplir, la restriction peut réduire la contribution totale.",
          },
          {
            title: "Gestion du surbooking et protection du service",
            duration: "35 min",
            objective: "Équilibrer le coût d'une chambre vide avec le coût opérationnel et client d'un déplacement.",
            explanation: "Le surbooking est une réponse contrôlée au wash attendu provenant des annulations, no-shows et départs anticipés. Ce n'est jamais une raison pour négliger la protection client. La décision nécessite un historique fiable, des contrôles par type, des règles de garantie et de walk, un plan de transport et de compensation et un responsable si l'hôtel ne peut pas accueillir une arrivée.",
            terminology: ["Overbooking", "Wash", "No-show", "Walk", "Politique de protection", "Réservation garantie"],
            formula: "Valeur attendue du surbooking = probabilité de no-show ou annulation × valeur d'une chambre évitée − probabilité de walk × coût total du déplacement et de la récupération.",
            example: "Si le wash historique est de cinq chambres mais que la date contient des réservations garanties et un événement majeur, appliquer le même niveau peut être dangereux. Utilisez le wash de la date, le comportement des segments, la visibilité des arrivées et la protection des types.",
            procedure: [
              "Analyser le wash historique par segment, tarif, type et jour de semaine.",
              "Séparer les réservations garanties, prépayées, fidélité, groupes et à risque.",
              "Fixer une limite de surbooking et identifier les solutions de chambre ou de partenaire.",
              "Informer réception, réservations et direction avant le jour d'arrivée.",
              "Réconcilier arrivées, no-shows et compensations après la date.",
            ],
            mistakes: [
              "Utiliser le même niveau de surbooking pour toutes les dates.",
              "Surbooker un type sans upgrade ou relogement possible.",
              "Laisser la réception découvrir le problème au check-in.",
            ],
            exercise: "Quels sont les cinq contrôles à réaliser avant d'augmenter une limite de surbooking sur une date de forte demande ?",
            answer: "Contrôlez les réservations garanties, les annulations et no-shows, l'inventaire par type, la capacité d'upgrade et de relogement, la politique de compensation et la présence managériale sur la date.",
          },
        ],
      },
      {
        number: "06",
        title: "Groupes, displacement et évaluation commerciale",
        summary: "Décider si un groupe ou une opportunité wholesale crée de la valeur ou déplace une demande supérieure.",
        lessons: [
          {
            title: "Évaluation groupe et revenu total",
            duration: "30 min",
            objective: "Évaluer un groupe avec les chambres, espaces, revenus additionnels, coûts et coût d'opportunité.",
            explanation: "Une décision groupe ne se résume pas aux nuitées. Il faut considérer revenu chambres, location de salle, restauration, revenu additionnel, commissions, concessions, coûts opérationnels, risque de paiement, wash, annulation et valeur des dates. Un groupe peut être stratégique sur une période creuse et destructeur sur une période de compression.",
            terminology: ["Bloc groupe", "Concessions", "Revenu additionnel", "Clause de pickup", "Attrition", "Revenu total"],
            example: "Un groupe demande 40 chambres pendant trois nuits à 110 € avec 6 000 € de revenu salle et restauration. Sa valeur peut être intéressante en milieu de semaine creux, mais la même demande pendant un événement peut déplacer des chambres à 220 €.",
            procedure: [
              "Lister chambres, tarifs, dates, réunion et revenu additionnel.",
              "Ajouter commission, concessions, coûts, wash et risque d'annulation.",
              "Comparer le groupe avec la demande transient et les autres segments attendus.",
              "Fixer dépôt, cutoff, release, attrition et dates de revue.",
            ],
            mistakes: [
              "Accepter un groupe parce que le nombre de nuitées est élevé.",
              "Ignorer les concessions et le coût d'opportunité des espaces.",
              "Utiliser un ADR transient annuel pour comparer une date de pointe.",
            ],
            exercise: "Quelles informations les ventes doivent-elles transmettre avant l'évaluation d'un groupe ?",
            answer: "Dates, nuitées par type, tarif, profil d'occupation, revenu réunion et restauration, concessions, commission, dépôt, annulation, attrition, cutoff, wash attendu et besoins opérationnels.",
          },
          {
            title: "Analyse de displacement",
            duration: "35 min",
            objective: "Calculer le coût d'opportunité de l'acceptation d'un groupe par rapport à la demande transient.",
            explanation: "L'analyse de displacement estime la demande transient et autre qui peut être déplacée par un bloc groupe. Elle compare la contribution nette du groupe avec la contribution nette attendue si le groupe n'est pas accepté. L'analyse doit être faite par date, car un groupe peut déplacer une nuit et remplir une autre.",
            terminology: ["Displacement", "Coût d'opportunité", "Demande transient", "Contribution groupe", "Wash", "Seuil d'acceptation"],
            formula: "Coût de displacement = nuitées transient déplacées × ADR net attendu + contribution additionnelle déplacée. Accepter si contribution groupe + valeur stratégique dépasse le coût de displacement.",
            example: "Un groupe demande 30 chambres pendant deux nuits à 120 € nets. L'hôtel attend 24 chambres transient à 190 € nets la première nuit et 12 à 130 € nets la seconde. Le groupe peut aider la seconde nuit mais déplacer une forte valeur la première ; il faut analyser le séjour complet.",
            procedure: [
              "Prévoir la demande transient non contrainte par date et par segment.",
              "Estimer le pickup et le wash réels du groupe, pas uniquement le bloc contractuel.",
              "Calculer les nuitées déplacées et la contribution nette par date.",
              "Ajouter les revenus additionnels, facteurs stratégiques et contraintes opérationnelles.",
            ],
            mistakes: [
              "Comparer l'ADR brut du groupe et du transient sans les coûts.",
              "Supposer que chaque chambre bloquée déplace une réservation.",
              "Ignorer la capacité du groupe à remplir les nuits d'épaule.",
            ],
            exercise: "Un groupe produit 7 200 € de revenu chambres net. La contribution transient déplacée est de 6 000 € et la contribution F&B additionnelle de 1 000 €. Quelle conclusion simple tirer avant les ajustements de risque ?",
            answer: "Le groupe apporte 8 200 € de contribution identifiée contre 6 000 € de contribution déplacée : différence positive de 2 200 € avant le risque d'annulation, les coûts opérationnels, le paiement et la valeur stratégique.",
          },
          {
            title: "Négociation des conditions groupe et flexibilité",
            duration: "25 min",
            objective: "Traduire l'analyse de revenu en clauses qui protègent l'hôtel après la signature.",
            explanation: "Le revenue management continue après l'acceptation. Cutoff, release, rooming list, dépôts, attrition, annulation, validité tarifaire, upgrades et gratuités déterminent l'exposition réelle de l'hôtel. De bonnes conditions rendent disponibles les chambres que le groupe n'utilisera pas.",
            terminology: ["Cutoff", "Release", "Attrition", "Dépôt", "Échéancier d'annulation", "Rooming list"],
            example: "Un groupe de 60 chambres avec cutoff à J-30 doit libérer progressivement les chambres non prises selon un calendrier écrit. Si l'hôtel attend la semaine d'arrivée, il risque de perdre la possibilité de les vendre à un prix supérieur.",
            procedure: [
              "Aligner les conditions sur le risque de demande par date.",
              "Définir les points de contrôle et le responsable du pickup.",
              "Rédiger clairement release, attrition, annulation et dépôt.",
              "Mettre à jour la prévision à mesure que le pickup remplace l'hypothèse initiale.",
            ],
            mistakes: [
              "Signer un bloc sans mécanisme de release.",
              "Considérer le bloc contractuel comme une production garantie.",
              "Ne pas transmettre les conditions aux réservations et à la finance.",
            ],
            exercise: "Que faire lorsque le pickup du groupe est inférieur au seuil prévu à la date de revue ?",
            answer: "Relire le contrat, libérer les chambres selon les conditions, mettre à jour la prévision, contacter le client avec un plan clair et rouvrir l'inventaire selon une stratégie commerciale décidée.",
          },
        ],
      },
      {
        number: "07",
        title: "Prévision, budget et réunions de revenu",
        summary: "Transformer les données en plan commercial prévisionnel et en conversation de management structurée.",
        lessons: [
          {
            title: "Fondamentaux de la prévision : OTB, pickup, pace et courbe",
            duration: "35 min",
            objective: "Construire une prévision à partir des réservations, de la demande future et des risques connus.",
            explanation: "OTB représente les réservations déjà enregistrées pour une date future. Le pickup correspond aux nouvelles réservations entre deux snapshots. Le pace compare le mouvement actuel à une référence historique ou budgétaire. La courbe de réservation montre l'accumulation des réservations avant l'arrivée. Une bonne prévision combine ces signaux avec événements, segments, annulations, no-shows, wash et demande non contrainte.",
            terminology: ["OTB", "Pickup", "Pace", "Courbe de réservation", "Wash", "Demande non contrainte"],
            formula: "Occupation prévue = chambres OTB + pickup futur attendu − annulations et wash attendus, divisés par les chambres disponibles.",
            example: "Une date compte 60 chambres OTB, un pickup futur attendu de 25 et un wash attendu de 3 sur 100 chambres disponibles. La prévision simple est de 82 %. Il faut cependant vérifier si les 25 chambres sont réalistes selon l'horizon et le marché.",
            procedure: [
              "Prendre un snapshot OTB daté et valider l'inventaire.",
              "Mesurer pickup et pace par segment, canal et type.",
              "Appliquer des hypothèses d'annulation, no-show et wash comparables.",
              "Ajouter l'intelligence marché, puis publier la prévision avec son niveau de confiance.",
            ],
            mistakes: [
              "Additionner une occupation historique à l'OTB actuel sans regarder le timing.",
              "Utiliser le même wash pour tous les segments et dates.",
              "Publier une prévision sans hypothèses ni niveau de confiance.",
            ],
            exercise: "Une date est à 50 % OTB à J-21. La courbe historique ajoute normalement 30 chambres, mais le pickup actuel est inférieur de 20 %. Comment présenter la prévision ?",
            answer: "Partez de 50 chambres OTB, puis ajustez le pickup futur sous 30 selon le pace, les signaux de demande et le mix. Présentez un scénario central, un scénario bas et les hypothèses plutôt que de déclarer 80 % comme certitude.",
          },
          {
            title: "Types de prévisions, formules et choix de l'horizon",
            duration: "50 min",
            objective: "Reconnaître les principales méthodes de prévision hôtelière, calculer chacune correctement et choisir la méthode adaptée à l'horizon, à la qualité des données et à la décision.",
            explanation:
              "Il n'existe pas une seule prévision correcte pour tous les horizons. À court terme, la prévision opérationnelle commence par l'OTB et le pickup récent, car la date de séjour est proche et la position de réservation est visible. À moyen terme, elle combine courbe de réservation, pickup pondéré, comportement des segments et calendrier de demande. À long terme, elle s'appuie davantage sur l'historique, le marché, les événements, le budget et des scénarios, car l'OTB est encore limité. Une prévision professionnelle est transparente : elle présente la méthode de base, les hypothèses, les risques, une fourchette de confiance et l'action qui pourrait modifier le résultat.",
            terminology: ["Prévision opérationnelle", "Prévision glissante", "Prévision historique", "Prévision par segment", "Prévision par scénarios", "Demande non contrainte", "Horizon de prévision"],
            formula: "Équation centrale = OTB actuel + pickup futur attendu - annulations attendues - no-shows et wash attendus.",
            formulas: [
              "Chambres OTB = chambres confirmées dans le carnet pour la date de séjour.",
              "Pickup = OTB actuel - OTB du snapshot précédent.",
              "Pickup moyen = pickup total de snapshots comparables / nombre de snapshots.",
              "Prévision par moyenne mobile = somme des n périodes comparables récentes / n.",
              "Prévision par moyenne mobile pondérée = somme de chaque période comparable x son poids / somme des poids.",
              "Pickup pondéré = (pickup récent x poids récent) + (pickup plus ancien x poids plus ancien) + ... ; les poids doivent totaliser 1.",
              "Prévision OTB plus pickup = OTB actuel + pickup futur attendu.",
              "Prévision par courbe de réservation = OTB actuel / pourcentage historique déjà réservé au même nombre de jours avant l'arrivée.",
              "Prévision par indice historique = demande de la période de référence x indice de demande actuel, où l'indice = signal marché actuel / signal marché de référence.",
              "Prévision au rythme courant = chambres ou revenu réalisé à ce jour / jours écoulés x nombre total de jours ; à utiliser seulement si la demande est stable.",
              "Prévision par lissage exponentiel = alpha x dernier réel + (1 - alpha) x prévision précédente ; un alpha élevé réagit plus vite aux nouvelles informations.",
              "Prévision ajustée des annulations = OTB + nouvelles réservations attendues - annulations attendues - no-shows et wash.",
              "Prévision de chambres groupe consommées = bloc groupe contracté x facteur de pickup attendu ; wash groupe = bloc contracté - chambres consommées attendues.",
              "Prévision par segment = somme des chambres prévues pour transient, groupe, wholesale, corporate et les autres segments utiles.",
              "Prévision d'occupation = chambres prévues vendues / chambres disponibles x 100.",
              "Prévision d'ADR = revenu chambres prévu / chambres prévues vendues.",
              "Prévision de RevPAR = revenu chambres prévu / chambres disponibles = taux d'occupation x ADR.",
              "Demande non contrainte = demande acceptée prévue + demande rejetée, fermée ou déplacée estimée lorsque des preuves existent.",
              "Prévision par scénario = prévision centrale + ajustement favorable ou défavorable justifié par une hypothèse documentée.",
              "Erreur de prévision = réel - prévision ; erreur absolue = |réel - prévision| ; précision = 1 - erreur absolue / réel.",
            ],
            example:
              "Un hôtel de 200 chambres compte 120 chambres OTB à J-30. Les dates comparables ajoutent normalement 35 chambres après J-30, mais le pace actuel est inférieur de 15 %. Le pickup de base est 35 x 0,85 = 29,75, soit environ 150 chambres avant le wash. Si les annulations et no-shows attendus représentent 5 chambres, la prévision finale est de 145 chambres et l'occupation de 145 / 200 = 72,5 %. Le revenue manager peut publier une fourchette : 140 en scénario bas, 145 en scénario central et 151 en scénario haut, avec les hypothèses qui font passer d'un scénario à l'autre.",
            procedure: [
              "Définir la date de séjour, l'inventaire, le périmètre des segments et l'horizon avant de choisir une méthode.",
              "Prendre un snapshot OTB daté et le comparer à au moins un snapshot précédent pour calculer le pickup et le pace.",
              "Choisir la méthode principale : OTB plus pickup pour l'opérationnel proche, courbe ou pickup pondéré à moyen terme, historique ou scénarios à long terme.",
              "Calculer la prévision centrale, puis ajuster les annulations, no-shows, wash groupe, limites par type, événements, concurrents et changements de distribution.",
              "Prévoir par segment et type de chambre avant de consolider en occupation, ADR, RevPAR et revenu chambres.",
              "Séparer la demande acceptée de la demande non contrainte et noter les chambres éventuellement rejetées, fermées ou déplacées.",
              "Publier des scénarios bas, central et haut avec hypothèses, niveau de confiance, responsable et prochaine date de revue.",
              "Comparer la prévision au réel après le séjour et classer l'écart : demande, mix, exécution, donnée ou hypothèse.",
            ],
            mistakes: [
              "Mélanger date de réservation, date de séjour et date du snapshot dans un même calcul.",
              "Compter deux fois le pickup en l'ajoutant à la fois à l'OTB et à la demande future.",
              "Utiliser l'occupation de l'année précédente sans ajuster les événements, le calendrier, l'inventaire ou le marché.",
              "Appliquer le même pourcentage d'annulation ou de wash à chaque segment, canal et délai de réservation.",
              "Utiliser une méthode statistique complexe alors que les définitions de données de l'hôtel sont faibles ou instables.",
              "Présenter une cible ou un budget comme la prévision la plus probable au lieu de distinguer cible, base et risques.",
              "Ignorer la demande non contrainte puis conclure que l'hôtel n'avait aucune opportunité parce qu'il était complet.",
              "Présenter un chiffre très précis sans expliquer les hypothèses ni la fourchette de confiance.",
            ],
            exercise: "Choisissez une méthode et calculez le résultat principal pour chaque horizon : demain compte 92 chambres OTB, 2 nouvelles réservations attendues et 1 chambre de wash ; une date à 21 jours compte 120 chambres OTB et atteint historiquement 60 % d'OTB à ce stade ; le trimestre prochain dispose de peu d'OTB, mais la demande comparable de l'année dernière était de 240 chambres et l'indice de demande actuel est de 1,10.",
            answer: "Pour demain, utilisez OTB plus pickup moins wash : 92 + 2 - 1 = 93 chambres. Pour la date à 21 jours, utilisez la courbe de réservation : 120 / 60 % = 200 chambres avant les ajustements d'annulation et de marché. Pour le trimestre prochain, utilisez un indice historique ou un scénario : 240 x 1,10 = 264 chambres comme point de départ, puis ajustez selon les segments, événements, capacités et stratégie de canaux. Plus l'horizon est lointain, plus la méthode doit être fondée sur des hypothèses documentées.",
          },
          {
            title: "Prévision de demande et de revenu par segment",
            duration: "35 min",
            objective: "Séparer la prévision de chambres, d'ADR et de revenu afin de rendre la décision visible.",
            explanation: "Un hôtel peut prévoir les chambres sans prévoir leur valeur, mais le management doit comprendre comment le mix influencera l'ADR et le revenu. Préparez la prévision par segment et type de chambre. Utilisez OTB, pickup, pace, mouvement tarifaire et mix attendu pour construire des scénarios d'occupation, d'ADR et de revenu chambres.",
            terminology: ["Prévision segment", "Prévision ADR", "Prévision revenu chambres", "Mix", "Scénario", "Fourchette de confiance"],
            formula: "Prévision revenu chambres = chambres prévues par segment et type × ADR prévu pour chaque segment et type.",
            example: "Une date peut prévoir 85 % d'occupation, mais si la demande restante est surtout wholesale bas tarif, l'ADR sera inférieur au budget. À 78 % d'occupation, un mix retail et premium peut produire un RevPAR supérieur.",
            procedure: [
              "Prévoir les chambres par segment et type.",
              "Attribuer un ADR réaliste selon les tarifs OTB, futurs et le mix.",
              "Calculer occupation, ADR et RevPAR par scénario.",
              "Expliquer les actions capables d'améliorer la prévision.",
            ],
            mistakes: [
              "Prévoir le revenu en appliquant un ADR moyen à toutes les chambres futures.",
              "Ignorer le mix produit par groupes, wholesale ou chambres premium.",
              "Confondre une cible optimiste avec la prévision la plus probable.",
            ],
            exercise: "Qu'est-ce qui est le plus utile : une prévision à 80 % d'occupation ou une prévision à 80 % avec ADR, mix et risques ? Pourquoi ?",
            answer: "La seconde est plus utile car elle relie volume et valeur et indique les actions qui peuvent changer le résultat. L'occupation seule peut cacher un revenu faible.",
          },
          {
            title: "Préparation du budget et définition des objectifs",
            duration: "35 min",
            objective: "Préparer un budget ambitieux, réaliste et explicable.",
            explanation: "Le budget est un plan prévisionnel, pas une liste de souhaits. Il part de la demande marché, de l'historique, de l'inventaire, des événements, de la stratégie segments, du positionnement tarifaire, du coût de distribution et des contraintes opérationnelles. Les objectifs mensuels d'occupation, d'ADR et de RevPAR doivent être reliés au revenu chambres, au mix canaux et aux actions nécessaires.",
            terminology: ["Budget", "Objectif", "Plan commercial", "Saisonnalité", "Bridge", "Écart"],
            formula: "Revenu chambres budgété = chambres disponibles budgétées × occupation budgétée × ADR budgété. RevPAR budgété = revenu chambres budgété ÷ chambres disponibles.",
            example: "Avec 10 000 nuitées disponibles, une occupation budgétée de 72 % et un ADR de 125 €, le revenu chambres budgété est de 900 000 € et le RevPAR de 90 €. Le bridge doit expliquer comment atteindre 72 % et 125 € par mois et par segment.",
            procedure: [
              "Fixer les hypothèses d'inventaire et de calendrier.",
              "Construire les hypothèses de production par segment, type et canal.",
              "Définir les objectifs d'occupation, ADR, RevPAR et revenu par mois.",
              "Documenter risques, actions commerciales, coûts et seuils de reforecast.",
            ],
            mistakes: [
              "Reporter le résultat de l'année précédente sans analyse de marché.",
              "Fixer un objectif de revenu sans plan par segment et canal.",
              "Modifier le budget sans noter le reforecast et la raison.",
            ],
            exercise: "Un budget vise 1 200 000 € de revenu chambres avec 12 000 nuitées disponibles. Quel RevPAR faut-il atteindre ? À 75 % d'occupation, quel ADR faut-il atteindre ?",
            answer: "RevPAR requis = 1 200 000 € ÷ 12 000 = 100 €. À 75 % d'occupation, ADR requis = 100 € ÷ 75 % = 133,33 €.",
          },
          {
            title: "Réunions de revenu, KPI et précision de prévision",
            duration: "35 min",
            objective: "Organiser une réunion qui se termine par des décisions, responsables et suivis mesurables.",
            explanation: "Une réunion de revenu passe de la performance au risque futur, puis à l'action. Analysez réel contre budget et année précédente, OTB et pickup, prévision, calendrier de demande, concurrents, segments, contrôles d'inventaire et coût des canaux. Les KPI servent à diagnostiquer : occupation, ADR, RevPAR, RGI, MPI, ARI, ADR net, annulation, no-show, précision de prévision et contribution.",
            terminology: ["MPI", "ARI", "RGI", "Précision de prévision", "Variance", "Responsable d'action"],
            formula: "Précision de prévision = 1 − |réel − prévision| ÷ réel. Définissez toujours si la comparaison porte sur chambres, occupation, ADR ou revenu.",
            example: "Si l'occupation prévue était de 80 % et le réel de 76 %, l'erreur absolue est de 4 points. Il faut analyser annulations, pickup faible, changement d'événement, décision de prix ou erreur de donnée.",
            procedure: [
              "Envoyer un pré-read daté avec une définition unique de chaque KPI.",
              "Commencer par le calendrier à venir et les plus grands risques.",
              "Rendre chaque action précise : quoi, qui, quand et impact attendu.",
              "Revoir les actions précédentes et définir le prochain point de contrôle.",
            ],
            mistakes: [
              "Lire les rapports sans prendre de décision.",
              "Accuser une prévision sans séparer demande, exécution et données.",
              "Noter une action sans responsable ni échéance.",
            ],
            exercise: "Construisez l'ordre du jour d'une réunion de revenu hebdomadaire de 45 minutes.",
            answer: "5 minutes performance et validation des données ; 10 minutes calendrier de demande ; 10 minutes OTB/pickup/prévision ; 10 minutes prix, inventaire et canaux ; 5 minutes groupes et ventes ; 5 minutes responsables, délais et suivi.",
          },
        ],
      },
      {
        number: "08",
        title: "Revenue Management multi-hôtels et stratégie exécutive",
        summary: "Déployer la logique revenu sur plusieurs hôtels en protégeant les différences de marché et la qualité d'exécution.",
        lessons: [
          {
            title: "Modèle opérationnel multi-hôtels",
            duration: "30 min",
            objective: "Définir ce qui doit être centralisé et ce qui doit rester propre à chaque hôtel.",
            explanation: "Le revenue management multi-hôtels crée de la puissance grâce aux standards, aux données, aux calendriers commerciaux, à la gouvernance tarifaire, au reporting et au développement des équipes. Il ne signifie pas appliquer la même stratégie à tous les établissements. Chaque hôtel garde son marché, son produit, sa demande, son inventaire, son comp set et ses contraintes. Le responsable cluster aligne les priorités et rend les arbitrages visibles.",
            terminology: ["Cluster", "Portefeuille", "Services partagés", "Stratégie hôtel", "Gouvernance", "Escalade"],
            example: "Deux hôtels d'une même ville peuvent partager un analyste et un calendrier, mais l'un est un hôtel aéroport avec équipages et lead court, l'autre un resort à demande loisirs anticipée. Les standards communs renforcent le contrôle ; les hypothèses locales déterminent la décision.",
            procedure: [
              "Définir les standards communs de données, rapports et réunions.",
              "Créer une fiche stratégie pour chaque hôtel.",
              "Fixer les droits de décision sur prix, groupes, restrictions et escalade.",
              "Revoir les résultats cluster et les exceptions des hôtels ensemble.",
            ],
            mistakes: [
              "Confondre standardisation cluster et prix identiques.",
              "Laisser l'urgence d'un hôtel absorber toute la capacité cluster.",
              "Comparer des hôtels sans normaliser inventaire, marché et produit.",
            ],
            exercise: "Quels sont les trois premiers éléments à standardiser dans un cluster ?",
            answer: "Commencez par standardiser les définitions de données, les rapports et le rythme des réunions. Ajoutez ensuite les templates de décision et la gouvernance, tout en conservant des stratégies locales par hôtel.",
          },
          {
            title: "Stratégie portefeuille, positionnement et allocation des ressources",
            duration: "30 min",
            objective: "Utiliser la lecture portefeuille pour prioriser demande, prix et ressources commerciales.",
            explanation: "Au niveau cluster, la question n'est pas seulement la performance de chaque hôtel, mais la façon dont le portefeuille gagne une demande rentable. Identifiez les sources communes, la cannibalisation, les possibilités de cross-sell, le déplacement entre hôtels, le coût des canaux et les lacunes de ressources. La stratégie doit préciser quel hôtel mène sur quel segment et comment le portefeuille réagit à la compression ou aux périodes creuses.",
            terminology: ["Cannibalisation", "Yield portefeuille", "Cross-sell", "Part de marché", "Allocation de ressources", "Transfert de demande"],
            example: "Quand un hôtel est complet, les réservations peuvent proposer l'hôtel sœur, mais il faut évaluer valeur client, tarif, commission, transport et fidélité. Le portefeuille peut protéger la relation sans masquer la demande réelle.",
            procedure: [
              "Cartographier les sources de demande, comp sets et coûts canaux par hôtel.",
              "Identifier les dates où l'inventaire d'un hôtel peut remplacer celui d'un autre.",
              "Fixer des règles de cross-sell et de passation client.",
              "Allouer analystes, ventes et distribution à la meilleure opportunité commerciale.",
            ],
            mistakes: [
              "Maximiser un hôtel en affaiblissant le résultat portefeuille.",
              "Transférer un client sans règles commerciales et de service claires.",
              "Supposer que la propriété commune signifie automatiquement une valeur commune.",
            ],
            exercise: "Un événement remplit l'hôtel premium tandis que l'hôtel sœur dispose de chambres. Que doit contenir le dossier avant de transférer la demande ?",
            answer: "Incluez inventaire et position tarifaire des deux hôtels, besoins client, transport, commissions, promesse de service, durée, annulation et contribution portefeuille.",
          },
          {
            title: "Stratégie exécutive et plan commercial annuel",
            duration: "35 min",
            objective: "Transformer l'analyse revenue en plan exécutif avec priorités, risques et responsabilité.",
            explanation: "Une stratégie revenue explique où l'hôtel ou le cluster veut se battre, quelles demandes il cible, comment il positionne le prix et le produit, quels canaux il utilise et quels contrôles protègent la valeur. Elle relie le revenu à la profitabilité, l'expérience client, les compétences et la faisabilité opérationnelle.",
            terminology: ["Stratégie commerciale", "Segment stratégique", "Optimisation profit", "Plan de scénarios", "Registre de risques", "Dashboard exécutif"],
            example: "Le plan peut viser la croissance du corporate direct, réduire le wholesale net faible en compression, améliorer la conversion des chambres premium et utiliser le cross-sell cluster lors des événements. Chaque priorité possède un responsable, un indicateur et une revue trimestrielle.",
            procedure: [
              "Résumer position marché, risques de demande et forces de l'hôtel.",
              "Sélectionner trois à cinq priorités commerciales mesurables.",
              "Associer objectifs, responsables, étapes, risques et ressources.",
              "Revoir la stratégie selon les mouvements du marché et reforecast lorsque les hypothèses changent.",
            ],
            mistakes: [
              "Écrire une stratégie sans actions mesurables.",
              "Optimiser le revenu chambres en oubliant profit et expérience client.",
              "Conserver un plan annuel inchangé après un changement significatif du marché.",
            ],
            exercise: "Écrivez trois priorités pour un hôtel dont l'occupation est forte mais dont l'ADR et le RGI diminuent.",
            answer: "Les priorités possibles sont : reconstruire le positionnement et fermer les remises inutiles ; améliorer le mix segments de valeur et le direct ; renforcer l'analyse des concurrents, du contenu et de la conversion. Chaque priorité doit avoir un objectif, un responsable et une date de revue.",
          },
        ],
      },
    ],
    caseStudyTitle: "Étude de cas intégrée : décision sur un samedi en compression",
    caseStudy:
      "Un hôtel urbain de 120 chambres est occupé à 78 % pour un samedi dans 21 jours. Le pickup accélère, deux concurrents ont moins de 10 chambres disponibles et un groupe de 30 chambres demande 115 € nets. Le BAR actuel est de 165 €, l'ADR transient attendu de 205 € et le groupe ajouterait 2 400 € nets de réunion et restauration. Le groupe demande vendredi et samedi, mais son bloc n'est pas garanti.",
    caseStudySteps: [
      "Calculer le revenu chambres transient probable sur les chambres déplacées.",
      "Estimer la production du groupe avec un pickup et un wash réalistes.",
      "Comparer contribution groupe, displacement et effet sur la nuit d'épaule.",
      "Recommander accepter, refuser ou négocier, puis choisir les contrôles et suivis.",
    ],
    caseStudyAnswer:
      "Une bonne réponse ne compare pas mécaniquement 115 € et 205 €. Elle estime le pickup groupe, les conditions nettes, les chambres réellement déplacées, la demande du vendredi et du samedi, la contribution de 2 400 € et le risque du bloc. La recommandation probable est de négocier un bloc plus petit ou une valeur supérieure, protéger la demande transient du samedi, fixer un cutoff ferme et utiliser CTA ou LOS seulement si le profil complet le justifie. La décision doit être notée en réunion avec un responsable et une date de revue.",
    resourceLabel: "Ressources téléchargeables du cours",
    resourceText: "Utilisez la checklist de contrôle et la fiche d'exercice RevPAR pendant votre étude. Ces supports sont pédagogiques et doivent être adaptés aux politiques de votre hôtel avant un usage opérationnel.",
    complete: "Marquer la leçon terminée",
    open: "Marquer la leçon ouverte",
  },
};

const lessonVisuals: Record<string, RevenueVisualKind> = {
  "01.3": "kpi-dashboard",
  "02.1": "demand-calendar",
  "02.3": "rate-positioning",
  "03.1": "segment-source-flow",
  "04.1": "pricing-ladder",
  "05.1": "inventory-controls",
  "05.2": "cta-control",
  "05.3": "ctd-control",
  "05.4": "los-controls",
  "05.5": "overbooking-tree",
  "06.1": "total-revenue",
  "06.2": "displacement",
  "06.3": "group-conditions",
  "07.1": "booking-curve",
  "07.2": "forecast-timeline",
  "07.3": "forecast-dashboard",
  "08.1": "cluster-cycle",
};

const legacyModuleIds: Record<string, string> = {
  "04": "03",
  "05": "04",
  "06": "05",
  "07": "06",
  "08": "07",
};

function getRevenueVisual(lessonId: string): RevenueVisualKind | undefined {
  return lessonVisuals[lessonId];
}

const managementPerspectives: Record<Lang, Record<string, string>> = {
  en: {
    "01.1": "Management lens: judge the decision by total commercial outcome and timing, not by occupancy or ADR alone. A good revenue routine makes the trade-off explicit before the rate or restriction is changed.",
    "01.2": "Management lens: revenue is a shared operating system. The value of a decision depends on clear ownership, one version of the data and a handover that other departments can execute.",
    "01.3": "Management lens: metrics are signals, not conclusions. Read occupancy, ADR, RevPAR and RGI together, then ask which segment, channel or date created the result.",
    "01.4": "Management lens: a decision calendar turns data into rhythm. Set review points for high-demand dates and document assumptions so the team can learn from outcomes.",
    "02.1": "Management lens: the booking horizon tells you how much time remains to react. A soft date can be protected carefully early on, while an accelerating date needs faster price and inventory decisions.",
    "02.2": "Management lens: segment value is defined by more than rate. Consider net contribution, behavior, predictability and operational fit before allocating scarce rooms.",
    "02.3": "Management lens: competitor information is useful only when the comparison is fair. Separate a true market signal from a cheap offer with weaker conditions or value.",
    "02.4": "Management lens: rate architecture must be understandable to guests and controllable by the hotel. Every public rate should have a clear value story, restriction logic and channel purpose.",
    "03.1": "Management lens: a price move should respond to evidence and have a review trigger. Record what changed, why it changed and what result would confirm or challenge the decision.",
    "03.2": "Management lens: optimize net contribution, not headline revenue. A lower gross rate can win when its cost, cancellation risk and operational effort are lower.",
    "03.3": "Management lens: room-type optimization protects the premium product. Use availability and demand by room type to guide upsell offers instead of relying on blanket discounts.",
    "03.4": "Management lens: promotion and channel decisions should be evaluated together. A promotion is successful only when incremental demand exceeds the cost of the offer and the channel.",
    "04.1": "Management lens: inventory controls are promises about which stay patterns the hotel will accept. Use them to protect a commercial objective, then remove them when the evidence no longer supports the restriction.",
    "04.2": "Management lens: CTA is a date-specific protection tool, not a default rule. Check arrival demand, length of stay and nearby dates before closing arrivals.",
    "04.3": "Management lens: CTD can protect a high-value departure pattern, but it can also reduce flexibility. Use it only when the displacement benefit is greater than the lost booking options.",
    "04.4": "Management lens: length-of-stay controls should protect total pattern value. Review the shoulder nights, alternatives and guest behavior before applying a minimum or maximum stay.",
    "04.5": "Management lens: overbooking is acceptable only when the recovery plan is stronger than the uncertainty. The decision must be owned, monitored and financially understood.",
    "05.1": "Management lens: groups should be evaluated on total contribution and operational fit. The best group is not always the one with the highest room count or the easiest sales story.",
    "05.2": "Management lens: displacement makes the opportunity cost visible. Use a range of transient scenarios rather than one optimistic assumption, and negotiate when the result is close.",
    "05.3": "Management lens: contract terms create future revenue flexibility. A slightly better rate may be less valuable than a smaller block, earlier cutoff or stronger pickup protection.",
    "06.1": "Management lens: a forecast is a decision instrument, not a copied budget. Explain the movement between OTB, pickup, pace and expected future demand.",
    "06.2": "Management lens: method selection is a management decision. Match the forecast technique to the horizon, data quality and decision risk, then publish assumptions and a confidence range so the team knows what could change.",
    "06.3": "Management lens: segment forecasts reveal mix risk. A total hotel forecast can look stable while a high-value segment weakens or a low-net channel grows too quickly.",
    "06.4": "Management lens: a budget should challenge assumptions and guide action. Separate market growth from share gain, and make the owner of each target explicit.",
    "06.5": "Management lens: revenue meetings should end with decisions, owners and dates. Forecast accuracy improves when teams review the reason for variance, not only the size of variance.",
    "07.1": "Management lens: a cluster model should standardize definitions and accelerate learning without removing local accountability. Shared tools are valuable when properties can act on them.",
    "07.2": "Management lens: portfolio allocation is a choice about where the next euro and hour of work will produce the most value. Compare market opportunity, capability and execution risk.",
    "07.3": "Management lens: the annual commercial plan should connect strategy to operating rhythm. Translate priorities into dates, owners, KPIs and review points so the plan survives beyond the budget meeting.",
  },
  fr: {
    "01.1": "Regard managérial : évaluer la décision selon le résultat commercial total et le calendrier, pas selon l’occupation ou l’ADR seuls. Une bonne routine rend l’arbitrage explicite avant de modifier le tarif ou la restriction.",
    "01.2": "Regard managérial : le revenu est un système de travail partagé. La valeur d’une décision dépend d’un responsable clairement identifié, d’une donnée commune et d’une transmission que les autres services peuvent exécuter.",
    "01.3": "Regard managérial : les indicateurs sont des signaux, pas des conclusions. Lire l’occupation, l’ADR, le RevPAR et le RGI ensemble, puis rechercher le segment, le canal ou la date à l’origine du résultat.",
    "01.4": "Regard managérial : un calendrier de décision transforme la donnée en rythme. Prévoir des points de revue pour les dates fortes et documenter les hypothèses permet à l’équipe d’apprendre des résultats.",
    "02.1": "Regard managérial : l’horizon de réservation indique le temps restant pour réagir. Une date faible peut être protégée prudemment en amont, tandis qu’une date qui accélère demande des décisions plus rapides sur les prix et l’inventaire.",
    "02.2": "Regard managérial : la valeur d’un segment ne se résume pas au tarif. Tenir compte de la contribution nette, du comportement, de la prévisibilité et de l’adéquation opérationnelle avant d’allouer les chambres rares.",
    "02.3": "Regard managérial : l’information concurrentielle n’est utile que si la comparaison est juste. Séparer un vrai signal de marché d’une offre moins chère avec des conditions ou une valeur inférieures.",
    "02.4": "Regard managérial : l’architecture tarifaire doit être compréhensible pour le client et contrôlable par l’hôtel. Chaque tarif public doit avoir une promesse de valeur, une logique de restriction et un rôle de canal clair.",
    "03.1": "Regard managérial : une variation de prix doit répondre à des faits et avoir un point de revue. Noter ce qui change, pourquoi et quel résultat confirmerait ou remettrait en cause la décision.",
    "03.2": "Regard managérial : optimiser la contribution nette, pas seulement le revenu affiché. Un tarif brut inférieur peut être préférable lorsque son coût, son risque d’annulation et son effort opérationnel sont plus faibles.",
    "03.3": "Regard managérial : l’optimisation des types de chambres protège le produit premium. Utiliser la disponibilité et la demande par type pour guider l’upsell plutôt que d’appliquer des remises générales.",
    "03.4": "Regard managérial : les promotions et les canaux doivent être évalués ensemble. Une promotion réussit seulement si la demande incrémentale dépasse le coût de l’offre et du canal.",
    "04.1": "Regard managérial : les contrôles d’inventaire sont des promesses sur les schémas de séjour acceptés par l’hôtel. Les utiliser pour protéger un objectif commercial, puis les retirer lorsque les faits ne justifient plus la restriction.",
    "04.2": "Regard managérial : le CTA est un outil de protection lié à une date, pas une règle automatique. Vérifier la demande à l’arrivée, la durée de séjour et les dates voisines avant de fermer les arrivées.",
    "04.3": "Regard managérial : le CTD peut protéger un schéma de départ à forte valeur, mais réduire la flexibilité. L’utiliser seulement lorsque le bénéfice de displacement dépasse les options de réservation perdues.",
    "04.4": "Regard managérial : les contrôles de durée doivent protéger la valeur totale du schéma de séjour. Revoir les nuits d’épaule, les alternatives et le comportement client avant d’imposer une durée minimale ou maximale.",
    "04.5": "Regard managérial : le surbooking n’est acceptable que si le plan de récupération est plus solide que l’incertitude. La décision doit avoir un responsable, un suivi et une compréhension financière.",
    "05.1": "Regard managérial : évaluer les groupes selon la contribution totale et l’adéquation opérationnelle. Le meilleur groupe n’est pas toujours celui qui apporte le plus de chambres ou qui est le plus facile à vendre.",
    "05.2": "Regard managérial : le displacement rend visible le coût d’opportunité. Utiliser plusieurs scénarios transient plutôt qu’une seule hypothèse optimiste et négocier lorsque le résultat est proche.",
    "05.3": "Regard managérial : les conditions contractuelles créent de la flexibilité future. Un tarif légèrement supérieur peut valoir moins qu’un bloc réduit, un cutoff plus tôt ou une meilleure protection du pickup.",
    "06.1": "Regard managérial : une prévision est un outil de décision, pas un budget recopié. Expliquer le passage entre OTB, pickup, pace et demande future attendue.",
    "06.2": "Regard managérial : le choix de méthode est une décision de management. Adapter la technique à l’horizon, à la qualité des données et au risque, puis publier les hypothèses et la fourchette de confiance.",
    "06.3": "Regard managérial : les prévisions par segment révèlent le risque de mix. Une prévision hôtel stable peut cacher l’affaiblissement d’un segment de valeur ou la croissance trop rapide d’un canal peu rentable.",
    "06.4": "Regard managérial : le budget doit challenger les hypothèses et guider l’action. Séparer la croissance du marché du gain de part et attribuer clairement chaque objectif.",
    "06.5": "Regard managérial : une réunion de revenu doit se terminer par des décisions, des responsables et des dates. La précision progresse quand l’équipe analyse la cause de l’écart, pas seulement son montant.",
    "07.1": "Regard managérial : un modèle multi-hôtels doit harmoniser les définitions et accélérer l’apprentissage sans supprimer la responsabilité locale. Les outils partagés ont de la valeur lorsque les hôtels peuvent agir avec eux.",
    "07.2": "Regard managérial : l’allocation portefeuille consiste à décider où le prochain euro et la prochaine heure de travail créeront le plus de valeur. Comparer l’opportunité de marché, la capacité et le risque d’exécution.",
    "07.3": "Regard managérial : le plan commercial annuel doit relier la stratégie au rythme opérationnel. Traduire les priorités en dates, responsables, KPI et points de revue pour que le plan survive à la réunion budgétaire.",
  },
};

const marketSegmentationManagement: Record<Lang, Record<string, string>> = {
  en: {
    "03.1": "Management lens: classification is a commercial control. If the hotel cannot explain who booked, where the demand came from and what it cost, it cannot protect the right business or forecast the right mix.",
    "03.2": "Management lens: a segment framework should be stable enough for comparison and practical enough for action. Review it when the business model changes, not every time a report needs a different label.",
    "03.3": "Management lens: source and channel describe different parts of the demand story. Keeping both prevents direct conversion from hiding acquisition cost and prevents an interface from being mistaken for customer value.",
    "03.4": "Management lens: mapping ownership is part of revenue governance. Unknown and unmapped reservations are a management risk because they can distort pricing, forecasts, budgets and partner decisions.",
    "03.5": "Management lens: the value of classification is the decision it improves. Use segment and source data to choose what to protect, what to grow, what to renegotiate and what to investigate.",
  },
  fr: {
    "03.1": "Regard managérial : la classification est un contrôle commercial. Si l'hôtel ne peut pas expliquer qui a réservé, d'où vient la demande et quel est son coût, il ne peut pas protéger le bon business ni prévoir le bon mix.",
    "03.2": "Regard managérial : un cadre de segments doit être stable pour permettre la comparaison et pratique pour guider l'action. Le revoir lorsque le modèle commercial change, pas chaque fois qu'un rapport demande un libellé différent.",
    "03.3": "Regard managérial : source et canal décrivent deux parties différentes de l'histoire de la demande. Les conserver séparés évite de masquer le coût d'acquisition et de confondre une interface avec la valeur client.",
    "03.4": "Regard managérial : la responsabilité du mapping fait partie de la gouvernance revenue. Les réservations inconnues ou non mappées sont un risque car elles peuvent fausser pricing, prévisions, budgets et décisions partenaires.",
    "03.5": "Regard managérial : la valeur de la classification se mesure par la décision qu'elle améliore. Utiliser les données segment et source pour choisir quoi protéger, développer, renégocier ou analyser.",
  },
};

function getManagementPerspective(lang: Lang, lessonId: string): string {
  if (marketSegmentationManagement[lang][lessonId]) return marketSegmentationManagement[lang][lessonId];
  const [moduleId, lessonNumber] = lessonId.split(".");
  return managementPerspectives[lang][`${legacyModuleIds[moduleId] ?? moduleId}.${lessonNumber}`] ?? "";
}

export function RevenueManagementCourseBody({ lang }: { lang: Lang }) {
  const content = courseContent[lang];
  const [activeModule, setActiveModule] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const storageKey = "tch-rm-course-progress-v2";

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(storageKey);
        if (stored) setCompleted(JSON.parse(stored) as string[]);
      } catch {
        // Local progress is an enhancement; the course remains fully usable if storage is unavailable.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleLesson = (lessonId: string) => {
    const next = completed.includes(lessonId)
      ? completed.filter((id) => id !== lessonId)
      : [...completed, lessonId];
    setCompleted(next);
    window.localStorage.setItem(storageKey, JSON.stringify(next));
  };

  const totalLessons = content.modules.reduce((total, module) => total + module.lessons.length, 0);
  const progress = totalLessons ? Math.round((completed.length / totalLessons) * 100) : 0;
  const activeModuleContent = content.modules[activeModule];

  return (
    <>
      <section className="section course-intro-section">
        <div className="container">
          <div className="course-intro-grid">
            <div className="course-intro-main">
              <div className="section-kicker">{lang === "en" ? "Complete course" : "Cours complet"}</div>
              <h2>{content.title}</h2>
              <p className="lead-copy">{content.subtitle}</p>
              <div className="formula">RevPAR = Occupancy × ADR</div>
              <RevenueManagementVisual kind="course-cycle" lang={lang} />
              <div className="course-facts">
                <span>{content.level}</span>
                <span>{content.duration}</span>
                <span>{content.lessonCount}</span>
                <span>{lang === "en" ? "English / Français" : "Français / English"}</span>
              </div>
              <div className="course-progress">
                <div className="course-meta"><span>{lang === "en" ? "Your course progress" : "Votre progression"}</span><strong>{progress}%</strong></div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
                <p>{content.howToUse}</p>
                <CourseResume lang={lang} modules={content.modules} completed={completed} onResume={setActiveModule} />
              </div>
            </div>
            <div className="course-outcomes panel">
              <div className="section-kicker">{lang === "en" ? "By the end of this course" : "À la fin de ce cours"}</div>
              <h3>{lang === "en" ? "You will be able to" : "Vous serez capable de"}</h3>
              <ul className="check-list">{content.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light course-learning-section">
        <div className="container">
          <div className="course-learning-layout">
            <aside className="course-module-rail" aria-label={lang === "en" ? "Course modules" : "Modules du cours"}>
              <div className="section-kicker">{lang === "en" ? "Course contents" : "Contenu du cours"}</div>
              <h3>{lang === "en" ? "Eight connected modules" : "Huit modules connectés"}</h3>
              <div className="module-nav">
                {content.modules.map((item, index) => (
                  <button className={index === activeModule ? "module-nav-item active" : "module-nav-item"} key={item.number} onClick={() => setActiveModule(index)}>
                    <span className="module-number">{item.number}</span>
                    <span><strong>{item.title}</strong><small>{completed.filter((id) => id.startsWith(`${item.number}.`)).length}/{item.lessons.length} {lang === "en" ? "lessons" : "leçons"}</small></span>
                  </button>
                ))}
              </div>
              <div className="module-rail-note">
                <strong>{lang === "en" ? "Professional method" : "Méthode professionnelle"}</strong>
                <p>{lang === "en" ? "Every lesson combines explanation, workplace terminology, a procedure, mistakes to avoid, a realistic example and a decision exercise." : "Chaque leçon combine explication, terminologie terrain, procédure, erreurs à éviter, exemple réaliste et exercice de décision."}</p>
              </div>
            </aside>

            <div className="course-module-content">
              <div className="module-heading">
                <div><div className="section-kicker">{lang === "en" ? `Module ${activeModuleContent.number}` : `Module ${activeModuleContent.number}`}</div><h2>{activeModuleContent.title}</h2></div>
                <p>{activeModuleContent.summary}</p>
              </div>
              <div className="lesson-stack">
                {activeModuleContent.lessons.map((lesson, lessonIndex) => {
                  const lessonId = `${activeModuleContent.number}.${lessonIndex + 1}`;
                  const isComplete = completed.includes(lessonId);
                  return <article className="lesson-expanded-card" key={lesson.title}>
                    <div className="lesson-expanded-top"><span className="lesson-code">RM.{lessonId}</span><span>{lesson.duration}</span><span className={isComplete ? "lesson-status complete" : "lesson-status"}>{isComplete ? "✓" : "○"} {isComplete ? (lang === "en" ? "Complete" : "Terminée") : (lang === "en" ? "Open" : "Ouverte")}</span></div>
                    <h3>{lessonIndex + 1}. {lesson.title}</h3>
                    <div className="lesson-objective"><strong>{lang === "en" ? "Learning objective" : "Objectif pédagogique"}</strong><p>{lesson.objective}</p></div>
                    <p>{lesson.explanation}</p>
                    {getRevenueVisual(lessonId) && <RevenueManagementVisual kind={getRevenueVisual(lessonId)!} lang={lang} />}
                    <div className="lesson-detail-grid">
                      <div><h4>{lang === "en" ? "Workplace terminology" : "Terminologie terrain"}</h4><div className="term-pills">{lesson.terminology.map((term) => <span key={term}>{term}</span>)}</div></div>
                      <div><h4>{lang === "en" ? "Hotel example" : "Exemple hôtelier"}</h4><p>{lesson.example}</p></div>
                    </div>
                    {lesson.formula && <div className="formula lesson-formula">{lesson.formula}</div>}
                    {lesson.formulas && <div className="lesson-formula-list" aria-label={lang === "en" ? "Forecast formulas" : "Formules de prévision"}>{lesson.formulas.map((formula) => <div className="formula lesson-formula" key={formula}>{formula}</div>)}</div>}
                    <div className="lesson-detail-grid">
                      <div><h4>{lang === "en" ? "Operational procedure" : "Procédure opérationnelle"}</h4><ol className="procedure-list">{lesson.procedure.map((step) => <li key={step}>{step}</li>)}</ol></div>
                      <div><h4>{lang === "en" ? "Common mistakes" : "Erreurs fréquentes"}</h4><ul className="mistake-list">{lesson.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul></div>
                    </div>
                    <div className="lesson-management-note"><h4>{lang === "en" ? "Management perspective" : "Regard managérial"}</h4><p>{getManagementPerspective(lang, lessonId)}</p></div>
                    <div className="exercise-card"><h4>{lang === "en" ? "Decision exercise" : "Exercice de décision"}</h4><p><strong>{lesson.exercise}</strong></p><details><summary>{lang === "en" ? "Show answer and explanation" : "Afficher la réponse et l'explication"}</summary><p>{lesson.answer}</p></details></div>
                    <LessonAssessment courseKey="revenue-management" lessonId={lessonId} exercise={lesson.exercise} answer={lesson.answer} mistakes={lesson.mistakes} lang={lang} />
                    <button className={isComplete ? "button button-outline" : "button button-primary"} onClick={() => toggleLesson(lessonId)}>{isComplete ? content.open : content.complete}</button>
                  </article>;
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="case-study-card">
            <div className="section-kicker">{lang === "en" ? "Capstone case study" : "Étude de cas finale"}</div>
            <h2>{content.caseStudyTitle}</h2>
            <p>{content.caseStudy}</p>
            <ol className="procedure-list case-steps">{content.caseStudySteps.map((step) => <li key={step}>{step}</li>)}</ol>
            <details className="case-answer"><summary>{lang === "en" ? "Open the management answer" : "Ouvrir la réponse managériale"}</summary><p>{content.caseStudyAnswer}</p></details>
          </div>
          <div className="resource-banner">
            <div><div className="section-kicker">{content.resourceLabel}</div><p>{content.resourceText}</p></div>
            <div className="inline-actions"><a className="button button-dark" href={`/resources/revenue-controls-starter-${lang}.txt`} download>{lang === "en" ? "Revenue checklist" : "Checklist revenue"}</a><a className="button button-outline" href={`/resources/revpar-practice-${lang}.txt`} download>{lang === "en" ? "RevPAR worksheet" : "Fiche RevPAR"}</a><Link className="card-link" href={`/${lang}/tools`}>{lang === "en" ? "Open calculators" : "Ouvrir les calculateurs"}</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
