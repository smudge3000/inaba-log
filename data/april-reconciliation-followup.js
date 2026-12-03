// INABA LOG — April 2011 candidate, invitation, forecast and acquisition reconciliation.
// Research-only supplement to april-13-category-research-audit.js and early-calendar-research.js.
// Does not duplicate canonical answer, forecast, shop, book, job or player-save data.
// Optional hangouts/invitations remain metadata-only: no scene, dialogue or narrative content.

const aprilOrdinarySocialLinkCandidateOverlay = [
  {date:"2011-04-18",weekday:"Monday",weather:["Clear","Clear","Clear"],state:"first_ordinary_free_time_day",walkthroughDayCandidates:["Chie","Marie"],walkthroughNightCandidates:[],calendarMatrix:{Chariot:"unlocked_today",Aeon:"Day"},interpretation:"Neoseeker's selected route enters Yukiko's Castle and therefore does not provide an exhaustive candidate roster. The datebook and Golden Calendar support Chie/Chariot and Marie/Aeon as daytime candidates; Marie requires the Velvet Room introduction conditions."},
  {date:"2011-04-19",weekday:"Tuesday",weather:["Clear","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Kou_or_Daisuke"],walkthroughNightCandidates:["Yosuke"],calendarMatrix:{Magician:"Night",Strength:"unlocked_today"},interpretation:"The selected route joins one Strength club route during the day and lists Yosuke at night. Kou and Daisuke are mutually exclusive club routes; the matrix supports the separate Yosuke night slot."},
  {date:"2011-04-20",weekday:"Wednesday",weather:["Cloudy","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Yosuke","Marie"],walkthroughNightCandidates:["Chie"],calendarMatrix:{Magician:"Day",Justice:"Night",Aeon:"Day",Chariot:"not_listed"},interpretation:"The selected walkthrough lists Chie at night although the guidebook-derived matrix does not mark Chariot at Night. Preserve the mismatch; the matrix is not an exhaustive roster."},
  {date:"2011-04-21",weekday:"Thursday",weather:["Rain","Cloudy","Cloudy"],state:"ordinary_free_time_weather_changes_by_period",walkthroughDayCandidates:["Kou_or_Daisuke","Marie"],walkthroughNightCandidates:[],calendarMatrix:{Hanged:"Day"},interpretation:"Morning rain changes to cloudy afternoon/evening. The date-specific walkthrough names the selected Strength route and Marie as daytime candidates. Do not apply a blanket all-day rain restriction to the later clear periods."},
  {date:"2011-04-22",weekday:"Friday",weather:["Clear","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Yosuke","Marie"],walkthroughNightCandidates:[],calendarMatrix:{Magician:"Day"},interpretation:"The selected walkthrough places Yosuke in the daytime candidate pool and spends the evening reading. This is not proof of no optional Yosuke evening candidate; retain the separate per-link candidate and discrepancy record."},
  {date:"2011-04-23",weekday:"Saturday",weather:["Cloudy","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Yosuke","Kou_or_Daisuke","Eri_if_daycare_shift"],walkthroughNightCandidates:[],calendarMatrix:{Magician:"Varies",Hanged:"Day",Aeon:"Day"},interpretation:"Eri is conditional on accepting and completing a Daycare Assistant shift. Applying for the job alone does not complete a shift or activate Temperance."},
  {date:"2011-04-24",weekday:"Sunday",weather:["Clear","Clear","Clear"],state:"ordinary_free_time_invitation_day",walkthroughDayCandidates:["Yosuke","Kou_or_Daisuke_if_invitation_accepted"],walkthroughNightCandidates:["Chie"],calendarMatrix:{Magician:"Day",Chariot:"Night",Strength:"Phone1",Aeon:"Day"},interpretation:"The Strength daytime candidate is conditional on taking the phone invitation. The phone marker and the separate Special Social Link Invite event must be represented as stages of the invitation chain, not as proof of completed acceptance."},
  {date:"2011-04-25",weekday:"Monday",weather:["Cloudy","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Yosuke","Eri_if_second_daycare_shift","Yumi_or_Ayane"],walkthroughNightCandidates:["Kou_or_Daisuke"],calendarMatrix:{Magician:"Varies",Strength:"Night",Temperance:"Day_if_second_daycare_shift",Sun:"Day"},interpretation:"Strength at Night is present in the matrix and matches the selected walkthrough's night candidate. Sun route is determined by the Music/Drama club choice; Eri depends on the second successful daycare shift."},
  {date:"2011-04-26",weekday:"Tuesday",weather:["Cloudy","Cloudy","Rain"],state:"ordinary_free_time_evening_weather_restricted",walkthroughDayCandidates:["Chie","Kou_or_Daisuke","Yumi_or_Ayane"],walkthroughNightCandidates:[],calendarMatrix:{Chariot:"Varies",Strength:"Day",Sun:"Day",Aeon:"Day"},interpretation:"Afternoon is cloudy; evening rain restricts most outdoor Social Links. Preserve the daytime candidates and do not infer that the evening roster is empty for every possible route."},
  {date:"2011-04-27",weekday:"Wednesday",weather:["Rain","Rain","Rain"],state:"ordinary_free_time_rainy_day",walkthroughDayCandidates:["Marie"],walkthroughNightCandidates:[],calendarMatrix:{},interpretation:"The selected route lists Marie as a daytime candidate despite all-day rain. Treat this as a date-specific indoor/Velvet Room candidate, not a general rain exception for other links."},
  {date:"2011-04-28",weekday:"Thursday",weather:["Rain","Rain","Rain"],state:"ordinary_free_time_rainy_day",walkthroughDayCandidates:["Yumi_or_Ayane"],walkthroughNightCandidates:[],calendarMatrix:{Sun:"Day"},interpretation:"The Sun route remains a daytime candidate on this rainy day and is supported by the matrix. The selected walkthrough reports no night meetings; that route omission is not a universal no-entry."},
  {date:"2011-04-29",weekday:"Friday",weather:["Rain","Rain","Rain"],state:"rescue_deadline_evening_story_restricted",walkthroughDayCandidates:[],walkthroughNightCandidates:[],calendarMatrix:{},interpretation:"The selected walkthrough and calendar describe the final Yukiko's Castle deadline and story-restricted evening. The separate Yosuke per-link optional evening candidate remains unresolved; do not treat the route roster as proof of universal impossibility."}
];

