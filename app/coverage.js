// Read-only audit of the current app datasets. Counts measure indexed records, not correctness or playthrough completion.
function coverageDates(){
 const out=[];for(let d=new Date('2011-04-11T12:00:00Z');d<=new Date('2012-03-20T12:00:00Z');d.setUTCDate(d.getUTCDate()+1)){const iso=d.toISOString().slice(0,10);if(!skippedLateDate(iso))out.push(iso)}return out;
}
function coverageAudit(){
 const ds=coverageDates(),slotDays=ds.filter(d=>scheduleDay(d)).length,legacyDays=ds.filter(d=>cal[d]).length;
 const juneHangouts=Object.values(juneCalendarData).reduce((n,x)=>n+(x.eveningHangouts?.length||0),0),julyHangouts=Object.values(julyCalendarData).reduce((n,x)=>n+(x.eveningHangouts?.length||0),0);
 const augustDayCandidates=Object.values(augustCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),augustNightCandidates=Object.values(augustCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0),septemberDayCandidates=Object.values(septemberCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),septemberNightCandidates=Object.values(septemberCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0);
 const juneDayCandidates=Object.values(juneCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),juneNightCandidates=Object.values(juneCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0),julyDayCandidates=Object.values(julyCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),julyNightCandidates=Object.values(julyCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0),studyActivities=Object.values(julyCalendarData).reduce((n,x)=>n+(x.studyActivities?.length||0),0),junePhoneInvites=Object.values(juneCalendarData).reduce((n,x)=>n+(x.phoneInvitations?.length||0),0),julyPhoneInvites=Object.values(julyCalendarData).reduce((n,x)=>n+(x.phoneInvitations?.length||0),0),julyDayOffInvites=Object.values(julyCalendarData).reduce((n,x)=>n+(x.dayOffInvites?.length||0),0);
 const weatherDays=ds.filter(d=>weatherFor(d).every(w=>w&&!/not indexed|unknown/i.test(w))).length;
 const rankSets=Object.values(rankChoices).reduce((n,r)=>n+Object.keys(r).length,0);
 const enemyCount=shadows.length+thirdShadows.length;
 return [
 {group:'Daily life',name:'May 23–31 day/night activity index',status:'Indexed',count:Object.keys(mayCalendarData).length+' / 9 dates',detail:'Nine day/night records with weather, one-off interactions, conditions and per-date source verification. Detailed retrospective May 1–22 content remains intentionally out of scope.',page:'Calendar'},
 {group:'Daily life',name:'June day/night activity index',status:'Indexed',count:Object.keys(juneCalendarData).length+' / 30 dates',detail:'Thirty date records with three-slot weather, daytime/evening restrictions, daily notes, '+juneHangouts+' optional evening hangout route entries, '+juneDayCandidates+' daytime and '+juneNightCandidates+' nighttime Arcana candidates sourced from the Neoseeker daily walkthrough, plus '+junePhoneInvites+' phone-invitation trigger. Candidate lists are research-supported route examples, not guarantees.',page:'Calendar'},
 {group:'Daily life',name:'July day/night activity index',status:'Indexed',count:Object.keys(julyCalendarData).length+' / 31 dates',detail:'Thirty-one date records with three-slot weather, exam and fixed-event restrictions, conditional dungeon-clear evenings, '+julyHangouts+' optional evening hangout route entries, '+julyDayCandidates+' daytime and '+julyNightCandidates+' nighttime Arcana candidates, '+studyActivities+' study activities, '+julyPhoneInvites+' phone-invitation triggers and '+julyDayOffInvites+' day-off invitation records. Candidate lists are research-supported route examples, not guarantees.',page:'Calendar'},
 {group:'Daily life',name:'August day/night activity index',status:'Indexed',count:Object.keys(augustCalendarData).length+' / 31 dates',detail:'August datebook with three-slot weather, conditional summer-school/work and homework branches, fixed festival events, '+augustDayCandidates+' daytime and '+augustNightCandidates+' nighttime Neoseeker Arcana candidates, and source-comparison notes. Candidate lists are not guaranteed.',page:'Calendar'},
 {group:'Daily life',name:'September day/night activity index',status:'Indexed',count:Object.keys(septemberCalendarData).length+' / 30 dates',detail:'September datebook with three-slot weather, school-trip and investigation restrictions, conditional dungeon-clear availability, '+septemberDayCandidates+' daytime and '+septemberNightCandidates+' nighttime Neoseeker Arcana candidates, and source-comparison notes. Candidate lists are not guaranteed.',page:'Calendar'},
 {group:'Daily life',name:'Calendar time slots',status:'Partial',count:slotDays+' / '+ds.length+' regular-route dates',detail:legacyDays+' legacy activity summaries plus detailed May–September daybook records. Earlier and later date-specific candidate exceptions remain incomplete.',page:'Calendar'},
 {group:'Daily life',name:'Weather',status:'Partial',count:weatherDays+' / '+ds.length+' dates with two indexed slots',detail:'Audit conditions and exam-day gaps; counts do not verify accuracy.',page:'Calendar'},
 {group:'Daily life',name:'School, exams, cooking & homework',status:'Indexed',count:schoolAnswers.length+' answer records',detail:'Cross-check option positions, recipes, dates and conditional questions.',page:'Answers'},
 {group:'Daily life',name:'Social link directory',status:'Indexed',count:linkDirectory.length+' Arcana',detail:'Usual weekly schedule, rank, weather and quest-based access reference; June/July daily walkthrough candidates are indexed separately.',page:'Social links'},
 {group:'Daily life',name:'Social link choices',status:'Partial',count:Object.keys(rankChoices).length+' links · '+rankSets+' target-rank sets',detail:'Remaining manual links, club variants, optional hangouts, gifts and invitations.',page:'Social links'},
 {group:'Daily life',name:'Quests',status:'Indexed',count:quests.length+' quest records',detail:'Audit dates, requirements, rewards, material sources and deadlines.',page:'Quests'},
 {group:'Daily life',name:'Books & part-time jobs',status:'Partial',count:books.length+' book entries · 6 job summaries',detail:'32-book collection with chapters, prices and acquisition notes; audit disputed release dates, exact stat gains and work outcomes.',page:'Books & jobs'},
 {group:'Daily life',name:'Activities & shopping',status:'Partial',count:'Location and activity notes',detail:'Free errands, Aiya, fishing, gardening, bugs, scooter, cinema, vending and shopping stock / prices.',page:'Locations'},
 {group:'TV World',name:'Enemies & floors',status:'Partial',count:enemyCount+' enemy entries · 3 indexed dungeon sections',detail:'Bathhouse has a 10-floor spawn and chest index; Castle and Marukyu floor maps, full resistance matrices and later dungeons remain incomplete.',page:'Combat'},
 {group:'TV World',name:'Bathhouse floor loot',status:'Indexed',count:bathhouseFloors.length+' floor records',detail:'Common and rainy-day Shadows, normal chests and rare chests for floors 1–10. Floor 11 boss encounter is documented separately.',page:'Combat'},
 {group:'TV World',name:'Bosses & level guidance',status:'Partial',count:'Early encounter notes',detail:'Remaining bosses, party strategy, recommended levels by encounter, optional bosses and mechanics.',page:'Bosses'},
 {group:'TV World',name:'Equipment & materials',status:'Partial',count:items.length+' item reference rows',detail:'Complete equipment, prices, effects, recipe materials, drop sources and do-not-sell warnings.',page:'Inventory'},
 {group:'Velvet Room',name:'Persona compendium',status:'Partial',count:personaData.length+' curated roster picks · '+(typeof personaIndexData!=='undefined'?personaIndexData.length:0)+' researched level 22–30 index records',detail:'The searchable Index tab contains a first 20-record level 22–30 slice with base stats and affinities. It is not the full 205-Persona Golden compendium; natural skills, all lower-level fusion ingredients, recipes and detailed availability remain in research.',page:'Personas'},
 {group:'Velvet Room',name:'Fusion recipes',status:'Partial',count:Object.keys(fusionRecipes).length+' targets · '+Object.values(fusionRecipes).reduce((n,r)=>n+r.length,0)+' recipe pairs',detail:'Complete forward/reverse, triangle and special fusion, ingredient sourcing and forecast bonuses.',page:'Personas'},
 {group:'Velvet Room',name:'Skills & inheritance',status:'Partial',count:Object.keys(skillProfiles).length+' skill profiles · '+new Set(Object.values(skillCategories).flat()).size+' categorized skills',detail:'Full skill catalog, costs, damage, inheritance restrictions, natural learners, skill-card sources and eight-slot builds.',page:'Skills'},
 {group:'Velvet Room',name:'Compendium & card collection',status:'Not indexed',count:'No dedicated collection database',detail:'Track registered Personas, missing fusions, acquired skill cards and Shuffle Time rewards.',page:'Personas'},
 {group:'Completion',name:'Achievements & endings',status:'Not indexed',count:'No dedicated achievement database',detail:'Spoiler-safe achievement tracker, route-dependent requirements and missable collections.',page:'Missables'},
 {group:'Completion',name:'Data quality & verification',status:'Needs audit',count:'Record counts are not accuracy checks',detail:'Verify Golden-specific data against reliable sources and in-game checks; test desktop, iPhone and offline behavior.',page:'Sources'}
 ];
}
function dateCoverageGaps(){
 const d=state.date,rows=[];
 if(skippedLateDate(d))return [['Calendar route','This date is outside the standard regular play period. Check the game date.','Calendar']];
 if(!scheduleDay(d))rows.push(['Exact time-slot schedule','The daily restrictions are not fully indexed'+(cal[d]?'; legacy activity notes exist.':'.'),'Calendar']);
 if(weatherFor(d).some(w=>!w||/not indexed|unknown/i.test(w)))rows.push(['Weather','One or both weather slots are missing.','Calendar']);
 if(!cal[d]&&!scheduleDay(d)?.[4])rows.push(['Daily events & opportunities','No specific event note is indexed; that does not prove there is nothing to do.','Calendar']);
 const missing=linkDirectory.filter(l=>d>=l[2]&&['Day','Night','Special','Variable night'].includes(l[3])&&Number(state.links?.[l[0]]||0)>0&&Number(state.links?.[l[0]]||0)<10&&!(l[0]==='Jester'&&Number(state.links[l[0]])>=6)&&!rankChoices[l[0]]?.[Number(state.links[l[0]])+1]);
 if(missing.length)rows.push(['Next-rank dialogue missing',missing.map(l=>l[0]).join(', ')+' — no in-app choice sequence for your tracked next rank.','Social links']);
 if(!strategistActive())rows.push(['Encounter level guidance','No date-specific readiness range is indexed here; consult boss notes.','Bosses']);
 rows.push(['NPC exceptions & free errands','May–September daily candidates are indexed, but exact NPC exceptions, weather/rank outcomes, shopping stock and free activities still need verification.','Locations']);
 return rows;
}
function coverageRow(title,desc,pageName){
 return '<div class="coverage-audit-row"><div><b>'+esc(title)+'</b><p class="small">'+esc(desc)+'</p></div><button data-go="'+esc(pageName)+'">Open →</button></div>';
}
function dailyGapCard(){
 const gaps=dateCoverageGaps();
 const unrecorded=state.roster.filter(p=>!trackedSkills(p).length).length;
 const ready=quests.filter(q=>questVisible(q)&&!questExpired(q)&&questStatus(q[0])==='Collected').length;
 const accepted=quests.filter(q=>questVisible(q)&&!questExpired(q)&&questStatus(q[0])==='Accepted').length;
 const ownedBooks=books.filter(b=>state.books[b[1]]==='Owned').length;
 return card('What is missing today?', '<p class="small">Guide data gaps for '+esc(dateLabel(state.date))+' — not a list of things you forgot to do.</p>'+gaps.map(([n,d,p])=>coverageRow(n,d,p)).join('')+
 '<details><summary>My tracked progress · separate from guide gaps</summary>'+coverageRow('Quests',ready+' collected / ready to report · '+accepted+' accepted (tracked statuses)','Quests')+coverageRow('Books',ownedBooks+' marked owned but unread','Books & jobs')+coverageRow('Persona skills',state.roster.length?unrecorded+' roster entries with no recorded skills':'No Personas recorded yet','Personas')+'</details>','full');
}
function coverageHome(){
 const rows=coverageAudit(),partial=rows.filter(r=>r.status==='Partial').length,missing=rows.filter(r=>r.status==='Not indexed').length;
 return card('Guide coverage & development', '<p class="small">A live inventory of our reference data, not your game completion percentage.</p><div class="coverage-summary"><div><b>'+rows.length+'</b><span>Content areas</span></div><div><b>'+partial+'</b><span>Partial</span></div><div><b>'+missing+'</b><span>Not indexed</span></div></div>'+
 '<details><summary>See counts & upcoming content</summary>'+rows.map(r=>'<div class="coverage-audit-row"><div><b>'+esc(r.name)+'</b><p class="small">'+esc(r.count)+'</p></div><span class="coverage-state">'+esc(r.status)+'</span></div>').join('')+'</details><button data-go="Coverage">Open full coverage roadmap →</button>','full');
}
function coveragePage(){
 const rows=coverageAudit();
 return heading('Reference / development','Content coverage','Counts are calculated from the current app data. Indexed does not mean complete or verified.')+
 dailyGapCard()+['Daily life','TV World','Velvet Room','Completion'].map(g=>card(esc(g),rows.filter(r=>r.group===g).map(r=>'<section class="coverage-audit-entry"><div class="row"><b>'+esc(r.name)+'</b><span class="coverage-state">'+esc(r.status)+'</span></div><p>'+esc(r.count)+'</p><p class="small">'+esc(r.detail)+'</p><button data-go="'+esc(r.page)+'">Open reference →</button></section>').join(''))).join('')+
 card('How to read this','<p><b>Indexed:</b> a broad reference list exists; factual audit still pending. <b>Partial:</b> only some fields or records are present. <b>Not indexed:</b> no dedicated database yet. <b>Needs audit:</b> validation remains. No overall percentage is estimated because most game-wide totals are not yet verified.</p>');
}
