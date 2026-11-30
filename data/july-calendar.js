// INABA LOG — July 2011 day/night calendar index for Persona 4 Golden.
// Date-specific events are original summaries. Day/night candidates are walkthrough-listed Arcana opportunities, not guaranteed appearances.
// Story-sensitive detail remains behind the app's existing seven-day spoiler boundary.
const julyCalendarSources={goldenCalendar:"megaten-golden-calendar",samuraiJuly:"samurai-gamers-july",socialActivities:"tensquare3-social-activities",neoseekerJuly:"neoseeker-july-daily-meetings",gamefaqs:"zoel-gamefaqs-daily-guide",questReference:"existing-quest-journal"};
const julyWeatherTriplets={"2011-07-01":["Rain","Rain","Rain"],"2011-07-02":["Cloudy","Cloudy","Cloudy"],"2011-07-03":["Cloudy","Cloudy","Cloudy"],"2011-07-04":["Clear","Clear","Clear"],"2011-07-05":["Cloudy","Cloudy","Cloudy"],"2011-07-06":["Cloudy","Cloudy","Cloudy"],"2011-07-07":["Cloudy","Cloudy","Cloudy"],"2011-07-08":["Rain","Rain","Rain"],"2011-07-09":["Rain","Rain","Rain"],"2011-07-10":["Cloudy","Clear","Clear"],"2011-07-11":["Cloudy","Cloudy","Cloudy"],"2011-07-12":["Rain","Rain/Thunder","Cloudy"],"2011-07-13":["Rain","Cloudy","Cloudy"],"2011-07-14":["Clear","Clear","Clear"],"2011-07-15":["Clear","Clear","Clear"],"2011-07-16":["Rain","Rain","Cloudy"],"2011-07-17":["Rain","Cloudy","Cloudy"],"2011-07-18":["Clear","Clear","Clear"],"2011-07-19":["Cloudy","Cloudy","Cloudy"],"2011-07-20":["Cloudy","Cloudy","Cloudy"],"2011-07-21":["Cloudy","Cloudy","Cloudy"],"2011-07-22":["Cloudy","Cloudy","Cloudy"],"2011-07-23":["Cloudy","Cloudy","Cloudy"],"2011-07-24":["Rain","Cloudy","Cloudy"],"2011-07-25":["Rain","Cloudy","Cloudy"],"2011-07-26":["Rain","Rain","Rain"],"2011-07-27":["Cloudy","Cloudy","Cloudy"],"2011-07-28":["Cloudy","Cloudy","Cloudy"],"2011-07-29":["Clear","Cloudy","Cloudy"],"2011-07-30":["Clear","Clear","Clear"],"2011-07-31":["Cloudy","Clear","Clear"]};
const julyEventNotes={1:"Fusion forecast; normal free-time schedule.",2:"Weekend schedule. Check the usual daytime and evening candidates.",3:"Sunday special invitation opportunity, quest update and TV shopping.",4:"Fridge interaction; classroom answer and fusion forecast.",5:"Regular schedule; fusion forecast depends on a Persona from a specified Arcana.",6:"Boxed-lunch cooking opportunity.",7:"Classroom answer; weekly schedule candidates are conditional.",8:"Rainy-day schedule and fusion forecast.",9:"Deadline day. Evening is home-only; finish the current dungeon before the deadline.",10:"Fixed story day with no free time. Multi-Persona fusion options unlock after the event.",11:"Daytime is restricted by a fixed school event that includes a group study; evening remains available. TV shopping, fridge interaction and shop restock.",12:"Optional dungeon encounter, quest update, shop restock and cooking opportunity. Weather differs by source: the Golden calendar and independent two-slot forecast agree on afternoon storm and cloudy evening; one July walkthrough lists evening rain. Keep the two-source match and flag the evening for in-game verification.",13:"Quest update and classroom answer.",14:"Cooking opportunity, classroom answer and fusion forecast.",15:"A room-entry phone invitation may trigger the conditional July 17 group-study/day-off event; route-specific rank conditions differ between sources. Bookstore restock.",16:"Quest update and classroom answer.",17:"Conditional group study/day-off event if the July 15 invitation was accepted; includes a missable book opportunity. TV shopping.",18:"Public holiday and fridge interaction; normal free time is available.",19:"First-semester exams begin. No ordinary daytime or nighttime free time.",20:"Exams continue. No ordinary daytime or nighttime free time.",21:"Exams continue. No ordinary daytime or nighttime free time.",22:"Final regular exam period day. No ordinary daytime or nighttime free time.",23:"Final exam day. Daytime remains restricted and evening is home-only; a new route unlocks after the fixed event.",24:"Sunday quest update and TV shopping. Regular free time resumes.",25:"Exam results posted. Fridge interaction and dated social opportunities.",26:"Investigation event; evening is home-only.",27:"Investigation and information-gathering activities. Regular free time is available.",28:"Regular schedule and daytime/nighttime candidates resume.",29:"Earliest date for the next dungeon. Evening is conditional and unavailable if this is the dungeon-clear day.",30:"Weekend schedule. Evening is conditional on the dungeon-clear date.",31:"Sunday TV shopping. Evening is conditional on the dungeon-clear date."};
function julySlotLabel(code){return code==="F"?"Available":code==="R"?"Unavailable":code==="H"?"Home only":code==="C"?"Conditional":"Unverified";}
const julyCalendarVerification={weather:"cross-checked; July 12 evening disagreement with one walkthrough is retained for in-game verification",dailyEvents:"cross-checked",socialLinks:"source-supported",sources:["goldenCalendar","samuraiJuly","socialActivities","neoseekerJuly","gamefaqs","switchPortParity"],note:"Date-specific daytime and nighttime candidates are mapped from the Neoseeker daily walkthrough and cross-checked against Zoel/GameFAQs; these are general Persona 4 Golden guides, not Switch-only observations. A Switch port review reports no significant content differences from other Golden releases, which supports broad content parity but does not verify every date-specific candidate in-game. The July TenSquare3 GameFAQs guide is linked from the Switch game page but its own heading says XBSX; it is treated as a shared Golden reference with that platform caveat. The Megami Tensei Wiki Golden calendar is derived from a Japanese guidebook and is used only as supplementary context, not as the sole North American authority; its matrix has unresolved alignment/data anomalies. The July 1 forecast lacks a second North American/English confirmation. The July 15 invitation has route-specific rank conditions that differ across guides; candidates remain conditional and exact in-game appearances or exceptions are not verified."};
const julyCalendarData={};
for(let day=1;day<=31;day++){const d="2011-07-"+String(day).padStart(2,"0"),r=julyFacts[day-1],summary=julyEventNotes[day]||"",weekday=new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{weekday:"long",timeZone:"UTC"});julyCalendarData[d]={weekday,weather:julyWeatherTriplets[d],freeTime:{day:julySlotLabel(r[2]),night:julySlotLabel(r[3])},dayLinks:[],nightLinks:[],eveningHangouts:[],interactions:[[julyEventNotes[day]?"Date-specific opportunities":"Daily notes","Calendar",/may |optional|conditional|if /i.test(summary)?"Conditional":"Indexed",summary]],priorities:[julyEventNotes[day]||"Check the daily schedule and current prerequisites."],verification:julyCalendarVerification};}