const april24StrengthInvitationStageReconciliation = {
  date:"2011-04-24",
  route:"Strength; Kou/Basketball and Daisuke/Football are alternative club routes",
  trigger:{
    status:"supported_candidate",
    detail:"The Golden Calendar marks Strength Phone1 on April 24. Neoseeker's date entry identifies Kou as the caller. TenSquare3 separately lists an April 24 Kou Phone Call with a route/rank condition.",
    sources:["goldenCalendar","neoseekerApril","tenSquareOptionalEvents"]
  },
  receipt:{
    status:"source_supported_condition_not_fully_switch_verified",
    detail:"The call is listed for Kou when Below Rank 4 or Above Rank 7 in TenSquare3's XBSX-labelled shared Golden reference. Neoseeker's walkthrough says the call is received but does not state that rank gate. Preserve the source-specific condition rather than applying it as a confirmed Switch rule.",
    sources:["neoseekerApril","tenSquareOptionalEvents"]
  },
  acceptance:{
    status:"selected_route_acceptance_documented",
    detail:"Neoseeker's selected route accepts Kou's invitation. Its date roster marks the Strength daytime meeting as available only if the call is taken. The Golden Calendar legend says a Phone1 recipient who refuses cannot do Social Link activity with that character that day.",
    sources:["neoseekerApril","goldenCalendar"]
  },
  availability:{
    status:"conditional_daytime_strength_candidate_supported",
    detail:"The accepted invitation opens the April 24 daytime Strength candidate in the selected walkthrough. The Golden Calendar separately labels a Special Social Link Invite for Strength worth +10 base points. Keep the invitation's phone trigger, receipt, acceptance and resulting daytime availability as distinct states; do not count them as four separate events.",
    sources:["neoseekerApril","goldenCalendar","tenSquareOptionalEvents"]
  },
  routeSpecificFollowup:{
    status:"indexed_condition_requires_careful_interpretation",
    detail:"TenSquare3's Daisuke/Football table also lists an April 24 Phone Call conditioned on accepting Kou's invite, while Kou/Basketball has its own April 24 Phone Call row with a rank condition. This table-level distinction is preserved, but the source does not justify inventing an additional caller, a second invitation, or a universal sequence.",
    sources:["tenSquareOptionalEvents"]
  },
  boundary:"The April 25 Strength evening-hangout candidate is a separate optional-event record and is not the April 24 daytime invitation."
};

