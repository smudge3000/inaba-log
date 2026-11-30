// INABA LOG — per-date calendar completeness audit.
// Reference-only metadata. Never write this data into the player's save.
// An empty/missing source field is NOT evidence that an activity is unavailable.
const calendarCoverageSourceLabels = {
  goldenCalendar: "Megami Tensei Wiki Golden calendar",
  samuraiMay: "SAMURAI GAMERS May walkthrough",
  samuraiJune: "SAMURAI GAMERS June walkthrough",
  neoseekerJune: "Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)",
  samuraiJuly: "SAMURAI GAMERS July walkthrough",
  neoseekerJuly: "Neoseeker July walkthrough",
  zoelJulyVita: "Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only)",
  neoseekerAugust: "Neoseeker August walkthrough",
  neoseekerSeptember: "Neoseeker September walkthrough",
  neoseekerOctober: "Neoseeker October walkthrough",
  neoseekerNovember: "Neoseeker November walkthrough",
  zoel: "Zoel/GameFAQs chronological walkthrough",
  zoelWalkthrough: "Zoel/GameFAQs chronological walkthrough",
  socialActivities: "TenSquare3 Social Activities Breakdown (XBSX guide; one route example)",
  tenSquareDayOffInvites: "TenSquare3 Social Activities Breakdown (XBSX guide; day-off invitation index)",
  goldenCalendarDayOffInvites: "Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Special Invite markers)",
  steamSocialLinkSchedule: "HayateButler Steam Community Complete Social Link Schedule (removed Steam community page; supplementary only)",
  goldenCalendarEveningHangouts: "Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; date-specific evening availability and Shopping District context)",
  tenSquareBooks: "TenSquare3 Books guide",
  tenSquareCostumes: "TenSquare3 Costumes guide",
  keyDates: "Key-date reference",
  gamefaqs: "Zoel/GameFAQs chronological walkthrough",
  gamefaqsItems: "GameFAQs Item List",
  megatenForeverMacho: "Megami Tensei Wiki Forever Macho item page",
  questGuide: "Quest guide",
  gamefaqsActivities: "GameFAQs Activities guide",
  itemsReference: "Items reference",
  tenSquareFusionSwitch: "TenSquare3 Daily Fusion Forecast (GameFAQs Switch listing; guide heading says XBSX)",
  personaEnglishName: "Persona 4 Golden English Persona-name reference",
  switchPortParity: "SlashGear Persona 4 Golden Switch port comparison (broad parity only)",
  rpgSiteAnswers: "RPG Site Persona 4 Golden school and exam answers",
  pushSquareAnswers: "Push Square Persona 4 Golden school and exam answers",
  pcGamerAnswers: "PC Gamer Persona 4 Golden classroom answers",
  gameRivAnswers: "GameRiv Persona 4 Golden classroom answers",
  gamefaqsVitaAnswers: "GameFAQs Persona 4 Golden School Questions guide (Vita)",
  gamefaqsActivitiesVita: "GameFAQs Persona 4 Golden Activities guide (Vita)",
  tenSquare3LunchXbsx: "TenSquare3 GameFAQs boxed-lunch guide (XBSX heading)",
  megatenCooking: "Megami Tensei Wiki Persona 4 Golden Cooking list",
  ludoJuly: "Ludo.guide Persona 4 Golden July walkthrough (community-verified; July 1–16)",
  tenSquareOptionalEventsXbsx: "TenSquare3 Optional Events guide (XBSX heading; shared P4G reference only)",
  steamJulyGuide: "Steam Community Persona 4 Golden achievement walkthrough (community guide)",
  kadfcVita: "KADFC Persona 4 Golden walkthrough (Vita guide)",
  playstationTrophiesPs4: "PlayStationTrophies Persona 4 Golden trophy guide (PS4 reference)",
  gamefaqsSwitchListedVitaGuide: "GameFAQs guide listed under Switch; guide body identifies Vita"
};
function calendarCoverageSourceDisplay(sourceId) {
  return calendarCoverageSourceLabels[sourceId] || sourceId;
}
const calendarCoverageCategoryDefinitions = [
  ["studyActivities","Study opportunities","studyActivities"],
  ["eveningHangouts","Optional evening hangouts","eveningHangouts"],
  ["phoneInvitations","Phone invitations","phoneInvitations"],
  ["dayOffInvites","Special day-off invitations","dayOffInvites"],
  ["invitationTriggers","Invitation conditions","invitationTriggers"],
  ["optionalOutings","Other optional outings","optionalOutings"],
  ["missables","Missable reminders","missables"],
  ["classroomCooking","Classroom and cooking answers","answers"],
  ["books","Books","books"],
  ["fusionForecast","Fusion forecasts","fusionForecast"],
  ["walkthroughReferences","Date-specific walkthrough/source references","sources"],
  ["shopStock","Shop stock and TV shopping","shopStock"],
  ["jobShifts","Part-time job shifts","jobShifts"]
];
const juneShopStockAudit = {
  "2011-06-05": "TV Shopping: choose one bundle — Jingi Fundoshi + 2 Slimming Food (¥11,800), or Inaba Trout + Amber Seema (¥2,980). Shiroku Store adds Ointment (¥1,600), Medical Kit (¥3,400), San-zun Tama (¥850), Dry Ice (¥850), Yashichi (¥850) and Tesla Coil (¥850). Published stock only; no purchase is recorded.",
  "2011-06-06": "The Golden calendar marks a Shiroku Pub product update, but the sources consulted do not itemize a June 6 stock change; retain the date as indexed, with exact stock unresolved.",
  "2011-06-10": "The Golden calendar marks another Shiroku Pub product update, but the sources consulted do not itemize a separate June 10 stock change; do not infer new weapons from the general gem-trade list.",
  "2011-06-11": "Yomenaido Bookstore restock: Forever Macho (¥1,200), 100 Ghost Stories (¥3,400) and Catching Bugs (¥1,800). The Golden-specific item page and TenSquare3 Books confirm Forever Macho on June 11 in P4G; the older GameFAQs Activities table lists June 1, matching original Persona 4. If Okina City is unlocked after the required scooter rides, GameFAQs Activities lists Agent Suit Set (¥19,400) and Tsukesage (¥19,800) for June 11, while TenSquare3 Costumes lists Cleaning Uniform (¥14,800; requires the Hospital Janitor job) on June 11 and moves Agent Set/Tsukesage to June 19. The separate GameFAQs Item List instead dates Cleaning Uniform to June 19 and specifies working as Janitor once; keep both its date and prerequisite differences visible. See the Books audit for the resolved game-version distinction.",
  "2011-06-12": "TV Shopping: choose one bundle — Fire Suppressor + 2 Herbal Pill (¥4,980), or Balm of Life + 4 Curse Paper (¥2,980). The offer is a dated guide entry, not a purchase record.",
  "2011-06-19": "TV Shopping: choose one bundle — Power Belt + 2 Herbal Pill (¥4,980), or Huge Fish + 4 Ice Cube (¥9,800). If Okina City is unlocked, TenSquare3 Costumes lists Agent Set (¥19,400), Tsukesage (¥19,800), Cool Trunks (¥9,800), Summer Trunks (¥9,800), Striped Bikini (¥24,980) and Trim Bikini (¥24,980) for June 19. GameFAQs Activities and the separate GameFAQs Item List instead list Agent Suit Set/Tsukesage on June 11 and Cleaning Uniform (¥14,800; requires the Hospital Janitor job) on June 19; the item list specifies working as Janitor once, while TenSquare3 places Cleaning Uniform on June 11. Keep Agent Set, Tsukesage and Cleaning Uniform dates as source conflicts; the four other June 19 clothing entries are cross-listed. Published stock only; no purchase is recorded.",
  "2011-06-26": "TV Shopping: choose one bundle — Myth-like Sword + 2 Herbal Pill (¥9,800), or 2 Purifying Salt (called Purified Salt in the GameFAQs Activities table) + 2 Segaki Rice. GameFAQs Activities lists the second bundle at ¥3,980 and calls the item Purified Salt; SAMURAI GAMERS lists ¥3,900 and calls it Purifying Salt. The Golden calendar independently confirms TV Shopping on June 26 but does not give the bundle price. Preserve the price/name conflict and check the in-game offer.",
  "2011-06-28": "Yomenaido Bookstore restock: Short on Cash (¥1,500) and Expert Fishing (¥4,800). Cross-listed in the Golden calendar and GameFAQs book references."
};
const juneShopStockSources = {
  "2011-06-05": ["GameFAQs Activities guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"],
  "2011-06-06": ["Megami Tensei Wiki Golden calendar"],
  "2011-06-10": ["Megami Tensei Wiki Golden calendar"],
  "2011-06-11": ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","TenSquare3 Books guide","GameFAQs Activities guide","GameFAQs Item List","TenSquare3 Costumes guide","Megami Tensei Wiki Forever Macho item page","Megami Tensei Wiki Golden calendar"],
  "2011-06-12": ["GameFAQs Activities guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"],
   "2011-06-19": ["GameFAQs Activities guide","GameFAQs Item List","TenSquare3 Costumes guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"],
  "2011-06-26": ["GameFAQs Activities guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"],
  "2011-06-28": ["GameFAQs Activities guide","TenSquare3 Books guide","Megami Tensei Wiki Golden calendar"]
};
const juneBookDateAudit = {
  "2011-06-01": {
    detail: "English Made Easy (¥3,200) and Easy Origami (¥3,000) are both listed as June 1 bookstore stock by GameFAQs Activities and TenSquare3 Books. The older GameFAQs Activities table also lists Forever Macho on June 1, but the Golden-specific Megami Tensei Wiki item page distinguishes original Persona 4 (June 1) from Persona 4 Golden (June 11); do not add Forever Macho to June 1 Golden stock.",
    sources: ["GameFAQs Activities guide","TenSquare3 Books guide","Megami Tensei Wiki Forever Macho item page"]
  },
  "2011-06-11": {
    detail: "The three listed Golden bookstore books are Forever Macho (¥1,200), 100 Ghost Stories (¥3,400) and Catching Bugs (¥1,800). The Golden-specific Megami Tensei Wiki item page confirms Forever Macho starts June 11 in P4G; its June 1 date applies to original Persona 4. Neoseeker and TenSquare3 Books also list June 11. The Golden date is cross-checked, not in-game observed.",
    sources: ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","TenSquare3 Books guide","Megami Tensei Wiki Forever Macho item page","Megami Tensei Wiki Golden calendar","GameFAQs Activities guide"]
  }
};