const julyFusionForecasts={
1:"SAMURAI GAMERS lists a stats-increase forecast; the Japanese guidebook-derived Golden calendar also lists it as supplementary evidence, but no second North American/English source in this batch confirms July 1.",
4:"No special material required: a random skill changes.",
5:"Fuse an Emperor-Arcana Persona: a Support skill is added.",
8:"No special material required: stats increase.",
9:"No special material required: stats increase.",
12:"Use Unicorn as a fusion material: stats increase and a Fire skill is added.",
14:"No special material required: a random skill changes.",
15:"No special material required: a random skill changes.",
16:"No special material required: stats increase.",
18:"Fuse Flauros: Power Charge is added. SAMURAI GAMERS instead labels the added skill 'Charge'; retain this wording disagreement in the coverage audit.",
24:"Use Pyro Jack as a fusion material: an Ice skill is added. SAMURAI GAMERS uses the alternate name Jack-o'-Lantern for the same Persona.",
26:"No special material required: stats increase.",
29:"Use a Sun-Arcana Persona as a fusion material: Growth 2 is added.",
30:"No special material required: a random skill changes."
};
for(const [day,forecast] of Object.entries(julyFusionForecasts))julyCalendarData["2011-07-"+String(day).padStart(2,"0")].fusionForecast=forecast;
const julyMissables={"9":["Current dungeon deadline"],"12":["Optional dungeon encounter becomes available"],"15":["Enter the bedroom to trigger the conditional invitation for the 17th"],"17":["Accept the July 15 invitation and attend the July 17 group study for a missable book opportunity"],"19":["First-semester exam period begins"],"23":["Final exam day and fixed evening restriction"],"29":["Evening free time is conditional on the dungeon-clear date"],"30":["Evening free time is conditional on the dungeon-clear date"],"31":["Evening free time is conditional on the dungeon-clear date"]};
for(const [day,items] of Object.entries(julyMissables))julyCalendarData["2011-07-"+String(day).padStart(2,"0")].missables=items;

