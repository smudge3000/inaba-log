// INABA LOG — April 2011 early-calendar 13-category research audit (first pass).
// Research-only. Reuses canonical datebook, answer, quest, forecast, job and optional-event owners.
// This is a source-reconciliation checkpoint, NOT a month-closure claim or a central-ledger rewrite.
// All optional hangouts/invitations/outings remain metadata-only; no scene or dialogue content.

const aprilAuditDates=Array.from({length:20},(_,i)=>"2011-04-"+String(i+11).padStart(2,"0"));
const aprilAuditCategoryKeys=["studyActivities","eveningHangouts","phoneInvitations","dayOffInvites","invitationTriggers","optionalOutings","missables","classroomCooking","books","fusionForecast","walkthroughReferences","shopStock","jobShifts"];
const aprilDateCategoryReview=aprilAuditDates.map(date=>({
  date,
  reviewedCategories:aprilAuditCategoryKeys,
  reviewedCellCount:13,
  reviewState:"first_pass_source_reconciliation_with_open_gaps"
}));

const april2011CategoryAudit={
  scope:{
    month:"2011-04",
    targetPlatform:"North American Nintendo Switch",
    reviewedDates:aprilAuditDates,
    reviewedCategoryKeys:aprilAuditCategoryKeys,
    reviewedDateCategoryCells:260,
    status:"first_pass_reviewed_not_closed",
    coverageLedgerChanged:false,
    aggregateChangeAuthorized:false,
    platformLimit:"English Golden walkthroughs and a Japanese-guidebook-derived calendar are supplementary evidence; no direct North American Switch date-by-date capture is claimed.",
    spoilerBoundary:"Optional evening hangouts, invitations and outings are metadata-only. Do not add scene, dialogue, character-action, narrative or emotional-outcome descriptions."
  },
  dateCategoryReview:aprilDateCategoryReview,
  dateStateAnchors:[
    {dates:["2011-04-11","2011-04-12","2011-04-13","2011-04-14","2011-04-15"],state:"opening_story_restricted",detail:"Opening/story progression; do not present ordinary daily activity candidates."},
    {dates:["2011-04-16","2011-04-17"],state:"story_occupied",detail:"Fixed Social Link/story progression and investigation activity; no ordinary free-time assumption."},
    {dates:["2011-04-18"],state:"first_ordinary_free_time_day",detail:"Yukiko's Castle becomes available; first broad day/evening free-time opportunity, subject to choosing dungeon exploration."},
    {dates:["2011-04-19","2011-04-20","2011-04-21","2011-04-22","2011-04-23","2011-04-24","2011-04-25","2011-04-26","2011-04-27","2011-04-28"],state:"ordinary_or_weather_conditional_free_time",detail:"Slots exist but weather, current dungeon progress, route, rank, job and story choices can change actual candidates."},
    {dates:["2011-04-29"],state:"deadline_and_evening_restricted",detail:"Final Yukiko's Castle rescue deadline; the evening is story-occupied in the reviewed daily-route sources. Preserve optional-event conflict separately."},
    {dates:["2011-04-30"],state:"story_occupied",detail:"School/story progression; do not treat the date as a normal free-time day."}
  ],
  categories:{
    studyActivities:{
      reviewedDates:aprilAuditDates,
      finding:"No positive April special Social Link/group Study event is established in the inspected April walkthrough and per-link optional-event material. This first pass does not convert that into a verified-no-entry classification.",
      distinction:"Ordinary solo studying is not the special Study category.",
      status:"source_scope_reviewed_open"
    },
    eveningHangouts:{
      reviewedDates:aprilAuditDates,
      candidateDates:["2011-04-19","2011-04-20","2011-04-22","2011-04-24","2011-04-25","2011-04-29"],
      canonicalOwner:"data/early-calendar-evening-hangouts.js",
      crosscheckOwner:"data/early-hangout-and-january-outing-date-audit.js",
      discrepancyFollowup:"data/early-hangout-discrepancy-followup.js",
      finding:"TenSquare3's per-link optional-event table supplies the candidate index. The Golden Calendar matrix and date-specific walkthroughs produce both matches and date/slot discrepancies, notably April 20, April 22, April 25 and April 29. The April 29 story/deadline conflict remains unresolved.",
      status:"candidate_index_and_conflicts_preserved_metadata_only"
    },
    phoneInvitations:{
      reviewedDates:aprilAuditDates,
      finding:"April 24 has a Strength-related phone/invitation marker in the date-specific evidence. Keep the call/trigger, receipt, acceptance and separate daytime special-invite event distinct; the existing early calendar and invitation evidence need a dedicated state-chain reconciliation.",
      status:"partial_candidate_open"
    },
    dayOffInvites:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-24"],
      finding:"April 24 Strength Special Social Link Invite is separately indexed. It is not interchangeable with ordinary phone invitations or optional evening hangouts.",
      status:"one_indexed_date_metadata_only"
    },
    invitationTriggers:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-24"],
      finding:"The April 24 Strength invitation trigger/call is a candidate in the daily walkthrough evidence. Exact trigger and receipt states are not fully reconciled in this batch.",
      status:"partial_candidate_open"
    },
    optionalOutings:{
      reviewedDates:aprilAuditDates,
      finding:"No distinct April optional-outing chain is established by the sources inspected for this first pass. This is not a verified absence; retain any newly found invitation/outing state as a separate record.",
      status:"not_closed"
    },
    missables:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-17","2011-04-25","2011-04-29"],
      finding:"Preserve the April 29 Yukiko's Castle deadline; April 25 White Miso is conditional on not having rescued Yukiko; Ginger Pork preparation is conditional on rescue timing. April 17 clothing/equipment acquisition notes need item-level verification before being treated as missables.",
      status:"known_deadline_and_conditional_items_open"
    },
    classroomCooking:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-12","2011-04-14","2011-04-18","2011-04-20","2011-04-23","2011-04-25","2011-04-26","2011-04-30"],
      canonicalOwner:"data/daily-life.js",
      finding:"Use canonical classroom-answer and cooking records; do not duplicate answer payloads in this audit. SAMURAI April and the datebook provide cross-checks. April 25 lunch preparation is conditional on the rescue timing recorded in the canonical activity data.",
      status:"canonical_records_reused_source_crosscheck_incomplete"
    },
    books:{
      reviewedDates:aprilAuditDates,
      acquisitionDates:["2011-04-20"],
      finding:"Yomenaido Bookstore opens April 20 and the datebook records a new-stock update. Exact item acquisition, stock and selected-route purchase are distinct; no purchase should be inferred.",
      status:"dated_stock_anchor_indexed_item_level_followup_needed"
    },
    fusionForecast:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-18","2011-04-19","2011-04-21","2011-04-23","2011-04-24","2011-04-25","2011-04-27","2011-04-28","2011-04-29"],
      finding:"SAMURAI April lists forecast conditions/effects on these dates. Preserve the exact Persona/material/skill/stat condition from the existing forecast owner; this audit does not create duplicate forecast records. The positive-date set still needs a complete cross-check against the Golden Calendar and the deduplicated forecast map.",
      status:"positive_dates_indexed_crosscheck_incomplete"
    },
    walkthroughReferences:{
      reviewedDates:aprilAuditDates,
      sources:["samuraiApril","neoseekerApril","megaten-golden-calendar"],
      finding:"SAMURAI GAMERS provides an April 11–30 date summary. Neoseeker provides daily sections and named day/night candidate arrays in indexed content, but direct page retrieval is unavailable in this pass. The Golden Calendar provides date/weather/availability context but explicitly warns about date and conditional-availability discrepancies.",
      status:"date_references_found_candidate_level_reconciliation_incomplete"
    },
    shopStock:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-18","2011-04-20","2011-04-28"],
      finding:"April 18 Shiroku Store/Pub products and April 20 Yomenaido new stock are dated changes. April 28 Daidara discount availability is a shop-hours/discount note, not a new inventory record. No exhaustive daily ordinary stock snapshot is established.",
      status:"dated_updates_indexed_inventory_open"
    },
    jobShifts:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-23"],
      finding:"Part-time job applications/listings begin April 23. Daycare Assistant is a potential shift route; applying, accepting, meeting conditions, completing shifts and activating Temperance are separate states. At-home jobs are not interchangeable with external shifts.",
      status:"job_board_unlock_indexed_shift_roster_open"
    }
  },
  sourceConflictsAndLimits:[
    "The Japanese-guidebook-derived Golden Calendar explicitly warns that date and availability entries may be inaccurate or conditional.",
    "TenSquare3 Optional Events is XBSX-labelled shared Golden evidence, not direct Switch capture.",
    "Neoseeker April daily sections were available as indexed search content but direct page retrieval failed during this pass.",
    "April 20, April 22, April 25 and April 29 optional evening candidates have matrix/route discrepancies in the existing date audit; do not settle them from selected-route omissions.",
    "April 29 deadline/story restriction and the indexed Yosuke optional evening candidate remain a conflict; early dungeon-clear effects on that optional candidate are not established.",
    "April 24 invitation trigger, phone receipt, special-invite availability and acceptance remain separate states."
  ],
  nextResearch:[
    "Complete the April ordinary Social Link candidate overlay by intersecting weekday/rain rules, the Golden Calendar matrix and date-specific walkthrough candidates without turning the matrix into an exhaustive roster.",
    "Reconcile April 24 invitation trigger/receipt/acceptance/availability states using source-specific claims.",
    "Cross-check April fusion forecasts against the deduplicated canonical forecast owner.",
    "Audit April 18–23 shop/book/job acquisition details and distinguish unlock dates from selected-route completion.",
    "Then continue chronologically into May 1–22; do not claim April closed until the remaining category-level gaps are resolved."
  ],
  provenance:{
    sourceIds:["samuraiApril","neoseekerApril","goldenCalendar","tenSquareOptionalEvents"],
    supplementaryReferences:["https://privespa.org/p4g/story/04180429.html","https://gamewith.jp/persona4/538211"],
    targetPlatform:"North American Nintendo Switch",
    verification:"source-reconciliation-only_no_direct_switch_capture",
    lastChecked:"2026-12-03"
  }
};

if(typeof module!=="undefined") module.exports={april2011CategoryAudit,aprilDateCategoryReview};