// July school/cooking answer audit. Cooking dates are the evening preparation dates,
// not the following school-day lunch dates. Source status is reference research, not Switch
// in-game observation. Broad port-parity reviews do not test each answer individually.
const julyStudyActivitiesAudit = {
  "2011-07-11": {status:"source_cross_checked",detail:"Neoseeker and the community-verified Ludo July walkthrough both record studying with the group during the fixed daytime story event. It does not create an extra free-time appointment. These are independent English Golden walkthrough references, not direct North American Switch observations.",sources:["neoseekerJuly","ludoJuly"]},
  "2011-07-12": {status:"source_cross_checked",detail:"Neoseeker lists after-school study with Yosuke, Chie or Yukiko. TenSquare3's XBSX per-Social-Link tables independently index July 12 Study entries under Yosuke, Chie and Yukiko. Ludo records a separate at-home evening study; do not conflate the two. Multiple Golden guide references support a study opportunity, but this is not direct Switch in-game verification.",sources:["neoseekerJuly","tenSquareOptionalEventsXbsx","ludoJuly"]},
  "2011-07-13": {status:"source_cross_checked",detail:"Neoseeker and the community-verified Ludo July walkthrough independently list study with Kanji. Ludo also describes a separate at-home evening study. These are English Golden guide references, not direct North American Switch observations.",sources:["neoseekerJuly","ludoJuly"]},
  "2011-07-14": {status:"source_cross_checked",detail:"Neoseeker lists study with Yukiko, and TenSquare3's optional-events table independently indexes a July 14 Yukiko Study event. TenSquare3 identifies its guide as XBSX, so this is a cross-check across Golden guide references, not direct Switch in-game verification.",sources:["neoseekerJuly","tenSquareOptionalEventsXbsx"]},
  "2011-07-15": {status:"source_cross_checked",detail:"Neoseeker and the community-verified Ludo July walkthrough list study with Rise and specify that it increases Knowledge without relationship points. These are guide cross-checks, not direct North American Switch observations. Both also distinguish the separate room-entry invitation for the July 17 study event.",sources:["neoseekerJuly","ludoJuly"]},
  "2011-07-16": {status:"source_conflict",detail:"Neoseeker lists Yosuke, Chie, Rise and Kanji as candidates. TenSquare3’s XBSX per-Social-Link tables list July 16 Study entries under Yosuke (Magician), Kanji (Emperor) and Chie (Chariot), but not Rise; the Vita-only Zoel/GameFAQs walkthrough also lists Yosuke, Chie and Kanji without Rise. Preserve this candidate-list disagreement: both corroborating references are platform-limited and neither establishes North American Switch availability or proves Rise is unavailable there.",sources:["neoseekerJuly","zoelJulyVita","tenSquareOptionalEventsXbsx"]},
  "2011-07-17": {status:"conditional_entry",detail:"Neoseeker and the Steam community achievement walkthrough record the conditional group study and the “I'm allergic to math” choice for the Poly-land book. SAMURAI GAMERS independently lists the July 17 holiday event, Kou's invitation and the Poly-land reward. Availability is conditional on accepting the July 15 phone invitation; it is not a separate free-time appointment. Source support is cross-checked, but the date-specific audit state remains conditional. These are general Golden references, not Switch-specific in-game observations.",sources:["neoseekerJuly","samuraiJuly","steamJulyGuide"]}
};