const julyEveningHangouts={
3:[["Priestess Arcana","Shopping District","Optional evening hangout; one guide-route candidate, not a guaranteed appearance."]],
4:[["Strength Arcana","Shopping District","Optional evening hangout; one guide-route candidate, not a guaranteed appearance."]],
5:[["Moon Arcana","Shopping District","Optional evening hangout; one guide-route candidate, not a guaranteed appearance."]],
13:[["Chariot Arcana","Shopping District","Optional evening hangout; one guide-route candidate, not a guaranteed appearance."]],
15:[["Sun Arcana","Shopping District","Optional evening hangout; one guide-route candidate, not a guaranteed appearance."]],
17:[["Priestess Arcana","Shopping District","Optional evening hangout; one guide-route candidate, not a guaranteed appearance."]],
24:[["Chariot Arcana","Shopping District","Optional evening hangout; one guide-route candidate, not a guaranteed appearance."]],
25:[["Lovers Arcana","Shopping District","Optional evening hangout; one guide-route candidate, not a guaranteed appearance."]]
};
for(const [day,rows] of Object.entries(julyEveningHangouts))julyCalendarData["2011-07-"+String(day).padStart(2,"0")].eveningHangouts=rows;
julyCalendarData["2011-07-02"].phoneInvitations=[["Sun Arcana","Phone invitation for July 3","The phone invitation is received on July 2; accepting it unlocks the July 3 daytime day-off interaction."]];
julyCalendarData["2011-07-03"].dayOffInvites=[["Strength and Sun Arcana","Special day-off invitation","The Golden calendar places this invitation on July 3. Eligibility and route-specific bonuses can vary; follow the in-game prompt."]];
julyCalendarData["2011-07-02"].invitationTriggers=[["Special invitation date discrepancy","Source note","One activity index labels the invite as July 2 Sunday, but July 2, 2011 is Saturday. The Golden calendar and daily walkthrough place the special invitation on Sunday, July 3. Check the in-game prompt around both dates."]];
julyCalendarData["2011-07-01"].invitationTriggers=[["Optional movie outing","Message trigger","A room-entry message may offer a later optional movie outing; the route-specific outing is indexed separately on July 16."]];
julyCalendarData["2011-07-15"].invitationTriggers=[["Special day-off invitation","Room-entry trigger","Enter the bedroom and check for the conditional July 17 group-study invitation. Eligibility is route-specific; sources disagree on the exact Strength-rank threshold, so no universal gate is assumed."]];
julyCalendarData["2011-07-15"].phoneInvitations=[["Strength Arcana","Phone invitation for July 17","The call is triggered by entering the bedroom on July 15; accepting unlocks the conditional July 17 group study/day-off event. Eligibility is route-specific, and sources disagree on the exact rank threshold; do not assume a universal gate."]];
julyCalendarData["2011-07-17"].dayOffInvites=[["Strength, Priestess and Chariot Arcana","Special day-off invitation","This is the same conditional group-study event listed under Study opportunities, not a second activity. A missable book opportunity is tied to the event."]];
julyCalendarData["2011-07-16"].optionalOutings=[["Magician Arcana","Optional movie outing","A date-specific movie outing appears in the guide's activity index; treat it as a route-specific opportunity."]];


