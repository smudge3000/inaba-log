// INABA LOG — May 23–31, 2011 day/night activity index for Persona 4 Golden.
// Activity descriptions are original summaries. Availability is conditional where noted; see SOURCES.md.
const mayCalendarSources = {
  goldenCalendar: "megaten-golden-calendar",
  zoelWalkthrough: "zoel-gamefaqs-golden",
  samuraiMay: "samurai-gamers-may",
  socialActivities: "tensquare3-social-activities",
  keyDates: "playstationtrophies-key-dates",
  boxedLunches: "tensquare3-boxed-lunches",
  neoseekerMay: "neoseeker-may-daily-walkthrough",
  megatenJobs: "megatenwiki-part-time-jobs",
  rpgSiteJobs: "rpgsite-part-time-jobs"
};
const mayCalendarVerification = {
  weather: "cross-checked",
  dailyEvents: "cross-checked",
  socialLinks: "source-supported",
  sources: ["goldenCalendar","samuraiMay","zoelWalkthrough","socialActivities","keyDates"],
  guidePolicy: "Neoseeker is the default route-oriented day-by-day guide; Zoel is a second opinion for chronological details and alternate availability. Neither is universally authoritative. Keep their candidate lists distinct; in-game observation takes precedence.",
  dateNotes: {
    "2011-05-23": { labels: ["Both guides list it", "Check in-game"], note: "The main daytime and nighttime candidates broadly align; individual availability still depends on the save." },
    "2011-05-24": { labels: ["Guide disagreement", "Check in-game"], note: "The Golden calendar lists an additional nighttime Sun-Arcana opportunity that Zoel omits. Retain it as an alternate-source candidate, not a guaranteed appearance." },
    "2011-05-25": { labels: ["Guide disagreement", "Conditional", "Check in-game"], note: "Neoseeker lists three new night jobs (Pub Dishwasher, Hospital Janitor and Tutor), while Zoel lists Hospital Janitor and Tutor only. The current job note had omitted Pub Dishwasher and incorrectly grouped the already-existing Origami Crane Folder with new night jobs. Pub Dishwasher is at Shiroku Pub; its Understanding gate differs across references (Rank 2 in Megami Tensei Wiki, Reliable/Rank 3 in Neoseeker, and no gate stated by RPG Site). Hospital Janitor requires Diligence Rank 3 and Tutor requires Understanding Rank 5 in the cross-checked job table. Treat job applications, actual shifts, and job-linked Social Link progress as separate steps; check the in-game job prompt." },
    "2011-05-26": { labels: ["Conditional", "Check in-game"], note: "The classroom answer is fixed; night access and job-linked availability depend on the accepted job, completed shifts, and evening permission." },
    "2011-05-27": { labels: ["Guide disagreement", "Check in-game"], note: "Daytime and nighttime candidate lists differ. The fixed-date link's rank can also change its available time window." },
    "2011-05-28": { labels: ["Guide disagreement", "Check in-game"], note: "Some sources list an additional daytime Aeon-Arcana opportunity. Treat it as an alternate candidate, not a universal schedule." },
    "2011-05-29": { labels: ["Conditional", "Guide disagreement", "Check in-game"], note: "The Strength-Arcana day-off invitation depends on the prior phone call and route/rank conditions. Guides word the dialogue choice differently; follow the actual in-game prompt. Some sources also list an additional daytime Aeon-Arcana opportunity." },
    "2011-05-30": { labels: ["Guide disagreement", "Check in-game"], note: "The Jester-Arcana opportunity differs across guides and is rank-dependent. Do not assume a specific time slot." },
    "2011-05-31": { labels: ["Guide disagreement", "Check in-game"], note: "Some nighttime candidate lists differ. Keep alternate guide candidates separate rather than combining them into a guaranteed schedule." }
  },
  note: "Day/night candidates are source-supported, not guaranteed. Neoseeker and Zoel remain distinct walkthrough references; the Golden calendar is supporting evidence for weather, fixed events and its separate availability matrix. Resolve disagreements further only when a deadline, missable, unlock, prerequisite or major planning decision is affected. Otherwise document the difference and check in-game."
};
const mayCalendarData = {
  "2011-05-23": {
    weekday:"Monday", weather:["Rain","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","Junes","Usual Sunday/Monday availability; check rank and current story state."],
      ["Chie","School roof","Schedule candidate; school availability can vary."],
      ["Yukiko","School lobby","Schedule candidate; clear the current dungeon if required."],
      ["Sun club","Drama or Music club","Requires club membership; school-day availability."],
      ["Eri","Bus stop","Day-care route; requires the job and suitable schedule."],
      ["Margaret","Velvet Room","Requires Empress link already unlocked."],
      ["Fox","Tatsuhime Shrine","Can accept/report requests; rain is favourable for Fox availability."]
    ],
    nightLinks:[["Nanako","Dojima residence","Justice link; check rank and family schedule."]],
    eveningHangouts:[["Daisuke","Shopping district","Optional evening hangout; listed separately from regular Social Link availability."]],
    interactions:[
      ["Quest 18 · Book Exchange","After school","Available","Speak to the reader near the bookstore in South Shopping District. The request asks for a Peach Seed; obtain it from a dungeon chest."],
      ["Fridge · Ham","Evening at home","Available","Check the fridge. This is a small home interaction, not a cooking event."]
    ],
    priorities:["Pick up Quest 18 if you have not already.","If you want the optional Daisuke evening hangout, compare it with Nanako or home time before choosing."]
  },
  "2011-05-24": {
    weekday:"Tuesday", weather:["Cloudy","Clear","Clear"], freeTime:{day:"Available",night:"Available"}, fox:"Bad",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Chie","School roof","Schedule candidate."],["Yukiko","School lobby","Schedule candidate."],
      ["Strength club","Sports club","Requires club membership; Daisuke/Kou route."],
      ["Sun club","Drama or Music club","Requires club membership."],["Margaret","Velvet Room","Requires Empress link unlocked."],
      ["Fox","Tatsuhime Shrine","Fox requests may be handled, but the Fox mood is Bad today."]
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link; check current rank and family availability."],["Sun club members","Shopping district","The Golden calendar matrix lists a night opportunity, while Zoel’s date walkthrough omits it; retain as a review candidate, not a confirmed appearance."]],
    interactions:[
      ["Boxed lunch · Sweet & Sour Pork","Evening at home","Conditional","Only if Kanji has been rescued and the cooking event is available. Correct choice: potato starch. Chie and Nagase are listed as liking this lunch."],
      ["Fusion forecast · Andras","Velvet Room","Conditional","Use Andras as a fusion ingredient to receive the forecast Wind-skill effect. The effect applies to the resulting Persona."]
    ],
    priorities:["If Kanji is not rescued, do not plan around the boxed-lunch event; it is not available in the user's current save state."]
  },
  "2011-05-25": {
    weekday:"Wednesday", weather:["Clear","Clear","Clear"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yukiko","School lobby","Schedule candidate."],["Strength club","Sports club","Requires club membership."],
      ["Ai","School lobby","Moon link; requires the school-lobby introduction / prerequisites."],
      ["Sun club","Drama or Music club","Requires club membership."],["Margaret","Velvet Room","Requires Empress link unlocked."],
      ["Fox","Tatsuhime Shrine","Fox request activity."]
    ],
    nightLinks:[["Nanako","Dojima residence","Justice link."],["Adachi","South Shopping District","Jester is listed as a nighttime opportunity on this date; exact timing remains rank-dependent."],["Sayoko","Hospital","Devil route begins through the Hospital Janitor job; accept the job first."]],
    interactions:[
      ["New night jobs posted","After school · Shopping District bulletin board / Shiroku Pub at night","Available","Three new night jobs are listed: Pub Dishwasher at Shiroku Pub (Understanding requirement disputed: Rank 2 in Megami Tensei Wiki, Reliable/Rank 3 in Neoseeker, and no gate stated by RPG Site), Hospital Janitor via the bus stop (Diligence Rank 3 / Strong; Devil link), and Tutor via the bus stop (Understanding Rank 5 / Saintly; Tower link). Zoel's Vita walkthrough lists the Hospital Janitor and Tutor but omits Pub Dishwasher. Origami Crane Folder is a pre-existing work-table job, not one of the new night jobs. Applying/accepting a job is separate from completing shifts and meeting Social Link prerequisites."],
      ["Ai day-off invitation","After school / phone","Conditional","A day-off invitation from Ai is listed for this date; it depends on the relevant introduction and whether the invitation is received."],
      ["Fusion forecast · Aeon","Velvet Room","Conditional","Fuse an Aeon Persona for the Agilao forecast effect."]
    ],
    priorities:["Visit the north Shopping District bulletin board and accept any jobs you want to use; the job is the prerequisite for its associated link."]
  },
  "2011-05-26": {
    weekday:"Thursday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Good",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","School 2F","Schedule candidate; school location."],["Chie","School roof","Schedule candidate."],
      ["Yukiko","School lobby","Schedule candidate."],["Ai","School lobby","Moon link; depends on introduction and rank."],
      ["Strength club","Sports club","Requires club membership."],["Sun club","Drama or Music club","Requires club membership."],
      ["Margaret","Velvet Room","Requires Empress link unlocked."],["Fox","Tatsuhime Shrine","Fox request activity; Good mood reduces SP recovery cost."]
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link."],["Sayoko","Hospital","Devil link is listed after the second hospital shift; job prerequisite applies."],["Shu","Tutor route","Tower link through the Tutor job; accept/work the job first."]],
    interactions:[
      ["Classroom answer","Morning class","Available","Answer: Attendance logs. Raises Expression and gives a relationship boost with Yosuke."],
      ["Devil / Tower job routes","Evening","Conditional","The new job routes can now produce link encounters. Devil specifically requires working at the hospital more than once; Tower requires the Tutor job."]
    ],
    priorities:["Take the classroom answer for the Expression increase and Yosuke relationship points.","If you accepted a night job, this is a good date to check Dojima's permission / evening access."]
  },
  "2011-05-27": {
    weekday:"Friday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Ai","School lobby","Moon link; school schedule."],["Eri","Bus stop","Temperance link; day-care job required."],
      ["Margaret","Velvet Room","Requires Empress link unlocked."],["Fox","Tatsuhime Shrine","Fox request activity."],
    ],
    nightLinks:[["Nanako","Dojima residence","Justice link."],["Sayoko","Hospital","Requires Hospital Janitor job and sufficient shifts."],["Adachi","South Shopping District","Jester is a rank-dependent night opportunity in the Golden calendar matrix; confirm your current rank’s window in-game."],["Shu","Tutor route","Requires Tutor job; schedule table lists a night opportunity."]],
    eveningHangouts:[["Ayane","Shopping District","Optional evening hangout; listed separately from regular Social Link availability."]],
    interactions:[
    ],
    priorities:["Check Adachi if you are pursuing Jester; the date is specifically listed, but his rank controls the time window."]
  },
  "2011-05-28": {
    weekday:"Saturday", weather:["Rain","Clear","Clear"], freeTime:{day:"Available",night:"Available"}, fox:"Bad",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","School 2F","Schedule candidate."],["Chie","School roof","Schedule candidate."],
      ["Yukiko","School lobby","Schedule candidate."],["Eri","Bus stop","Temperance/day-care route."],
      ["Margaret","Velvet Room","Requires Empress link unlocked."],["Fox","Tatsuhime Shrine","Fox requests; mood is Bad today."],
      
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link."],["Shu","Tutor route","Requires Tutor job."]],
    interactions:[
      ["Fusion forecast · King Frost","Velvet Room","Conditional","Fuse King Frost to receive Growth 1."],
      ["Daisuke phone call","Evening at home","Conditional","A call may invite you to spend the next day with the Strength club. Accept if offered and you want the May 29 event / Witch Detective book. The call is conditional and will not trigger if the Strength link is already above rank 4."]
    ],
    priorities:["If Daisuke calls, accept the invitation if you want the optional May 29 event and book opportunity."]
  },
  "2011-05-29": {
    weekday:"Sunday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","Junes","Schedule candidate."],["Margaret","Velvet Room","Requires Empress link unlocked."],
      ["Fox","Tatsuhime Shrine","Fox request activity."],["Strength club","Telephone / invitation","Only if the May 28 invitation was received and accepted."]
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link."]],
    eveningHangouts:[["Yukiko","Shopping District","Optional evening hangout; listed separately from regular Social Link availability."]],
    interactions:[
      ["Strength club day-off event","Daytime","Conditional","A separate event triggered by accepting Daisuke’s May 28 phone invitation. The walkthrough says it may not trigger if Strength is already above rank 4. The Witch Detective book is tied to the event; follow the in-game dialogue prompt because guides differ in how they label the invitation and response."],
      ["Special Chariot / Strength invitation","Daytime","Conditional","The Golden calendar lists a special invite for Chariot and Strength, conditional on Kanji having been rescued. This is separate from an ordinary weekly hangout."],
      ["TV Shopping","At home / Sunday","Available","Order the weekly TV-shopping items if desired; the offer is time-limited to the Sunday broadcast."]
    ],
    priorities:["If Kanji is still not rescued, the special Chariot/Strength invite is unavailable.","If the Daisuke call was accepted, prioritize the event if you want the missable Witch Detective book."]
  },
  "2011-05-30": {
    weekday:"Monday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Good",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","School 2F","Magician link; a rank-up is listed as possible on this date."],
      ["Chie","School roof","Schedule candidate."],["Yukiko","School lobby","Schedule candidate."],
      ["Eri","Bus stop","Temperance/day-care route."],["Margaret","Velvet Room","Requires Empress link unlocked."],
      ["Fox","Tatsuhime Shrine","Fox request activity; Good mood reduces SP recovery cost."],
      
    ],
    nightLinks:[["Nanako","Dojima residence","Justice link."]],
    interactions:[
      ["Adachi fixed-date opportunity","Time varies by Jester rank","Conditional","Date-level references list this as an Adachi opportunity, but the time window is rank-dependent and the day-by-day walkthrough does not list a fixed slot. Check in-game rather than treating both day and night as available."],
      ["School lesson","Morning class","Available","Knowledge increases; no special answer choice is indexed for this lesson."],
      ["Fridge · expired milk","Evening at home","Available","Eating it raises Courage and consumes the evening, so it replaces other night activities."]
    ],
    priorities:["Choose between the expired milk's Courage increase and an evening Social Link / job; eating it uses the evening."]
  },
  "2011-05-31": {
    weekday:"Tuesday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Chie","School roof","Schedule candidate."],["Yukiko","School lobby","Schedule candidate."],
      ["Strength club","Sports club","Requires club membership."],["Sun club","Drama or Music club","Requires club membership."],
      ["Margaret","Velvet Room","Requires Empress link unlocked."],["Fox","Tatsuhime Shrine","Fox request activity."]
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link."],["Shu","Tutor route","Requires Tutor job."]],
    eveningHangouts:[["Ai","Shopping District","Optional evening hangout; listed separately from regular Social Link availability."]],
    interactions:[
      ["Boxed lunch · Yakiniku Bento","Evening at home","Conditional","Only if Kanji has been rescued and the cooking event is available. Correct choice: use soy sauce. Chie and Nagase are listed as liking this lunch."],
      ["Fusion forecast · Shiisaa","Velvet Room","Conditional","Use Shiisaa as a fusion ingredient for the forecast stat / bonus-EXP effect."]
    ],
    priorities:["If Kanji is not rescued, the Yakiniku cooking event is unavailable in the current save state."]
  }
};