const julyEveningHangoutsAudit = {
  "2011-07-03": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, club-route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-04": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The Strength identity depends on club choice; the displayed name follows the selected club route. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-05": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-13": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-15": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The Sun identity depends on club choice; the displayed name follows the selected club route. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-17": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-24": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-25": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]}
};

const julyDayOffInvitesAudit = {
  "2011-07-03": {status:"source_conflict",detail:"Neoseeker's July walkthrough places the Ayane/Yumi and Daisuke day-off event on Sunday, July 3; the Golden calendar independently marks a July 3 Special Social Link Invite for Strength and Sun (+10 each, with the Sun bonus tied to Ayane). TenSquare3's Day Off Invites index lists Ayane and Daisuke as 07/02 Sunday, but July 2, 2011 was Saturday. Preserve this date/weekday discrepancy rather than silently rewriting the source; July 3 remains the event date supported by Neoseeker and the Golden calendar. The July 2 Sun phone trigger is a separate record. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","tenSquareDayOffInvites","goldenCalendarDayOffInvites"]},
  "2011-07-17": {status:"conditional_entry",detail:"Neoseeker and TenSquare3 both describe the July 17 group event involving Kou/Daisuke, Chie and Yukiko; the Golden calendar marks Strength, Priestess and Chariot special-invite bonuses on July 17. This is the same group-study event recorded in studyActivities, not a second appointment. It requires accepting the July 15 invitation. Published references disagree on the Strength-rank condition across club variants, so retain the event as conditional and do not add a universal rank gate. These are cross-checked Golden guide references, not direct North American Switch observations.",sources:["neoseekerJuly","tenSquareDayOffInvites","goldenCalendarDayOffInvites","samuraiJuly"]}
};

const julyPhoneInvitationsAudit = {
  "2011-07-02": {status:"source_conflict",detail:"Zoel's chronological Persona 4 Golden Vita walkthrough places the Sun-Arcana activity on July 3 and labels it available by a 'Phone Call from Yesterday', supporting July 2 as the invitation trigger; Neoseeker's July walkthrough also supports the prior-day call. The Golden calendar's Japanese guidebook-derived availability matrix places a Phone1 marker on July 3 under a different Arcana column, and its legend defines Phone1 as a call marker. TenSquare3's XBSX optional-events tables list multiple July 3 Phone Call entries under different Social Link sections: one entry is conditional on accepting the Sun invite and awards CP for that Arcana; another has no listed condition and awards CP for a different link. Neither entry is explicitly identified as the previous-day invitation call or a separate follow-up. Keep this as a separately indexed, ambiguously related call entry; it does not establish that the original invitation trigger moves to July 3. Keep the existing July 2 trigger and July 3 accepted activity, while preserving the matrix alignment conflict. No direct North American Switch observation is claimed.",sources:["zoelJulyVita","neoseekerJuly","goldenCalendar","tenSquareOptionalEventsXbsx"]},
  "2011-07-15": {status:"source_conflict",detail:"The room-entry call is consistently placed on July 15 for the conditional July 17 event, but published eligibility notes do not reconcile into one Strength-rank threshold. Zoel's older Vita walkthrough gives a narrow rank window; TenSquare3's XBSX optional-events tables list different conditions for the Football and Basketball club variants (below Rank 10 for one, below Rank 4 or above Rank 7 for the other); KADFC's Vita walkthrough and the PS4 trophy guide describe the Basketball restriction around ranks 5–6 without establishing the same rule for Soccer. A maxed link is also reported as ineligible. Preserve route-specific disagreement, keep the call on July 15 and the accepted activity on July 17, and do not encode a universal prerequisite. These are supplementary Golden references, not direct North American Switch observations.",sources:["neoseekerJuly","zoelJulyVita","tenSquareOptionalEventsXbsx","kadfcVita","playstationTrophiesPs4"]}
};
const julyInvitationTriggersAudit = {
  "2011-07-02": {status:"source_conflict",detail:"This trigger note concerns the July 2 Sun-Arcana invitation only. Zoel's P4G Vita walkthrough describes the July 3 activity as following a phone call from the previous day; the Golden calendar's July 3 Phone1 marker appears under a different Arcana column, and TenSquare3's XBSX optional-events tables list multiple July 3 Phone Call entries under different Social Link sections: one is conditional on accepting the Sun invite and awards CP for that Arcana; another has no listed condition and awards CP for a different link. Neither entry is explicitly identified as the previous-day invitation call or a separate follow-up. Retain July 2 as the trigger and July 3 as the activity date; do not repurpose the day-off index's separate July 2 weekday/date mismatch as phone evidence. The Golden-calendar alignment remains unresolved.",sources:["zoelJulyVita","neoseekerJuly","goldenCalendar","tenSquareOptionalEventsXbsx"]},
  "2011-07-15": {status:"source_conflict",detail:"The July 15 room-entry check is the trigger condition for the July 17 invitation, not the July 17 event itself. Guides disagree about Strength-rank eligibility across the Football/Soccer and Basketball variants. Keep the trigger on July 15, leave the rank gate unresolved, and do not turn the July 17 study/day-off event into a second appointment.",sources:["neoseekerJuly","zoelJulyVita","tenSquareOptionalEventsXbsx","kadfcVita","playstationTrophiesPs4"]}
};

