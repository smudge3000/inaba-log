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
const mayCalendar=fs.readFileSync('data/may-calendar.js','utf8');
const juneCalendar=fs.readFileSync('data/june-calendar.js','utf8');
const julyCalendar=fs.readFileSync('data/july-calendar.js','utf8');
const augSepCalendar=fs.readFileSync('data/august-september-calendar.js','utf8');
const octNovCalendar=fs.readFileSync('data/october-november-calendar.js','utf8');
const lateCalendar=fs.readFileSync('data/late-calendar.js','utf8');
const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
new Function(sw);
const nodes=new Map(),handlers={};
const classList={toggle(){},remove(){},contains(){return false}};
const node=()=>({value:'',innerHTML:'',classList,setAttribute(){},querySelectorAll(){return []},focus(){},scrollIntoView(){},setSelectionRange(){}});
const document={querySelector(k){if(!nodes.has(k))nodes.set(k,node());return nodes.get(k)},body:{classList},addEventListener(k,fn){handlers[k]=fn}};
const memory=new Map([['inaba-log-v01',JSON.stringify({date:'2011-05-26',level:25,roster:[{name:'Test Persona',level:15,favorite:true}],quest:{6:'Completed',18:'Accepted'},slots:{'2011-05-26':{Afternoon:{task:'Test',done:true}}}})]]);
const localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
const window={scrollTo(){}};
const run=new Function('document','localStorage','window',data+'\n'+bathhouse+'\n'+personaIndex+'\n'+mayCalendar+'\n'+lateCalendar+'\n'+expansion+'\n'+juneCalendar+'\n'+julyCalendar+'\n' +augSepCalendar+'\n'+octNovCalendar+'\n'+strategist+'\n'+coverage+'\n'+script+`
return {get state(){return state},go,render,shiftDay,answerPage,calendar,todayAnswers,questPage,answerRows,weatherFor,sections,schoolAnswers,quests,dailyWeather,julyFacts,extraSchedule,books,spoilerFar,deadlineRows,coverageAudit,dateCoverageGaps,timelineNotes,timelineSlot,rankChoices,rankChoiceCard,linkDirectory,thirdShadows,bathhouseFloors,slotStatus,linkStatus,dungeonAvailable,strategistBrief,strategistCoverage,strategistFillPlan,strategistPrep,setPath,save,setDate(d){state.date=d;viewMonth='';calendarPreview='';render()},setQuery(v){answerQuery=v;render()},setMode(v){answerMode=v;render()},setFuture(v){answerFuture=v;render()},setTab(t){questTab=t;render()},setPersonaIndexReveal(v){personaIndexReveal=v;render()},mayCalendarData,juneCalendarData,julyCalendarData,augustCalendarData,septemberCalendarData,octoberCalendarData,novemberCalendarData,monthlyCalendarCard,spoilerIdentityCatalog,identityIsConfirmed,confirmIdentityByName,removeIdentityConfirmation,personaIndexData,personaData,bathhouseFloorGuide}`);
const a=run(document,localStorage,window),output=()=>document.querySelector('#main').innerHTML;
const tab=(id,action='homeTab')=>handlers.click({target:{closest(sel){return sel==='button'?{dataset:{act:action,tab:id}}:null}}});
const checks=[];const check=(name,v)=>checks.push({name,ok:!!v});
check('nine May daybook dates',Object.keys(a.mayCalendarData).length===9);
check('May 23 Quest 18 indexed',a.mayCalendarData['2011-05-23'].interactions.some(x=>x[0].includes('Quest 18')));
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
check('June and July candidate labels remain Arcana-only',Object.values(b.juneCalendarData).concat(Object.values(b.julyCalendarData)).every(x=>[...(x.dayLinks||[]),...(x.nightLinks||[])].every(row=>row[0].endsWith('Arcana'))));check('23 unique arcana',b.linkDirectory.length===23&&new Set(b.linkDirectory.map(x=>x[0])).size===23);b.setDate('2011-05-23');b.go('Social links');check('Social Links page keeps unconfirmed identities masked',b.spoilerIdentityCatalog().filter(x=>x.type==='social'&&!b.identityIsConfirmed(x)).every(x=>!hasIdentity(visibleText(output()),x.name)));check('third dungeon locked',!b.dungeonAvailable('Marukyu'));b.go('Combat');check('third dungeon tab hidden',!output().includes('data-dungeon="Marukyu"'));b.setDate('2011-06-25');check('later dungeon stays hidden without reached-area confirmation',!b.dungeonAvailable('Marukyu')&&!output().includes('data-dungeon="Marukyu"')&&output().includes('I have reached this area'));b.setPath('done.spoilerThirdDungeonReached',true);b.render();check('later dungeon unlocks after explicit reached-area confirmation',b.dungeonAvailable('Marukyu')&&output().includes('data-dungeon="Marukyu"'));handlers.click({target:{closest(){return {dataset:{dungeon:'Marukyu'}}}}});check('third dungeon rows render with identities and weaknesses masked',visibleText(output()).includes('Unconfirmed encounter')&&visibleText(output()).includes('Hidden until encountered'));handlers.change({target:{id:'weak',value:'Electric'}});check('weakness filter does not reveal unseen enemy affinities',output().includes('25 matches')&&visibleText(output()).includes('Hidden until encountered'));handlers.change({target:{id:'weak',value:'all'}});check('25 indexed shadows',b.thirdShadows.length===25);const firstEncounter=b.thirdShadows[0][0];b.state.seen['Marukyu '+firstEncounter]=true;b.render();check('Seen flag explicitly reveals encountered enemy details',visibleText(output()).includes(firstEncounter));delete b.state.seen['Marukyu '+firstEncounter];b.render();b.go('Bosses');check('boss tactics hidden until reached flag',!visibleText(output()).includes('Reveal encounter tactics')&&output().includes('I have reached this encounter'));b.setPath('done.spoilerEncounter1Reached',true);b.render();check('boss tactics appear after explicit reached confirmation',visibleText(output()).includes('dangerous multi-target attack'));b.setPath('done.spoilerEncounter3Reached',true);b.render();check('later encounter tactics require separate confirmation',visibleText(output()).includes('Reveal encounter tactics'));b.setDate('2011-07-20');b.go('Calendar');check('July free time shown',output().includes('Home only')&&output().includes('No free time'));check('offline expansion cached',sw.includes('./data/expansion.js'));b.go('Combat');handlers.click({target:{closest(){return {dataset:{dungeon:'Bathhouse'}}}}});b.setPath('done.bathhouseFloorReached',0);b.render();check('floor reference stays hidden until reached-floor confirmation',!output().includes('<summary>1F ·')&&output().includes('No floor details are revealed'));b.setPath('done.bathhouseFloorReached',1);b.render();check('floor reference reveals only the confirmed floor',output().includes('<summary>1F ·')&&!output().includes('<summary>2F ·'));b.setPath('done.bathhouseFloorReached',3);b.render();check('floor reference reveals only reached floors',output().includes('<summary>3F ·')&&!output().includes('<summary>4F ·'));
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
b.setDate('2011-05-23');b.setPath('links.Magician',3);b.go('Social links');check('next rank answers collapsed',output().includes('<summary>Reveal choices for rank 4</summary>')&&b.rankChoiceCard('Magician',3).includes('Choice 2'));
check('maxed link no next answer',b.rankChoiceCard('Magician',10)==='');
check('friendship and romance distinct',b.rankChoiceCard('Chariot',8).includes('friendship')&&b.rankChoiceCard('Chariot',8).includes('romance'));
check('late data cached',sw.includes('./data/late-calendar.js'));
check('Jester rank 6 indexed; later story choices not exposed',b.rankChoiceCard('Jester',5).includes('Choice 3')&&b.rankChoiceCard('Jester',6)==='');check('early Aeon rank 5 gate',b.rankChoiceCard('Aeon',4).includes('requires further story progress')&&!b.rankChoiceCard('Aeon',4).includes('Choice 1'));check('Emperor rank 10 no options',b.rankChoiceCard('Emperor',9).includes('No dialogue choices'));b.setDate('2011-05-23');b.go('Today');tab('Plan');check('nearby timeline appears on Plan',output().includes('Next 8 days')&&output().includes('MY DATE')&&output().includes('Evening jobs open at the Shopping District bulletin board'));check('date preview does not overwrite save',b.state.date==='2011-05-23');handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-05-26'}}}}});check('future date preview opens calendar',output().includes('Preview · Thu, May 26')&&output().includes('Set as my current game date')&&b.state.date==='2011-05-23');check('future answer concealed',!output().includes('Attendance logs'));handlers.change({target:{id:'timelineReveal',checked:true}});check('future event reveal works',output().includes('Attendance logs')&&b.state.date==='2011-05-23');handlers.change({target:{id:'timelineMonth',value:'2011-09'}});check('month jump preserves game date',output().includes('September 2011')&&b.state.date==='2011-05-23');check('mobile timeline has dated rows',output().includes('timeline-row')&&output().includes('data-date="2011-09-30"'));check('release number shown in header',html.includes('aria-label="App version 0.7.7">v0.7.7</span>'));check('mobile version no longer hidden',!/header\s+\.version\s*\{\s*display\s*:\s*none/.test(html));check('footer and cache version match',html.includes('aria-label="App version 0.7.7">v0.7.7</span>')&&sw.includes('inaba-web-v076-august-september-daybooks-1'));b.setDate('2011-05-23');b.go('Today');tab('Guide');check('coverage home present',output().includes('Guide coverage &amp; development')||output().includes('Guide coverage & development'));check('current date gap card present',output().includes('What is missing today?')&&output().includes('Exact time-slot schedule'));check('guide gaps distinguished from user progress',output().includes('My tracked progress')&&output().includes('not a list of things you forgot to do'));const audit=b.coverageAudit();check('25 reference audit areas',audit.length===25);check('August and September coverage rows are indexed',audit.some(r=>r.name==='August day/night activity index'&&r.count==='31 / 31 dates')&&audit.some(r=>r.name==='September day/night activity index'&&r.count==='30 / 30 dates'));
check('October and November coverage rows are indexed',audit.some(r=>r.name==='October day/night activity index'&&r.count==='31 / 31 dates')&&audit.some(r=>r.name==='November day/night activity index'&&r.count==='30 / 30 dates'));check('all audit links valid',audit.every(r=>Object.values(b.sections).flat().includes(r.page)));check('quest count derived',audit.find(r=>r.name==='Quests').count===b.quests.length+' quest records');check('answer count derived',audit.find(r=>r.name==='School, exams, cooking & homework').count===b.schoolAnswers.length+' answer records');check('rank set count derived',audit.find(r=>r.name==='Social link choices').count.includes('68 target-rank sets'));b.setPath('links.Strength',3);check('tracked missing rank choices surfaced',b.dateCoverageGaps().some(r=>r[0]==='Next-rank dialogue missing'&&r[1].includes('Strength')));b.setDate('2011-07-01');check('known slots not reported missing',!b.dateCoverageGaps().some(r=>r[0]==='Exact time-slot schedule'));b.go('Coverage');check('coverage roadmap visible',output().includes('Content coverage')&&output().includes('Compendium &amp; card collection')&&output().includes('No overall percentage'));check('no unconfirmed identities exposed in audit',b.spoilerIdentityCatalog().filter(x=>!b.identityIsConfirmed(x)).every(x=>!hasIdentity(visibleSurface(output()),x.name)));check('coverage offline cached',sw.includes('./app/coverage.js'));console.log(JSON.stringify(audit.map(r=>[r.name,r.count,r.status])));b.setDate('2011-05-23');b.go('Today');tab('Collect');check('book radar displayed',output().includes('Book & shopping radar')&&output().includes('/32 read'));check('all 32 book titles indexed',b.books.length===32&&new Set(b.books.map(r=>r[1])).size===32);b.setPath('books.Expert Study Methods','Read');b.go('Books & jobs');check('reading progress preserved',output().includes('1/32 read'));check('future book title hidden',!output().includes('Hyperspeed Reading'));check('book metadata present',output().includes('2,800')&&output().includes('3 chapters'));check('7-day boundary',!b.spoilerFar('2011-05-30')&&b.spoilerFar('2011-05-31'));b.go('Calendar');handlers.change({target:{id:'timelineMonth',value:'2011-12'}});check('future calendar warned and masked',output().includes('SPOILER ZONE')&&output().includes('future details hidden')&&!output().includes('Recommended dungeon-clear target'));handlers.change({target:{id:'timelineReveal',checked:true}});check('explicit reveal displays future event',output().includes('Recommended dungeon-clear target'));handlers.change({target:{id:'timelineMonth',value:'2012-01'}});check('month navigation resets reveal',output().includes('future details hidden')&&!output().includes('Winter break ends'));b.go('Missables');check('far deadline descriptions masked',output().includes('Future target')&&!output().includes('Aeon Rank 10'));b.go('Bosses');check('boss spoiler warning',output().includes('SPOILER ZONE'));check('external guide confirmation wired',html.includes('External guide: this may reveal major future story spoilers'));b.setDate('2011-05-23');b.go('Today');const baseline=JSON.stringify(b.state);const defaultSize=output().length;check('five dashboard tabs',output().includes('Dashboard sections')&&['Overview','Plan','Battle','Collect','Guide'].every(n=>output().includes('data-tab="'+n+'"')));check('default view compact',!output().includes('Next 8 days')&&!output().includes('Book & shopping radar')&&!output().includes('Exact time-slot schedule'));tab('Plan');check('plan tools present',output().includes('My daily plan')&&output().includes('Next 8 days'));tab('Battle');check('battle tools present',output().includes('Current objectives')&&output().includes('Roster coverage')&&!output().includes('My daily plan'));tab('Collect');check('collect tools present',output().includes('Book & shopping radar')&&output().includes('Quest radar'));tab('Guide');check('guide details available',output().includes('What is missing today?')&&output().includes('Exact time-slot schedule'));tab('Overview');check('tab navigation does not mutate save',JSON.stringify(b.state)===baseline&&output().length===defaultSize);b.go('Personas');check('roster is default without long tools',output().includes('Your roster')&&!output().includes('Reverse fusion · recipe finder'));tab('Build','personaTab');check('build panel',output().includes('Skill coach'));tab('Fusion','personaTab');check('fusion panel',output().includes('Reverse fusion · recipe finder'));tab('Levels','personaTab');check('level panel',output().includes('Best Personas by level'));tab('Index','personaTab');check('Persona index future gate',output().includes('Future Persona records are hidden'));b.setPersonaIndexReveal(true);const firstIndexedPersona=b.personaIndexData[0].name;check('Persona index masks unconfirmed identities even after future-record reveal',!output().includes(firstIndexedPersona)&&output().includes('Base stats'));const topLevelSaveKeys=Object.keys(b.state).sort().join('|');const confirmedResult=b.confirmIdentityByName(firstIndexedPersona);check('explicit encounter confirmation reveals selected Persona identity',output().includes(firstIndexedPersona)&&output().includes('Base stats'));check('encounter confirmation does not add top-level save fields',Object.keys(b.state).sort().join('|')===topLevelSaveKeys);b.removeIdentityConfirmation(firstIndexedPersona);check('removing confirmation masks identity again',!output().includes(firstIndexedPersona));check('Persona index has full 22–30 slice',output().includes('20 of 20 indexed records shown'));b.go('Today');check('home returns to overview',output().includes('Today at a glance')&&!output().includes('My daily plan'));check('all May dates have verification metadata',Object.values(a.mayCalendarData).length===9&&Object.values(a.mayCalendarData).every(x=>x.verification?.weather==='cross-checked'&&x.verification?.dailyEvents==='cross-checked'&&x.verification?.socialLinks==='source-supported'&&x.verification.sources.includes('goldenCalendar')));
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
a.setDate('2011-07-17');const july17Card=a.monthlyCalendarCard('2011-07-17');
check('July special day-off invitation section renders',july17Card.includes('Special day-off invitations')&&july17Card.includes('Priestess Arcana'));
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
check('new month daybooks are included in the identity masking catalog',html.includes('[mayCalendarData,juneCalendarData,julyCalendarData,augustCalendarData,septemberCalendarData]'));
check('August/September data module is loaded and offline cached',html.includes('<script src="./data/august-september-calendar.js"></script>')&&sw.includes('./data/august-september-calendar.js')&&sw.includes('inaba-web-v076-august-september-daybooks-1'));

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


