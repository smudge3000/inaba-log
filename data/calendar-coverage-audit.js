// INABA LOG — per-date calendar completeness audit.
// Reference-only metadata. Never write this data into the player's save.
// An empty/missing source field is NOT evidence that an activity is unavailable.
const calendarCoverageSourceLabels = {
  goldenCalendar: "Megami Tensei Wiki Golden calendar",
  samuraiMay: "SAMURAI GAMERS May walkthrough",
  samuraiJuly: "SAMURAI GAMERS July walkthrough",
  neoseekerJuly: "Neoseeker July walkthrough",
  neoseekerAugust: "Neoseeker August walkthrough",
  neoseekerSeptember: "Neoseeker September walkthrough",
  neoseekerOctober: "Neoseeker October walkthrough",
  neoseekerNovember: "Neoseeker November walkthrough",
  zoel: "Zoel/GameFAQs chronological walkthrough",
  zoelWalkthrough: "Zoel/GameFAQs chronological walkthrough",
  socialActivities: "Social Activities reference",
  keyDates: "Key-date reference",
  gamefaqs: "GameFAQs walkthrough",
  questGuide: "Quest guide",
  gamefaqsActivities: "GameFAQs activities reference",
  itemsReference: "Items reference"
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
  "2011-06-05": "TV-shopping offers are listed by SAMURAI GAMERS; exact stock is source-indexed, not confirmed in-game.",
  "2011-06-06": "A general-store restock is listed in the Golden calendar; item-by-item stock is not yet reconciled.",
  "2011-06-10": "A pub restock is listed in the Golden calendar; item-by-item stock is not yet reconciled.",
  "2011-06-11": "A bookstore restock is listed in the Golden calendar; title and price reconciliation remains open.",
  "2011-06-12": "Mail-order offers are listed by SAMURAI GAMERS; treat the published offer as a dated guide entry, not a purchase record.",
  "2011-06-19": "TV-shopping and a store restock are listed; exact stock is not fully reconciled.",
  "2011-06-26": "TV-shopping offers are listed by SAMURAI GAMERS; exact stock is source-indexed, not confirmed in-game.",
  "2011-06-28": "A bookstore restock is listed in the Golden calendar; title and price reconciliation remains open."
};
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
    if (key === "dayOffInvites" && month === "06" && !calendarCoverageHasContent(value)) status = "verified_no_entry";
    if (key === "classroomCooking" && answers.length) status = "indexed_unverified";
    if (key === "classroomCooking" && month === "06" && ["2011-06-08","2011-06-12","2011-06-13","2011-06-15","2011-06-20","2011-06-27","2011-06-29","2011-06-30"].includes(date)) status = "source_cross_checked";
    if (key === "books" && datedBooks.length) status = "indexed_unverified";
    if (key === "books" && month === "06" && ["2011-06-11","2011-06-28"].includes(date)) status = "source_cross_checked";
    if (key === "shopStock" && month === "06" && juneShopStockAudit[date]) status = "indexed_unverified";
    if (key === "shopStock" && month === "06" && ["2011-06-05","2011-06-12","2011-06-19","2011-06-26"].includes(date)) status = "source_cross_checked";
    if (key === "walkthroughReferences" && sources.length) status = sourceConflict ? "source_conflict" : "indexed_unverified";
    if (key === "fusionForecast" && month === "06" && calendarCoverageHasContent(value)) status = "indexed_unverified";
    if (key === "fusionForecast" && month === "06" && [2,3,4,7,9,10,12,13,14,21,24,27,28,30].some(day => date === "2011-06-"+String(day).padStart(2,"0"))) {
      status = "source_cross_checked";
      sourceLabels = ["SAMURAI GAMERS June","Megami Tensei Wiki Golden calendar"];
    }
    rows.push({key,label,status,detail:detail || (status === "not_researched" ? "Not researched or not indexed for this date. No absence is implied." : "An entry exists in the current index; independent category-level verification is still required."),sources:sourceLabels});
  };
  for (const [key,label,field] of calendarCoverageCategoryDefinitions) {
    let value = record ? record[field] : null;
    let detail = "";
    let sourceLabels = [];
    if (key === "classroomCooking") {
      value = answers;
      detail = answers.length ? "A date-specific classroom or cooking answer is indexed; verify wording, time period and source agreement." : "";
      if (date === "2011-06-12") detail = "The cooking method is listed by both June guides; the English wording varies slightly (mash/smash while hot). Treat the in-game lunch prompt as final.";
      if (date === "2011-06-29") detail = "The cooking method is listed by both June guides; wording varies slightly around cutting the opening and checking for juice. Treat the in-game lunch prompt as final.";
      sourceLabels = month === "06" ? ["SAMURAI GAMERS","Megami Tensei Wiki"] : [];
    } else if (key === "books") {
      value = datedBooks;
      detail = datedBooks.length ? "A dated book entry exists; verify first availability, stock, price and acquisition route." : "";
      sourceLabels = datedBooks.length && month === "06" ? ["Neoseeker June","Megami Tensei Wiki Golden calendar"] : [];
    } else if (key === "walkthroughReferences") {
      value = sources.length || record?.availabilitySource;
      detail = value ? (record?.availabilityNotes || dateNote.note || "A monthly/datebook source reference is attached; daily candidate lists remain route-specific.") : "";
      sourceLabels = month === "06" ? ["Neoseeker June","SAMURAI GAMERS June","Megami Tensei Wiki Golden calendar"] : sources.map(calendarCoverageSourceDisplay);
    } else if (key === "shopStock") {
      value = month === "06" ? juneShopStockAudit[date] : null;
      detail = juneShopStockAudit[date] || "";
      sourceLabels = !detail ? [] : ["2011-06-05","2011-06-12","2011-06-19","2011-06-26"].includes(date) ? ["Neoseeker June","SAMURAI GAMERS June","Megami Tensei Wiki Golden calendar"] : ["Megami Tensei Wiki Golden calendar"];
    } else if (key === "jobShifts") {
      value = null;
      detail = "Exact shift dates, accepted-job prerequisites and completion state are not comprehensively indexed. Do not infer a shift from a job posting or a Social Link candidate.";
    } else {
      detail = calendarCoverageHasContent(value) ? "" : "Not researched or not indexed for this date. Empty arrays are not verified absences.";
      if (key === "dayOffInvites" && month === "06" && !calendarCoverageHasContent(value)) {
        detail = "No special/day-off invitation entry appears in the June monthly schedule and walkthrough sources reviewed. The June 12 regular invitation is a separate category. This is a source-index absence, not a guarantee about every possible save route.";
        sourceLabels = ["Neoseeker June","SAMURAI GAMERS June","Megami Tensei Wiki Golden calendar"];
      } else {
        sourceLabels = calendarCoverageHasContent(value) && month === "06" ? ["Neoseeker","SAMURAI GAMERS","Megami Tensei Wiki"] : [];
      }
    }
    push(key,label,value,detail,sourceLabels);
  }
  if (date === "2011-06-11") {
    const row = rows.find(x => x.key === "phoneInvitations");
    row.detail = "Source conflict: the existing index places the call on June 11, while the Golden calendar matrix marks Phone 1 on June 12. Preserve both claims; call timing and invitation availability are not settled.";
    row.sources = ["Existing datebook","Neoseeker June","Megami Tensei Wiki Golden calendar"];
  }
  if (date === "2011-06-12") {
    const row = rows.find(x => x.key === "phoneInvitations");
    row.detail = "Source conflict: the Golden calendar matrix marks Phone 1 on June 12, while the existing datebook records the call on June 11. The June 12 outing is separately conditional on accepting the prior call.";
    row.sources = ["Existing datebook","Megami Tensei Wiki"];
  }
  if (date === "2011-06-12") {
    const row = rows.find(x => x.key === "invitationTriggers");
    row.status = "save_dependent";
    row.detail = "The indexed outing depends on accepting the invitation. Exact call timing remains disputed; do not show it as guaranteed.";
    row.sources = ["Existing datebook","Megami Tensei Wiki"];
  }
  return {date,month,weekday:record?.weekday || "",categories:rows,sourceNote:dateNote.note || record?.availabilityNotes || "",monthSources:month === "06" ? ["Neoseeker","SAMURAI GAMERS","Megami Tensei Wiki"] : sources};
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