const aprilFusionForecastCrossCheck = {
  canonicalOwner:"data/early-calendar-research.js",
  canonicalPositiveDates:["2011-04-18","2011-04-19","2011-04-21","2011-04-23","2011-04-24","2011-04-25","2011-04-27","2011-04-28","2011-04-29"],
  result:"all_nine_positive_dates_and_golden_specific_effects_cross_checked",
  comparisons:[
    {date:"2011-04-18",condition:"None",effect:"Bonus stats",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-19",condition:"Use a Magician-Arcana Persona as a fusion material",effect:"Learn Zio",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-21",condition:"Fuse Archangel",effect:"Bonus stats and learn Agi",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-23",condition:"Use Ghoul and Orobas as fusion materials",effect:"Learn Rakunda",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"],platformConflict:"The Vita-labelled GameFAQs Activities guide phrases this as Ghoul or Orobas. Retain the Golden-specific both-material condition; do not silently merge the platform-specific wording."},
    {date:"2011-04-24",condition:"None",effect:"Skill change",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-25",condition:"Use Orobas and Cu Sith as fusion materials",effect:"Bonus stats and learn Media",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"],platformConflict:"The Vita-labelled GameFAQs Activities guide phrases this as Cu Sith or Orobas. Retain the Golden-specific both-material condition."},
    {date:"2011-04-27",condition:"None",effect:"Bonus stats",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-28",condition:"Fuse Berith",effect:"Learn Mabufu",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-29",condition:"None",effect:"Bonus stats",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]}
  ],
  noDuplicateCreated:true,
  platformNote:"TenSquare3 is XBSX-labelled shared Golden evidence; the Golden Calendar is Japanese-guidebook-derived and explicitly warns about date discrepancies/conditional availability. Neither is direct North American Switch capture.",
  sources:["goldenCalendar","tenSquareFusionForecast","samuraiApril","gamefaqsActivitiesVita"]
};

const april18to23AcquisitionAndJobReconciliation = {
  shops:[
    {date:"2011-04-18",owner:"Shiroku Store",finding:"Golden-specific stock table lists Revival Bead, Stimulant, Goho-M, Vanish Ball, Firecracker, Ice Cube, Pinwheel and Ball Lightning as April 18 availability. Availability is not evidence of a purchase.",sources:["megatenShirokuGolden","gamefaqsActivitiesVita"]},
    {date:"2011-04-18",owner:"Shiroku Pub exchange",finding:"Golden-specific exchange list marks Spring Boots, Inline Skates, Loose Socks, Foot-Maces, Steel Slippers and Red-Leaf Gusoku as available from April 18. These are jewel-exchange options, not automatic acquisitions.",sources:["megatenShirokuGolden"]},
    {date:"2011-04-20",owner:"Yomenaido Bookstore",finding:"Golden-specific stock list adds Expert Study Methods, Beginner Fishing and The Lovely Man. The selected Neoseeker route buys all three, but that purchase is a route action, not a universal acquisition.",sources:["megatenYomenaidoGolden","neoseekerApril"]},
    {date:"2011-04-28",owner:"Daidara Metalworks",finding:"Neoseeker identifies discounted equipment shopping on this rainy date. This is a weather-based price opportunity, not a dated new-inventory unlock; equipment availability still depends on materials sold to Daidara.",sources:["neoseekerApril","goldenCalendar"]}
  ],
  jobs:[
    {date:"2011-04-23",owner:"Town Bulletin Board and home work table",finding:"Job listings unlock. Envelope Constructor, Translator and Origami Crane Folder are at-home activities; Translator and Origami have their own stat gates. Applying/accepting a listing is separate from completing a shift.",sources:["neoseekerApril","questCompendiumJobs","gamefaqsActivitiesVita"]},
    {date:"2011-04-23",owner:"Assistant Daycare Caretaker",finding:"The job can be accepted and worked on Saturday April 23 because the day is cloudy and the published schedule is Monday/Friday/Saturday in good weather. The selected Neoseeker route accepts and completes a shift on April 23; that is route evidence, not a guaranteed player action.",sources:["neoseekerApril","questCompendiumJobs","gamefaqsActivitiesVita"]},
    {date:"2011-04-25",owner:"Temperance activation",finding:"A second successful daycare shift is required before the Temperance Social Link starts. The Golden Calendar marks Eri as a conditional daytime candidate on April 25; this depends on the first shift having actually been completed on April 23 and the second shift being available/completed.",sources:["goldenCalendar","neoseekerApril","gamefaqsActivitiesVita"]}
  ],
  platformConflict:"The Vita-labelled GameFAQs Activities guide lists Pub Dishwashing from April 23, while Golden-specific job references place Shiroku Pub Dishwasher from May 25. Do not import the Vita date into the North American Switch Golden schedule; preserve it as a platform/source conflict.",
  sources:["goldenCalendar","neoseekerApril","questCompendiumJobs","gamefaqsActivitiesVita","megatenShirokuGolden","megatenYomenaidoGolden"]
};

