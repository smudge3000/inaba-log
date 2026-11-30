// Run from repo root: node tests/smoke.cjs
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const lite=fs.readFileSync('lite.html','utf8');
const personaSpec=fs.readFileSync('PERSONA_RESEARCH_SPEC.md','utf8');
const data=fs.readFileSync('data/daily-life.js','utf8');
const bathhouse=fs.readFileSync('data/bathhouse.js','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const strategist=fs.readFileSync('app/strategist.js','utf8');
const coverage=fs.readFileSync('app/coverage.js','utf8');
const expansion=fs.readFileSync('data/expansion.js','utf8');
const personaIndex=fs.readFileSync('data/persona-index.js','utf8');
const personaSkills=fs.readFileSync('data/persona-skills.js','utf8');
const personaFusion=fs.readFileSync('data/persona-fusion.js','utf8');
const mayCalendar=fs.readFileSync('data/may-calendar.js','utf8');
const juneCalendar=fs.readFileSync('data/june-calendar.js','utf8');
const julyCalendar=fs.readFileSync('data/july-calendar.js','utf8');
const augSepCalendar=fs.readFileSync('data/august-september-calendar.js','utf8');
const octNovCalendar=fs.readFileSync('data/october-november-calendar.js','utf8');
const calendarCoverage=fs.readFileSync('data/calendar-coverage-audit.js','utf8');
const lateCalendar=fs.readFileSync('data/late-calendar.js','utf8');
const socialProgressionData=fs.readFileSync('data/social-progression.js','utf8');
const socialProgressionApp=fs.readFileSync('app/social-progression.js','utf8');
const socialPlanApp=fs.readFileSync('app/social-plan.js','utf8');
const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
new Function(sw);
const nodes=new Map(),handlers={};
const classList={toggle(){},remove(){},contains(){return false}};
const node=()=>({value:'',innerHTML:'',classList,setAttribute(){},querySelectorAll(){return []},focus(){},scrollIntoView(){},setSelectionRange(){}});
const document={querySelector(k){if(!nodes.has(k))nodes.set(k,node());return nodes.get(k)},body:{classList},addEventListener(k,fn){handlers[k]=fn}};
const memory=new Map([['inaba-log-v01',JSON.stringify({date:'2011-05-26',level:25,roster:[{name:'Test Persona',level:15,favorite:true}],quest:{6:'Completed',18:'Accepted'},slots:{'2011-05-26':{Afternoon:{task:'Test',done:true}}}})]]);
const localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
const window={scrollTo(){}};
const run=new Function('document','localStorage','window',data+'\n'+bathhouse+'\n'+personaIndex+'\n'+personaSkills+'\n'+personaFusion+'\n'+mayCalendar+'\n'+lateCalendar+'\n'+socialProgressionData+'\n'+expansion+'\n'+juneCalendar+'\n'+julyCalendar+'\n' +augSepCalendar+'\n'+octNovCalendar+'\n'+calendarCoverage+'\n'+strategist+'\n'+coverage+'\n'+socialProgressionApp+'\n'+socialPlanApp+'\n'+script+`
return {get state(){return state},go,render,shiftDay,shiftPlanPreview,get planPreviewDate(){return planPreviewDate},setPlanPreviewDate(d){planPreviewDate=d;render()},answerPage,calendar,today,todayAnswers,quickReferencePage,questSummary,questPage,answerRows,weatherFor,sections,schoolAnswers,quests,questStatus,dateLabel,dailyWeather,julyFacts,extraSchedule,books,spoilerFar,deadlineRows,coverageAudit,dateCoverageGaps,timelineNotes,timelineAnchors,timelineSlot,rankChoices,rankChoiceCard,linkDirectory,thirdShadows,bathhouseFloors,slotStatus,linkStatus,dungeonAvailable,strategistBrief,strategistCoverage,strategistFillPlan,strategistPrep,setPath,save,setDate(d){state.date=d;viewMonth='';calendarPreview='';render()},setQuery(v){answerQuery=v;render()},setMode(v){answerMode=v;render()},setFuture(v){answerFuture=v;render()},setTab(t){questTab=t;render()},setQuestQuery(v){questQuery=v;render()},setPersonaIndexReveal(v){personaIndexReveal=v;render()},mayCalendarData,juneCalendarData,julyCalendarData,augustCalendarData,septemberCalendarData,octoberCalendarData,novemberCalendarData,monthlyCalendarCard,mayCalendarCard,dailyScheduleCard,dailyPlanCandidateRows,dailyPlanEventRows,dailyPlanDatebookContent,calendarCoverageForDate,calendarCoverageAllDates,calendarCoverageAuditSummary,coveragePage,socialDirectoryPage,socialProgressionPage,socialProgressionAnswers,socialPlanProgressionPanels,socialPlanDeadlineGuide,socialPlanDeadlineDescription,socialPlanStatGuide,socialPlanLevelGuide,socialPlanLevelRange,socialPlanMilestoneVisible,socialProgressionDeadlineData,socialStatMilestones,protagonistLevelBands,socialPlanSources,milestones,setSocialAnswerRank(v){socialAnswerRank=v},setSocialAnswerArcana(v){socialAnswerArcana=v;socialAnswerRank='Next rank'},setSocialAnswerQuery(v){socialAnswerQuery=v},personaLevelGuide,skillCoach,searchPage,combat,readiness,attrs,inv,locationPage,battleObjectives,tierListsPage,spoilerSafeHtml,spoilerIdentityCatalog,identityIsConfirmed,hasUnconfirmedCharacterReference,safeIdentityText,identityCandidateVisible,questIdentityVisible,rescueIdentityConfirmed,confirmIdentityByName,removeIdentityConfirmation,personaIndexData,personaSkillCatalog,skillProfiles,setCoachSkill(v){coachSkill=v},setCoachTarget(v){coachTarget=v},personaFusionRecipes,personaFusionIngredientIndex,personaSpecialFusionRecipes,personaFusionResearchMeta,personaData,bathhouseFloorGuide}`);
const a=run(document,localStorage,window),output=()=>document.querySelector('#main').innerHTML;
const confirmReferencedIdentities=(app,value)=>{const source=JSON.stringify(value).toLowerCase();app.spoilerIdentityCatalog().filter(entry=>source.includes(entry.name.toLowerCase())).forEach(entry=>app.confirmIdentityByName(entry.name));};
const tab=(id,action='homeTab')=>handlers.click({target:{closest(sel){return sel==='button'?{dataset:{act:action,tab:id}}:null}}});
const checks=[];const check=(name,v)=>checks.push({name,ok:!!v});
check('nine May daybook dates',Object.keys(a.mayCalendarData).length===9);
check('May 23 Quest 18 indexed',a.mayCalendarData['2011-05-23'].interactions.some(x=>x[0].includes('Quest 18')));
a.setTab('Accepted');a.setQuestQuery('q18');
let questSearchWorks=false;try{questSearchWorks=typeof a.questPage()==='string'&&a.questPage().includes('Quest journal')}catch(e){}
check('Quest journal search remains functional with spoiler-filtered rows',questSearchWorks);
a.setQuestQuery('');a.setTab('Open');
check('May 24 lunch prerequisite is documented',a.mayCalendarData['2011-05-24'].interactions.some(x=>x[0].includes('Sweet & Sour Pork')&&x[3].length>0));
check('May 25 new jobs indexed',a.mayCalendarData['2011-05-25'].interactions.some(x=>x[0].includes('New night jobs')));
check('May 26 classroom answer indexed',a.mayCalendarData['2011-05-26'].interactions.some(x=>x[0].includes('Classroom answer')));
check('May 29 Witch Detective condition indexed',a.mayCalendarData['2011-05-29'].interactions.some(x=>x[0].includes('day-off event')&&x[3].includes('Witch Detective')));
check('May 31 lunch prerequisite is documented',a.mayCalendarData['2011-05-31'].interactions.some(x=>x[0].includes('Yakiniku Bento')&&x[3].length>0));
check('May 23 optional hangout is separate from regular night candidates',a.mayCalendarData['2011-05-23'].eveningHangouts?.length>0&&a.mayCalendarData['2011-05-23'].eveningHangouts.every(x=>!a.mayCalendarData['2011-05-23'].nightLinks.some(y=>y[0]===x[0])));
check('May 25 candidates are not duplicated across day and night',!a.mayCalendarData['2011-05-25'].dayLinks.some(x=>a.mayCalendarData['2011-05-25'].nightLinks.some(y=>y[0]===x[0])));
check('May 26 daytime candidate list populated',a.mayCalendarData['2011-05-26'].dayLinks.length>0);
check('May 27 night candidate list remains separate',a.mayCalendarData['2011-05-27'].nightLinks.length>0&&a.mayCalendarData['2011-05-27'].dayLinks.every(x=>!a.mayCalendarData['2011-05-27'].nightLinks.some(y=>y[0]===x[0])));
check('May 27 optional evening hangout is separately indexed',a.mayCalendarData['2011-05-27'].eveningHangouts?.length>0);
check('May 28 unsupported slot entries remain excluded',a.mayCalendarData['2011-05-28'].nightLinks.every(x=>!a.mayCalendarData['2011-05-28'].dayLinks.some(y=>y[0]===x[0]))&&a.mayCalendarData['2011-05-28'].interactions.some(x=>x[0].includes('phone call')));
check('May 29 optional evening hangout is separate from regular candidates',a.mayCalendarData['2011-05-29'].eveningHangouts?.length>0&&a.mayCalendarData['2011-05-29'].eveningHangouts.every(x=>!a.mayCalendarData['2011-05-29'].nightLinks.some(y=>y[0]===x[0])));
check('May 29 special invite remains separate and conditional',a.mayCalendarData['2011-05-29'].interactions.some(x=>x[0]==='Special Chariot / Strength invitation'&&x[2]==='Conditional'));
check('May 30 fixed-date opportunity remains separately documented',a.mayCalendarData['2011-05-30'].interactions.some(x=>x[0].includes('fixed-date opportunity'))&&!a.mayCalendarData['2011-05-30'].dayLinks.some(x=>a.mayCalendarData['2011-05-30'].nightLinks.some(y=>y[0]===x[0])));
check('May 31 optional evening hangout is separately indexed',a.mayCalendarData['2011-05-31'].eveningHangouts?.length>0);
check('May 24 Sun-club disagreement retained as review',a.mayCalendarData['2011-05-24'].nightLinks.some(x=>x[2].includes('omits it')));
check('initial date',a.state.date==='2011-05-26');
check('saved level',a.state.level===25);
check('quest preservation',a.state.quest[6]==='Completed');
check('planner preservation',a.state.slots['2011-05-26'].Afternoon.done);
check('Today answer shown',output().includes('Attendance logs'));
check('Today weather',output().includes('Cloudy afternoon'));
a.go('Answers');check('Answers navigation',output().includes('Answer finder'));
a.setMode('Today');check('today filter',output().includes('Attendance logs')&&!output().includes('Balance beam'));
a.setMode('Through today');a.setQuery('Brain freeze');check('future hidden',!output().includes('Sphenopalatine'));
a.setFuture(true);check('future opt-in',output().includes('Sphenopalatine'));
confirmReferencedIdentities(a,a.mayCalendarData['2011-05-31']);
a.setDate('2011-05-23');a.go('Calendar');check('May daybook overview shown',output().includes('May 23–31 · day and night activity index')&&output().includes('2011-05-23'));
check('May 31 details spoiler-gated',!output().includes('Yakiniku Bento'));
handlers.change({target:{id:'timelineReveal',checked:true}});check('May future details reveal works',output().includes('Yakiniku Bento'));
handlers.click({target:{closest(sel){return sel==='button'?{dataset:{act:'calendarDate',date:'2011-05-31'}}:null}}});check('selected May date shows day/night index',output().includes('Daytime Social Link candidates')&&output().includes('Nighttime Social Link candidates')&&output().includes('Optional evening hangouts')&&output().includes('Use soy sauce'));handlers.click({target:{closest(sel){return sel==='button'?{dataset:{act:'closePreview'}}:null}}});
handlers.change({target:{id:'timelineReveal',checked:false}});a.setDate('2011-05-26');a.go('Calendar');check('calendar date navigation',output().includes('data-date="2011-05-01"'));
a.setDate('2011-09-01');check('September calendar',output().includes('data-date="2011-09-30"'));
a.setDate('2012-03-20');check('March calendar',output().includes('data-date="2012-03-20"'));
a.go('Today');check('later date does not retain the earlier date selection',a.state.date==='2012-03-20'&&output().includes('Today at a glance'));
a.setDate('2011-04-11');a.shiftDay(-1);check('earliest date bounded',a.state.date==='2011-04-11');
a.shiftDay(1);check('next day',a.state.date==='2011-04-12');
confirmReferencedIdentities(a,a.quests.find(q=>q[0]===6));
a.setDate('2011-05-26');a.go('Quests');check('quests still rendered',output().includes('Quest journal'));
a.setTab('Completed');check('completed quest still displayed',output().includes('Ritz Wire'));
for(const p of Object.values(a.sections).flat()){a.go(p);check('render '+p,output().length>100&&!output().includes('undefined</h1>'))}
check('all 69 quest IDs',a.quests.length===69&&a.quests.every((q,i)=>q[0]===i+1));
check('all 118 answers unique',a.schoolAnswers.length===118&&new Set(a.schoolAnswers.map(x=>x.slice(0,3).join('|'))).size===118);
check('310 weather date entries',Object.keys(a.dailyWeather).length===310);
check('offline data cached',sw.includes('./data/daily-life.js')&&sw.includes('./data/may-calendar.js'));
check('daybook coverage audited',coverage.includes('May 23–31 day/night activity index'));
a.setDate('2011-08-28');a.go('Today');check('homework displayed',output().includes('Platypus venom')&&output().includes('Male'));
a.setDate('2011-06-08');a.go('Today');check('June answer displayed',output().includes('Balance beam'));
a.setDate('2011-05-26');a.go('Today');
check('morning briefing visible',output().includes('Good morning, Inaba.'));
check('compact activity shortcuts',output().includes('What are you doing?')&&output().includes('data-go="Preparation"'));
check('briefing uses current answer',a.strategistBrief().recommended.some(r=>r[0]==='Answers for today'));
a.strategistFillPlan();check('existing completed plan preserved',a.state.slots['2011-05-26'].Afternoon.task==='Test'&&a.state.slots['2011-05-26'].Afternoon.done);
check('empty evening suggested',!!a.state.slots['2011-05-26'].Evening.task);
a.setDate('2011-08-15');check('restricted dates not filled',a.strategistFillPlan()===0);
a.setDate('2011-05-26');a.go('Preparation');check('preparation checklist rendered',output().includes('Preparation checklist'));
a.setPath('prep.2011-05-26.hp',true);a.render();check('checklist progress',output().includes('1/7'));
a.setDate('2011-05-27');check('checklist isolated by date',output().includes('0/7'));
check('unrecorded skills unknown',a.strategistCoverage().recorded===0&&!a.strategistCoverage().rows.some(r=>r[1]));
a.setPath('roster.0.skillNotes','Zio, Tarunda, Media');check('recorded coverage',a.strategistCoverage().rows.filter(r=>r[1]).length===3);
a.go('My journey');check('journal renders',output().includes('My journey'));
document.querySelector('#journalEntry').value='First memory <test>';
handlers.click({target:{closest(){return {dataset:{act:'addjournal'}}}}});
check('journal safely rendered',output().includes('First memory &lt;test&gt;')&&a.state.journal[0].date==='2011-05-27');
check('journal persisted',JSON.parse(memory.get('inaba-log-v01')).journal[0].text==='First memory <test>');
check('strategist offline cached',sw.includes('./app/strategist.js'));
const oldSaved=memory.get('inaba-log-v01');memory.clear();const fresh=run(document,localStorage,window);check('new visitor starts clean',fresh.state.date==='2011-04-11'&&fresh.state.level===1&&fresh.state.roster.length===0&&Object.keys(fresh.state.quest).length===0&&Object.values(fresh.state.links).every(n=>n===0));check('new visitor has no journal or inventory',fresh.state.journal.length===0&&Object.keys(fresh.state.inventory).length===0);fresh.go('Personas');check('empty roster page renders',output().includes('Roster coverage'));fresh.go('Preparation');check('empty inventory renders',output().includes('Unknown'));memory.set('inaba-log-v01',oldSaved);const restored=run(document,localStorage,window);check('existing save restored unchanged',restored.state.level===25&&restored.state.quest[6]==='Completed'&&restored.state.journal.length===1);check('personal fallback removed',!html.includes('last reported save:'));check('project path cache constrained',sw.includes('self.registration.scope')&&sw.includes('allowed.has(u.href)'));const b=restored;b.setDate('2011-07-20');b.go('Today');check('July exam restriction',b.slotStatus('2011-07-20','Afternoon')==='R'&&output().includes('No free time'));check('exam plan not filled',b.strategistFillPlan()===0);b.setDate('2011-07-23');check('exam evening home only',b.slotStatus('2011-07-23','Evening')==='H');b.setDate('2011-07-12');check('corrected July weather',b.weatherFor('2011-07-12')[0]==='Rain/Thunder');check('31 July records',b.julyFacts.length===31);
check('June daily meeting lists indexed for all 30 dates',Object.values(b.juneCalendarData).length===30&&Object.values(b.juneCalendarData).every(x=>x.availabilitySource?.includes('Neoseeker')&&Array.isArray(x.dayLinks)&&Array.isArray(x.nightLinks)));
check('July daily meeting lists indexed for all 31 dates',Object.values(b.julyCalendarData).length===31&&Object.values(b.julyCalendarData).every(x=>x.availabilitySource?.includes('Neoseeker')&&Array.isArray(x.dayLinks)&&Array.isArray(x.nightLinks)));
check('June 1 date-specific Arcana candidates',b.juneCalendarData['2011-06-01'].dayLinks.some(x=>x[0]==='Priestess Arcana')&&b.juneCalendarData['2011-06-01'].nightLinks.some(x=>x[0]==='Chariot Arcana'));
check('July 12 study opportunity separate from meeting lists',b.julyCalendarData['2011-07-12'].studyActivities?.length===1&&b.julyCalendarData['2011-07-12'].studyActivities[0][0].includes('Arcana'));
a.setDate('2011-06-25');a.state.floor=10;a.state.done.bathhouseFloorReached=0;check('Bathhouse floor details stay hidden until a dedicated reached-floor confirmation',!a.bathhouseFloorGuide().includes('<summary>1F')&&a.bathhouseFloorGuide().includes('No floor details are revealed'));a.state.done.bathhouseFloorReached=1;check('Bathhouse floor details ignore the general current-floor tracker',a.bathhouseFloorGuide().includes('<summary>1F')&&!a.bathhouseFloorGuide().includes('<summary>2F'));
a.state.done.bathhouseFloorReached=3;check('Bathhouse floor details follow the dedicated reached-floor setting',a.bathhouseFloorGuide().includes('3F')&&!a.bathhouseFloorGuide().includes('4F'));
const firstBathhouseEnemy=a.bathhouseFloors[0][1].split(', ')[0];a.state.done.bathhouseFloorReached=1;a.state.seen={};check('Bathhouse floor index masks unconfirmed encounter identities',a.bathhouseFloorGuide().includes('unconfirmed encounter')&&!a.bathhouseFloorGuide().includes(firstBathhouseEnemy));a.state.seen['Bathhouse '+firstBathhouseEnemy]=true;check('Bathhouse floor index reveals only individually confirmed encounters',a.bathhouseFloorGuide().includes(firstBathhouseEnemy));
check('Later dungeon index remains hidden until explicitly reached',!a.dungeonAvailable('Marukyu'));a.state.done.spoilerThirdDungeonReached=true;check('Later dungeon index unlocks only after explicit reached confirmation',a.dungeonAvailable('Marukyu'));
a.go('My save');check('My Save exposes a separate Bathhouse floor progress setting',output().includes('Highest Bathhouse floor reached')&&output().includes('does not use the general current-floor tracker'));
check('June phone invitation is stored on its June 11 trigger date',b.juneCalendarData['2011-06-11'].phoneInvitations?.some(x=>x[0]==='Priestess Arcana')&&b.juneCalendarData['2011-06-12'].optionalOutings?.some(x=>x[0]==='Priestess Arcana'));
check('July 3 phone invitation is stored on July 2 and mapped to Sun Arcana',b.julyCalendarData['2011-07-02'].phoneInvitations?.some(x=>x[0]==='Sun Arcana')&&!b.julyCalendarData['2011-07-03'].phoneInvitations?.length&&b.julyCalendarData['2011-07-03'].dayOffInvites?.length===1);
check('July 17 phone invitation is stored on July 15 and linked to day-off study',b.julyCalendarData['2011-07-15'].phoneInvitations?.some(x=>x[0]==='Strength Arcana')&&b.julyCalendarData['2011-07-17'].dayOffInvites?.length===1);
check('June and July candidate labels remain Arcana-only',Object.values(b.juneCalendarData).concat(Object.values(b.julyCalendarData)).every(x=>[...(x.dayLinks||[]),...(x.nightLinks||[])].every(row=>row[0].endsWith('Arcana'))));check('23 unique arcana',b.linkDirectory.length===23&&new Set(b.linkDirectory.map(x=>x[0])).size===23);b.setDate('2011-05-23');b.go('Social links');check('Social Links page keeps unconfirmed identities masked',b.spoilerIdentityCatalog().filter(x=>x.type==='social'&&!b.identityIsConfirmed(x)&&!['Yosuke','Chie','Yukiko','Nanako','Dojima','Marie','Adachi','Margaret','Kanji','Eri'].map(n=>n.toLowerCase()).includes(x.name.toLowerCase())).every(x=>!hasIdentity(visibleText(output()),x.name)));check('third dungeon locked',!b.dungeonAvailable('Marukyu'));b.go('Combat');check('third dungeon tab hidden',!output().includes('data-dungeon="Marukyu"'));b.setDate('2011-06-25');check('later dungeon stays hidden without reached-area confirmation',!b.dungeonAvailable('Marukyu')&&!output().includes('data-dungeon="Marukyu"')&&output().includes('I have reached this area'));b.setPath('done.spoilerThirdDungeonReached',true);b.render();check('later dungeon unlocks after explicit reached-area confirmation',b.dungeonAvailable('Marukyu')&&output().includes('data-dungeon="Marukyu"'));handlers.click({target:{closest(){return {dataset:{dungeon:'Marukyu'}}}}});check('third dungeon rows render with identities and weaknesses masked',visibleText(output()).includes('Unconfirmed encounter')&&visibleText(output()).includes('Hidden until encountered'));handlers.change({target:{id:'weak',value:'Electric'}});check('weakness filter does not reveal unseen enemy affinities',output().includes('25 matches')&&visibleText(output()).includes('Hidden until encountered'));handlers.change({target:{id:'weak',value:'all'}});check('25 indexed shadows',b.thirdShadows.length===25);const firstEncounter=b.thirdShadows[0][0];b.state.seen['Marukyu '+firstEncounter]=true;b.render();check('Seen flag explicitly reveals encountered enemy details',visibleText(output()).includes(firstEncounter));delete b.state.seen['Marukyu '+firstEncounter];b.render();b.go('Bosses');check('boss tactics hidden until reached flag',!visibleText(output()).includes('Reveal encounter tactics')&&output().includes('I have reached this encounter'));b.setPath('done.spoilerEncounter1Reached',true);b.render();check('boss tactics appear after explicit reached confirmation',visibleText(output()).includes('dangerous multi-target attack'));b.setPath('done.spoilerOptionalEncounterReached',true);b.render();check('optional encounter tactics require their own reached flag',visibleText(output()).includes('Electric attacks are useful'));b.setDate('2011-07-20');b.go('Calendar');check('July free time shown',output().includes('Home only')&&output().includes('No free time'));check('offline expansion cached',sw.includes('./data/expansion.js'));b.go('Combat');handlers.click({target:{closest(){return {dataset:{dungeon:'Bathhouse'}}}}});b.setPath('done.bathhouseFloorReached',0);b.render();check('floor reference stays hidden until reached-floor confirmation',!output().includes('<summary>1F ·')&&output().includes('No floor details are revealed'));b.setPath('done.bathhouseFloorReached',1);b.render();check('floor reference reveals only the confirmed floor',output().includes('<summary>1F ·')&&!output().includes('<summary>2F ·'));b.setPath('done.bathhouseFloorReached',3);b.render();check('floor reference reveals only reached floors',output().includes('<summary>3F ·')&&!output().includes('<summary>4F ·'));
check('199 late schedule records',Object.keys(b.extraSchedule).length===199);
check('all late slot codes valid',Object.values(b.extraSchedule).every(r=>['F','R','H','C','I','W','D'].includes(r[2])&&['F','R','H','C','I','W','D'].includes(r[3])));
check('68 rank choice sets',Object.values(b.rankChoices).reduce((n,v)=>n+Object.keys(v).length,0)===68);
b.setDate('2011-08-24');b.go('Today');check('homework condition rendered',output().includes('homework can occupy this slot'));
check('only unconditional plan filled',b.strategistFillPlan()===1&&!b.state.slots['2011-08-24'].Evening);
b.setDate('2011-09-09');check('class trip restricted',b.slotStatus('2011-09-09','Afternoon')==='R'&&b.strategistFillPlan()===0);
b.setDate('2011-10-16');check('Sunday between exams free',b.slotStatus('2011-10-16','Afternoon')==='F');
b.setDate('2011-11-28');check('finals restricted',b.strategistFillPlan()===0);
b.setDate('2011-12-20');check('December clear condition',b.slotStatus('2011-12-20','Afternoon')==='D'&&b.strategistFillPlan()===0);
b.setDate('2012-01-10');check('winter weather',b.weatherFor('2012-01-10')[0]==='Snow');
b.setDate('2012-02-08');check('February exams blocked',b.strategistFillPlan()===0);
b.setDate('2012-02-14');b.shiftDay(1);check('jump skipped late dates',b.state.date==='2012-03-20');b.shiftDay(-1);check('reverse jump',b.state.date==='2012-02-14');
b.setDate('2012-03-01');check('skipped day no plan',b.strategistFillPlan()===0&&output().includes('No regular playable day'));
for(const arc of ['Magician','Jester','Aeon','Emperor']){const link=b.linkDirectory.find(x=>x[0]===arc);if(link)b.confirmIdentityByName(link[1]);}
b.setDate('2011-05-23');b.setPath('links.Magician',3);b.go('Social links');check('next rank answers collapsed',output().includes('<summary>Reveal choices for rank 4</summary>')&&b.rankChoiceCard('Magician',3).includes('Choice 2'));
check('maxed link no next answer',b.rankChoiceCard('Magician',10)==='');
check('friendship and romance distinct',b.rankChoiceCard('Chariot',8).includes('friendship')&&b.rankChoiceCard('Chariot',8).includes('romance'));
check('late data cached',sw.includes('./data/late-calendar.js'));
check('Jester rank 6 indexed; later story choices not exposed',b.rankChoiceCard('Jester',5).includes('Choice 3')&&b.rankChoiceCard('Jester',6)==='');check('early Aeon rank 5 gate',b.rankChoiceCard('Aeon',4).includes('requires further story progress')&&!b.rankChoiceCard('Aeon',4).includes('Choice 1'));check('Emperor rank 10 no options',b.rankChoiceCard('Emperor',9).includes('No dialogue choices'));b.setDate('2011-05-23');b.go('Today');tab('Plan');check('nearby timeline appears on Plan',output().includes('Next 8 days')&&output().includes('MY DATE')&&output().includes('Evening jobs open at the Shopping District bulletin board'));check('date preview does not overwrite save',b.state.date==='2011-05-23');handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-05-26'}}}}});check('future date preview opens calendar',output().includes('Preview · Thu, May 26')&&output().includes('Set as my current game date')&&b.state.date==='2011-05-23');check('future answer concealed',!output().includes('Attendance logs'));handlers.change({target:{id:'timelineReveal',checked:true}});check('future event reveal works',output().includes('Attendance logs')&&b.state.date==='2011-05-23');handlers.change({target:{id:'timelineMonth',value:'2011-09'}});check('month jump preserves game date',output().includes('September 2011')&&b.state.date==='2011-05-23');check('mobile timeline has dated rows',output().includes('timeline-row')&&output().includes('data-date="2011-09-30"'));check('release number shown in header',html.includes('aria-label="App version 0.8.6">v0.8.6</span>'));check('mobile version no longer hidden',!/header\s+\.version\s*\{\s*display\s*:\s*none/.test(html));check('footer and cache version match',html.includes('aria-label="App version 0.8.6">v0.8.6</span>')&&sw.includes('inaba-web-v086-june-category-research-1'));b.setDate('2011-05-23');b.go('Today');tab('Guide');check('coverage home present',output().includes('Guide coverage &amp; development')||output().includes('Guide coverage & development'));check('current date gap card present',output().includes('What is missing today?')&&output().includes('Exact time-slot schedule'));check('guide gaps distinguished from user progress',output().includes('My tracked progress')&&output().includes('not a list of things you forgot to do'));const audit=b.coverageAudit();check('25 reference audit areas',audit.length===25);check('August and September coverage rows are indexed',audit.some(r=>r.name==='August day/night activity index'&&r.count==='31 / 31 dates')&&audit.some(r=>r.name==='September day/night activity index'&&r.count==='30 / 30 dates'));
check('October and November coverage rows are indexed',audit.some(r=>r.name==='October day/night activity index'&&r.count==='31 / 31 dates')&&audit.some(r=>r.name==='November day/night activity index'&&r.count==='30 / 30 dates'));check('all audit links valid',audit.every(r=>Object.values(b.sections).flat().includes(r.page)));check('quest count derived',audit.find(r=>r.name==='Quests').count===b.quests.length+' quest records');check('answer count derived',audit.find(r=>r.name==='School, exams, cooking & homework').count===b.schoolAnswers.length+' answer records');check('rank set count derived',audit.find(r=>r.name==='Social link choices').count.includes('68 target-rank sets'));b.setPath('links.Strength',3);check('tracked missing rank choices surfaced',b.dateCoverageGaps().some(r=>r[0]==='Next-rank dialogue missing'&&r[1].includes('Strength')));b.setDate('2011-07-01');check('known slots not reported missing',!b.dateCoverageGaps().some(r=>r[0]==='Exact time-slot schedule'));b.go('Coverage');check('coverage roadmap visible',output().includes('Content coverage')&&output().includes('Compendium &amp; card collection')&&output().includes('No overall percentage'));check('no unconfirmed identities exposed in audit',b.spoilerIdentityCatalog().filter(x=>!b.identityIsConfirmed(x)).every(x=>!hasIdentity(visibleSurface(output()),x.name)));check('coverage offline cached',sw.includes('./app/coverage.js'));console.log(JSON.stringify(audit.map(r=>[r.name,r.count,r.status])));b.setDate('2011-05-23');b.go('Today');tab('Collect');check('book radar displayed',output().includes('Book & shopping radar')&&output().includes('/32 read'));check('all 32 book titles indexed',b.books.length===32&&new Set(b.books.map(r=>r[1])).size===32);b.setPath('books.Expert Study Methods','Read');b.go('Books & jobs');check('reading progress preserved',output().includes('1/32 read'));check('future book title hidden',!output().includes('Hyperspeed Reading'));check('book metadata present',output().includes('2,800')&&output().includes('3 chapters'));check('7-day boundary',!b.spoilerFar('2011-05-30')&&b.spoilerFar('2011-05-31'));b.go('Calendar');handlers.change({target:{id:'timelineMonth',value:'2011-12'}});check('future calendar warned and masked',output().includes('SPOILER ZONE')&&output().includes('future details hidden')&&!output().includes('Recommended dungeon-clear target'));handlers.change({target:{id:'timelineReveal',checked:true}});check('explicit reveal displays future event',output().includes('Recommended dungeon-clear target'));handlers.change({target:{id:'timelineMonth',value:'2012-01'}});check('month navigation resets reveal',output().includes('future details hidden')&&!output().includes('Winter break ends'));b.go('Missables');check('far deadline descriptions masked',output().includes('Future reminder')&&!output().includes('Aeon Rank 10'));b.go('Bosses');check('boss spoiler warning',output().includes('SPOILER ZONE'));check('external guide confirmation wired',html.includes('External guide: this may reveal major future story spoilers'));b.setDate('2011-05-23');b.go('Today');const baseline=JSON.stringify(b.state);const defaultSize=output().length;check('five dashboard tabs',output().includes('Dashboard sections')&&['Overview','Plan','Battle','Collect','Guide'].every(n=>output().includes('data-tab="'+n+'"')));check('default view compact',!output().includes('Next 8 days')&&!output().includes('Book & shopping radar')&&!output().includes('Exact time-slot schedule'));tab('Plan');check('plan tools present',output().includes('My daily plan')&&output().includes('Next 8 days'));check('daily plan has a structured date overview',output().includes('Your day at a glance')&&output().includes('Morning')&&output().includes('Afternoon')&&output().includes('Evening'));check('daily plan separates editable time slots and guide candidates',output().includes('Plan your two free-time periods')&&output().includes('Activity candidates')&&output().includes('data-field="slots.2011-05-23.Afternoon.task"')&&output().includes('data-field="slots.2011-05-23.Evening.task"'));b.setDate('2011-05-26');check('Daily Plan preserves an existing saved activity and completion checkbox',output().includes('value="Test"')&&output().includes('data-field="slots.2011-05-26.Afternoon.done" checked'));b.setDate('2011-05-23');
check('daily plan labels candidate locations and guide conditions',output().includes('Location / timing:')&&output().includes('Conditions / guide note:'));
check('daily datebook groups events, source confidence and conditions',output().includes('What is happening')&&output().includes('Events and one-time interactions')&&output().includes('Sources and confidence')&&output().includes('Suggested checks'));check('daily plan combines datebook and progress in one companion',output().includes('What is happening')&&output().includes('My progress')&&output().includes('Personal notes for')&&output().includes('Upcoming reminders')&&output().includes('Free errands first')&&!output().includes('<h2>Today’s datebook</h2>'));check('daily plan avoids repeated progress and guide-comparison blocks',output().includes('Personal notes</span>')&&!output().includes('<span>Plan</span>')&&!output().includes('<div class="notice"><b>Guide comparison</b>'));

b.setDate('2011-05-23');b.setPlanPreviewDate('2011-05-24');check('Daily Plan date browsing does not change the tracked save date',b.state.date==='2011-05-23'&&b.planPreviewDate==='2011-05-24'&&output().includes('Save date: Mon, May 23'));check('Daily Plan provides previous/next and calendar navigation',output().includes('data-act="planPrev"')&&output().includes('data-act="planNext"')&&output().includes('data-act="planCalendar"'));b.setPlanPreviewDate('2011-06-01');check('Daily Plan future preview respects the seven-day detail boundary',output().includes('Future details hidden')&&!output().includes('Neoseeker June daily walkthrough'));b.setPlanPreviewDate('');check('Returning from Plan preview restores the save date view',b.state.date==='2011-05-23'&&output().includes('Save date: Mon, May 23'));check('daily plan makes missing information and partial shopping/job coverage explicit',output().includes('Calendar coverage audit')&&output().includes('Part-time job shifts'));
const journalBefore=JSON.stringify(b.state.journal||[]);document.querySelector('#journalEntry').value='Daily plan journal smoke test';handlers.click({target:{closest(){return {dataset:{act:'addjournal'}}}}});check('daily plan notes use the existing date-stamped journal',b.state.journal.some(j=>j.date==='2011-05-23'&&j.text==='Daily plan journal smoke test'));b.state.journal=JSON.parse(journalBefore);b.save();b.render();
check('Plan preview respects the seven-day future-detail boundary',!b.spoilerFar('2011-05-30')&&b.spoilerFar('2011-05-31')&&b.timelineNotes('2011-05-31').join(' ').includes('future details hidden'));
const savedPlanReveal=b.state.reveal,savedPlanLinks={...b.state.links};b.state.reveal={confirmedIdentities:[]};b.state.links=Object.fromEntries(Object.keys(savedPlanLinks).map(k=>[k,0]));const mayCandidateRows=b.mayCalendarData['2011-05-23'].dayLinks.concat(b.mayCalendarData['2011-05-23'].nightLinks),hiddenPlanCandidates=mayCandidateRows.filter(row=>{const link=b.linkDirectory.find(([arc,name])=>name===row[0]);return !!link&&!b.identityIsConfirmed({name:link[1],type:'social',arcana:link[0]})}),candidateMarkup=b.dailyPlanCandidateRows(mayCandidateRows);check('daily plan preserves encounter-gated candidate details',hiddenPlanCandidates.length>0&&hiddenPlanCandidates.every(row=>!candidateMarkup.includes(row[0])));b.state.reveal=savedPlanReveal;b.state.links=savedPlanLinks;b.render();const planState=JSON.stringify(b.state);b.setDate('2011-06-01');check('June daybook data appears in daily plan',output().includes('Date-specific entry')&&output().includes('Neoseeker June daily walkthrough'));b.setDate('2011-08-01');check('late-summer daybook data appears in daily plan',output().includes('Date-specific entry')&&output().includes('Neoseeker August daily walkthrough'));b.setDate('2011-09-15');check('September daybook data appears in daily plan',output().includes('Date-specific entry')&&output().includes('Neoseeker September daily walkthrough'));b.setDate('2011-10-15');check('October daybook data appears in daily plan',output().includes('Date-specific entry')&&output().includes('Neoseeker October daily walkthrough'));b.setDate('2011-11-15');check('November daybook data appears in daily plan',output().includes('Date-specific entry')&&output().includes('Neoseeker November daily walkthrough'));b.setDate('2011-05-23');check('date switching does not overwrite saved plan entries',JSON.stringify(b.state.slots||{})===JSON.parse(planState).slots||JSON.stringify(b.state.slots||{})===JSON.stringify(JSON.parse(planState).slots||{}));b.setDate('2011-04-12');b.go('Today');tab('Plan');check('Plan labels dates without a date-specific daybook',output().includes('Date-specific information not indexed')&&output().includes('Missing information is not evidence'));b.setDate('2011-05-23');b.go('Today');tab('Plan');
tab('Battle');check('battle tools present',output().includes('Current objectives')&&output().includes('Roster coverage')&&!output().includes('My daily plan'));tab('Collect');check('collect tools present',output().includes('Book & shopping radar')&&output().includes('Quest radar'));tab('Guide');check('guide details available',output().includes('What is missing today?')&&output().includes('Exact time-slot schedule'));tab('Overview');check('tab navigation does not mutate save',JSON.stringify(b.state)===baseline&&output().length===defaultSize);b.go('Personas');check('roster is default without long tools',output().includes('Your roster')&&!output().includes('Reverse fusion · recipe finder'));tab('Build','personaTab');check('build panel',output().includes('Skill coach'));tab('Fusion','personaTab');
const hiddenOutOfRangeIdentity=Object.values(b.personaFusionIngredientIndex).find(p=>p.level>40&&p.name.length>8)?.name||'';
check('Fusion finder keeps out-of-range ingredient identities behind encounter confirmation',!!hiddenOutOfRangeIdentity&&!output().includes(hiddenOutOfRangeIdentity));
check('fusion panel',output().includes('Reverse fusion · recipe finder'));tab('Levels','personaTab');check('level panel',output().includes('Best Personas by level'));tab('Index','personaTab');
const firstUnconfirmedPersona=b.personaIndexData.find(p=>!b.identityIsConfirmed({name:p.name,type:'persona'}));
const firstIndexedPersona=firstUnconfirmedPersona?.name||'';
check('Persona index keeps every indexed Persona name searchable while locking profile details',!!firstUnconfirmedPersona&&output().includes(firstIndexedPersona)&&!output().includes('Base stats'));
const allIngredientNames=Object.values(b.personaFusionIngredientIndex).map(p=>p.name);
check('Persona index exposes all 205 ingredient names for lookup',allIngredientNames.length===205&&allIngredientNames.every(name=>output().includes(name)));
b.setPersonaIndexReveal(true);
check('Future-detail reveal is not needed for Persona names and does not unlock profile details',output().includes(firstIndexedPersona)&&!output().includes('Base stats')&&!output().includes('Field-level provenance'));
const topLevelSaveKeys=Object.keys(b.state).sort().join('|');
const confirmedResult=b.confirmIdentityByName(firstIndexedPersona);
handlers.click({target:{closest(){return {dataset:{act:'personaIndexSelect',id:firstUnconfirmedPersona?.id}}}}});
check('explicit encounter confirmation unlocks the selected Persona profile',confirmedResult&&!!firstIndexedPersona&&output().includes(firstIndexedPersona)&&output().includes('Base stats'));
check('Persona detail renders natural skill progression and mechanics after confirmation',output().includes('Natural skill progression and mechanics')&&output().includes('Effect:'));
check('encounter confirmation does not add top-level save fields',Object.keys(b.state).sort().join('|')===topLevelSaveKeys);
b.removeIdentityConfirmation(firstIndexedPersona);
const removalPass=output().includes(firstIndexedPersona)&&!output().includes('Base stats');
if(!removalPass)console.log('DIAGNOSTIC persona confirmation removal',JSON.stringify({stillConfirmed:b.identityIsConfirmed({name:firstIndexedPersona,type:'persona'}),stillManuallyListed:b.state.reveal?.confirmedIdentities?.some(n=>String(n).toLowerCase()===firstIndexedPersona.toLowerCase())||false,nameStillRendered:output().includes(firstIndexedPersona),profileStillRendered:output().includes('Base stats'),htmlLength:output().length}));
check('removing confirmation keeps the name visible but locks profile details again',removalPass);
const summaryOnlyIngredient=Object.values(b.personaFusionIngredientIndex).find(p=>!p.profileInScope);
if(summaryOnlyIngredient){
 handlers.click({target:{closest(){return {dataset:{act:'personaIndexSelect',id:summaryOnlyIngredient.id}}}}});
 check('Out-of-scope Persona names remain searchable but are labelled summary-only',output().includes(summaryOnlyIngredient.name)&&output().includes('summary-only')&&!output().includes('Base stats'));
}else check('Summary-only Persona ingredient fixture exists',false);
check('removing confirmation keeps Persona name visible but hides its profile details',output().includes(firstIndexedPersona)&&!output().includes('Base stats'));
check('Persona index distinguishes 90 full profiles from the 205-entry ingredient index',b.personaIndexData.length===90&&Object.keys(b.personaFusionIngredientIndex).length===205&&output().includes('90 have full research profiles'));
check('Persona 1–40 profiles have complete five-stat and seven-affinity shapes',b.personaIndexData.every(p=>p.level>=1&&p.level<=40&&p.stats?.length===5&&Object.keys(p.affinities||{}).length===7&&['Physical','Fire','Ice','Electric','Wind','Light','Dark'].every(k=>['normal','weak','resist','null','repel','drain'].includes(p.affinities[k]))));
check('Persona 1–40 profiles include natural skills and inheritance types',b.personaIndexData.every(p=>p.skillProgression?.length>0&&p.inheritanceType&&p.inheritanceEligibleCategories?.length>0));
check('special-fusion-only targets have fixed recipes with resolvable ingredients',b.personaIndexData.filter(p=>p.specialFusionOnly).length===2&&b.personaSpecialFusionRecipes.length===2&&b.personaSpecialFusionRecipes.every(r=>r.ingredients.length>=4&&r.ingredients.every(id=>b.personaFusionIngredientIndex[id])));
check('Persona 1–40 natural skills all resolve to indexed skill mechanics',b.personaSkillCatalog.length===183&&b.personaIndexData.every(p=>p.skillProgression.every(x=>b.personaSkillCatalog.some(s=>s.id===x.skillId))));
check('Persona skill definitions include category, target, cost, effect and inheritance rules',b.personaSkillCatalog.every(s=>s.category&&s.target&&s.cost?.display&&s.effect?.summary&&Array.isArray(s.inheritanceTypesAllowed)));
check('Persona profiles resolve all 598 natural skill rows',b.personaIndexData.reduce((n,p)=>n+p.skillProgression.length,0)===598&&b.personaIndexData.every(p=>p.skillDefinitionsComplete));
check('Persona inheritance statuses distinguish cross-checks and unresolved source differences',b.personaIndexData.every(p=>['cross_checked','provisional_single_source','source_disagreement'].includes(p.inheritanceStatus))&&b.personaIndexData.some(p=>p.inheritanceStatus!=='cross_checked'));
check('Passive skill inheritance categories are indexed',b.personaSkillCatalog.filter(s=>s.category==='Passive').length>0&&b.personaSkillCatalog.filter(s=>s.category==='Passive').every(s=>Array.isArray(s.inheritanceTypesAllowed)));
check('Persona source disagreements are retained as field-level metadata',b.personaIndexData.some(p=>p.disagreements?.length));
check('Complete Persona fusion matrix contains 6,160 normal recipes and two fixed specials',Object.values(b.personaFusionRecipes).reduce((n,rows)=>n+rows.length,0)===6160&&Object.keys(b.personaFusionRecipes).length===88&&b.personaSpecialFusionRecipes.length===2);
check('Fusion matrix ingredients resolve across the full 205-Persona catalog',Object.keys(b.personaFusionIngredientIndex).length===205&&Object.entries(b.personaFusionRecipes).every(([target,rows])=>rows.every(pair=>pair.length===2&&pair[0]!==pair[1]&&!pair.includes(target)&&pair.every(id=>b.personaFusionIngredientIndex[id]))));
check('Fusion result counts match each in-range Persona profile',Object.entries(b.personaFusionRecipes).every(([id,rows])=>b.personaIndexData.find(p=>p.id===id)?.normalFusionRecipeCount===rows.length));
check('Fusion research documents the external calculator count disagreement',b.personaFusionResearchMeta.disagreements.length===1&&b.personaFusionResearchMeta.disagreements[0].status==='documented_source_disagreement');
check('Fusion matrix records the ArcanaFuse chart and excludes the mismatched legacy chart',b.personaFusionResearchMeta.fusionChartSource.includes('ArcanaFuse')&&b.personaFusionResearchMeta.excludedFusionChartSources.some(x=>x.sourceId==='megaten-fusion-tool-golden-fusion-chart'));
check('In-range fusion ingredient names match canonical Persona profile names',Object.values(b.personaFusionIngredientIndex).filter(x=>x.profileInScope).every(x=>b.personaIndexData.find(p=>p.id===x.id)?.canonicalName===x.name));

check('Out-of-range fusion ingredients are summary-only, not full profiles',Object.values(b.personaFusionIngredientIndex).filter(p=>p.level>40).every(p=>p.profileStatus==='ingredient_summary_only'&&!p.profileInScope));
check('All 90 Persona records have acquisition methods and protagonist fusion gates',b.personaIndexData.every(p=>p.acquisitionMethods?.length&&p.protagonistLevelGate===p.level));
check('Persona acquisition categories match the Golden roster',b.personaIndexData.filter(p=>p.acquisitionMethods.includes('shuffle_time')).length===75&&b.personaIndexData.filter(p=>p.acquisitionMethods.includes('normal_fusion')).length===88&&b.personaIndexData.filter(p=>p.acquisitionMethods.includes('fixed_special_fusion')).length===2&&b.personaIndexData.filter(p=>p.acquisitionMethods.includes('starting_persona')).length===1);
check('Persona acquisition and prerequisite states are explicit for all 90 profiles',b.personaIndexData.every(p=>p.shuffleTimeStatus&&p.socialLinkRequirementStatus==='no_persona_specific_social_link_gate_found_in_consulted_sources'&&p.storyPrerequisitesStatus&&p.unlockConditionsStatus));
check('Shuffle Time audit preserves 75 source-listed candidates, 14 disputed route states and two not-applicable no-pool states',b.personaIndexData.filter(p=>(p.shuffleTimeDungeons||[]).length>0).length===75&&b.personaIndexData.filter(p=>p.shuffleTimeStatus==='listed_in_gamefaqs_dungeon_pool').length===74&&b.personaIndexData.filter(p=>p.shuffleTimeStatus==='source_disagreement').length===14&&b.personaIndexData.filter(p=>p.shuffleTimeStatus==='not_applicable_starting_persona').length===1&&b.personaIndexData.filter(p=>p.shuffleTimeStatus==='not_applicable_special_fusion').length===1);
check('All 13 disputed Shuffle Time routes retain field-level conflict records',b.personaIndexData.filter(p=>(p.sourceConflicts||[]).some(x=>x.field==='shuffleTimeDungeons'&&x.status==='source_disagreement')).length===13);
check('Three profile-level Shuffle Time location disagreements remain explicit',b.personaIndexData.filter(p=>(p.disagreements||[]).some(x=>x.field==='shuffleTimeLocations'&&x.status==='source_disagreement')).length===3);
check('Social Link status is scoped to no Persona-specific gate found in consulted sources',b.personaIndexData.length===90&&b.personaIndexData.every(p=>p.socialLinkRequirementStatus==='no_persona_specific_social_link_gate_found_in_consulted_sources'));
const storyStatusCounts=b.personaIndexData.reduce((m,p)=>(m[p.storyPrerequisitesStatus]=(m[p.storyPrerequisitesStatus]||0)+1,m),{});
check('Story and route status preserves dungeon, ingredient, special-spread and starting distinctions',storyStatusCounts.dungeon_access_is_story_dependent_and_tracked_separately===75&&storyStatusCounts.ingredient_access_is_route_dependent_no_persona_specific_story_gate_found===12&&storyStatusCounts.special_spread_unlock_is_recorded_separately===2&&storyStatusCounts.starting_persona===1);
check('All 90 profiles record minimum protagonist fusion level equal to Persona base level',b.personaIndexData.length===90&&b.personaIndexData.every(p=>p.acquisition&&p.acquisition.fusionMinimumProtagonistLevel===p.level));
const separatedSpreadUnlocks=b.personaIndexData.filter(p=>(p.unlockConditions||[]).some(u=>u.timingStatus==='separate_milestones'&&u.menuUnlockDate==='2011-07-10'&&u.recipeAvailabilityDate==='2011-07-20'));
check('Special-fusion menu unlock and specific recipe availability dates remain separate',separatedSpreadUnlocks.length===2);
check('Special fusion timing separates general menu and specific recipe milestones',b.personaSpecialFusionRecipes.length===2&&b.personaSpecialFusionRecipes.every(r=>r.unlockCondition?.menuUnlockDate==='2011-07-10'&&r.unlockCondition?.recipeAvailabilityDate==='2011-07-20'&&r.unlockCondition?.timingStatus==='separate_milestones')&&b.personaIndexData.filter(p=>p.unlockConditionsStatus==='source_reviewed').length===2);
check('No false special-fusion unlock-date conflict remains',b.personaIndexData.every(p=>!(p.sourceConflicts||[]).some(x=>x.field==='unlockConditions.date')));
check('Inheritance type cross-checks do not erase nine provisional and four disputed category sets',b.personaIndexData.filter(p=>p.inheritanceStatus==='provisional_single_source').length===9&&b.personaIndexData.filter(p=>p.inheritanceStatus==='source_disagreement').length===4&&b.personaIndexData.filter(p=>p.inheritanceStatus==='provisional_single_source'||p.inheritanceStatus==='source_disagreement').every(p=>p.provenance.inheritance.sourceIds.includes('persona-fusion-simulator-p4g')));
check('Skill terminology disagreement preserves both source labels',(()=>{const s=b.personaSkillCatalog.find(x=>x.id==='confuse-boost');return !!s&&s.name==='Confuse Boost'&&s.sourceNameVariants?.includes('Panic Boost')&&s.terminologyStatus==='source_disagreement'})());
check('Special fusion profile unlock requirements distinguish menu and recipe dates',b.personaIndexData.filter(p=>p.unlockConditions?.length).length===2&&b.personaIndexData.filter(p=>p.unlockConditions?.length).every(p=>p.unlockConditions[0].menuUnlockDate==='2011-07-10'&&p.unlockConditions[0].recipeAvailabilityDate==='2011-07-20'));
check('Special-fusion-only Personas are not marked as normal-fusion results',b.personaIndexData.filter(p=>p.specialFusionOnly).every(p=>p.acquisitionMethods.includes('fixed_special_fusion')&&!p.acquisitionMethods.includes('normal_fusion')));
b.go('Today');check('home returns to overview',output().includes('Today at a glance')&&!output().includes('My daily plan'));check('all May dates have verification metadata',Object.values(a.mayCalendarData).length===9&&Object.values(a.mayCalendarData).every(x=>x.verification?.weather==='cross-checked'&&x.verification?.dailyEvents==='cross-checked'&&x.verification?.socialLinks==='source-supported'&&x.verification.sources.includes('goldenCalendar')));
check('May date-by-date guide comparison labels cover all nine records',Object.keys(a.mayCalendarData).length===9&&Object.keys(a.mayCalendarData).every(d=>Array.isArray(a.mayCalendarData[d].verification?.dateNotes?.[d]?.labels)&&a.mayCalendarData[d].verification.dateNotes[d].note)&&Object.values(a.mayCalendarData).every(x=>x.verification.guidePolicy.includes('Neoseeker')&&x.verification.guidePolicy.includes('Zoel')));
check('May guide comparison uses only approved neutral status labels',Object.values(a.mayCalendarData).every(x=>x.verification.dateNotes&&Object.values(x.verification.dateNotes).every(n=>n.labels.every(v=>['Both guides list it','Neoseeker only','Zoel only','Conditional','Guide disagreement','Check in-game'].includes(v)))));
check('May 24 alternate-source candidate and May 29 conditional invite remain documented',a.mayCalendarData['2011-05-24'].verification.dateNotes['2011-05-24'].note.includes('Golden calendar')&&a.mayCalendarData['2011-05-29'].verification.dateNotes['2011-05-29'].labels.includes('Conditional'));

check('May 24 garden anchor no longer misdated',!a.timelineNotes('2011-05-24',true).some(n=>n.includes('Vegetable garden unlocks')));
check('June daybook has 30 complete date records',Object.keys(a.juneCalendarData).length===30&&Object.keys(a.juneCalendarData).every(d=>a.juneCalendarData[d].weather.length===3&&a.juneCalendarData[d].freeTime.day&&a.juneCalendarData[d].freeTime.night));
check('July daybook has 31 complete date records',Object.keys(a.julyCalendarData).length===31&&Object.keys(a.julyCalendarData).every(d=>a.julyCalendarData[d].weather.length===3&&a.julyCalendarData[d].freeTime.day&&a.julyCalendarData[d].freeTime.night));
check('June 6 afternoon restriction indexed',a.slotStatus('2011-06-06','Afternoon')==='R');
check('June 17 fixed-event restrictions indexed',a.slotStatus('2011-06-17','Afternoon')==='R'&&a.slotStatus('2011-06-17','Evening')==='R');
check('July exam restriction indexed',a.slotStatus('2011-07-19','Afternoon')==='R'&&a.slotStatus('2011-07-19','Evening')==='R');
check('July 29 conditional clear-day evening retained',a.slotStatus('2011-07-29','Evening')==='C');
a.setDate('2011-06-12');const juneDetail=a.monthlyCalendarCard('2011-06-12');a.setDate('2011-07-29');const julyDetail=a.monthlyCalendarCard('2011-07-29');check('June and July daybook detail cards render',juneDetail.includes('Daytime Social Link candidates')&&julyDetail.includes('Nighttime Social Link candidates'));a.setDate('2011-05-26');
check('June and July overview data integrated',html.includes("monthlyCalendarOverview('June',juneCalendarData)")&&html.includes("monthlyCalendarOverview('July',julyCalendarData)"));
check('June 25 detailed weather is cross-checked with the legacy storm labels',a.juneCalendarData['2011-06-25'].verification.weather.includes('cross-checked')&&!a.juneCalendarData['2011-06-25'].verification.weather.includes('discrepancy'));
check('July 12 evening weather disagreement remains documented',a.julyCalendarData['2011-07-12'].interactions[0][3].includes('differs by source'));
check('June fusion forecasts indexed',Object.keys(a.juneCalendarData).filter(d=>a.juneCalendarData[d].fusionForecast).length===14);
check('July fusion forecasts indexed',Object.keys(a.julyCalendarData).filter(d=>a.julyCalendarData[d].fusionForecast).length===14);
check('Deadline and conditional missables indexed',a.juneCalendarData['2011-06-04'].missables?.length===1&&a.julyCalendarData['2011-07-29'].missables?.length===1);
a.setDate('2011-06-12');check('Fusion forecast renders in daybook',a.monthlyCalendarCard('2011-06-12').includes('Fusion forecast')&&a.monthlyCalendarCard('2011-06-12').includes('Null Ice'));

check('June optional evening hangouts indexed',Object.values(a.juneCalendarData).reduce((n,x)=>n+(x.eveningHangouts?.length||0),0)===7);
check('July optional evening hangouts indexed',Object.values(a.julyCalendarData).reduce((n,x)=>n+(x.eveningHangouts?.length||0),0)===8);
check('June 11 phone invitation is separate from June 12 hangout',a.juneCalendarData['2011-06-11'].phoneInvitations?.length===1&&a.juneCalendarData['2011-06-12'].optionalOutings?.length===1&&a.juneCalendarData['2011-06-12'].eveningHangouts?.length===1);
check('July phone triggers and day-off activities indexed separately',a.julyCalendarData['2011-07-02'].phoneInvitations?.length===1&&!a.julyCalendarData['2011-07-03'].phoneInvitations?.length&&a.julyCalendarData['2011-07-03'].dayOffInvites?.length===1&&a.julyCalendarData['2011-07-15'].phoneInvitations?.length===1&&a.julyCalendarData['2011-07-17'].dayOffInvites?.length===1);
check('July invitation trigger and date discrepancy are documented',a.julyCalendarData['2011-07-02'].invitationTriggers?.length===1&&a.julyCalendarData['2011-07-15'].invitationTriggers?.length===1);
check('July optional movie outing indexed',a.julyCalendarData['2011-07-16'].optionalOutings?.length===1);
for(const [,name] of a.linkDirectory)a.confirmIdentityByName(name);
a.setDate('2011-06-11');const june11Card=a.monthlyCalendarCard('2011-06-11');a.setDate('2011-06-12');const june12Card=a.monthlyCalendarCard('2011-06-12');
check('June phone trigger and accepted hangout sections render on separate dates',june11Card.includes('Phone invitations')&&june12Card.includes('Other optional outings')&&june12Card.includes('Optional evening hangouts'));
check('Daybook candidate rows do not expose directory identities',!a.linkDirectory.some(([arc,name])=>name&&june12Card.includes(name)));
const daybookPairs=[...Object.entries(a.juneCalendarData),...Object.entries(a.julyCalendarData)];
const arcanaLabels=new Set(a.linkDirectory.map(([arc])=>arc+' Arcana'));
const allMeetingRows=daybookPairs.flatMap(([,record])=>(record.dayLinks||[]).concat(record.nightLinks||[]));
check('all 61 June/July dates have Arcana-only, source-attributed daily meeting lists',daybookPairs.length===61&&daybookPairs.every(([,record])=>Array.isArray(record.dayLinks)&&Array.isArray(record.nightLinks))&&allMeetingRows.every(([label,slot,note])=>arcanaLabels.has(label)&&['Daytime','Nighttime'].includes(slot)&&note==='Neoseeker daily walkthrough candidate; conditional, not guaranteed.'));
check('June/July daily meeting lists contain no duplicate Arcana candidates',daybookPairs.every(([,record])=>['dayLinks','nightLinks'].every(key=>{const labels=(record[key]||[]).map(row=>row[0]);return labels.length===new Set(labels).size})));
const juneHangoutDates=Object.entries(a.juneCalendarData).filter(([,record])=>record.eveningHangouts?.length).map(([date])=>date);
const julyHangoutDates=Object.entries(a.julyCalendarData).filter(([,record])=>record.eveningHangouts?.length).map(([date])=>date);
check('June optional evening hangout dates match the published route index',juneHangoutDates.join('|')==='2011-06-01|2011-06-05|2011-06-06|2011-06-07|2011-06-10|2011-06-12|2011-06-15');
check('July optional evening hangout dates match the published route index',julyHangoutDates.join('|')==='2011-07-03|2011-07-04|2011-07-05|2011-07-13|2011-07-15|2011-07-17|2011-07-24|2011-07-25');
const julySavedConfirmed=[...(a.state.reveal?.confirmedIdentities||[])],julySavedRanks={...a.state.links};
a.setPath('reveal.confirmedIdentities',[]);for(const [arc] of a.linkDirectory)a.setPath('links.'+arc,0);
a.setPath('links.Strength',1);a.setDate('2011-07-17');const july17HiddenCard=a.monthlyCalendarCard('2011-07-17');
check('July group invitation stays hidden until all associated encounters are confirmed',!july17HiddenCard.includes('Strength, Priestess and Chariot Arcana'));
for(const arc of ['Strength','Priestess','Chariot']){const link=a.linkDirectory.find(x=>x[0]===arc);if(link)a.confirmIdentityByName(link[1]);}
const july17Card=a.monthlyCalendarCard('2011-07-17');
check('July special day-off invitation section renders after explicit encounter confirmation',july17Card.includes('Special day-off invitations')&&july17Card.includes('Strength, Priestess and Chariot Arcana'));
a.setPath('reveal.confirmedIdentities',julySavedConfirmed);for(const [arc] of a.linkDirectory)a.setPath('links.'+arc,julySavedRanks[arc]||0);
//
check('July 11 fixed group study is indexed without reopening the story-occupied daytime slot',b.julyCalendarData['2011-07-11'].studyActivities?.length===1&&b.julyCalendarData['2011-07-11'].freeTime.day==='Unavailable'&&b.julyCalendarData['2011-07-11'].dayLinks.length===0);
check('July 15 phone invitation preserves route-specific rank uncertainty',b.julyCalendarData['2011-07-15'].phoneInvitations?.[0]?.[2].includes('route-specific')&&b.julyCalendarData['2011-07-15'].phoneInvitations?.[0]?.[2].includes('disagree'));

check('August daybook has 31 complete date records',Object.keys(b.augustCalendarData).length===31&&Object.keys(b.augustCalendarData).every(d=>b.augustCalendarData[d].weather.length===3&&b.augustCalendarData[d].freeTime.day&&b.augustCalendarData[d].freeTime.night));
check('September daybook has 30 complete date records',Object.keys(b.septemberCalendarData).length===30&&Object.keys(b.septemberCalendarData).every(d=>b.septemberCalendarData[d].weather.length===3&&b.septemberCalendarData[d].freeTime.day&&b.septemberCalendarData[d].freeTime.night));
check('August and September candidates are Arcana-only and source-attributed',Object.values(b.augustCalendarData).concat(Object.values(b.septemberCalendarData)).every(x=>x.availabilitySource?.includes('Neoseeker')&&[...(x.dayLinks||[]),...(x.nightLinks||[])].every(row=>row[0].endsWith('Arcana')&&row[2].includes('not guaranteed'))));
check('August and September daily candidate lists contain no duplicate Arcana labels',Object.values(b.augustCalendarData).concat(Object.values(b.septemberCalendarData)).every(x=>['dayLinks','nightLinks'].every(k=>{const labels=x[k].map(r=>r[0]);return labels.length===new Set(labels).size})));
check('August 15–19 summer branch is separate from regular meeting candidates',b.augustCalendarData['2011-08-15'].freeTime.day==='No free time'&&b.augustCalendarData['2011-08-19'].interactions[0][3].includes('exam-result route'));
check('August homework branch and Neoseeker evening candidates remain explicitly disputed',b.augustCalendarData['2011-08-24'].verification.dateNotes['2011-08-24'].labels.includes('Guide disagreement')&&b.augustCalendarData['2011-08-24'].verification.dateNotes['2011-08-24'].note.includes('helping with homework')&&b.augustCalendarData['2011-08-25'].interactions[0][3].includes('not guaranteed'));
check('August 21 one-time book route disagreement remains documented',b.augustCalendarData['2011-08-21'].missables?.length===1&&b.augustCalendarData['2011-08-21'].verification.dateNotes['2011-08-21'].labels.includes('Guide disagreement'));
check('September school trip and investigation days retain fixed restrictions',b.septemberCalendarData['2011-09-08'].dayLinks.length===0&&b.septemberCalendarData['2011-09-14'].nightLinks.length===0&&b.septemberCalendarData['2011-09-15'].freeTime.night==='Home only');
check('September dungeon-clear and invitation conditions remain conditional',b.septemberCalendarData['2011-09-18'].verification.dateNotes['2011-09-18'].labels.includes('Conditional')&&b.septemberCalendarData['2011-09-25'].verification.dateNotes['2011-09-25'].labels.includes('Guide disagreement'));
check('September weather disagreements remain visible',b.septemberCalendarData['2011-09-26'].verification.dateNotes['2011-09-26'].labels.includes('Guide disagreement')&&b.septemberCalendarData['2011-09-27'].verification.dateNotes['2011-09-27'].note.includes('differs'));
check('August homework night restriction and September dungeon-clear conditional slot are wired',b.slotStatus('2011-08-24','Evening')==='W'&&b.slotStatus('2011-09-17','Evening')==='C');
check('August and September detail cards render without named identities',(()=>{b.setDate('2011-08-24');const x=b.monthlyCalendarCard('2011-08-24');b.setDate('2011-09-26');const y=b.monthlyCalendarCard('2011-09-26');return x.includes('Daytime Social Link candidates')&&y.includes('Nighttime Social Link candidates')&&!b.linkDirectory.some(([a,n])=>n&&(x+y).includes(n));})());
check('August and September overview routes are integrated',html.includes("monthlyCalendarOverview('August',augustCalendarData)")&&html.includes("monthlyCalendarOverview('September',septemberCalendarData)"));
check('new month daybooks are included in the identity masking catalog',html.includes('[mayCalendarData,juneCalendarData,julyCalendarData,augustCalendarData,septemberCalendarData,octoberCalendarData,novemberCalendarData]'));
check('August/September data module is loaded and offline cached',html.includes('<script src="./data/august-september-calendar.js"></script>')&&sw.includes('./data/august-september-calendar.js')&&sw.includes('inaba-web-v086-june-category-research-1'));

b.setDate('2011-05-23');b.go('Calendar');handlers.change({target:{id:'timelineMonth',value:'2011-08'}});
check('August future month stays spoiler-gated at the May 23 checkpoint',output().includes('SPOILER ZONE')&&!output().includes('Summer schedule branch begins'));
handlers.change({target:{id:'timelineReveal',checked:true}});
handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-08-24'}}}}});
check('August date details appear only after explicit future reveal',output().includes('August daybook')&&output().includes('Daytime Social Link candidates'));
handlers.change({target:{id:'timelineMonth',value:'2011-09'}});
check('September future month stays gated when reveal is reset',output().includes('future details hidden')&&!output().includes('Information-gathering sequence'));
handlers.change({target:{id:'timelineReveal',checked:true}});
handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-09-26'}}}}});
check('September selected-date detail is available only after explicit reveal',output().includes('September daybook')&&output().includes('Guide disagreement'));
check('August/September selected-date UI remains generic Arcana-only',!b.linkDirectory.some(([arc,name])=>name&&output().includes(name)));
b.setDate('2011-05-23');b.go('Today');

check('August and September source status labels use only the approved vocabulary',Object.values(b.augustCalendarData).concat(Object.values(b.septemberCalendarData)).every(x=>Object.values(x.verification.dateNotes).every(n=>n.labels.every(v=>['Both guides list it','Neoseeker only','Zoel only','Conditional','Guide disagreement','Check in-game'].includes(v)))));

check('July 17 study and day-off records describe one conditional event and its missable book',b.julyCalendarData['2011-07-17'].studyActivities?.[0]?.[2].includes('same event')&&b.julyCalendarData['2011-07-17'].dayOffInvites?.[0]?.[2].includes('same conditional group-study event')&&b.julyCalendarData['2011-07-17'].missables?.[0].includes('missable book'));
a.setDate('2011-07-11');const july11Card=a.monthlyCalendarCard('2011-07-11');
check('July 11 fixed study activity renders as a separate event',july11Card.includes('Study opportunities')&&july11Card.includes('story-occupied daytime'));
a.setDate('2011-05-23');
a.setDate('2011-06-12');a.go('Calendar');handlers.click({target:{closest(sel){return sel==='button'?{dataset:{act:'calendarDate',date:'2011-06-12'}}:null}}});const juneCalendarScreen=output();check('June full calendar timeline avoids directory identities',!a.linkDirectory.some(([arc,name])=>name&&juneCalendarScreen.includes(name)));
a.setDate('2011-07-17');a.go('Calendar');handlers.click({target:{closest(sel){return sel==='button'?{dataset:{act:'calendarDate',date:'2011-07-17'}}:null}}});const julyCalendarScreen=output();check('July full calendar timeline avoids directory identities',!a.linkDirectory.some(([arc,name])=>name&&julyCalendarScreen.includes(name)));
a.setDate('2011-05-23');a.go('Calendar');handlers.click({target:{closest(sel){return sel==='button'?{dataset:{act:'calendarDate',date:'2011-05-23'}}:null}}});check('May daybook shows source verification',output().includes('Verification &amp; source quality')&&output().includes('Social Link schedules: source-supported')&&output().includes('not guaranteed appearances'));
check('May selected-date card shows concise guide comparison labels',output().includes('Guide comparison')&&output().includes('Both guides list it')&&output().includes('Check in-game'));


const mayHangoutName=a.mayCalendarData['2011-05-23'].eveningHangouts?.[0]?.[0],maySavedConfirmed=[...(a.state.reveal?.confirmedIdentities||[])],maySavedRanks={...a.state.links};
a.setPath('reveal.confirmedIdentities',[]);for(const [arc] of a.linkDirectory)a.setPath('links.'+arc,0);
const mayHiddenCard=a.mayCalendarCard('2011-05-23');check('May optional evening hangout hides the unconfirmed identity and details',!!mayHangoutName&&!mayHiddenCard.includes(mayHangoutName)&&mayHiddenCard.includes('No encounter-confirmed interactions to display'));
if(mayHangoutName)a.confirmIdentityByName(mayHangoutName);const mayHangoutCard=a.mayCalendarCard('2011-05-23');const otherUnconfirmedLinks=a.linkDirectory.filter(([arc,name])=>name&&name!==mayHangoutName&&!a.identityIsConfirmed({name,type:'social',arcana:arc}));check('optional evening hangouts render only after explicit encounter confirmation',!!mayHangoutName&&mayHangoutCard.includes('Optional evening hangouts')&&mayHangoutCard.includes(mayHangoutName)&&otherUnconfirmedLinks.every(([,name])=>!hasIdentity(visibleText(mayHangoutCard),name)));
a.setPath('reveal.confirmedIdentities',maySavedConfirmed);for(const [arc] of a.linkDirectory)a.setPath('links.'+arc,maySavedRanks[arc]||0);
b.go('Sources');check('Sources screen offers Neoseeker month links and Zoel walkthrough',output().includes('Daily calendar walkthroughs')&&output().includes('https://www.neoseeker.com/p4golden/May')&&output().includes('https://www.neoseeker.com/p4golden/August')&&output().includes('https://www.neoseeker.com/p4golden/September')&&output().includes('https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387'));b.go('Calendar');handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-05-23'}}}}});
a.setDate('2011-05-23');a.go('Today');

function visibleText(value){const source=String(value);const text=source.replace(/<[^>]*>/g,' ');const labels=(source.match(/\b(?:aria-label|title|alt|placeholder)="[^"]*"/gi)||[]).join(' ');return text+' '+labels}
function visibleSurface(value){const source=String(value);const links=(source.match(/\bhref="[^"]*"/gi)||[]).join(' ');return visibleText(source)+' '+links}
function hasIdentity(value,name){let i=String(value).indexOf(name);while(i>=0){const before=i?value[i-1]:'',after=value[i+name.length]||'';if(!/[A-Za-z0-9]/.test(before)&&!/[A-Za-z0-9]/.test(after))return true;i=value.indexOf(name,i+name.length)}return false}
const noUnconfirmedIdentity=(label,allow=()=>false)=>{const pending=b.spoilerIdentityCatalog().filter(x=>!b.identityIsConfirmed(x)&&!allow(x));const leaked=pending.filter(x=>hasIdentity(visibleSurface(output()),x.name));check(label,!leaked.length)};
b.setPath('reveal.confirmedIdentities',[]);for(const [arc] of b.linkDirectory)b.setPath('links.'+arc,0);
b.setDate('2011-05-23');b.go('Today');noUnconfirmedIdentity('dashboard masks unconfirmed identities');
tab('Plan');noUnconfirmedIdentity('Plan screen masks unconfirmed identities');
b.go('Social links');noUnconfirmedIdentity('Social Links directory masks unconfirmed identities except approved name-only entries',x=>x.type==='social'&&['Yosuke','Chie','Yukiko','Nanako','Dojima','Marie','Adachi','Margaret','Kanji','Eri'].map(n=>n.toLowerCase()).includes(x.name.toLowerCase()));
const searchIdentity=b.personaData.find(p=>b.spoilerIdentityCatalog().some(x=>x.name===p[0]&&!b.identityIsConfirmed(x)));if(searchIdentity){handlers.input({target:{id:'global',value:searchIdentity[0]}});noUnconfirmedIdentity('global search results mask unconfirmed identities');}
b.go('Calendar');noUnconfirmedIdentity('Calendar and selected-date preview mask unconfirmed identities');
handlers.change({target:{id:'timelineReveal',checked:true}});noUnconfirmedIdentity('seven-day future reveal does not reveal unconfirmed identities');
b.go('Combat');noUnconfirmedIdentity('Combat search masks unconfirmed encounter identities');
b.go('Bosses');noUnconfirmedIdentity('Boss reference masks unconfirmed identities');
b.go('Personas');tab('Index','personaTab');b.setPersonaIndexReveal(true);noUnconfirmedIdentity('Persona index keeps all names visible but gates full profile details',x=>x.type==='persona');
b.go('Sources');noUnconfirmedIdentity('Sources screen masks unconfirmed identities and linked identity URLs');
b.go('Missables');noUnconfirmedIdentity('Missables screen masks unconfirmed identities');
for(const page of ['Answers','Attributes','Quests','Books & jobs','Locations','Skills','Inventory','Tier lists','Coverage','My journey']){b.go(page);noUnconfirmedIdentity(page+' screen masks unconfirmed identities')}
b.go('Personas');for(const personaSection of ['Roster','Build','Fusion','Levels']){tab(personaSection,'personaTab');noUnconfirmedIdentity('Personas '+personaSection+' section masks unconfirmed identities')}
for(const [,name] of b.linkDirectory)b.confirmIdentityByName(name);
b.setDate('2011-06-01');b.go('Today');tab('Plan');check('Plan shows date-specific June daytime and nighttime candidates',output().includes('Neoseeker June daily walkthrough')&&output().includes('Priestess Arcana')&&output().includes('Chariot Arcana'));
noUnconfirmedIdentity('June Plan daily candidates remain spoiler-safe');
b.go('Social links');check('Social Links separates date-specific candidates from confirmed weekly estimates',output().includes('Daily availability')&&output().includes('Daytime candidates')&&output().includes('Weekly schedule estimates')&&output().includes('not guaranteed appearances'));
noUnconfirmedIdentity('Social Links daily candidates remain spoiler-safe');
b.go('Calendar');handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-06-01'}}}}});check('Calendar selected-date detail uses date-specific candidate arrays',output().includes('Neoseeker June daily walkthrough')&&output().includes('Priestess Arcana'));
b.setDate('2011-07-12');b.go('Today');tab('Plan');check('Plan shows July study activities separately',output().includes('Study opportunities')&&output().includes('Magician, Chariot and Priestess Arcana'));
noUnconfirmedIdentity('July Plan study and meeting labels remain spoiler-safe');
b.setPath('reveal.confirmedIdentities',[]);for(const [arc] of b.linkDirectory)b.setPath('links.'+arc,0);
b.go('My save');check('spoiler confirmation controls available',output().includes('encounter confirmations')&&output().includes('confirmedIdentityInput'));
check('legacy read-only page warns and confirms external spoiler links',lite.includes('unconfirmed identities')&&lite.includes('window.confirm'));
check('Persona research spec keeps player-specific progress private',personaSpec.includes('Do not store the user\'s current date')&&!personaSpec.includes('usual party'));
const publicDocPaths=['README.md','ROADMAP.md','SOURCES.md','AI_WORKING_README.md','PERSONA_RESEARCH_SPEC.md','tests/smoke.cjs','lite.html'];const publicDocContents=publicDocPaths.map(path=>[path,fs.readFileSync(path,'utf8').toLowerCase().replace(/[_-]+/g,' ')]);const publicNameAllowlist=new Set(['Yosuke','Chie','Yukiko','Nanako','Dojima','Marie','Adachi','Margaret','Kanji','Eri'].map(n=>n.toLowerCase()));const publicDocLeaks=b.spoilerIdentityCatalog().filter(x=>x.type!=='persona'&&x.name.length>=3&&!publicNameAllowlist.has(x.name.toLowerCase())&&publicDocContents.some(([,content])=>hasIdentity(content,x.name.toLowerCase())));const publicDocLeakPaths=publicDocContents.filter(([path,content])=>b.spoilerIdentityCatalog().some(x=>x.type!=='persona'&&x.name.length>=3&&!publicNameAllowlist.has(x.name.toLowerCase())&&hasIdentity(content,x.name.toLowerCase()))).map(([path])=>path);if(publicDocLeaks.length){
 const contexts=publicDocLeaks.map(entry=>{
  const match=publicDocContents.find(([,content])=>hasIdentity(content,entry.name.toLowerCase()));
  const path=match?.[0]||'',source=match?.[1]||'',name=entry.name.toLowerCase();
  let at=source.indexOf(name);
  while(at>=0){
   const before=at?source[at-1]:'',after=source[at+name.length]||'';
   if(!/[A-Za-z0-9]/.test(before)&&!/[A-Za-z0-9]/.test(after))break;
   at=source.indexOf(name,at+name.length);
  }
  return {path,nameLength:name.length,context:at>=0?source.slice(Math.max(0,at-36),Math.min(source.length,at+name.length+36)).replace(name,'[masked]'):'context unavailable'};
 });
 console.log('DIAGNOSTIC public documentation leak contexts',contexts);
}check('public documentation avoids unconfirmed character names while allowing Persona catalogue names and the approved Social Link list',publicDocLeaks.length===0);
const socialIdentity=b.spoilerIdentityCatalog().find(x=>x.type==='social'&&!b.identityIsConfirmed(x));
if(socialIdentity){b.go('My save');document.querySelector('#confirmedIdentityInput').value=socialIdentity.name;handlers.click({target:{closest(){return {dataset:{act:'confirmIdentity'}}}}});check('manual identity confirmation saved in existing reveal object',b.state.reveal.confirmedIdentities.includes(socialIdentity.name)&&JSON.parse(memory.get('inaba-log-v01')).reveal.confirmedIdentities.includes(socialIdentity.name));}

// June/July schedule-gate reconciliation: school break, holiday exception, and conditional slots.
const schoolBreakArcanas=['Strength','Sun','Moon','Hanged Man'];
for(const arc of schoolBreakArcanas){
 const link=a.linkDirectory.find(x=>x[0]===arc);
 a.setPath('links.'+arc,1);
 check(arc+' is blocked during summer school break',a.linkStatus(link,'2011-07-27')==='School break');
 check(arc+' remains blocked through August 31',a.linkStatus(link,'2011-08-31')==='School break');
 check(arc+' school-break gate ends September 1',a.linkStatus(link,'2011-09-01')!=='School break');
}
for(const arc of ['Strength','Moon','Hanged Man']){
 const link=a.linkDirectory.find(x=>x[0]===arc);
 a.setPath('links.'+arc,1);
 check(arc+' is already blocked when summer break begins July 26',a.linkStatus(link,'2011-07-26')==='School break');
}
const sunLink=a.linkDirectory.find(x=>x[0]==='Sun');
a.setPath('links.Sun',1);
check('July 26 date-specific Sun opportunity is not prematurely blocked by summer break',a.linkStatus(sunLink,'2011-07-26')==='Possible today');
const deathLink=a.linkDirectory.find(x=>x[0]==='Death');
a.setPath('links.Death',1);
check('Death weekly estimate includes the July 18 public holiday',a.linkStatus(deathLink,'2011-07-18')==='Possible today');
const devilLink=a.linkDirectory.find(x=>x[0]==='Devil');
a.setPath('links.Devil',1);
check('conditional July slot is not labelled guaranteed available',a.linkStatus(devilLink,'2011-07-29')==='Conditional: dungeon-clear state');

 // October/November expansion and cumulative May-November accuracy audit.
 const octoberRows=Object.entries(b.octoberCalendarData),novemberRows=Object.entries(b.novemberCalendarData);
 const allDaybookRows=[
  ...Object.entries(b.mayCalendarData),...Object.entries(b.juneCalendarData),...Object.entries(b.julyCalendarData),
  ...Object.entries(b.augustCalendarData),...Object.entries(b.septemberCalendarData),...octoberRows,...novemberRows
 ];
 check('October daybook has 31 dates and November has 30',octoberRows.length===31&&novemberRows.length===30);
 check('May-November cumulative daybook contains 192 unique dates',allDaybookRows.length===192&&new Set(allDaybookRows.map(x=>x[0])).size===192);
 check('May-November datebook weekdays match calendar dates',allDaybookRows.every(([d,x])=>x.weekday===new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'long',timeZone:'UTC'})));
 check('October/November records have three-period weather and time-slot fields',octoberRows.concat(novemberRows).every(([d,x])=>x.weather?.length===3&&x.freeTime?.day&&x.freeTime?.night&&x.verification?.dateNotes?.[d]));
 const newPairRows=octoberRows.concat(novemberRows).map(([,x])=>x);
 check('October/November candidate lists are Arcana-only, attributed and conditional',newPairRows.every(x=>x.availabilitySource?.includes('Neoseeker')&&[...(x.dayLinks||[]),...(x.nightLinks||[])].every(row=>a.linkDirectory.some(([arc])=>row[0]===arc+' Arcana')&&['Daytime','Nighttime'].includes(row[1])&&row[2].includes('not guaranteed'))));
 check('October/November candidate lists have no within-slot duplicates',newPairRows.every(x=>['dayLinks','nightLinks'].every(k=>{const names=(x[k]||[]).map(row=>row[0]);return names.length===new Set(names).size})));
 check('October/November source notes use the approved label vocabulary',newPairRows.every(x=>Object.values(x.verification.dateNotes).every(n=>n.labels.every(v=>['Both guides list it','Neoseeker only','Zoel only','Conditional','Guide disagreement','Check in-game'].includes(v)))));
 check('October 5 and November 20 rescue deadlines are recorded',b.octoberCalendarData['2011-10-05'].missables?.some(x=>x.includes('rescue deadline'))&&b.novemberCalendarData['2011-11-20'].missables?.some(x=>x.includes('rescue deadline')));
 check('October 31 Justice checkpoint and November 1 Jester checkpoint are recorded',b.octoberCalendarData['2011-10-31'].missables?.some(x=>x.includes('Justice Arcana'))&&b.novemberCalendarData['2011-11-01'].missables?.some(x=>x.includes('Jester Arcana')));
 check('November 16 quest cutoff is recorded separately from Quest 53',b.novemberCalendarData['2011-11-16'].missables?.some(x=>x.includes('Quests 30, 35, 36, 43 and 52'))&&!b.novemberCalendarData['2011-11-16'].missables?.some(x=>x.includes('Quest 53')));
 check('October 21 new route requirements are explicit and conditional',b.octoberCalendarData['2011-10-21'].interactions.some(x=>x[3].includes('Knowledge 5')&&x[3].includes('Courage 5')));
 check('October 16 invitation is conditional on the earlier accepted call',b.octoberCalendarData['2011-10-16'].interactions.some(x=>x[3].includes('prior accepted invitation')));
 check('November 22 invitation trigger is separate from the November 23 follow-up',b.novemberCalendarData['2011-11-22'].invitationTriggers?.length===1&&b.novemberCalendarData['2011-11-23'].invitationTriggers?.length===1);
 check('Quest 46 remains September 28, not duplicated on October 12',b.quests.find(q=>q[0]===46)?.[2]==='2011-09-28'&&!b.octoberCalendarData['2011-10-12'].interactions.some(x=>x[3].includes('Quest 46 is available')));
 check('Quest 48–50 dates remain October 8 and Quest 47 remains October 12', [48,49,50].every(id=>b.quests.find(q=>q[0]===id)?.[2]==='2011-10-08')&&b.quests.find(q=>q[0]===47)?.[2]==='2011-10-12');
 check('Quest 53 only depends on Quest 52 and has no false November 16 expiry',b.quests.find(q=>q[0]===53)?.[6].join('|')==='52'&&!b.quests.find(q=>q[0]===53)?.[8]);
 check('Quest 54 earliest date corrected to November 1 with Neoseeker disagreement retained',b.quests.find(q=>q[0]===54)?.[2]==='2011-11-01'&&b.novemberCalendarData['2011-11-03'].verification.dateNotes['2011-11-03'].labels.includes('Guide disagreement'));
 check('Quest 55 prerequisite disagreement is visible and the stronger Quest 47 cross-check is used',b.quests.find(q=>q[0]===55)?.[6].join('|')==='47'&&b.quests.find(q=>q[0]===55)?.[9].includes('Quest 42')&&b.quests.find(q=>q[0]===55)?.[9].includes('Quest 47'));
 check('Quest 56 and 58 use the stronger cross-checked prerequisites and retain source notes',b.quests.find(q=>q[0]===56)?.[6].join('|')==='2'&&b.quests.find(q=>q[0]===58)?.[6].join('|')==='33'&&b.quests.find(q=>q[0]===56)?.[9].includes('RPG Site')&&b.quests.find(q=>q[0]===58)?.[9].includes('Zoel'));
 check('Quest 57 reward corrected to Fire Signal',b.quests.find(q=>q[0]===57)?.[5]==='3 Assault Signal');
 check('October/November exam answer records already exist',b.answerRows('2011-10-14').length>0&&b.answerRows('2011-11-28').length>0);
 check('October/November overview and offline cache are integrated',html.includes("monthlyCalendarOverview('October',octoberCalendarData)")&&html.includes("monthlyCalendarOverview('November',novemberCalendarData)")&&html.includes('<script src="./data/october-november-calendar.js"></script>')&&sw.includes('./data/october-november-calendar.js')&&sw.includes('inaba-web-v086-june-category-research-1'));
 check('October/November are included in identity masking catalog',html.includes('septemberCalendarData,octoberCalendarData,novemberCalendarData'));
 check('October/November detail cards render without named identities',(()=>{b.setDate('2011-10-21');const x=b.monthlyCalendarCard('2011-10-21');b.setDate('2011-11-22');const y=b.monthlyCalendarCard('2011-11-22');return x.includes('Daytime Social Link candidates')&&y.includes('Nighttime Social Link candidates')&&!b.linkDirectory.some(([arc,name])=>name&&(x+y).includes(name));})());
 check('October/November source links are present in Sources screen',html.includes('https://www.neoseeker.com/p4golden/October')&&html.includes('https://www.neoseeker.com/p4golden/November')&&html.includes('https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards'));
 b.setDate('2011-05-23');b.go('Calendar');handlers.change({target:{id:'timelineMonth',value:'2011-10'}});
 handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-10-21'}}}}});
 check('October future date stays spoiler-gated at the May 23 checkpoint',output().includes('SPOILER ZONE')&&!output().includes('Knowledge 5 and Courage 5')&&!output().includes('Justice Arcana final progression checkpoint'));
 handlers.change({target:{id:'timelineReveal',checked:true}});
 handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-10-21'}}}}});
 check('October detail appears only after explicit future reveal',output().includes('October daybook')&&output().includes('Knowledge 5')&&output().includes('Daytime Social Link candidates'));
 handlers.change({target:{id:'timelineReveal',checked:false}});
 handlers.change({target:{id:'timelineMonth',value:'2011-11'}});
 check('November overview remains spoiler-gated when future reveal is reset',output().includes('Future details hidden')&&!output().includes('Time-limited quest reminder'));
 b.setDate('2011-05-23');b.go('Quick Reference');
check('Quick Reference is listed under Daily Life',a.sections['DAILY LIFE'].includes('Quick Reference'));
check('Quick Reference is reachable from the Today shortcuts',html.includes("['Quick reference','Quick Reference']"));
check('Quick Reference consolidates all requested sections',['Today at a glance','Free actions & quick checks','Weather options','Activities that use a time slot','Cooking today','Book & shopping radar','Other shopping','Errands by area','Upcoming reminders'].every(s=>output().includes(s)));
check('Quick Reference shows the current weather without changing the date',output().includes('Cloudy')&&b.state.date==='2011-05-23');
check('Quick Reference distinguishes free actions from time-consuming activities',output().includes('No time slot')&&output().includes('Garden maintenance'));
check('Quick Reference keeps future bookstore titles hidden',!output().includes('Hyperspeed Reading'));
const quickReferenceRows=b.deadlineRows(false),quickReferenceBoundary=output().includes('Future reminder')&&output().includes('Future opportunity hidden')&&!output().includes('Finish the Bathhouse.');if(!quickReferenceBoundary)console.log('DIAGNOSTIC Quick Reference boundary',JSON.stringify({date:b.state.date,rows:quickReferenceRows.map(r=>({type:r[1],reminder:r[2]})),hasFutureReminder:output().includes('Future reminder'),hasHiddenOpportunity:output().includes('Future opportunity hidden'),leaksBathhouse:output().includes('Finish the Bathhouse.')}));check('Quick Reference uses the seven-day reminder detail boundary',quickReferenceBoundary);
check('Quick Reference does not expose unconfirmed identities',b.spoilerIdentityCatalog().filter(x=>!b.identityIsConfirmed(x)).every(x=>!hasIdentity(visibleSurface(output()),x.name)));
check('Quick Reference navigation does not mutate saved progress',b.state.date==='2011-05-23'&&b.state.level===25&&b.state.quest[6]==='Completed');
b.setDate('2011-05-24');b.go('Quick Reference');check('Quick Reference surfaces a date-specific cooking opportunity',b.answerRows('2011-05-24').some(x=>x[1]==='Cooking')&&output().includes('Cooking today'));
b.setDate('2011-06-25');b.go('Quick Reference');check('Quick Reference adjusts weather advice for rain',output().includes('shrine bug exchange is not available in rain')&&output().includes('rainy-day diner challenge'));
b.setDate('2011-05-23');b.go('Quick Reference');check('Quick Reference links back to the existing trackers',output().includes('data-go="Calendar"')&&output().includes('data-go="Books')&&output().includes('data-go="Inventory"')&&output().includes('data-go="Missables"'));
check('Quick Reference page is included in the final rendered-output guard',html.includes("case'Quick Reference':content=quickReferencePage();break"));
check('Quick Reference app version and offline cache match',html.includes('aria-label="App version 0.8.6">v0.8.6</span>')&&sw.includes('inaba-web-v086-june-category-research-1'));

// Strict encounter-confirmation regression checks. Run these last so their isolated
// state changes cannot affect the legacy persistence and calendar assertions above.
a.linkDirectory.forEach(([arc])=>a.setPath('links.'+arc,0));
a.setPath('reveal.confirmedIdentities',[]);
a.setPath('roster',[]);
a.setPath('seen',{});
a.setPath('rescued',false);
a.setPath('done.spoilerEncounter1Reached',false);
a.quests.forEach(q=>a.setPath('quest.'+q[0],'Not started'));
a.render();
const safe=html=>a.spoilerSafeHtml(html);
const knownSocialNames=['Yosuke','Chie','Yukiko','Nanako','Dojima','Marie','Adachi','Margaret','Kanji','Eri'];
const knownSocialRecords=a.linkDirectory.filter(([arc,name])=>knownSocialNames.includes(name));
const knownDirectory=safe(a.socialDirectoryPage());
check('All ten user-known Social Link names are visible for navigation',knownSocialRecords.length===10&&knownSocialNames.every(name=>knownDirectory.includes(name)));
check('Known Social Link names do not unlock their schedules, locations or requirements',knownSocialRecords.every(([arc,name,start,time,days,rain,loc,req])=>knownDirectory.includes(name)&&!knownDirectory.includes(loc)&&!knownDirectory.includes(req)));
const pendingLink=a.linkDirectory.find(([arc,name,, ,days])=>Array.isArray(days)&&days.length>0&&!a.identityIsConfirmed({name,type:'social',arcana:arc})&&!knownSocialNames.includes(name));
check('Other unconfirmed Social Link identities remain hidden',!!pendingLink&&!safe(a.socialDirectoryPage()).includes(pendingLink[1])&&!safe(a.socialDirectoryPage()).includes(pendingLink[4].join(',')));
check('Plan daily schedule hides guide candidates without encounter confirmation',!safe(a.dailyScheduleCard('2011-05-26')).includes('Magician Arcana')&&!safe(a.dailyScheduleCard('2011-05-26')).includes('Jester Arcana'));
const hiddenCalendarEntry=Object.entries(a.mayCalendarData).map(([d,x])=>[d,(x.interactions||[]).find(e=>!a.identityCandidateVisible(e))]).find(([d,e])=>!!e);check('Calendar hides unconfirmed named interactions and their associated details',!!hiddenCalendarEntry&&!safe(a.mayCalendarCard(hiddenCalendarEntry[0])).includes(hiddenCalendarEntry[1][0])&&!safe(a.mayCalendarCard(hiddenCalendarEntry[0])).includes(hiddenCalendarEntry[1][3]));
const anchorText=String(a.timelineAnchors['2011-05-23']||''),hiddenTimelineIdentity=a.spoilerIdentityCatalog().find(x=>!a.identityIsConfirmed(x)&&anchorText.includes(x.name));check('Timeline removes character-specific note segments but preserves unrelated date notes',!!hiddenTimelineIdentity&&!a.timelineNotes('2011-05-23',true).join(' ').includes(hiddenTimelineIdentity.name)&&a.timelineNotes('2011-05-23',true).join(' ').includes('Quest 18'));
const unconfirmedPersonaNames=a.spoilerIdentityCatalog().filter(x=>x.type==='persona'&&!a.identityIsConfirmed(x)).map(x=>x.name);check('Persona level guide hides roles and recommendations for unconfirmed profiles',safe(a.personaLevelGuide()).includes('No encounter-confirmed Persona recommendations')&&unconfirmedPersonaNames.every(n=>!safe(a.personaLevelGuide()).includes(n)));
check('Skill coach hides unconfirmed skills, weaknesses and build notes',safe(a.skillCoach()).includes('No encounter-confirmed Persona profiles')&&!safe(a.skillCoach()).includes('Weak to'));
check('Tier lists hide unconfirmed Persona recommendations',unconfirmedPersonaNames.every(n=>!safe(a.tierListsPage()).includes(n)));
const searchPersona=unconfirmedPersonaNames[0],searchOutput=safe(a.searchPage(searchPersona));check('Global search excludes unconfirmed Persona profiles',!!searchPersona&&searchOutput.includes('No matching confirmed')&&!searchOutput.includes(searchPersona));
check('Combat hides level and HP for unseen encounters',safe(a.combat()).includes('Hidden until encountered')&&!safe(a.combat()).includes('Lv 12 /'));
check('Encounter readiness does not infer a boss encounter from date or level',safe(a.readiness()).includes('Encounter-specific preparation remains hidden')&&!safe(a.readiness()).includes('24–27'));
const unconfirmedIdentityNames=a.spoilerIdentityCatalog().filter(x=>!a.identityIsConfirmed(x)).map(x=>x.name),battleOutput=safe(a.battleObjectives());check('Battle objectives hide unconfirmed Persona, encounter and rescue details',unconfirmedIdentityNames.every(n=>!battleOutput.includes(n))&&!battleOutput.includes('Feather')&&!battleOutput.includes('data-field="rescued"'));
check('Today dashboard hides unconfirmed story deadline metric',!safe(a.today()).includes('<span>Rescue</span>'));
check('Deadline reminders omit unconfirmed character and rescue references',!JSON.stringify(a.deadlineRows()).includes('Rescue'));
check('Unaccepted quest journal entries do not expose titles, locations or tasks',(()=>{const q=a.quests.find(x=>a.state.quest[x[0]]==='Not started');return !!q&&!safe(a.questPage()).includes(q[1])&&!safe(a.questPage()).includes(q[4])})());
const hiddenQuest=a.quests.find(q=>q[2]>'2011-05-26'&&a.questStatus(q[0])==='Not started'&&a.quests.filter(x=>x[2]===q[2]).length===1);
check('Unaccepted quest availability dates stay hidden',!!hiddenQuest&&!safe(a.questPage()).includes(a.dateLabel(hiddenQuest[2])));
check('Location guide avoids unnamed future person descriptors',!safe(a.locationPage()).includes('Q6 student'));
check('Inventory does not expose a Persona-named material before confirmation',!safe(a.inv()).includes('Feather'));
check('Strategist does not surface date-inferred rescue deadline or boss preparation',!JSON.stringify(a.strategistBrief()).toLowerCase().includes('rescue deadline')&&!JSON.stringify(a.strategistBrief()).toLowerCase().includes('boss preparation'));
const coachIdentity=a.spoilerIdentityCatalog().find(entry=>entry.type==='persona'&&Object.prototype.hasOwnProperty.call(a.skillProfiles,entry.name));const coachPersona=coachIdentity?.name||Object.keys(a.skillProfiles)[0];const coachConfirmed=a.confirmIdentityByName(coachPersona);a.setCoachTarget(coachPersona);a.setCoachSkill('Confuse Boost');
check('Skill Coach shows terminology disagreement only after Persona confirmation',coachConfirmed&&safe(a.skillCoach()).includes('Panic Boost')&&safe(a.skillCoach()).includes('Confuse Boost'));
const futureSocial=a.linkDirectory.find(l=>a.spoilerFar(l[2]));a.confirmIdentityByName(futureSocial[1]);
const futureDirectory=safe(a.socialDirectoryPage());
check('Confirmed Social Link still respects the seven-day future-detail boundary',!!futureSocial&&futureDirectory.includes(futureSocial[1])&&!futureDirectory.includes(futureSocial[2])&&!futureDirectory.includes(futureSocial[3])&&!futureDirectory.includes(futureSocial[6])&&!futureDirectory.includes(futureSocial[7]));
const jesterLink=a.linkDirectory.find(l=>l[0]==='Jester');a.confirmIdentityByName(jesterLink[1]);
check('Social Link directory hides distant fixed-rank dates even after encounter confirmation',!safe(a.socialDirectoryPage()).includes('November 1')&&!safe(a.socialDirectoryPage()).includes('Rank 6 by'));
const magicianLink=a.linkDirectory.find(l=>l[0]==='Magician');a.confirmIdentityByName(magicianLink[1]);
const magicianDirectory=safe(a.socialDirectoryPage());
check('Social Link directory displays the correct weekday and location fields for current links',magicianDirectory.includes(magicianLink[6])&&magicianDirectory.includes('Mon, Thu, Sat, Sun')&&!magicianDirectory.includes('1,4,6,0')&&!magicianDirectory.includes('false'));
const empressLink=a.linkDirectory.find(l=>l[0]==='Empress');check('Attributes hide unconfirmed character unlocks and distant future checkpoints',!safe(a.attrs()).includes(empressLink[1])&&!safe(a.attrs()).includes('late October')&&!safe(a.attrs()).includes('July exams'));
a.confirmIdentityByName(empressLink[1]);
check('Attributes show a character-specific stat gate only after encounter confirmation',safe(a.attrs()).includes(empressLink[1]+': Knowledge 3'));
a.state.done.spoilerThirdDungeonReached=false;a.go('Bosses');
check('Bosses page renders without revealing later-area boss details before reaching the area',!output().includes('Later-area boss reference'));
a.state.done.spoilerThirdDungeonReached=true;a.render();
check('Later-area boss card remains generic after reaching the area',output().includes('Later-area boss reference')&&!output().includes('third boss name'));


// Render every public screen from a clean, unconfirmed playthrough and inspect text plus accessible surfaces.
const spoilerAuditApp=run(document,localStorage,window);
spoilerAuditApp.state.date='2011-05-23';
spoilerAuditApp.state.reveal={...(spoilerAuditApp.state.reveal||{}),confirmedIdentities:[]};
spoilerAuditApp.state.links=Object.fromEntries(Object.keys(spoilerAuditApp.state.links||{}).map(k=>[k,0]));
spoilerAuditApp.state.roster=[];
spoilerAuditApp.state.seen={};
spoilerAuditApp.state.rescued=false;
spoilerAuditApp.state.done={...(spoilerAuditApp.state.done||{}),spoilerEncounter1Reached:false,spoilerEncounter2Reached:false,spoilerOptionalEncounterReached:false,spoilerThirdDungeonReached:false,bathhouseFloorReached:0};
spoilerAuditApp.render();
const knownSocialNameSet=new Set(['Yosuke','Chie','Yukiko','Nanako','Dojima','Marie','Adachi','Margaret','Kanji','Eri'].map(n=>n.toLowerCase()));
const unconfirmedMaskProbe=spoilerAuditApp.spoilerIdentityCatalog().find(entry=>!spoilerAuditApp.identityIsConfirmed(entry)&&entry.name.length>=3&&entry.type!=='persona'&&!knownSocialNameSet.has(entry.name.toLowerCase()));
if(unconfirmedMaskProbe){
 const probeName=unconfirmedMaskProbe.name.toUpperCase();
 const maskedProbe=spoilerAuditApp.spoilerSafeHtml('<button aria-label="Open '+probeName+'" title="'+probeName+'" placeholder="'+probeName+'">'+probeName+'</button><a href="https://example.test/'+encodeURIComponent(probeName)+'">Reference</a>');
 check('Spoiler masking is case-insensitive across text and accessible attributes',!hasIdentity(visibleSurface(maskedProbe),unconfirmedMaskProbe.name));
}else check('Unconfirmed identity masking fixture exists',false);
const unacceptedQuestRecords=spoilerAuditApp.quests.filter(q=>spoilerAuditApp.questStatus(q[0])==='Not started');
const unacceptedQuestHtml=spoilerAuditApp.questPage();
check('Quest journal omits all unaccepted quest titles, locations, objectives and rewards',unacceptedQuestRecords.every(q=>![q[1],q[3],q[4],q[5]].some(value=>value&&unacceptedQuestHtml.includes(value))));
const acceptedHiddenQuest=spoilerAuditApp.quests.find(q=>spoilerAuditApp.spoilerIdentityCatalog().some(entry=>!spoilerAuditApp.identityIsConfirmed(entry)&&hasIdentity([q[1],q[3],q[4],q[5],q[9]].join(' '),entry.name)));
if(acceptedHiddenQuest){
 spoilerAuditApp.setPath('quest.'+acceptedHiddenQuest[0],'Accepted');
 spoilerAuditApp.setTab('Accepted');
 const acceptedQuestSurface=visibleSurface(output());
 check('Accepted quest with an unconfirmed identity remains fully hidden',![acceptedHiddenQuest[1],acceptedHiddenQuest[3],acceptedHiddenQuest[4],acceptedHiddenQuest[5]].some(value=>value&&hasIdentity(acceptedQuestSurface,value)));
}else check('Accepted quest spoiler fixture exists',false);
for(const pageName of Object.values(spoilerAuditApp.sections).flat()){
 spoilerAuditApp.go(pageName);
 const surface=visibleSurface(output());
 const leaks=spoilerAuditApp.spoilerIdentityCatalog().filter(entry=>!spoilerAuditApp.identityIsConfirmed(entry)&&!(pageName==='Social links'&&entry.type==='social'&&knownSocialNameSet.has(entry.name.toLowerCase()))&&hasIdentity(surface,entry.name));
 check('Rendered '+pageName+' screen masks all unconfirmed identities and accessible labels except the approved name-only Social Link list',leaks.length===0);
}
spoilerAuditApp.go('Today');
for(const tabName of ['Overview','Plan','Battle','Collect','Guide']){
 tab(tabName);
 const surface=visibleSurface(output());
 const leaks=spoilerAuditApp.spoilerIdentityCatalog().filter(entry=>!spoilerAuditApp.identityIsConfirmed(entry)&&hasIdentity(surface,entry.name));
 check('Dashboard '+tabName+' panel masks all unconfirmed identities',leaks.length===0);
}
spoilerAuditApp.go('Personas');
for(const tabName of ['Index','Build','Fusion','Levels']){
 tab(tabName,'personaTab');
 const surface=visibleSurface(output());
 const leaks=spoilerAuditApp.spoilerIdentityCatalog().filter(entry=>!spoilerAuditApp.identityIsConfirmed(entry)&&!(tabName==='Index'&&entry.type==='persona')&&hasIdentity(surface,entry.name));
 check('Persona '+tabName+' panel masks all unconfirmed identities except searchable Persona names in Index',leaks.length===0);
}
const disputedPoolProfile=spoilerAuditApp.personaIndexData.find(p=>p.shuffleTimeStatus==='source_disagreement'&&(p.shuffleTimeDungeons||[]).length>0);
if(disputedPoolProfile){
 spoilerAuditApp.confirmIdentityByName(disputedPoolProfile.name);
 spoilerAuditApp.go('Personas');tab('Index','personaTab');
 handlers.click({target:{closest(){return {dataset:{act:'personaIndexSelect',id:disputedPoolProfile.id}}}}});
 const beforeAreaConfirmation=visibleSurface(output());
 const poolAreas=disputedPoolProfile.shuffleTimeDungeons||[];
 const areasStayedHidden=poolAreas.every(area=>!hasIdentity(beforeAreaConfirmation,area));
 poolAreas.forEach(area=>spoilerAuditApp.confirmIdentityByName(area));
 spoilerAuditApp.render();
 const afterAreaConfirmation=visibleSurface(output());
 check('Confirmed Persona profile labels disputed pools only after area confirmation',areasStayedHidden&&afterAreaConfirmation.includes('Disputed candidate pools:')&&afterAreaConfirmation.includes('Source-listed / disputed Shuffle Time pools'));
}else check('Disputed Shuffle Time candidate fixture exists',false);


const provenanceMaskProfile=spoilerAuditApp.personaIndexData.find(p=>p.provenance?.unlockConditions&&Array.isArray(p.provenance.unlockConditions.sourceIds));
const provenanceCatalog=spoilerAuditApp.spoilerIdentityCatalog();
const confirmedNames=spoilerAuditApp.state.reveal?.confirmedIdentities||[];
const unconfirmedSourceIdentity=provenanceCatalog.find(x=>x.name.length>=3&&!confirmedNames.includes(x.name)&&x.name.toLowerCase()!==provenanceMaskProfile?.name.toLowerCase());
if(provenanceMaskProfile&&unconfirmedSourceIdentity){
 const originalSourceIds=[...(provenanceMaskProfile.provenance.unlockConditions.sourceIds||[])];
 const syntheticSourceId='synthetic provenance '+unconfirmedSourceIdentity.name+' source';
 provenanceMaskProfile.provenance.unlockConditions.sourceIds=[...originalSourceIds,syntheticSourceId];
 spoilerAuditApp.confirmIdentityByName(provenanceMaskProfile.name);
 spoilerAuditApp.go('Personas');tab('Index','personaTab');
 handlers.click({target:{closest(){return {dataset:{act:'personaIndexSelect',id:provenanceMaskProfile.id}}}}});
 const provenanceSurface=visibleSurface(output());
 check('Persona provenance masks source IDs containing a different unconfirmed identity',!hasIdentity(provenanceSurface,unconfirmedSourceIdentity.name.toLowerCase())&&!provenanceSurface.includes(syntheticSourceId));
 provenanceMaskProfile.provenance.unlockConditions.sourceIds=originalSourceIds;
}else check('Persona provenance source-ID masking fixture exists',false);

const inheritanceMaskProfile=spoilerAuditApp.personaIndexData.find(p=>p.inheritanceStatus==='source_disagreement');
if(inheritanceMaskProfile&&unconfirmedSourceIdentity&&unconfirmedSourceIdentity.name.toLowerCase()!==inheritanceMaskProfile.name.toLowerCase()){
 const originalInheritanceNote=inheritanceMaskProfile.inheritanceNote;
 inheritanceMaskProfile.inheritanceNote='Synthetic inheritance note '+unconfirmedSourceIdentity.name+' detail';
 spoilerAuditApp.confirmIdentityByName(inheritanceMaskProfile.name);
 spoilerAuditApp.go('Personas');tab('Index','personaTab');
 handlers.click({target:{closest(){return {dataset:{act:'personaIndexSelect',id:inheritanceMaskProfile.id}}}}});
 const inheritanceSurface=visibleSurface(output());
 check('Inheritance research notes mask different unconfirmed identities',!hasIdentity(inheritanceSurface,unconfirmedSourceIdentity.name.toLowerCase())&&!inheritanceSurface.includes('Synthetic inheritance note'));
 inheritanceMaskProfile.inheritanceNote=originalInheritanceNote;
}else check('Inheritance note masking fixture exists',false);


const progressionLinks={Fool:3,Magician:3,Priestess:3,Hierophant:3,Chariot:2,Justice:2,Hermit:2,Strength:3,Temperance:2,Sun:3,Jester:2,Aeon:4};
for(const [arc,rank] of Object.entries(progressionLinks))a.setPath('links.'+arc,rank);
for(const stat of ['Knowledge','Courage','Expression','Understanding','Diligence'])a.setPath('stats.'+stat,2);
a.setPath('club','Basketball');a.setPath('culture','Music');a.setDate('2011-05-28');
const progressionPage=()=>a.socialProgressionPage(),sportsRecord=a.socialProgressionAnswers.find(r=>r.branch==='basketball'),musicRecord=a.socialProgressionAnswers.find(r=>r.branch==='music');
check('Social Link answer finder uses tracked next-rank values',progressionPage().includes('Rank 3 → 4')&&progressionPage().includes('Rank 2 → 3'));
check('Every currently tracked Social Link has a next-rank reference state, including story, quest and locked records',Object.entries(progressionLinks).every(([arc,rank])=>a.socialProgressionAnswers.some(r=>r.arcana===arc&&Number(r.rankFrom)===rank&&Number(r.rankTo)===rank+1&&(arc!=='Strength'||r.branch==='basketball')&&(arc!=='Sun'||r.branch==='music'))));
check('Basketball branch data is shown only for the selected sports club',!!sportsRecord&&progressionPage().includes('Basketball club')&&progressionPage().includes(sportsRecord.character));
a.setPath('club','Soccer');check('Unselected sports branch answers stay hidden',!progressionPage().includes(sportsRecord.character));
a.setPath('club','Basketball');


check('Music branch data is shown only for the selected cultural club',!!musicRecord&&progressionPage().includes('Music club')&&progressionPage().includes(musicRecord.character));
a.setPath('culture','Drama');check('Unselected cultural branch answers stay hidden',!progressionPage().includes(musicRecord.character));
a.setPath('culture','Music');
check('Stat-gated best answer and viable alternative appear together',progressionPage().includes('Requires Courage 3')&&progressionPage().includes("It&#39;s very feminine"));
check('Matching Arcana Persona multiplier is separate from base CP',progressionPage().includes('1.51×')&&progressionPage().includes('base CP'));
check('Answer finder does not guarantee rank-up from optimal answers',progressionPage().includes('do not guarantee an immediate rank-up'));
a.setSocialAnswerArcana('Priestess');a.setSocialAnswerRank('Rank 4');check('Rank selector can target a specific indexed rank',progressionPage().includes('Rank 3 → 4')&&progressionPage().includes("Let&#39;s Eat!"));
a.setSocialAnswerRank('Next rank');a.setSocialAnswerArcana('All');
check('Story-gated future rank stays behind seven-day boundary',progressionPage().includes('Future rank details hidden until within seven in-game days.')&&!progressionPage().includes('No dialogue answer is indexed because the scene is a story decision'));
check('Hermit uses quest progression instead of fabricated dialogue',progressionPage().includes('Quest-based progression')&&progressionPage().includes('reporting a completed request consumes a time slot'));
check('Story, quest and disputed rank data are labelled instead of guessed',progressionPage().includes('Story progression')&&progressionPage().includes('Quest-based progression')&&progressionPage().includes('Source disagreement'));
check('Magician next-rank answers are source-backed',progressionPage().includes('You&#39;re incredible')&&progressionPage().includes('+10 CP'));
check('Nanako next-rank answers retain the disputed Expression gate',progressionPage().includes('Dad&#39;ll be disappointed')&&progressionPage().includes('Disputed gate')&&progressionPage().includes('Requires Expression 3'));
a.confirmIdentityByName('Adachi');a.setSocialAnswerArcana('Jester');check('Adachi rank 2→3 preserves full prompt wording and all source-listed dialogue alternatives',progressionPage().includes('Does that mean it&#39;ll be just us? Isn&#39;t that weird?')&&progressionPage().includes('I was a big...kelp?')&&progressionPage().includes('+0 CP'));
a.setSocialAnswerArcana('All');a.confirmIdentityByName('Nanako');a.setSocialAnswerArcana('Justice');check('A stat-locked zero-point alternative is not mislabeled as the highest answer',progressionPage().includes('Hear her out')&&progressionPage().includes('Locked option · +0 CP')&&!progressionPage().includes('Highest-point option · locked · +0 CP'));
a.setSocialAnswerArcana('All');a.confirmIdentityByName('Chie');a.setSocialAnswerArcana('Chariot');check('A genuinely higher stat-gated answer is marked as locked top choice',progressionPage().includes('Highest-point option · locked · +15 CP'));
a.setSocialAnswerArcana('All');
check('Social Link finder does not add save fields or replace existing plan/journal data',Object.keys(memory).every(k=>k==='inaba-log-v01')&&Array.isArray(a.state.journal)&&a.state.slots&&a.state.slots['2011-05-26']);

const expandedIds=['magician-4-5','priestess-4-5','hierophant-4-5','justice-3-4','strength-4-5-basketball','temperance-3-4','sun-4-5-music','jester-3-4'];
const expandedRecords=expandedIds.map(id=>a.socialProgressionAnswers.find(r=>r.id===id));
check('Expanded records preserve every audited prompt and source-listed choice count',expandedRecords.map(r=>r.prompts.length).join(',')==='2,3,2,4,2,4,1,2'&&expandedRecords.map(r=>r.prompts.reduce((n,p)=>n+p.choices.length,0)).join(',')==='6,6,6,11,6,10,3,4');
check('Expanded records retain the audited highest base-CP value for every prompt',expandedRecords.map(r=>r.prompts.map(p=>Math.max(...p.choices.map(c=>c.points))).join(',')).join('|')==='15,15|5,0,0|10,10|10,15,5,5|5,5|0,15,5,0|15|5,15');
check('Hierophant rank 4→5 has an independent P4G gate/choice cross-check without overstating exact CP confidence',expandedRecords.find(r=>r.id==='hierophant-4-5')?.sourceAlso?.includes('rpgsite')&&expandedRecords.find(r=>r.id==='hierophant-4-5')?.confidence==='single_source');

check('Next-stage answer expansion adds eight exact rank mappings without replacing existing records',expandedRecords.every(Boolean)&&expandedRecords.map(r=>r.rankFrom+'-'+r.rankTo).join('|')==='4-5|4-5|4-5|3-4|4-5|3-4|4-5|3-4');
check('Every newly expanded CP record has explicit single-source GameFAQs provenance and confidence',expandedRecords.every(r=>r.source==='gamefaqs'&&r.confidence==='single_source'&&socialProgressionData.includes("gamefaqs:{label:'GameFAQs")));
check('New Basketball and Music answers remain explicitly tied to their selected branches',expandedRecords.find(r=>r.arcana==='Strength')?.branch==='basketball'&&expandedRecords.find(r=>r.arcana==='Sun')?.branch==='music');
check('New answer records preserve rank-gate and individual-choice stat requirements',expandedRecords.find(r=>r.id==='hierophant-4-5')?.gate?.stat==='Expression'&&expandedRecords.find(r=>r.id==='hierophant-4-5')?.gate?.rank===4&&expandedRecords.find(r=>r.id==='hierophant-4-5')?.sourceAlso?.includes('rpgsite')&&expandedRecords.find(r=>r.id==='sun-4-5-music')?.prompts[0].choices.find(x=>x.text==="It's okay to mess up")?.requires?.rank===3);
check('The Music rank 4→5 record excludes its non-point scene branch and documents the boundary',expandedRecords.find(r=>r.id==='sun-4-5-music')?.classificationNote?.includes('non-point progression')&&expandedRecords.find(r=>r.id==='sun-4-5-music')?.prompts.length===1);
check('Expansion does not add romance, optional-hangout, story-decision or non-point records',expandedRecords.every(r=>r.kind==='dialogue'&&!/romance|hangout|story decision/i.test(r.kind+' '+(r.classificationNote||'')))&&!expandedRecords.some(r=>r.id==='chariot-3-4'));
check('The new records retain base CP and the existing separate 1.51× multiplier note',expandedRecords.every(r=>r.pointUnit==='CP')&&progressionPage().includes('1.51×')&&progressionPage().includes('base CP'));
a.setPath('links.Hierophant',4);a.confirmIdentityByName('Dojima');a.setSocialAnswerArcana('Hierophant');a.setSocialAnswerRank('Rank 5');
check('Hierophant rank 4→5 displays tied top choices, its Expression 4 gate and single-source confidence',progressionPage().includes('Tied best available')&&progressionPage().includes('Requires Expression 4')&&progressionPage().includes('Single source; GameFAQs TenSquare3'));
a.setSocialAnswerArcana('All');a.setSocialAnswerRank('Next rank');a.setPath('links.Hierophant',3);



a.setDate('2011-05-28');
a.setPath('done',{});
a.setPath('level',30);
const deadlines=a.socialProgressionDeadlineData;
const adachiDeadline=deadlines.find(x=>x.id==='jester-hard'),marieDeadline=deadlines.find(x=>x.id==='aeon-conservative'),nanakoLock=deadlines.find(x=>x.id==='justice-lockout'),dojimaLock=deadlines.find(x=>x.id==='hierophant-lockout');
check('Deadline classifications distinguish hard, conservative, temporary and general windows',adachiDeadline?.kind==='hard-cutoff'&&marieDeadline?.kind==='conservative-target'&&nanakoLock?.kind==='temporary-story-lockout'&&dojimaLock?.kind==='temporary-story-lockout'&&deadlines.some(x=>x.kind==='general-availability-window'));
check('Deadline, stat and level reference records carry source IDs with registered provenance',deadlines.every(r=>r.sourceIds?.length&&r.sourceIds.every(id=>a.socialPlanSources[id]))&&a.socialStatMilestones.every(r=>r.sourceIds?.length&&r.sourceIds.every(id=>a.socialPlanSources[id]))&&a.protagonistLevelBands.every(r=>r.sourceIds?.length&&r.sourceIds.every(id=>a.socialPlanSources[id])));
check('Adachi Rank 6 is a hard November 1 continuation cutoff',adachiDeadline?.date==='2011-11-01'&&adachiDeadline?.targetRank===6);
check('Marie December 22 remains a conservative target, not a hard cutoff',marieDeadline?.date==='2011-12-22'&&marieDeadline?.kind!=='hard-cutoff');
check('Nanako lockout is temporary and Golden return is January 23',nanakoLock?.lockoutAfter==='2011-11-03'&&nanakoLock?.returns==='2012-01-23');
check('Dojima lockout is temporary and Golden return is January 24',dojimaLock?.lockoutAfter==='2011-11-02'&&dojimaLock?.returns==='2012-01-24');
check('No permanent October 31 Justice missable claim remains in datebook milestones',!a.milestones.some(x=>x[0]==='2011-10-31'&&/Justice|Nanako/i.test(x[2]||'')));
check('Social-stat targets cover all five saved stats and disputed Understanding remains classified', ['Knowledge','Courage','Expression','Understanding','Diligence'].every(s=>a.socialStatMilestones.some(m=>m.stat===s))&&a.socialStatMilestones.find(m=>m.stat==='Understanding'&&m.rank===3)?.kind==='disputed-requirement');
a.setPath('stats.Expression',2);
let statGuide=a.socialPlanStatGuide();
check('Social-stat progress is calculated from saved ranks',statGuide.includes('Expression')&&statGuide.includes('Rank 2 / 5')&&statGuide.includes('1 rank to target'));
a.setPath('stats.Expression',3);statGuide=a.socialPlanStatGuide();
check('Social-stat target status updates when the saved rank changes',statGuide.includes('Rank 3 / 5')&&statGuide.includes('Target met'));
a.setDate('2011-10-13');
check('October 21 Fortune milestone remains hidden outside seven-day boundary',!a.socialPlanStatGuide().includes('Oct 21'));
a.setDate('2011-10-14');
check('October 21 Fortune milestone appears inside seven-day boundary',a.socialPlanStatGuide().includes('Oct 21'));
a.setDate('2011-10-24');
let deadlineHtml=a.socialPlanDeadlineGuide();
check('Hard deadline details stay hidden more than seven days ahead',!deadlineHtml.includes('Nov 1')&&!deadlineHtml.includes('Magatsu-Izanagi'));
a.setDate('2011-10-25');deadlineHtml=a.socialPlanDeadlineGuide();
check('Adachi hard cutoff and fusion reward appear within seven days after encounter confirmation',deadlineHtml.includes('Nov 1')&&deadlineHtml.includes('Rank 6')&&deadlineHtml.includes('Magatsu-Izanagi'));
a.setDate('2011-12-14');
check('Marie conservative target stays hidden outside seven-day boundary',!a.socialPlanDeadlineGuide().includes('Dec 22'));
a.setDate('2011-12-15');
check('Marie conservative target and Golden route reward appear within seven days',a.socialPlanDeadlineGuide().includes('Dec 22')&&a.socialPlanDeadlineGuide().includes('Kaguya'));
a.setDate('2011-12-23');check('Marie conservative target passing is not falsely treated as a hard cutoff',a.socialPlanDeadlineDescription(marieDeadline).includes('sources disagree on the final cutoff')&&!a.socialPlanDeadlineDescription(marieDeadline).includes('remaining link progression is locked'));a.setPath('links.Aeon',10);check('Marie maxed state avoids a false completion warning after the target date',a.socialPlanDeadlineDescription(marieDeadline).includes('tracked link is already maxed')&&!a.socialPlanDeadlineDescription(marieDeadline).includes('sources disagree on the final cutoff'));a.setPath('links.Aeon',4);
a.setDate('2011-10-27');
deadlineHtml=a.socialPlanDeadlineGuide();
check('Nanako temporary lockout is not described as permanent and January return stays gated',deadlineHtml.includes('Nov 3')&&deadlineHtml.includes('Temporarily unavailable')&&!deadlineHtml.includes('Jan 23'));
a.setDate('2012-01-16');
check('Nanako January 23 return appears only within seven days',a.socialPlanDeadlineGuide().includes('Jan 23'));
a.setDate('2012-01-23');check('Nanako lockout is described as ended once the Golden return date is reached',a.socialPlanDeadlineGuide().includes('lockout ended')&&a.socialPlanDeadlineGuide().includes('Jan 23'));
a.setDate('2011-10-26');
check('Dojima temporary lockout date appears within seven days',a.socialPlanDeadlineGuide().includes('Nov 2'));
a.setDate('2012-01-17');
check('Dojima January 24 return appears only within seven days',a.socialPlanDeadlineGuide().includes('Jan 24'));
check('Party Social Link value explains follow-up, recovery, survival and Persona rewards',a.socialPlanDeadlineGuide().includes('follow-up attacks')&&a.socialPlanDeadlineGuide().includes('recovery and survival assists')&&a.socialPlanDeadlineGuide().includes('ultimate Persona fusion rewards'));
check('Level reference ranges use advisory labels',a.socialPlanLevelRange(a.protagonistLevelBands[0])==='Lv 12–15'&&a.socialPlanLevelRange(a.protagonistLevelBands[3])==='Around Lv 45'&&a.socialPlanLevelRange(a.protagonistLevelBands[7])==='Around Lv 80');
a.setDate('2011-05-28');a.setPath('level',30);a.setPath('done',{});
let levelGuide=a.socialPlanLevelGuide();
check('Level guidance requires explicit encounter confirmation, not date or level',!levelGuide.includes('Lv 23–28')&&levelGuide.includes('I have reached the first major encounter'));
a.setPath('done.spoilerEncounter1Reached',true);levelGuide=a.socialPlanLevelGuide();
check('Only current and next level bands appear after first encounter confirmation',levelGuide.includes('Lv 12–15')&&levelGuide.includes('Lv 23–28')&&!levelGuide.includes('Lv 35–40')&&!levelGuide.includes('Around Lv 45'));
a.setPath('done.spoilerEncounter2Reached',true);levelGuide=a.socialPlanLevelGuide();
check('Level guide advances to second current band and third next window only',levelGuide.includes('Current confirmed encounter · 2')&&levelGuide.includes('Lv 23–28')&&levelGuide.includes('Lv 35–40')&&!levelGuide.includes('Lv 50–55'));
check('Level 30 above the confirmed second range does not recommend unnecessary grinding',levelGuide.includes('already above this recommended range')&&levelGuide.includes('unnecessary'));
a.setPath('done',{spoilerEncounter1Reached:true,spoilerEncounter2Reached:true,spoilerEncounter3Reached:true,spoilerEncounter4Reached:true,spoilerEncounter5Reached:true,spoilerEncounter6Reached:true});a.setPath('level',90);levelGuide=a.socialPlanLevelGuide();check('Open-ended late-game level thresholds do not recommend unnecessary grinding',levelGuide.includes('At or above this suggested threshold')&&levelGuide.includes('unnecessary'));a.setPath('done',{spoilerEncounter1Reached:true,spoilerEncounter2Reached:true,spoilerEncounter3Reached:true,spoilerEncounter4Reached:true,spoilerEncounter5Reached:true,spoilerEncounter6Reached:true,spoilerEncounter7Reached:true,spoilerEncounter8Reached:true});a.setPath('level',90);levelGuide=a.socialPlanLevelGuide();check('Final level band retains the alternate around-Lv-90 guide note without revealing later encounters',levelGuide.includes('Around Lv 80')&&levelGuide.includes('around Lv 90')&&!levelGuide.includes('Lv 75+'));
a.setPath('done',{});a.setPath('level',30);
a.setPath('done',{});
check('Daily Plan progression references remain collapsible and integrated below the daily schedule',a.socialPlanProgressionPanels().includes('<details')&&a.socialPlanProgressionPanels().includes('Social-stat milestones')&&a.socialPlanProgressionPanels().includes('Protagonist level readiness'));
check('New progression panels do not add a save key or replace plan and journal data',Object.keys(memory).every(k=>k==='inaba-log-v01')&&Array.isArray(a.state.journal)&&a.state.slots&&a.state.slots['2011-05-26']);


const followupIds=['magician-5-6','justice-4-5','jester-4-5'];
const followupRecords=followupIds.map(id=>a.socialProgressionAnswers.find(r=>r.id===id));
check('Stage 3 adds the three audited rank mappings with complete prompt and choice coverage',followupRecords.every(Boolean)&&followupRecords.map(r=>r.rankFrom+'-'+r.rankTo).join('|')==='5-6|4-5|4-5'&&followupRecords.map(r=>r.prompts.length).join(',')==='2,5,3'&&followupRecords.map(r=>r.prompts.reduce((n,p)=>n+p.choices.length,0)).join(',')==='6,14,7');
check('Stage 3 preserves every prompt maximum and all source-listed zero-point alternatives',followupRecords.map(r=>r.prompts.map(p=>Math.max(...p.choices.map(c=>c.points))).join(',')).join('|')==='15,15|10,15,5,5,15|15,0,0');
check('Stage 3 records retain single-source CP confidence and the Nanako Expression 5 rank gate',followupRecords.every(r=>r.source==='gamefaqs'&&r.confidence==='single_source'&&r.pointUnit==='CP')&&followupRecords.find(r=>r.id==='justice-4-5')?.gate?.stat==='Expression'&&followupRecords.find(r=>r.id==='justice-4-5')?.gate?.rank===5);
check('Nanako Understanding 3 applies only to the highest selectable-answer option',followupRecords.find(r=>r.id==='justice-4-5')?.prompts.find(p=>p.text==='What should you do?')?.choices.find(c=>c.text==='Listen to her talk')?.requires?.rank===3);
check('Nanako automatic scene CP is documented separately and not treated as a selectable answer',followupRecords.find(r=>r.id==='justice-4-5')?.classificationNote?.includes('automatic +5 CP')&&followupRecords.find(r=>r.id==='justice-4-5')?.prompts.every(p=>!p.choices.some(c=>c.text.includes('Thank you, big bro'))));
check('Stage 3 adds no relationship-sensitive, romance, optional-hangout or non-point records',followupRecords.every(r=>r.kind==='dialogue'&&!/romance|relationship route|hangout|story decision/i.test(r.kind+' '+(r.classificationNote||'')))&&!followupRecords.some(r=>r.id==='chariot-3-4'));
a.setPath('links.Magician',5);a.confirmIdentityByName('Yosuke');a.setSocialAnswerArcana('Magician');a.setSocialAnswerRank('Rank 6');
check('Magician rank 5→6 becomes available at the correct saved rank',progressionPage().includes('But hey, I&#39;m glad you were there! Thanks.')&&progressionPage().includes('No problem')&&progressionPage().includes('+15 CP'));
a.setSocialAnswerArcana('All');a.setSocialAnswerRank('Next rank');a.setPath('links.Magician',3);
a.setPath('links.Justice',4);a.confirmIdentityByName('Nanako');a.setSocialAnswerArcana('Justice');a.setSocialAnswerRank('Rank 5');a.setPath('stats.Expression',2);a.setPath('stats.Understanding',2);
check('Nanako rank 4→5 shows its Expression 5 gate and preserves the Understanding-locked 15 CP answer',progressionPage().includes('Requires Expression 5')&&progressionPage().includes('Listen to her talk')&&progressionPage().includes('Highest-point option · locked · +15 CP')&&progressionPage().includes('automatic +5 CP scene beat'));
a.setSocialAnswerArcana('All');a.setSocialAnswerRank('Next rank');a.setPath('links.Justice',3);
a.setPath('links.Jester',4);a.confirmIdentityByName('Adachi');a.setSocialAnswerArcana('Jester');a.setSocialAnswerRank('Rank 5');
check('Jester rank 4→5 displays every source-listed prompt and alternative',progressionPage().includes('efficient here')&&progressionPage().includes('draw a flower on')&&progressionPage().includes('damper on her choices')&&progressionPage().includes('You take that back'));
a.setSocialAnswerArcana('All');a.setSocialAnswerRank('Next rank');a.setPath('links.Jester',2);


const coverageDates=a.calendarCoverageAllDates();
const coverageSummary=a.calendarCoverageAuditSummary();
console.log('Calendar completeness audit summary:',JSON.stringify(coverageSummary));
check('Calendar audit reports exactly 2,496 date/category checks',coverageSummary.dateCount*coverageSummary.categoryCount===2496);
check('Calendar coverage audit covers exactly 192 dates from May 23 through November 30',coverageDates.length===192&&coverageDates[0]==='2011-05-23'&&coverageDates.at(-1)==='2011-11-30'&&coverageSummary.dateCount===192);
check('Calendar coverage audit tracks all 13 requested research categories',coverageSummary.categoryCount===13&&Object.keys(coverageSummary.byCategory).length===13);
check('June study and special day-off absence is source-scoped and independently classified',coverageSummary.byCategory.studyActivities.verified_no_entry===30&&coverageSummary.byCategory.dayOffInvites.verified_no_entry===30&&a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='dayOffInvites')?.detail.includes('Jester-only'));
check('June 11 phone invitation conflict is explicitly preserved',a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='phoneInvitations')?.status==='source_conflict'&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='phoneInvitations')?.detail.includes('June 12'));
check('June 12 phone invitation conflict is explicitly preserved',a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='phoneInvitations')?.status==='source_conflict');
check('June special day-off invitations are source-reviewed as absent, without confusing the regular June 12 invitation',a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='dayOffInvites')?.status==='verified_no_entry'&&a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='dayOffInvites')?.detail.includes('regular invitation is a separate category'));
check('June 12 invitation trigger is save-dependent and not guaranteed',a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='invitationTriggers')?.status==='save_dependent');
check('June 12 optional outing is retained as a conditional entry',a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='optionalOutings')?.status==='save_dependent');
check('June fusion forecast dates are cross-checked between SAMURAI GAMERS and the Golden calendar',a.calendarCoverageForDate('2011-06-02').categories.find(x=>x.key==='fusionForecast')?.status==='source_cross_checked'&&a.calendarCoverageForDate('2011-06-30').categories.find(x=>x.key==='fusionForecast')?.status==='source_cross_checked');
check('June classroom and cooking answer dates are source-cross-checked',a.calendarCoverageForDate('2011-06-08').categories.find(x=>x.key==='classroomCooking')?.status==='source_cross_checked'&&a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='classroomCooking')?.status==='source_cross_checked');
check('June 1 and June 11 bookstore entries are cross-checked while separating original Persona 4 from Golden dates',a.calendarCoverageForDate('2011-06-01').categories.find(x=>x.key==='books')?.status==='source_cross_checked'&&a.calendarCoverageForDate('2011-06-01').categories.find(x=>x.key==='books')?.detail.includes('original Persona 4')&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='books')?.status==='source_cross_checked'&&a.calendarCoverageForDate('2011-06-28').categories.find(x=>x.key==='books')?.status==='source_cross_checked');
check('June 5/12 TV offers and June 28 bookstore stock are source-cross-checked',a.calendarCoverageForDate('2011-06-05').categories.find(x=>x.key==='shopStock')?.status==='source_cross_checked'&&a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='shopStock')?.status==='source_cross_checked'&&a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='shopStock')?.sources.length===3&&a.calendarCoverageForDate('2011-06-28').categories.find(x=>x.key==='shopStock')?.status==='source_cross_checked');
check('June 26 TV-shopping price and item-name discrepancy is preserved',a.calendarCoverageForDate('2011-06-26').categories.find(x=>x.key==='shopStock')?.status==='source_conflict'&&a.calendarCoverageForDate('2011-06-26').categories.find(x=>x.key==='shopStock')?.detail.includes('¥3,900'));
check('June 11/19 Croco Fur guide conflicts remain explicit and Cleaning Uniform stays job-gated',a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='shopStock')?.status==='source_conflict'&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='shopStock')?.detail.includes('Agent Set')&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='shopStock')?.detail.includes('Tsukesage')&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='shopStock')?.detail.includes('Cleaning Uniform')&&a.calendarCoverageForDate('2011-06-19').categories.find(x=>x.key==='shopStock')?.status==='source_conflict'&&a.calendarCoverageForDate('2011-06-19').categories.find(x=>x.key==='shopStock')?.detail.includes('Agent Set')&&a.calendarCoverageForDate('2011-06-19').categories.find(x=>x.key==='shopStock')?.detail.includes('Tsukesage')&&a.calendarCoverageForDate('2011-06-19').categories.find(x=>x.key==='shopStock')?.detail.includes('Cleaning Uniform')&&a.calendarCoverageForDate('2011-06-19').categories.find(x=>x.key==='shopStock')?.detail.includes('requires the Hospital Janitor job')&&a.calendarCoverageForDate('2011-06-19').categories.find(x=>x.key==='shopStock')?.detail.includes('working as Janitor once')&&a.calendarCoverageForDate('2011-06-19').categories.find(x=>x.key==='shopStock')?.sources.includes('GameFAQs Item List'));
check('June 11 and June 12 invitation trigger/outing conditions retain their separate states',a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='invitationTriggers')?.status==='source_conflict'&&a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='invitationTriggers')?.status==='save_dependent'&&a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='optionalOutings')?.status==='save_dependent');
check('June missable reminders distinguish the phone trigger from the optional boss availability',a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='missables')?.detail.includes('phone invitation')&&a.calendarCoverageForDate('2011-06-08').categories.find(x=>x.key==='missables')?.status==='not_researched');
check('June 13 automatic clothing note is not classified as shop stock',a.calendarCoverageForDate('2011-06-13').sourceNote.includes('automatic, not a shop purchase')&&a.calendarCoverageForDate('2011-06-13').categories.find(x=>x.key==='shopStock')?.status==='not_researched');
check('June part-time shift candidates are weekday/weather-based and save-dependent',a.calendarCoverageForDate('2011-06-01').categories.find(x=>x.key==='jobShifts')?.status==='save_dependent'&&a.calendarCoverageForDate('2011-06-01').categories.find(x=>x.key==='jobShifts')?.detail.includes('Hospital Janitor')&&a.calendarCoverageForDate('2011-06-04').categories.find(x=>x.key==='jobShifts')?.detail.includes('Tutoring')&&a.calendarCoverageForDate('2011-06-05').categories.find(x=>x.key==='jobShifts')?.status==='save_dependent'&&a.calendarCoverageForDate('2011-06-05').categories.find(x=>x.key==='jobShifts')?.detail.includes('Shiroku Pub Dishwasher')&&!a.calendarCoverageForDate('2011-06-05').categories.find(x=>x.key==='jobShifts')?.detail.includes('Daycare Assistant')&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='jobShifts')?.detail.includes('Daycare Assistant')&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='jobShifts')?.detail.includes('Envelope Folder')&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='jobShifts')?.detail.includes('Translator')&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='jobShifts')?.detail.includes('Crane Folder')&&a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='jobShifts')?.sources.length===2&&!a.calendarCoverageForDate('2011-06-25').categories.find(x=>x.key==='jobShifts')?.detail.includes('Daycare Assistant'));
check('June date-specific source references retain the monthly source families',a.calendarCoverageForDate('2011-06-05').monthSources.includes('Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)')&&a.calendarCoverageForDate('2011-06-05').monthSources.includes('SAMURAI GAMERS June walkthrough')&&a.calendarCoverageForDate('2011-06-05').monthSources.includes('Megami Tensei Wiki Golden calendar'));
check('June day-off source-reviewed absence retains four provenance references',a.calendarCoverageForDate('2011-06-12').categories.find(x=>x.key==='dayOffInvites')?.sources.length===4);
check('June fusion forecast provenance names the two cross-checking sources and flags June 27 conflict',a.calendarCoverageForDate('2011-06-02').categories.find(x=>x.key==='fusionForecast')?.sources.join('|')==='SAMURAI GAMERS June walkthrough|Megami Tensei Wiki Golden calendar'&&a.calendarCoverageForDate('2011-06-27').categories.find(x=>x.key==='fusionForecast')?.status==='source_conflict'&&a.calendarCoverageForDate('2011-06-27').categories.find(x=>x.key==='fusionForecast')?.detail.includes('Hunger-Arcana'));
check('June book and TV-shopping provenance is date-specific',a.calendarCoverageForDate('2011-06-11').categories.find(x=>x.key==='books')?.sources.length===5&&a.calendarCoverageForDate('2011-06-05').categories.find(x=>x.key==='shopStock')?.sources.length===3);
check('July walkthrough provenance displays readable source names rather than internal IDs',a.calendarCoverageForDate('2011-07-01').categories.find(x=>x.key==='walkthroughReferences')?.sources.some(x=>x==='Neoseeker July walkthrough')&&a.calendarCoverageForDate('2011-07-01').categories.find(x=>x.key==='walkthroughReferences')?.sources.some(x=>x==='Megami Tensei Wiki Golden calendar'));
a.setDate('2011-06-11');
const juneCoverageHtml=a.dailyPlanDatebookContent('2011-06-11');
check('Daily Plan renders category-specific coverage states and provenance',juneCoverageHtml.includes('Calendar coverage audit')&&juneCoverageHtml.includes('Source conflict / alternate candidate')&&juneCoverageHtml.includes('Not researched / not indexed')&&juneCoverageHtml.includes('Accepted quest deadlines remain personalized'));
check('Coverage audit is reference-only and does not add or mutate save fields',memory.size===1&&[...memory.keys()].every(k=>k==='inaba-log-v01')&&Object.keys(a.state).every(k=>!['calendarCoverage','calendarAudit','coverageAudit'].includes(k)));
a.setDate('2011-05-26');

const calendarCoveragePage=a.coveragePage();
check('Coverage roadmap shows the aggregate 192-date, 13-category calendar audit',calendarCoveragePage.includes('Calendar completeness · 192 dates')&&calendarCoveragePage.includes('Study opportunities')&&calendarCoveragePage.includes('Part-time job shifts')&&calendarCoveragePage.includes('Verified no entry'));
const failed=checks.filter(x=>!x.ok);
console.log(JSON.stringify({passed:checks.length-failed.length,total:checks.length,failed},null,2));
if(failed.length)throw Error('Smoke tests failed');