// Date-specific job opportunities for May 23–31. These are conditional opportunities,
// not claims that a job was accepted or that a shift was completed in the player's save.
function mayJobShiftRows(date, record) {
  const weekday = record.weekday;
  const rows = [
    ["At-home worktable jobs", "Dojima Residence · protagonist's desk · any day", "Potential work · not a new May 25 job", "Envelope Constructor is a daily paid option; Translator requires Knowledge Rank 2; Origami Crane Folder requires Diligence Rank 2 and is unpaid. These are pre-existing home jobs, separate from the three night jobs posted May 25."]
  ];
  if (["Monday", "Friday", "Saturday"].includes(weekday)) {
    rows.push(["Assistant Day Care Caretaker", "Afternoon · South Shopping District Bus Stop → Day Care", "Potential shift · weather and accepted-job dependent", "Daycare shifts are Monday, Friday and Saturday in good weather. The May 23 and May 27 afternoon forecasts are Cloudy after morning Rain; whether earlier rain blocks the later shift is not established, so check the in-game job prompt. May 28 and May 30 have no afternoon rain marker. Eri's Temperance link starts after two completed daycare shifts; the shift itself and link activation are separate."]);
  }
  if (date >= "2011-05-25") {
    rows.push(["Pub Dishwasher", "Night · Shiroku Pub, Central Shopping District", "Potential shift · job gate disputed", "Available any night from May 25, but only after accepting the job at Shiroku Pub. Understanding requirement conflicts: Megami Tensei Wiki says Understanding Rank 2; Neoseeker indexed excerpt says Reliable / Rank 3; RPG Site states no requirement. Salary figures also differ across sources; do not publish one definitive gate or pay. No Social Link is attached to this job."]);
    if (["Wednesday", "Thursday", "Friday"].includes(weekday)) {
      rows.push(["Hospital Janitor", "Night · South Shopping District Bus Stop → Hospital", "Potential shift · Diligence Rank 3 / Strong required", "Wednesday, Thursday and Friday nights. The first shift, second shift and Sayoko's Devil-link activation are distinct: the Golden calendar footnote says the link starts after the second hospital shift. Whether the player has accepted the job or completed an earlier shift is save-dependent." + (date === "2011-05-26" ? " May 26 evening is Rain; sources do not resolve whether rain blocks the job shift itself or only the Social Link meeting, so check in-game." : "")]);
    }
    if (["Tuesday", "Thursday", "Saturday"].includes(weekday)) {
      rows.push(["Tutor", "Night · South Shopping District Bus Stop → Shu's home", "Potential shift · Understanding Rank 5 / Saintly required", "Tuesday, Thursday and Saturday nights. Neoseeker's Shu guide says the Tower link begins after the first tutoring day; do not confuse the job application with the first completed shift or the link's later rank meetings." + (date === "2011-05-26" ? " May 26 evening is Rain; sources do not resolve whether rain blocks the job shift itself or only the Social Link meeting, so check in-game." : "")]);
    }
  }
  if (date === "2011-05-25") {
    rows.push(["New night-job postings", "Town Bulletin Board / Shiroku Pub / South Shopping District Bus Stop", "Applications available · not a shift", "Pub Dishwasher can be taken at Shiroku Pub at night; Hospital Janitor and Tutor are accessed via the Bus Stop after applying. Hospital Janitor requires Diligence 3; Tutor requires Understanding 5; Pub Dishwasher's gate is disputed. Wednesday allows a Hospital shift and Pub shift tonight, but not a Tutor shift."]);
  }
  if (date === "2011-05-26") {
    rows.push(["Dojima night-exit permission", "Dojima Residence · evening", "Separate permission interaction · not a shift", "If at least one night-only job has been accepted, speak with Dojima today. Neoseeker and the GameFAQs Switch walkthrough say this grants permission to leave at night even when Dojima is home. This does not apply for a job merely being posted or viewed; acceptance and the conversation are separate."]);
  }
  return rows;
}
for (const [date, record] of Object.entries(mayCalendarData)) {
  record.jobShifts = mayJobShiftRows(date, record);
}