const aprilOptionalEveningDiscrepancyResolution = [
  {date:"2011-04-20",character:"Chie",finding:"candidate_retained_matrix_discrepancy",detail:"TenSquare3 indexes Chie Sequence A; Neoseeker lists Chie in the selected night candidate pool; the Golden Calendar matrix does not list Chariot at Night. The selected daily roster supports a regular night meeting, not independent proof of the exact optional event."},
  {date:"2011-04-22",character:"Yosuke",finding:"candidate_retained_free_evening_supported",detail:"TenSquare3 indexes Yosuke Sequence A. The Golden Calendar marks Magician Day and Neoseeker's selected route meets Yosuke during the day then reads at night. Privespa and GameWith independently list a free evening, so the slot is not universally blocked; the exact optional event remains unverified."},
  {date:"2011-04-25",characters:["Daisuke","Kou"],finding:"evening_slot_supported_correct_prior_matrix_classification",detail:"The Golden Calendar's April 25 matrix row marks Strength Night; Neoseeker lists Kou/Daisuke as night candidates; TenSquare3 indexes Daisuke and Kou Sequence A candidates. Correct the prior date-audit classification from matrix_discrepancy to matrix_match. Kou's rank gate and the mutually exclusive club routes remain separate; slot support is not proof of the exact optional event."},
  {date:"2011-04-29",character:"Yosuke",finding:"unresolved_deadline_story_slot_conflict",detail:"TenSquare3 indexes Yosuke Sequence A, while the Golden Calendar, Neoseeker and other daily schedules place the evening in deadline/story context. Whether clearing the dungeon early changes this candidate is not established. Retain the candidate and conflict without declaring it impossible or confirmed."}
];

const aprilReconciliationFollowup = {
  scope:"April 18–29 candidate and acquisition reconciliation; April 11–17 and April 30 story dates remain as documented in the first-pass audit.",
  targetPlatform:"North American Nintendo Switch",
  status:"partial_followup_complete_april_not_closed",
  overlay:aprilOrdinarySocialLinkCandidateOverlay,
  invitation:april24StrengthInvitationStageReconciliation,
  forecasts:aprilFusionForecastCrossCheck,
  acquisitions:april18to23AcquisitionAndJobReconciliation,
  optionalEvenings:aprilOptionalEveningDiscrepancyResolution,
  remainingGaps:[
    "The ordinary candidate overlay is a source comparison, not a complete or guaranteed roster; direct North American Switch date-by-date capture remains unavailable.",
    "April 24 route-specific call details remain partially ambiguous between the per-link optional-event table and the calendar Phone1/Special Invite markers.",
    "April 29 early-dungeon-clear effect on the indexed Yosuke optional evening candidate remains unresolved.",
    "April special Study, optional-outing and full missable-category evidence remains open; absence from selected walkthroughs is not proof of absence.",
    "April 17 item-level missable notes and the full Shiroku Pub exchange requirements still need any remaining source cross-check before month closure."
  ],
  sources:["goldenCalendar","neoseekerApril","samuraiApril","tenSquareOptionalEvents","tenSquareFusionForecast","gamefaqsActivitiesVita","megatenShirokuGolden","megatenYomenaidoGolden","questCompendiumJobs"],
  lastChecked:"2026-12-03"
};

if(typeof module!=="undefined") module.exports={
  aprilOrdinarySocialLinkCandidateOverlay,
  april24StrengthInvitationStageReconciliation,
  aprilFusionForecastCrossCheck,
  april18to23AcquisitionAndJobReconciliation,
  aprilOptionalEveningDiscrepancyResolution,
  aprilReconciliationFollowup
};