const mayHangoutName=a.mayCalendarData['2011-05-23'].eveningHangouts?.[0]?.[0];check('optional evening hangouts render as their own section',output().includes('Optional evening hangouts')&&output().includes('Unconfirmed interaction')&&(!mayHangoutName||!hasIdentity(visibleText(output()),mayHangoutName)));
b.go('Sources');check('Sources screen offers Neoseeker month links and Zoel walkthrough',output().includes('Daily calendar walkthroughs')&&output().includes('https://www.neoseeker.com/p4golden/May')&&output().includes('https://www.neoseeker.com/p4golden/August')&&output().includes('https://www.neoseeker.com/p4golden/September')&&output().includes('https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387'));b.go('Calendar');handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-05-23'}}}}});
a.setDate('2011-05-23');a.go('Today');

function visibleText(value){const source=String(value);const text=source.replace(/<[^>]*>/g,' ');const labels=(source.match(/\b(?:aria-label|title|alt|placeholder)="[^"]*"/gi)||[]).join(' ');return text+' '+labels}
function visibleSurface(value){const source=String(value);const links=(source.match(/\bhref="[^"]*"/gi)||[]).join(' ');return visibleText(source)+' '+links}
function hasIdentity(value,name){let i=String(value).indexOf(name);while(i>=0){const before=i?value[i-1]:'',after=value[i+name.length]||'';if(!/[A-Za-z0-9]/.test(before)&&!/[A-Za-z0-9]/.test(after))return true;i=value.indexOf(name,i+name.length)}return false}
const noUnconfirmedIdentity=label=>{const pending=b.spoilerIdentityCatalog().filter(x=>!b.identityIsConfirmed(x));const leaked=pending.filter(x=>hasIdentity(visibleSurface(output()),x.name));check(label,!leaked.length)};
b.setDate('2011-05-23');b.go('Today');noUnconfirmedIdentity('dashboard masks unconfirmed identities');
tab('Plan');noUnconfirmedIdentity('Plan screen masks unconfirmed identities');
b.go('Social links');noUnconfirmedIdentity('Social Links directory masks unconfirmed identities');
const searchIdentity=b.personaData.find(p=>b.spoilerIdentityCatalog().some(x=>x.name===p[0]&&!b.identityIsConfirmed(x)));if(searchIdentity){handlers.input({target:{id:'global',value:searchIdentity[0]}});noUnconfirmedIdentity('global search results mask unconfirmed identities');}
b.go('Calendar');noUnconfirmedIdentity('Calendar and selected-date preview mask unconfirmed identities');
handlers.change({target:{id:'timelineReveal',checked:true}});noUnconfirmedIdentity('seven-day future reveal does not reveal unconfirmed identities');
b.go('Combat');noUnconfirmedIdentity('Combat search masks unconfirmed encounter identities');
b.go('Bosses');noUnconfirmedIdentity('Boss reference masks unconfirmed identities');
b.go('Personas');tab('Index','personaTab');b.setPersonaIndexReveal(true);noUnconfirmedIdentity('Persona index masks unconfirmed identities');
b.go('Sources');noUnconfirmedIdentity('Sources screen masks unconfirmed identities and linked identity URLs');
b.go('Missables');noUnconfirmedIdentity('Missables screen masks unconfirmed identities');
for(const page of ['Answers','Attributes','Quests','Books & jobs','Locations','Skills','Inventory','Tier lists','Coverage','My journey']){b.go(page);noUnconfirmedIdentity(page+' screen masks unconfirmed identities')}
b.go('Personas');for(const personaSection of ['Roster','Build','Fusion','Levels']){tab(personaSection,'personaTab');noUnconfirmedIdentity('Personas '+personaSection+' section masks unconfirmed identities')}
b.setDate('2011-06-01');b.go('Today');tab('Plan');check('Plan shows date-specific June daytime and nighttime candidates',output().includes('Neoseeker June daily walkthrough')&&output().includes('Priestess Arcana')&&output().includes('Chariot Arcana'));
noUnconfirmedIdentity('June Plan daily candidates remain spoiler-safe');
b.go('Social links');check('Social Links card distinguishes daily list from weekly estimate',output().includes('Daily guide: daytime')&&output().includes('weekly estimate'));
noUnconfirmedIdentity('Social Links daily candidates remain spoiler-safe');
b.go('Calendar');handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-06-01'}}}}});check('Calendar selected-date detail uses date-specific candidate arrays',output().includes('Neoseeker June daily walkthrough')&&output().includes('Priestess Arcana'));
b.setDate('2011-07-12');b.go('Today');tab('Plan');check('Plan shows July study activities separately',output().includes('Study opportunities')&&output().includes('Magician, Chariot and Priestess Arcana'));
noUnconfirmedIdentity('July Plan study and meeting labels remain spoiler-safe');
b.go('My save');check('spoiler confirmation controls available',output().includes('encounter confirmations')&&output().includes('confirmedIdentityInput'));
check('legacy read-only page warns and confirms external spoiler links',lite.includes('unconfirmed identities')&&lite.includes('window.confirm'));
check('Persona research spec keeps player-specific progress private',personaSpec.includes('Do not store the user\'s current date')&&!personaSpec.includes('usual party'));
const publicDocPaths=['README.md','ROADMAP.md','SOURCES.md','AI_WORKING_README.md','PERSONA_RESEARCH_SPEC.md','tests/smoke.cjs','lite.html'];const publicDocs=publicDocPaths.map(path=>fs.readFileSync(path,'utf8').replace(/\]\([^)]*\)/g,']')).join(' ').toLowerCase().replace(/[_-]+/g,' ');const publicDocLeaks=b.spoilerIdentityCatalog().filter(x=>x.name.length>=3&&hasIdentity(publicDocs,x.name.toLowerCase()));check('public documentation and test fixtures avoid unconfirmed identity names',publicDocLeaks.length===0);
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
 check('October/November overview and offline cache are integrated',html.includes("monthlyCalendarOverview('October',octoberCalendarData)")&&html.includes("monthlyCalendarOverview('November',novemberCalendarData)")&&html.includes('<script src="./data/october-november-calendar.js"></script>')&&sw.includes('./data/october-november-calendar.js')&&sw.includes('inaba-web-v077-october-november-daybooks-1'));
 check('October/November are included in identity masking catalog',html.includes('septemberCalendarData,octoberCalendarData,novemberCalendarData'));
 check('October/November detail cards render without named identities',(()=>{b.setDate('2011-10-21');const x=b.monthlyCalendarCard('2011-10-21');b.setDate('2011-11-22');const y=b.monthlyCalendarCard('2011-11-22');return x.includes('Daytime Social Link candidates')&&y.includes('Nighttime Social Link candidates')&&!b.linkDirectory.some(([arc,name])=>name&&(x+y).includes(name));})());
 check('October/November source links are present in Sources screen',html.includes('https://www.neoseeker.com/p4golden/October')&&html.includes('https://www.neoseeker.com/p4golden/November')&&html.includes('https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards'));
 b.setDate('2011-05-23');b.go('Calendar');handlers.change({target:{id:'timelineMonth',value:'2011-10'}});
 handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-10-21'}}}}});
 check('October future date stays spoiler-gated at the May 23 checkpoint',output().includes('SPOILER ZONE')&&!output().includes('Knowledge 5 and Courage 5')&&!output().includes('Justice Arcana final progression checkpoint'));
 handlers.change({target:{id:'timelineReveal',checked:true}});
 handlers.click({target:{closest(){return {dataset:{act:'calendarDate',date:'2011-10-21'}}}}});
 check('October detail appears only after explicit future reveal',output().includes('October daybook')&&output().includes('Knowledge 5')&&output().includes('Daytime Social Link candidates'));
 handlers.change({target:{id:'timelineMonth',value:'2011-11'}});
 check('November overview remains spoiler-gated when future reveal is reset',output().includes('Future details hidden')&&!output().includes('Time-limited quest reminder'));
 b.setDate('2011-05-23');b.go('Today');

const failed=checks.filter(x=>!x.ok);
console.log(JSON.stringify({passed:checks.length-failed.length,total:checks.length,failed},null,2));
if(failed.length)throw Error('Smoke tests failed');