const julyDailyMeetings={
"01":[[],["Justice","Devil"],"No standard daytime meetings listed; evening candidates remain conditional."],
"02":[["Magician","Chariot","Strength","Aeon","Temperance"],["Justice","Jester","Hanged Man","Tower"],"A phone invitation for the July 3 Sun-Arcana day-off interaction is received at home; matching Persona and rank requirements also apply."],
"03":[["Emperor","Death","Aeon"],["Hierophant","Priestess","Chariot"],"The accepted phone invitation from July 2 leads to a separate Sun/Strength day-off interaction; the community matrix phone marker is not treated as a same-day call."],
"04":[["Magician","Chariot","Priestess","Hanged Man","Sun","Jester"],["Justice","Jester","Strength","Emperor"],"Classroom answer and optional activities are separate from the meeting lists."],
"05":[["Chariot","Priestess","Hanged Man","Strength","Sun","Jester"],["Justice","Jester","Moon","Magician"],"The guide lists a daytime and evening candidate set; rank and unlock requirements apply."],
"06":[["Priestess","Emperor","Strength","Moon","Hanged Man","Aeon"],["Hierophant","Devil","Chariot"],"Boxed-lunch activity is separate from the meeting lists."],
"07":[["Magician","Chariot","Priestess","Emperor","Strength","Sun","Moon","Hanged Man"],["Hierophant","Emperor","Devil","Tower"],"The guide's daily list was corrected after a reader reported one missed daytime candidate; keep candidates conditional."],
"08":[[],["Justice","Devil"],"Daytime is not listed; rainy-day restrictions apply."],
"09":[[],[],"Deadline day; evening is occupied by a story event."],
"10":[[],[],"Fixed story day; no regular daytime or nighttime meetings."],
"11":[[],["Strength","Emperor"],"Daytime is occupied by a story event; the evening list remains available."],
"12":[["Jester"],["Justice","Tower","Jester","Moon","Magician"],"Study activities and the optional dungeon revisit are separately indexed; exam preparation temporarily blocks some links."],
"13":[["Priestess","Aeon","Jester"],["Hierophant","Devil","Jester","Chariot"],"A separate study activity is available; rank-up results can depend on prior relationship points and matching Persona."],
"14":[["Magician","Emperor","Jester"],["Justice","Jester","Devil","Tower"],"A separate study activity is available; classroom and quest events do not consume the listed meeting slots."],
"15":[["Chariot","Temperance"],["Hierophant","Devil","Sun","Jester","Priestess","Magician"],"A phone invitation for the July 17 Strength-Arcana group study is received after the room-entry trigger; a daytime study option does not award relationship points."],
"16":[[],["Justice","Tower","Jester","Hanged Man"],"Daytime study opportunities are separately indexed; evening options are listed in the walkthrough."],
"17":[["Priestess","Emperor","Aeon","Jester","Death"],["Justice","Jester","Priestess","Chariot"],"The conditional group-study/day-off event is separately indexed and requires the earlier invitation."],
"18":[["Chariot","Priestess","Death","Aeon","Jester"],["Hierophant","Jester","Emperor"],"Public-holiday schedule; daytime and evening candidates are listed separately."],
"19":[[],[],"Exams; no regular daytime or nighttime meetings."],
"20":[[],[],"Exams; no regular daytime or nighttime meetings."],
"21":[[],[],"Exams; no regular daytime or nighttime meetings."],
"22":[[],[],"Exams; no regular daytime or nighttime meetings."],
"23":[[],[],"Final exam day and fixed event; no regular meeting slots."],
"24":[["Lovers","Emperor","Aeon","Jester","Death"],["Justice","Jester","Priestess","Chariot"],"Regular free time resumes; candidates remain rank- and route-dependent."],
"25":[["Magician","Chariot","Priestess","Strength","Sun","Hanged Man","Temperance","Jester"],["Justice","Jester","Lovers","Emperor"],"Exam-result interactions are separate from the daytime and nighttime meeting lists."],
"26":[["Sun"],[],"Night is occupied by a story event; school-break restrictions affect some links."],
"27":[[],["Justice","Devil"],"Daytime is occupied by investigation activities."],
"28":[[],["Justice","Devil","Tower"],"Daytime is occupied by investigation activities."],
"29":[["Temperance"],["Devil"],"Dungeon-unlock errands are separate from the listed meeting slots."],
"30":[["Chariot","Lovers","Emperor","Temperance","Aeon"],["Justice","Tower","Hanged Man"],"The daily walkthrough lists separate daytime and nighttime candidates."],
"31":[["Emperor","Lovers","Death","Aeon"],["Justice","Priestess","Chariot"],"Evening activity and new-model interactions are separate from the listed meetings."]
};
for(const [day,[dayArcana,nightArcana,note]] of Object.entries(julyDailyMeetings)){
 const record=julyCalendarData["2011-07-"+day];
 record.dayLinks=dayArcana.map(arc=>[arc+" Arcana","Daytime","Neoseeker daily walkthrough candidate; conditional, not guaranteed."]);
 record.nightLinks=nightArcana.map(arc=>[arc+" Arcana","Nighttime","Neoseeker daily walkthrough candidate; conditional, not guaranteed."]);
 record.availabilitySource="Neoseeker July daily walkthrough";
 record.availabilityNotes=note;
}
julyCalendarData["2011-07-11"].studyActivities=[["Group study","Fixed daytime story event","Neoseeker and the community-verified Ludo July walkthrough both record studying with the group during the story-occupied daytime slot; this does not create an extra free-time Social Link meeting."]];
julyCalendarData["2011-07-12"].studyActivities=[["Yosuke, Chie or Yukiko","After-school study","Choose one of the listed study opportunities. TenSquare3 independently indexes July 12 study events for Yosuke and Yukiko but not Chie; its guide heading says XBSX. Ludo records a separate at-home evening study session, not the same event."]];
julyCalendarData["2011-07-13"].studyActivities=[["Kanji","After-school study","Study with Kanji; independently listed by the Neoseeker July walkthrough and the Ludo July walkthrough."]];
julyCalendarData["2011-07-14"].studyActivities=[["Yukiko","After-school study","Neoseeker lists study with Yukiko; TenSquare3 independently indexes a July 14 Yukiko Study event. TenSquare3 identifies its guide as XBSX, so this is not direct Switch in-game verification."]];
julyCalendarData["2011-07-15"].studyActivities=[["Rise","After-school study","Knowledge-only study; the walkthrough explicitly notes that it does not award relationship points."]];
julyCalendarData["2011-07-16"].studyActivities=[["Yosuke, Chie, Rise or Kanji","After-school study","Neoseeker lists all four candidates. The Zoel/GameFAQs Vita guide and a separate community walkthrough list Yosuke, Chie and Kanji but omit Rise. Preserve this candidate-list disagreement; the Vita guide is supplementary only because Switch-equivalent calendar mechanics are not established, and its omission does not prove Rise is unavailable. TenSquare3 independently indexes a July 16 Study event but does not name participants; its guide heading says XBSX. Exact North American Switch availability remains unverified."]];
julyCalendarData["2011-07-17"].studyActivities=[["Kou/Daisuke, Chie and Yukiko","Special group study","Conditional on accepting the July 15 phone invitation. The group study includes Kou/Daisuke, Chie and Yukiko; choosing “I’m allergic to math” awards the missable Poly-land book. This is the same event indexed as a day-off invitation, not a separate time slot."]];
