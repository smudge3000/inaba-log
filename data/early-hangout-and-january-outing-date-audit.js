// INABA LOG — early-calendar hangout date reconciliation and January outing evidence.
// Research-only. This file is not loaded by the application and does not alter player saves.
// Candidate dates come from TenSquare3's per-link Optional Events table.
// The Golden Calendar availability matrix is a separate, Japanese-guidebook-derived source;
// its own page warns that dates/availability may be inaccurate or conditional.
// A matrix mismatch is a source discrepancy, not proof that the candidate is impossible.

const earlyCalendarEveningHangoutDateAudit = [
  {
    date:"2011-04-19", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[{character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}],
    walkthroughContext:{source:"samuraiApril",summary:"Strength club can be joined after school; the monthly summary does not document an optional evening hangout.",daytime:"Strength club",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The per-link optional-event index lists Yosuke for an evening hangout. The independent Golden Calendar matrix lists Magician at Night on April 19, supporting the time-slot candidate. This does not independently verify the optional scene, sequence or trigger."
  },
  {
    date:"2011-04-20", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[{character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}],
    walkthroughContext:{source:"samuraiApril",summary:"Classroom answer awards Magician points; no optional evening hangout is named.",daytime:"Classroom answer / Magician points",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3 lists a Chie optional evening hangout candidate, but the Golden Calendar's separate availability matrix does not list Chariot at Night. Preserve this as a source discrepancy; the calendar page warns its guidebook-derived dates and availability may be wrong or conditional."
  },
  {
    date:"2011-04-22", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[{character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"}],
    walkthroughContext:{source:"samuraiApril",summary:"The selected monthly summary lists no specific evening activity.",daytime:"No specific named activity in the monthly summary.",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3 lists a Yosuke evening candidate, while the Golden Calendar matrix labels Magician Day rather than Night. This is a source discrepancy, not a verified no-entry."
  },
  {
    date:"2011-04-24", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[{character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}],
    walkthroughContext:{source:"samuraiApril",summary:"The selected monthly summary lists a fusion forecast, not an optional evening hangout.",daytime:"No specific named Social Link event in the monthly summary.",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Chie"],
    detail:"The per-link candidate, consolidated Social Activities Breakdown and Golden Calendar's Chariot Night availability agree on the date/character/time-slot. The two TenSquare3 sections are same-guide evidence; the calendar supports the slot, not the exact optional-scene sequence or invitation chain."
  },
  {
    date:"2011-04-25", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[
      {character:"Daisuke",arcana:"Strength",sequence:"A",route:"Football",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"},
      {character:"Kou",arcana:"Strength",sequence:"A",route:"Basketball",requiresPreviousEvent:false,rankCondition:"Below Rank 4, or Above Rank 6",calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}
    ],
    walkthroughContext:{source:"samuraiApril",summary:"The selected monthly route lists the Culture/Sun club and lunch preparation, not an optional Strength evening hangout.",daytime:"Culture club / Sun Social Link",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Daisuke"],
    detail:"TenSquare3's per-link table and consolidated breakdown include Daisuke, while the Golden Calendar matrix does not list Strength at Night. The source discrepancy remains unresolved; the two Strength routes and Kou's rank gate stay separate."
  },
  {
    date:"2011-04-29", status:"indexed_unverified", dateAuditStatus:"story_slot_discrepancy",
    candidates:[{character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"story_occupied_or_not_listed"}],
    walkthroughContext:{source:"samuraiApril",summary:"Yukiko's Castle deadline; the calendar records the evening as a restricted/story-context slot.",daytime:"Dungeon deadline day",evening:"Story/deadline context; ordinary free-time assumptions are unsafe."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3's per-link table lists Yosuke on April 29, but the Golden Calendar shows a restricted story/deadline evening context and no Magician Night entry. Keep this as an unresolved source discrepancy; do not assume the optional hangout can override the story restriction."
  },
  {
    date:"2011-05-01", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[{character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}],
    walkthroughContext:{source:"samuraiMay",summary:"Quest 3 and forecast details; no Chie optional evening hangout named.",daytime:"Quest 3 / free-time context",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The per-link table lists Chie, but the Golden Calendar matrix does not list Chariot at Night. This is a discrepancy between sources, not a conclusive no-entry."
  },
  {
    date:"2011-05-02", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[
      {character:"Daisuke",arcana:"Strength",sequence:"A",route:"Football",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"},
      {character:"Kou",arcana:"Strength",sequence:"A",route:"Basketball",requiresPreviousEvent:false,rankCondition:"Below Rank 4, or Above Rank 6",calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Quest and forecast context; no optional Strength evening hangout named.",daytime:"Quest 4–6 / free-time context",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The per-link table lists both Strength routes, but the Golden Calendar matrix does not list Strength at Night. Preserve both route candidates and the discrepancy; do not convert the matrix omission into a universal no-entry."
  },
  {
    date:"2011-05-03", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[{character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}],
    walkthroughContext:{source:"samuraiMay",summary:"Justice Social Link event is listed in the selected daytime route.",daytime:"Justice Social Link",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The Golden Calendar matrix lists Magician at Night, supporting the per-link Yosuke evening-slot candidate. The daily walkthrough describes a separate daytime Social Link event and does not establish the optional evening scene."
  },
  {
    date:"2011-05-04", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[{character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}],
    walkthroughContext:{source:"samuraiMay",summary:"Fox/Hermit unlock event is listed; the calendar also marks a special invite for other links.",daytime:"Fox/Hermit unlock context",evening:"No Chariot optional evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Chie"],
    detail:"The per-link table and consolidated breakdown both list Chie, but the Golden Calendar matrix does not list Chariot at Night. The special invite in the calendar is a separate event and must not be mistaken for this optional hangout."
  },
  {
    date:"2011-05-20", status:"indexed_unverified", dateAuditStatus:"mixed_matrix_evidence",
    candidates:[
      {character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yosuke",arcana:"Magician",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yukiko",arcana:"Priestess",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Ayane",arcana:"Sun",sequence:"A",route:"Music",requiresPreviousEvent:false,calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"},
      {character:"Yumi",arcana:"Sun",sequence:"A",route:"Drama",requiresPreviousEvent:false,relationshipCondition:"Below Rank 4, or Rank 10 (Romance)",calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"The selected monthly summary records a forecast, not a full evening candidate roster.",daytime:"No named hangout in the summary.",evening:"No optional hangout roster in the summary."},
    consolidatedBreakdownMatches:[],
    detail:"The calendar matrix supports Yosuke and Yukiko at Night but lists the Sun route at Day rather than Night. Retain the Music/Drama variants and mark the date as mixed evidence; the source matrix does not establish which optional event was actually available."
  },
  {
    date:"2011-05-23", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[
      {character:"Daisuke",arcana:"Strength",sequence:"A",route:"Football",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"},
      {character:"Kou",arcana:"Strength",sequence:"A",route:"Basketball",requiresPreviousEvent:false,rankCondition:"Below Rank 4, or Above Rank 6",calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Quest 18: Book Exchange is listed; no Strength optional evening hangout is named.",daytime:"Quest 18 availability",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Daisuke"],
    detail:"TenSquare3 lists the Football/Basketball Strength candidate and the consolidated index names Daisuke, but the Golden Calendar matrix does not list Strength at Night. Preserve as a source discrepancy, not a verified no-entry."
  },
  {
    date:"2011-05-24", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[
      {character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yosuke",arcana:"Magician",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Ai",arcana:"Moon",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Lunch preparation and forecast are listed; the daily summary does not enumerate evening hangouts.",daytime:"Boxed lunch preparation / free-time context",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The Golden Calendar matrix lists Magician and Moon at Night, supporting the time-slot candidates for Yosuke and Ai. The optional-event sequences remain source-indexed and unverified."
  },
  {
    date:"2011-05-25", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[
      {character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Chie",arcana:"Chariot",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Sayoko/Devil Social Link is listed in the selected daytime route; no optional Chie evening event is named.",daytime:"Sayoko/Devil Social Link",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Chie"],
    detail:"The per-link table, same-guide consolidated breakdown and Golden Calendar Chariot Night entry agree on the date/character/time-slot. This does not prove that both sequences were available or that an invitation was received."
  },
  {
    date:"2011-05-27", status:"indexed_unverified", dateAuditStatus:"mixed_matrix_evidence",
    candidates:[
      {character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yosuke",arcana:"Magician",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yukiko",arcana:"Priestess",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yukiko",arcana:"Priestess",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Ayane",arcana:"Sun",sequence:"A",route:"Music",requiresPreviousEvent:false,calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"},
      {character:"Yumi",arcana:"Sun",sequence:"A",route:"Drama",requiresPreviousEvent:false,relationshipCondition:"Below Rank 4, or Rank 10 (Romance)",calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"The selected monthly summary gives no specific optional evening hangout roster.",daytime:"No named activity in the monthly summary.",evening:"No optional hangout roster in the summary."},
    consolidatedBreakdownMatches:["Ayane"],
    detail:"The calendar matrix supports Yosuke and Yukiko at Night but lists the Sun route at Day. The consolidated breakdown names Ayane, yet both Sun routes remain separate and the selected-route list is not exhaustive. Preserve mixed evidence."
  },
  {
    date:"2011-05-29", status:"indexed_unverified", dateAuditStatus:"conditional_matrix_match",
    candidates:[
      {character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Varies",matrixInterpretation:"conditional_availability"},
      {character:"Chie",arcana:"Chariot",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Varies",matrixInterpretation:"conditional_availability"},
      {character:"Yukiko",arcana:"Priestess",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yukiko",arcana:"Priestess",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"A holiday invitation choice involving Kou is listed; this is a separate day-off invitation, not an evening hangout.",daytime:"Holiday / Kou invitation choice",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Yukiko"],
    detail:"The calendar matrix lists Yukiko at Night and Chariot as Varies. Keep Yukiko supported at the time-slot level and Chie conditional; do not confuse the separate Kou day-off invitation with either evening event."
  },
  {
    date:"2011-05-30", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[
      {character:"Daisuke",arcana:"Strength",sequence:"A",route:"Football",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"},
      {character:"Kou",arcana:"Strength",sequence:"A",route:"Basketball",requiresPreviousEvent:false,rankCondition:"Below Rank 4, or Above Rank 6",calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"The selected monthly summary lists no optional Strength evening hangout.",daytime:"No named Social Link event in the summary.",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3 lists both Strength routes, but the Golden Calendar matrix does not list Strength at Night. Retain the discrepancy and both route gates; do not invent a negative finding."
  },
  {
    date:"2011-05-31", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[
      {character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yosuke",arcana:"Magician",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Ai",arcana:"Moon",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Forecast and lunch preparation are listed; the daily summary does not enumerate evening hangouts.",daytime:"No named Social Link event in the summary.",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Ai"],
    detail:"The Golden Calendar matrix lists Magician and Moon at Night, supporting Yosuke and Ai at the time-slot level. The consolidated breakdown independently names Ai within the same TenSquare3 guide; the optional sequences remain unverified."
  }
];

const januaryOutingInvitationEvidenceAudit = [
  {
    date:"2012-01-14", type:"scooter_ride", sourceTerm:"Bike Ride", character:"Yukiko",
    status:"source_cross_checked", dateEvidence:"independent_switch_walkthrough",
    consolidatedSource:"tenSquareSocialActivities", independentSource:"ragingTasmanianSwitch",
    switchWalkthroughStatement:"Yukiko is available for a scooter ride today.",
    invitationTrigger:"not_established", invitationReceipt:"not_established", acceptanceAction:"not_established", acceptedOuting:"not_established",
    detail:"TenSquare3's consolidated list calls this a Yukiko Bike Ride. A Nintendo Switch-labelled GameFAQs walkthrough independently lists Yukiko as available for a scooter ride on January 14. This cross-checks the outing date/availability, not an invitation trigger, received message, acceptance action or completed ride."
  },
  {
    date:"2012-01-21", type:"scooter_ride", sourceTerm:"Bike Ride", character:"Yukiko",
    status:"source_cross_checked", dateEvidence:"independent_switch_walkthrough",
    consolidatedSource:"tenSquareSocialActivities", independentSource:"ragingTasmanianSwitch",
    switchWalkthroughStatement:"Yukiko is available for a scooter ride today.",
    invitationTrigger:"not_established", invitationReceipt:"not_established", acceptanceAction:"not_established", acceptedOuting:"not_established",
    detail:"TenSquare3's consolidated list and the Nintendo Switch-labelled walkthrough both identify a Yukiko ride on January 21. The walkthrough confirms availability, not that the player received or accepted an invitation or completed the ride."
  },
  {
    date:"2012-01-30", type:"movie", sourceTerm:"Movies", character:"Naoto", title:"Obatar",
    status:"indexed_unverified", dateEvidence:"same_guide_daily_route_and_index",
    consolidatedSource:"tenSquareSocialActivities", independentSource:"tenSquareMoviesAndDollsXbsx", dailyRouteSource:"tenSquareJanuaryXbsx",
    dailyRouteStatement:"The detailed TenSquare3 January walkthrough explicitly says to watch Obatar with Naoto at 30 Frame on January 30.",
    switchWalkthroughStatement:"The reviewed Switch walkthrough lists a Kanji scooter-ride candidate and study opportunity on January 30; it does not list a Naoto movie outing in its selected route.",
    invitationTrigger:"not_established", invitationReceipt:"not_established", acceptanceAction:"not_established", acceptedOuting:"selected_route_walkthrough_action",
    detail:"The consolidated Social Activities Breakdown and the detailed TenSquare3 January walkthrough both place the Naoto / Obatar movie outing on January 30; the detailed route explicitly performs the movie outing. The Movies & Dolls section identifies Obatar as the January film. The Switch walkthrough's selected route lists other daytime choices, but that omission is not proof of unavailability. The selected route confirms the outing action, not how the invitation was triggered, received or accepted."
  },
  {
    date:"2012-01-31", type:"scooter_ride", sourceTerm:"Bike Ride", character:"Rise",
    status:"source_cross_checked", dateEvidence:"independent_switch_walkthrough_and_daily_route_option",
    consolidatedSource:"tenSquareSocialActivities", independentSource:"ragingTasmanianSwitch", dailyRouteSource:"tenSquareJanuaryXbsx",
    switchWalkthroughStatement:"Rise is available for a scooter ride today.",
    dailyRouteStatement:"The detailed TenSquare3 January route offers taking Rise to the Hot Springs as one of two daytime options on January 31.",
    invitationTrigger:"not_established", invitationReceipt:"not_established", acceptanceAction:"not_established", acceptedOuting:"not_established",
    detail:"TenSquare3's consolidated list calls this a Rise Bike Ride. The Nintendo Switch-labelled walkthrough independently lists Rise as available for a scooter ride on January 31, and the detailed TenSquare3 route presents the Rise Hot Springs activity as an option. The route gives an alternative activity, so it does not prove the player accepted or completed the ride. Invitation receipt and acceptance remain unestablished."
  }
];

const earlyHangoutAndJanuaryOutingAuditMeta = {
  dateCount:earlyCalendarEveningHangoutDateAudit.length,
  candidateRecordCount:earlyCalendarEveningHangoutDateAudit.reduce((n,row)=>n+row.candidates.length,0),
  matrixMatches:earlyCalendarEveningHangoutDateAudit.filter(row=>row.dateAuditStatus==="matrix_match").length,
  conditionalMatrixMatches:earlyCalendarEveningHangoutDateAudit.filter(row=>row.dateAuditStatus==="conditional_matrix_match").length,
  mixedMatrixEvidence:earlyCalendarEveningHangoutDateAudit.filter(row=>row.dateAuditStatus==="mixed_matrix_evidence").length,
  matrixDiscrepancies:earlyCalendarEveningHangoutDateAudit.filter(row=>["matrix_discrepancy","story_slot_discrepancy"].includes(row.dateAuditStatus)).length,
  januaryOutingCount:januaryOutingInvitationEvidenceAudit.length,
  januaryIndependentlyCrossChecked:januaryOutingInvitationEvidenceAudit.filter(row=>row.dateEvidence==="independent_switch_walkthrough").length,
  invitationChainsEstablished:0,
  aggregateStatusChanged:false,
  integration:"research_only"
};

if(typeof module!=="undefined") module.exports={
  earlyCalendarEveningHangoutDateAudit,
  januaryOutingInvitationEvidenceAudit,
  earlyHangoutAndJanuaryOutingAuditMeta
};