const julyClassroomCookingAudit = {
  "2011-07-04": {status:"source_cross_checked",detail:"Classroom answer: Pascal (choice 1). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only, not direct testing of this question on Switch.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-06": {status:"source_cross_checked",detail:"Cooking preparation date: Daigaku-imo; choose Deep fry them (choice 2). This prepares lunch for July 7. SAMURAI GAMERS, the GameFAQs Activities guide (Vita), TenSquare3 (XBSX heading) and the Golden Cooking list agree. No Switch-specific in-game observation is claimed.",sources:["samuraiJuly","gamefaqsActivitiesVita","tenSquare3LunchXbsx","megatenCooking"]},
  "2011-07-07": {status:"source_cross_checked",detail:"Classroom answer: The U.S. Declaration of Independence (choice 3). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only, not direct testing of this question on Switch.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-12": {status:"source_cross_checked",detail:"Cooking preparation date: Pudding; choose Vanilla extract (choice 3). This prepares lunch for July 13. SAMURAI GAMERS, the GameFAQs Activities guide (Vita), TenSquare3 (XBSX heading) and the Golden Cooking list agree. No Switch-specific in-game observation is claimed.",sources:["samuraiJuly","gamefaqsActivitiesVita","tenSquare3LunchXbsx","megatenCooking"]},
  "2011-07-13": {status:"source_cross_checked",detail:"Classroom answer: Sphenopalatine ganglioneuralgia (choice 3). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree on this wording. GameRiv uses the variant 'Sphenopalatine ganglion neuralgia'; retain the more consistently listed in-game answer wording. The GameFAQs guide body identifies itself as VITA; Switch port reviews are broad parity evidence only.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gameRivAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-14": {status:"source_cross_checked",detail:"Two records are indexed on this date. Classroom: Kuukai (choice 1). Cooking preparation: Fried Chicken; choose Potato starch (choice 3), preparing lunch for July 15. RPG Site, Push Square, PC Gamer, SAMURAI GAMERS, GameFAQs Activities and the Golden Cooking list support the respective answers. The GameFAQs school/Activities guides identify themselves as VITA; TenSquare3's boxed-lunch guide says XBSX. Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly","gamefaqsActivitiesVita","tenSquare3LunchXbsx","megatenCooking"]},
  "2011-07-15": {status:"source_cross_checked",detail:"Classroom answer: The equator (choice 1). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only, not direct testing of this question on Switch.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-16": {status:"source_cross_checked",detail:"Classroom answer: He has no mustache (choice 1). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only, not direct testing of this question on Switch.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-19": {status:"source_cross_checked",detail:"Final exam answers: Cheerfulness in a group (question 1, choice 3) and Balance Beam (question 2, choice 1). RPG Site, Push Square, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-20": {status:"source_cross_checked",detail:"Final exam answers: first/top option for Kobo's kanji mistake (question 1) and Meiji (question 2, choice 2). SAMURAI GAMERS transcribes the top choice as 応; RPG Site and GameFAQs identify it only by position. Keep 'First option (top)' in the answer data until the glyph is independently confirmed for the North American Switch version. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-21": {status:"source_cross_checked",detail:"Final exam answers: King of Hearts (question 1, choice 3) and Pascal (question 2, choice 1). RPG Site, Push Square, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-22": {status:"source_cross_checked",detail:"Final exam answers: Pis Pis River (question 1, choice 3) and The U.S. Declaration of Independence (question 2, choice 3). RPG Site, Push Square, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","samuraiJuly"]}
};
const julyClassroomCookingVerifiedNoEntryDates = [
  "2011-07-01","2011-07-02","2011-07-03","2011-07-05","2011-07-08","2011-07-09","2011-07-10","2011-07-11","2011-07-17","2011-07-18","2011-07-23","2011-07-24","2011-07-25","2011-07-26","2011-07-27","2011-07-28","2011-07-29","2011-07-30","2011-07-31"
];
const julyClassroomCookingNoEntrySources = ["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","gamefaqsActivitiesVita","samuraiJuly"];

const julyFusionForecastAudit = {
  "2011-07-01": {status:"indexed_unverified",detail:"SAMURAI GAMERS lists a July 1 stats-increase forecast. The Golden calendar also lists it but is derived from a Japanese guidebook and is supplementary only; TenSquare3 does not list July 1. No second North American/English P4G source in this batch independently confirms this date, so retain indexed/unverified pending stronger Switch/NA evidence.",sources:["samuraiJuly","goldenCalendar"]},
  "2011-07-04": {status:"source_cross_checked",detail:"Random skill-change forecast is cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3's P4G fusion-forecast table.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-05": {status:"source_cross_checked",detail:"Fusing an Emperor-Arcana Persona adds a Support skill. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-08": {status:"source_cross_checked",detail:"No special material is required; the forecast increases stats. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-09": {status:"source_cross_checked",detail:"No special material is required; the forecast increases stats. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-12": {status:"source_cross_checked",detail:"Use Unicorn as a fusion material; the forecast increases stats and adds a Fire skill. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-14": {status:"source_cross_checked",detail:"No special material is required; a random skill changes. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-15": {status:"source_cross_checked",detail:"No special material is required; a random skill changes. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-16": {status:"source_cross_checked",detail:"No special material is required; the forecast increases stats. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-18": {status:"source_conflict",detail:"The Golden calendar and TenSquare3 list Flauros as the fusion condition and Power Charge as the added skill. SAMURAI GAMERS lists the same Persona condition but calls the skill 'Charge'. Keep the North American English wording Power Charge while preserving the source terminology disagreement; do not claim the in-game forecast was personally observed.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-24": {status:"source_cross_checked",detail:"Use Pyro Jack as a fusion material to add an Ice skill. The Golden calendar and TenSquare3 use the North American English name Pyro Jack; SAMURAI GAMERS calls the same Persona Jack-o'-Lantern. The English/Japanese-name reference confirms Pyro Jack is the English name for ジャックランタン, so this is a naming alias rather than a different fusion condition.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch","personaEnglishName"]},
  "2011-07-26": {status:"source_cross_checked",detail:"No special material is required; the forecast increases stats. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-29": {status:"source_cross_checked",detail:"Use a Sun-Arcana Persona as a fusion material to add Growth 2. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-30": {status:"source_cross_checked",detail:"No special material is required; a random skill changes. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]}
};

function calendarCoverageJuneJobShiftRecord(date, record) {
  const weekday = record?.weekday || "";
  const weather = Array.isArray(record?.weather) ? record.weather : [];
  const rainyAfternoon = /(rain|thunder)/i.test(String(weather[1] || ""));
  const candidates = ["Potential job shift: Shiroku Pub Dishwasher (daily evenings; requires Understanding Rank 2; Friday/Saturday/Sunday include a pay bonus)."];
  if (["Monday","Friday","Saturday"].includes(weekday) && !rainyAfternoon) candidates.push("Potential job shift: Daycare Assistant (Monday/Friday/Saturday afternoons in good weather).");
  if (["Wednesday","Thursday","Friday"].includes(weekday)) candidates.push("Potential job shift: Hospital Janitor (Wednesday/Thursday/Friday evenings; requires Diligence Rank 3 / Strong).");
  if (["Tuesday","Thursday","Saturday"].includes(weekday)) candidates.push("Potential job shift: Tutoring (Tuesday/Thursday/Saturday evenings; requires Understanding Rank 5 / Saintly).");
  const detail = "Weekly timetable candidates: " + candidates.join(" ") + " Daily worktable options are Envelope Folder (daily), Translator (daily; Knowledge Rank 2) and Crane Folder (daily; Diligence Rank 2). Actual availability depends on accepting each job, meeting its stat gate, and having a free time slot; fixed story events can block a listed shift. These are reference candidates, not confirmed shifts in the user's save.";
  return {value:candidates,detail,sources:["Megami Tensei Wiki Part-Time Jobs","GameFAQs Activities guide"]};
}
const mayJobShiftAudit = {
  "2011-05-23": {status:"save_dependent",detail:"Potential Daycare Assistant afternoon shift (Monday) and daily home worktable jobs. The afternoon forecast is Cloudy after morning Rain, so the no-rain daycare condition is not fully resolved for this date. Actual availability depends on the job having been accepted, the weather gate and a free daytime slot; Eri's link requires two completed shifts.",sources:["RPG Site Part-Time Jobs","Megami Tensei Wiki Part-Time Jobs","Steam Community Social Links guide"]},
  "2011-05-24": {status:"save_dependent",detail:"No external Daycare/Hospital/Tutor/Pub shift is on this Tuesday before the May 25 night-job posting. Daily home worktable jobs remain possible: Envelope Constructor, Translator (Knowledge 2) and Origami Crane Folder (Diligence 2). Actual work depends on prior application, stat gates and a free slot.",sources:["Megami Tensei Wiki Part-Time Jobs","RPG Site Part-Time Jobs"]},
  "2011-05-25": {status:"source_conflict",detail:"New night jobs post today. Potential Pub Dishwasher and Hospital Janitor shifts are both on their first eligible night; Tutor can be applied for but Wednesday is not a Tutor shift day. Pub Dishwasher's Understanding gate conflicts (Understanding Rank 2 in Megami Tensei Wiki, Reliable/Rank 3 in Neoseeker, none stated by RPG Site); salary also differs. Hospital Janitor requires Diligence 3. A job posting/application is not proof of acceptance or a completed shift. Daily home worktable jobs remain separate.",sources:["Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked)","RPG Site Part-Time Jobs","Megami Tensei Wiki Part-Time Jobs","Megami Tensei Wiki Golden calendar"]},
  "2011-05-26": {status:"save_dependent",detail:"Potential Pub Dishwasher, Hospital Janitor and Tutor night shifts (Thursday). Hospital Janitor requires Diligence 3; Tutor requires Understanding 5. If a night-only job was accepted, Neoseeker and the GameFAQs Nintendo Switch walkthrough say to speak with Dojima today for permission to leave at night while he is home; this is a separate interaction, not a shift. The Hospital Janitor's second-shift Devil-link activation depends on whether a first shift was completed May 25. Rain-related restrictions on job shifts versus Social Link meetings are not fully reconciled.",sources:["Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked)","GameFAQs RagingTasmanian Nintendo Switch walkthrough","RPG Site Part-Time Jobs","Megami Tensei Wiki Part-Time Jobs","Megami Tensei Wiki Golden calendar","Steam Community Social Links guide"]},
  "2011-05-27": {status:"save_dependent",detail:"Potential Daycare Assistant (Friday afternoon), Hospital Janitor (Friday night) and Pub Dishwasher (any night) shifts. Daycare's afternoon forecast is Cloudy after morning Rain; the exact effect of earlier rain on the later shift is not established. Hospital requires Diligence 3. Pub Dishwasher's stat gate remains disputed. Actual shifts depend on acceptance and free slots.",sources:["RPG Site Part-Time Jobs","Megami Tensei Wiki Part-Time Jobs","Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked)"]},
  "2011-05-28": {status:"save_dependent",detail:"Potential Daycare Assistant (Saturday afternoon), Tutor (Saturday night) and Pub Dishwasher (any night) shifts. May 28 has morning Rain and afternoon Clear; whether earlier rain blocks the later shift is not established. Tutor requires Understanding 5; Pub Dishwasher's stat gate remains disputed. Eri's link and job shifts remain separate; the Temperance link requires two completed daycare shifts.",sources:["RPG Site Part-Time Jobs","Megami Tensei Wiki Part-Time Jobs","Steam Community Social Links guide"]},
  "2011-05-29": {status:"save_dependent",detail:"Pub Dishwasher is the only newly posted external job with a Sunday-night shift. Daily home worktable jobs remain possible. No Hospital Janitor, Tutor or Daycare shift is on the published weekday schedule. Pub acceptance and its disputed Understanding gate remain save/source dependent.",sources:["RPG Site Part-Time Jobs","Megami Tensei Wiki Part-Time Jobs"]},
  "2011-05-30": {status:"save_dependent",detail:"Potential Daycare Assistant (Monday afternoon) and Pub Dishwasher (any night) shifts, plus daily home worktable jobs. Daycare is not marked rainy in the afternoon. Actual work depends on accepted-job state and available time.",sources:["RPG Site Part-Time Jobs","Megami Tensei Wiki Part-Time Jobs"]},
  "2011-05-31": {status:"save_dependent",detail:"Potential Tutor (Tuesday night) and Pub Dishwasher (any night) shifts, plus daily home worktable jobs. Tutor requires Understanding 5; Pub Dishwasher's stat gate remains disputed. No Daycare or Hospital Janitor shift is on the published weekday schedule.",sources:["RPG Site Part-Time Jobs","Megami Tensei Wiki Part-Time Jobs"]}
};
function calendarCoverageMayJobShiftRecord(date, record) {
  const audit = mayJobShiftAudit[date];
  return audit ? {value:record?.jobShifts || null, detail:audit.detail, sources:audit.sources} : null;
}
function calendarCoverageDatebookRecord(date) {
  if (typeof mayCalendarData !== "undefined" && mayCalendarData[date]) return mayCalendarData[date];
  if (typeof juneCalendarData !== "undefined" && juneCalendarData[date]) return juneCalendarData[date];
  if (typeof julyCalendarData !== "undefined" && julyCalendarData[date]) return julyCalendarData[date];
  if (typeof augustCalendarData !== "undefined" && augustCalendarData[date]) return augustCalendarData[date];
  if (typeof septemberCalendarData !== "undefined" && septemberCalendarData[date]) return septemberCalendarData[date];
  if (typeof octoberCalendarData !== "undefined" && octoberCalendarData[date]) return octoberCalendarData[date];
  if (typeof novemberCalendarData !== "undefined" && novemberCalendarData[date]) return novemberCalendarData[date];
  return null;
}
function calendarCoverageHasContent(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "string") return value.trim().length > 0;
  return value !== null && value !== undefined && value !== false;
}
function calendarCoverageStatusForEntry(value, date, categoryKey) {
  if (categoryKey === "phoneInvitations" && (date === "2011-06-11" || date === "2011-06-12")) return "source_conflict";
  if (categoryKey === "invitationTriggers" && date === "2011-06-11") return "source_conflict";
  const text = Array.isArray(value) ? value.flat(Infinity).join(" ") : String(value || "");
  if (/source conflict|guide disagreement|alternate candidate|differs across|disagree/i.test(text)) return "source_conflict";
  if (/save-dependent|depends on your save|prior phone|accepted invitation|job shift|current dungeon|rank requirement|route condition|if the .* invitation|requires .* rank/i.test(text)) return "save_dependent";
  if (/conditional|candidate|not guaranteed|may arrive|if .*accepted|prerequisite/i.test(text)) return "conditional_entry";
  return "indexed_unverified";
}
function calendarCoverageForDate(date) {
  const record = calendarCoverageDatebookRecord(date);
  const month = date.slice(5,7);
  const sources = record?.verification?.sources || [];
  const dateNote = record?.verification?.dateNotes?.[date] || {};
  const sourceConflict = (dateNote.labels || []).some(x => /disagreement|alternate/i.test(x));
  const answers = typeof answerRows === "function" ? answerRows(date) : [];
  const datedBooks = typeof books !== "undefined" && Array.isArray(books) ? books.filter(x => x[0] === date) : [];
  const rows = [];
  const push = (key,label,value,detail,sourceLabels=[]) => {
    let status = calendarCoverageHasContent(value) ? calendarCoverageStatusForEntry(value,date,key) : "not_researched";
    if (key === "phoneInvitations" && (date === "2011-06-11" || date === "2011-06-12")) status = "source_conflict";
    if (key === "jobShifts" && month === "05" && mayJobShiftAudit[date]) status = mayJobShiftAudit[date].status;
    if (key === "dayOffInvites" && month === "06" && !calendarCoverageHasContent(value)) status = "verified_no_entry";
    if (key === "studyActivities" && month === "06" && !calendarCoverageHasContent(value)) status = "verified_no_entry";
    if (key === "jobShifts" && month === "06" && !calendarCoverageHasContent(value)) status = "verified_no_entry";
    if (key === "studyActivities" && month === "07" && julyStudyActivitiesAudit[date]) status = julyStudyActivitiesAudit[date].status;
    if (key === "eveningHangouts" && month === "07" && julyEveningHangoutsAudit[date]) status = julyEveningHangoutsAudit[date].status;
    if (key === "phoneInvitations" && month === "07" && julyPhoneInvitationsAudit[date]) status = julyPhoneInvitationsAudit[date].status;
    if (key === "invitationTriggers" && month === "07" && julyInvitationTriggersAudit[date]) status = julyInvitationTriggersAudit[date].status;
    if (key === "dayOffInvites" && month === "07" && julyDayOffInvitesAudit[date]) status = julyDayOffInvitesAudit[date].status;
    if (key === "classroomCooking" && answers.length) status = "indexed_unverified";
    if (key === "classroomCooking" && month === "06" && ["2011-06-08","2011-06-12","2011-06-13","2011-06-15","2011-06-20","2011-06-27","2011-06-29","2011-06-30"].includes(date)) status = "source_cross_checked";
    if (key === "classroomCooking" && month === "07" && answers.length && julyClassroomCookingAudit[date]?.status === "source_cross_checked") status = "source_cross_checked";
    if (key === "classroomCooking" && month === "07" && !answers.length && julyClassroomCookingVerifiedNoEntryDates.includes(date)) status = "verified_no_entry";
    if (key === "books" && datedBooks.length) status = "indexed_unverified";
    if (key === "books" && month === "06" && ["2011-06-01","2011-06-11"].includes(date)) status = "source_cross_checked";
    if (key === "books" && month === "06" && date === "2011-06-28") status = "source_cross_checked";
    if (key === "shopStock" && month === "06" && juneShopStockAudit[date]) status = "indexed_unverified";
    if (key === "shopStock" && month === "06" && ["2011-06-11","2011-06-19"].includes(date)) status = "source_conflict";
    if (key === "shopStock" && month === "06" && ["2011-06-05","2011-06-12","2011-06-28"].includes(date)) status = "source_cross_checked";
    if (key === "shopStock" && month === "06" && date === "2011-06-26") status = "source_conflict";
    if (key === "walkthroughReferences" && sources.length) status = sourceConflict ? "source_conflict" : "indexed_unverified";
    if (key === "fusionForecast" && month === "06" && calendarCoverageHasContent(value)) status = "indexed_unverified";
    if (key === "fusionForecast" && month === "06" && [2,3,4,7,9,10,12,13,14,21,24,28,30].some(day => date === "2011-06-"+String(day).padStart(2,"0"))) {
      status = "source_cross_checked";
      sourceLabels = ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
    }
    if (key === "fusionForecast" && date === "2011-06-27") {
      status = "source_conflict";
      sourceLabels = ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
    }
    rows.push({key,label,status,detail:detail || (status === "not_researched" ? "Not researched or not indexed for this date. No absence is implied." : "An entry exists in the current index; independent category-level verification is still required."),sources:sourceLabels});
  };
  for (const [key,label,field] of calendarCoverageCategoryDefinitions) {
    let value = record ? record[field] : null;
    let detail = "";
    let sourceLabels = [];
    if (key === "phoneInvitations" && month === "07" && julyPhoneInvitationsAudit[date]) {
      detail = julyPhoneInvitationsAudit[date].detail;
      sourceLabels = julyPhoneInvitationsAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "invitationTriggers" && month === "07" && julyInvitationTriggersAudit[date]) {
      detail = julyInvitationTriggersAudit[date].detail;
      sourceLabels = julyInvitationTriggersAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "dayOffInvites" && month === "07" && julyDayOffInvitesAudit[date]) {
      detail = julyDayOffInvitesAudit[date].detail;
      sourceLabels = julyDayOffInvitesAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "eveningHangouts" && month === "07" && julyEveningHangoutsAudit[date]) {
      detail = julyEveningHangoutsAudit[date].detail;
      sourceLabels = julyEveningHangoutsAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "studyActivities" && month === "07" && julyStudyActivitiesAudit[date]) {
      detail = julyStudyActivitiesAudit[date].detail;
      sourceLabels = julyStudyActivitiesAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "classroomCooking") {
      value = answers;
      detail = answers.length ? "A date-specific classroom or cooking answer is indexed; verify wording, time period and source agreement." : "";
      if (date === "2011-06-12") detail = "The cooking method is listed by both June guides; the English wording varies slightly (mash/smash while hot). Treat the in-game lunch prompt as final.";
      if (date === "2011-06-29") detail = "The cooking method is listed by both June guides; wording varies slightly around cutting the opening and checking for juice. Treat the in-game lunch prompt as final.";
      if (month === "07" && julyClassroomCookingAudit[date]) {
        detail = julyClassroomCookingAudit[date].detail;
        sourceLabels = julyClassroomCookingAudit[date].sources.map(calendarCoverageSourceDisplay);
      } else if (month === "07" && julyClassroomCookingVerifiedNoEntryDates.includes(date)) {
        detail = date === "2011-07-23"
          ? "July 23 is the fifth/final exam day, but the consulted Golden exam references list no selectable test question for this date. Post-exam dialogue options are a separate story/dialogue category, not classroom or cooking answer records. This is a source-scoped absence for this answer category only."
          : "No classroom question, exam question or boxed-lunch preparation is listed for this date in the complete RPG Site and Push Square school/exam answer indexes, the GameFAQs School Questions and Activities guides, or the SAMURAI GAMERS July day-by-day summary. This is a source-scoped absence for this answer category only; it does not mean no other activity occurs.";
        sourceLabels = julyClassroomCookingNoEntrySources.map(calendarCoverageSourceDisplay);
      } else {
        sourceLabels = month === "06" ? ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"] : [];
      }
    } else if (key === "books") {
      if (month === "06" && juneBookDateAudit[date]) {
        value = juneBookDateAudit[date].detail;
        detail = juneBookDateAudit[date].detail;
        sourceLabels = juneBookDateAudit[date].sources;
      } else {
        value = datedBooks;
        detail = datedBooks.length ? "A dated book entry exists; verify first availability, stock, price and acquisition route." : "";
        sourceLabels = datedBooks.length && month === "06" ? ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","Megami Tensei Wiki Golden calendar"] : [];
      }
    } else if (key === "walkthroughReferences") {
      value = sources.length || record?.availabilitySource;
      detail = value ? (record?.availabilityNotes || dateNote.note || "A monthly/datebook source reference is attached; daily candidate lists remain route-specific.") : "";
      sourceLabels = sources.map(calendarCoverageSourceDisplay);
    } else if (key === "shopStock") {
      value = month === "06" ? juneShopStockAudit[date] : null;
      detail = juneShopStockAudit[date] || "";
      sourceLabels = juneShopStockSources[date] || [];
    } else if (key === "jobShifts") {
      const shiftRecord = month === "06" ? calendarCoverageJuneJobShiftRecord(date, record) : month === "05" ? calendarCoverageMayJobShiftRecord(date, record) : null;
      value = shiftRecord ? shiftRecord.value : null;
      detail = shiftRecord ? shiftRecord.detail : "Exact shift dates, accepted-job prerequisites and completion state are not yet indexed for this month. Do not infer a shift from a job posting or a Social Link candidate.";
      sourceLabels = shiftRecord ? shiftRecord.sources : [];
    } else if (key === "fusionForecast" && date === "2011-06-27") {
      detail = "Source conflict: the Golden calendar lists a Jester-Arcana fusion condition, while SAMURAI GAMERS lists a Hunger-Arcana fusion condition. The current datebook retains the Golden-calendar wording as a candidate; verify the in-game forecast before relying on it.";
      sourceLabels = ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
    } else {
      detail = calendarCoverageHasContent(value) ? "" : "Not researched or not indexed for this date. Empty arrays are not verified absences.";
      if (key === "studyActivities" && month === "06" && !calendarCoverageHasContent(value)) {
        detail = "No separate Study marker appears in the June availability matrix, and no dated study/group-study opportunity is listed in the June walkthrough summaries reviewed. This is a source-scoped absence; ordinary at-home studying and other activities are separate.";
        sourceLabels = ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
      } else if (key === "dayOffInvites" && month === "06" && !calendarCoverageHasContent(value)) {
        detail = "No Special Social Link Invite/day-off invitation is listed in the June event schedule or reviewed invitation index. The Golden calendar matrix's 'Special' marker is Jester-only: Adachi's day/night availability changes with his Social Link rank, and his hangouts are daytime. It is not a Special Invite/day-off invitation. The June 12 regular invitation is a separate category. This is a source-scoped absence, not a guarantee about every possible save route.";
        sourceLabels = ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar","TenSquare3 Social Activities Breakdown"];
      } else if (key === "eveningHangouts" && calendarCoverageHasContent(value) && month === "06") {
        sourceLabels = ["TenSquare3 Social Activities Breakdown"];
      } else if (["phoneInvitations","invitationTriggers","optionalOutings"].includes(key) && month === "06" && (calendarCoverageHasContent(value) || date === "2011-06-12")) {
        sourceLabels = ["Zoel/GameFAQs chronological walkthrough","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","Megami Tensei Wiki Golden calendar"];
      } else if (key === "missables" && calendarCoverageHasContent(value) && month === "06") {
        detail = Array.isArray(value) ? value.join(" ") : String(value);
        sourceLabels = date === "2011-06-11" || date === "2011-06-12" ? ["Zoel/GameFAQs chronological walkthrough","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","Megami Tensei Wiki Golden calendar"] : ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
      } else {
        sourceLabels = calendarCoverageHasContent(value) && month === "06" ? sources.map(calendarCoverageSourceDisplay) : [];
      }
    }
    push(key,label,value,detail,sourceLabels);
  }
  if (month === "07" && julyFusionForecastAudit[date]) {
    const row = rows.find(x => x.key === "fusionForecast");
    const audit = julyFusionForecastAudit[date];
    row.status = audit.status;
    row.detail = audit.detail;
    row.sources = audit.sources.map(calendarCoverageSourceDisplay);
  }
  if (date === "2011-06-11") {
    const row = rows.find(x => x.key === "phoneInvitations");
    row.detail = "Source conflict: the existing index places the call on June 11, while the Golden calendar matrix marks Phone 1 on June 12. Preserve both claims; call timing and invitation availability are not settled.";
    row.sources = ["Existing datebook","Zoel/GameFAQs chronological walkthrough","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","Megami Tensei Wiki Golden calendar"];
  }
  if (date === "2011-06-11") {
    const row = rows.find(x => x.key === "invitationTriggers");
    row.status = "source_conflict";
    row.detail = "Source conflict: Zoel's chronological walkthrough places the phone trigger on June 11, while the Golden calendar matrix marks Phone 1 on June 12. Accepting the call is the condition for the June 12 outing; do not merge the trigger and outing dates.";
    row.sources = ["Zoel/GameFAQs chronological walkthrough","Megami Tensei Wiki Golden calendar"];
  }
  if (date === "2011-06-12") {
    const row = rows.find(x => x.key === "phoneInvitations");
    row.detail = "Source conflict: the Golden calendar matrix marks Phone 1 on June 12, while the existing datebook records the call on June 11. The June 12 outing is separately conditional on accepting the prior call.";
    row.sources = ["Existing datebook","Zoel/GameFAQs chronological walkthrough","Megami Tensei Wiki Golden calendar"];
  }
  if (date === "2011-06-12") {
    const row = rows.find(x => x.key === "invitationTriggers");
    row.status = "save_dependent";
    row.detail = "The indexed outing depends on accepting the invitation. Exact call timing remains disputed; do not show it as guaranteed.";
    row.sources = ["Existing datebook","Zoel/GameFAQs chronological walkthrough","Megami Tensei Wiki Golden calendar"];
  }
  return {date,month,weekday:record?.weekday || "",categories:rows,sourceNote:dateNote.note || record?.availabilityNotes || "",monthSources:month === "06" ? sources.map(calendarCoverageSourceDisplay) : sources};
}
function calendarCoverageAllDates() {
  const dates = [];
  for (let month=5;month<=11;month++) {
    const year=2011,days=new Date(Date.UTC(year,month,0)).getUTCDate();
    const first=month===5?23:1,last=month===11?30:days;
    for(let day=first;day<=last;day++) dates.push("2011-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0"));
  }
  return dates;
}
function calendarCoverageAuditSummary() {
  const dates=calendarCoverageAllDates(),audits=dates.map(calendarCoverageForDate),summary={dateCount:dates.length,categoryCount:calendarCoverageCategoryDefinitions.length,byCategory:{},byStatus:{}};
  for(const [key,label] of calendarCoverageCategoryDefinitions) {
    const counts={not_researched:0,indexed_unverified:0,verified_no_entry:0,conditional_entry:0,source_conflict:0,save_dependent:0,source_cross_checked:0};
    audits.forEach(audit=>{const row=audit.categories.find(x=>x.key===key);if(row)counts[row.status]=(counts[row.status]||0)+1;});
    summary.byCategory[key]={label,...counts};
    Object.entries(counts).forEach(([status,count])=>summary.byStatus[status]=(summary.byStatus[status]||0)+count);
  }
  return summary;
}
