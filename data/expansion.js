// Original compact factual index; source links in SOURCES.md.
// July: afternoon weather/evening weather; slot codes F=free, R=restricted, H=home only, C=conditional.
// General weekday schedules are NOT guarantees: story, school breaks, rank and weather can override.
const julyFacts=[
['R','R','F','F',''],['C','C','F','F',''],['C','C','F','F','TV shopping; invitation if eligible'],
['S','S','F','F','Check fridge'],['C','C','F','F',''],['C','C','F','F','Cooking opportunity'],['C','C','F','F',''],
['R','R','F','F',''],['R','R','F','H','Rescue deadline'],['S','S','R','R','Fixed events'],
['C','C','R','F','TV shopping; check fridge; new shop items'],['T','C','F','F','Optional boss; cooking; new shop items'],['C','C','F','F',''],['S','S','F','F','Cooking opportunity'],
['S','S','F','F','Enter bedroom for possible invitation; bookstore restock'],['R','C','F','F',''],['C','C','F','F','Book invitation if eligible; TV shopping'],['S','S','F','F','Holiday; check fridge'],
['C','C','R','R','Exams'],['C','C','R','R','Exams'],['C','C','R','R','Exams'],['C','C','R','R','Exams'],['C','C','R','H','Final exam day'],
['C','C','F','F','TV shopping'],['C','C','F','F','Exam results; check fridge'],['R','R','F','H','Fixed evening event'],['C','C','F','F','Investigation'],['C','C','F','F','Investigation'],
['C','C','F','C','New dungeon may become accessible'],['S','S','F','C',''],['S','S','F','C','TV shopping']
];
const julyWeatherNames={R:'Rain',C:'Cloudy',S:'Clear',T:'Rain/Thunder'};
const slotLabels={F:'Free (conditions apply)',R:'No free time',H:'Home only',C:'Conditional: unavailable on dungeon-clear day',...extraSlotLabels};
const linkDirectory=[
['Fool','Investigation team','2011-04-17','Story',[],null,'Automatic','Advances through story'],
['Magician','Yosuke','2011-04-16','Day',[1,4,6,0],false,'Classroom 2F / Junes','Automatic start; school breaks alter days'],
['Priestess','Yukiko','2011-05-17','Day',[1,2,3,4],false,'Classroom 1F / south shopping district','Automatic start; holidays alter days'],
['Empress','Margaret','2011-05-19','Quest',[],null,'Velvet Room','Knowledge 3; fulfill fusion requests','Knowledge',3],
['Emperor','Kanji','2011-06-09','Day',[3,4,6,0],false,'Practice building 1F / north shopping district','Speak to girl on classroom 2F, then Kanji'],
['Hierophant','Dojima','2011-05-06','Variable night',[],null,'Living room','Availability depends on story and dungeon; Expression gates'],
['Lovers','Rise','2011-07-23','Day',[5,6,0],false,'Classroom 1F / south shopping district','Automatic start'],
['Chariot','Chie','2011-04-18','Day',[1,2,4,6],false,'School roof / north shopping district','Automatic start'],
['Justice','Nanako','2011-05-03','Variable night',[],null,'Living room','Availability depends on story and dungeon; Expression gates'],
['Hermit','Fox','2011-05-05','Quest',[],null,'Shrine','Complete ema requests; reporting can spend time'],
['Fortune','Naoto','2011-10-21','Day',[1,2,3,6],null,'Classroom 1F / floodplain','Knowledge 5 and Courage 5; seek man in black','Knowledge',5],
['Strength','Sports club','2011-04-19','Day',[2,4,6],false,'School gym entrance','Join basketball or soccer; school and exams affect schedule'],
['Hanged Man','Naoki','2011-06-10','Day',[1,2,3,4],false,'North shopping district','Talk on three occasions; Understanding 3','Understanding',3],
['Death','Hisano','2011-06-05','Day',[0],false,'Riverbank','Devil rank 4; Sundays and holidays'],
['Temperance','Eri','2011-04-25','Day',[1,5,6],false,'South shopping district bus stop','Work at daycare twice'],
['Devil','Sayoko','2011-05-26','Night',[3,4,5],true,'South shopping district bus stop','Work at hospital twice; Diligence 3','Diligence',3],
['Tower','Shu','2011-05-26','Night',[2,4,6],true,'South shopping district bus stop','Tutor job; Understanding 5','Understanding',5],
['Star','Teddie','2011-06-24','Story',[],null,'Automatic','Advances through story'],
['Moon','Ai','2011-04-26','Day',[3,4,5],false,'Classroom 1F','Strength rank 4; Courage 3; accept invitation','Courage',3],
['Sun','Cultural club','2011-04-25','Day',[1,2,4],true,'Practice building 1F','Join music or drama; exams and breaks affect schedule'],
['Judgement','Story link','2011-12-03','Story',[],null,'Automatic','Advances through story'],
['Jester','Adachi','2011-05-13','Special',[],null,'Junes by day / south shopping district by night','Rank 6 by November 1; fixed dates'],
['Aeon','Marie','2011-04-18','Day',[3,6,0],false,'Velvet Room entrance','Talk to Marie; holidays and December affect schedule']
];
const jesterDates=new Set(Object.entries({5:[13,20,23,25,27,30],6:[5,10,11,15,26,28],7:[2,4,5,12,14,24,25],8:[23,25],9:[1,19,20,21,23,24,27,30],10:[6,12,21,24,26],11:[1]}).flatMap(([m,ds])=>ds.map(d=>'2011-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'))));
const thirdShadows=[
['Creation Relic',27,159,'Electric','1-4','Resists Physical/Wind'],['Miss Gene',27,186,'Electric','1-4','Resists Fire/Ice'],['Rainy Sister 3',28,80,'Ice','1-2,7-10','Rain only; absorbs Physical/Fire/Electric/Wind'],['Death Seeker',28,310,'Light','1-4','Null Dark'],['Soul Dancer',28,180,'','1-4',''],['Idle Basalt',29,195,'Fire,Electric','1-4','Null Physical'],['Persistent Fuzz',29,150,'','1-6','Reflects four elements; null Light/Dark'],['Sonic Raven',29,210,'Electric','1-6','Absorbs Wind'],['Rain Wheel',30,50,'Electric','3-4,7-10','Rain only; absorbs Physical/Fire/Ice/Wind'],['Sky Balance',30,218,'','9-10','Reflects Electric/Wind; null Physical'],['Liberating Idol',31,265,'Fire,Wind','3-10','Reflects Light'],['Venus Eagle',31,216,'Ice','2-8,10','Resists Wind'],['Silver Dice',31,250,'','5-8,10','Resists Physical'],['Forgotten Hablerie',31,220,'Electric','5-10','Null Fire'],['Rainy Brother 3',32,99,'Wind','5-6','Rain only; absorbs Physical/Fire/Ice/Electric'],['Killing Hand',32,208,'Physical','5-10',''],['Enslaved Beast',32,250,'Electric','3-10','Resists Ice'],['Blooming Bambino',33,260,'','5-9','Absorbs Ice'],['Adamant Beetle',33,140,'','7-10','Reflects Physical'],['Large Basalt',33,200,'Light,Dark','7-8','Resists Physical'],['Rain Leg Musha',34,265,'','5-6,9-10','Rain only; resists four elements'],['Champion Knight',34,265,'','5-10','Resists Physical'],['Mighty Cyclops',35,220,'Ice','7-10','Null Fire'],['Arcane Turret',35,546,'','7-10',''],['Treasure Hand',30,400,'','Any','Null Fire/Ice/Wind; rare']
];
function julyDay(d){return d.startsWith('2011-07-')?julyFacts[Number(d.slice(-2))-1]:null}
function expandedWeather(d){const j=juneCalendarData?.[d];if(j)return [j.weather[1],j.weather[2]];const r=julyDay(d);return r?[julyWeatherNames[r[0]],julyWeatherNames[r[1]]]:null}
function scheduleDay(d){return juneDay(d)||julyDay(d)||laterDay(d)}
function slotStatus(d,slot){const r=scheduleDay(d);return skippedLateDate(d)?'R':r?r[slot==='Afternoon'?2:3]:null}
function linkStatus(l,d){
 const [arc,name,start,time,daysList,rain,loc,req,stat,min]=l;
 const rank=Number(state.links?.[arc]||0);
 if(d<start)return 'Not yet indexed as unlocked';
 if(rank>=10)return 'Maxed';
 if(skippedLateDate(d))return 'No regular playable day';
 if(d>='2012-02-06'&&time!=='Story')return 'Regular link period ended';
 if(time==='Story')return 'Story progression';
 if(arc==='Jester'&&rank>=6)return 'Story progression';
 if(time==='Quest')return rank===0?'Check unlock / quest':'Quest-based';
 if(arc==='Jester'){
  if(!jesterDates.has(d))return 'Not scheduled';
  if(d==='2011-06-15'&&!(rank>=2&&rank<=4))return 'Night only; check rank';
  const slot=rank>=2&&rank<=4?'Evening':'Afternoon',code=slotStatus(d,slot);if(['R','H','I'].includes(code))return 'Restricted slot';if(code==='C')return 'Conditional: dungeon-clear state';
  return 'Check '+slot.toLowerCase()+' · fixed date';
 }
 const slot=time==='Day'?'Afternoon':'Evening';
 const slotCode=slotStatus(d,slot);
 if(stat&&rank===0&&Number(state.stats?.[stat]||0)<min)return 'Unlock requirement unmet';
 if(arc==='Fortune'&&rank===0&&Number(state.stats?.Courage||0)<5)return 'Unlock requirement unmet';
 if(rank===0&&((arc==='Moon'&&Number(state.links?.Strength||0)<4)||(arc==='Death'&&Number(state.links?.Devil||0)<4)))return 'Unlock requirement unmet';
 if(time==='Variable night')return 'Check at home';
 if(['Strength','Sun','Moon','Hanged Man'].includes(arc)&&d>='2011-07-26'&&d<='2011-08-31'&&!(arc==='Sun'&&d==='2011-07-26'))return 'School break';
 if(['R','H','I'].includes(slotCode))return 'Restricted slot';
 const dow=new Date(d+'T12:00:00Z').getUTCDay();
 if((arc==='Sun'||arc==='Strength')&&d>='2011-07-12'&&d<='2011-07-23')return 'Exam break';
 if(rain===false&&/rain|thunder/i.test(weatherFor(d)[slot==='Afternoon'?0:1]))return 'Usually unavailable in rain';
 if(slotCode==='C')return 'Conditional: dungeon-clear state';
 if(arc==='Aeon'&&d>='2011-12-08'&&d<='2011-12-22')return 'Check daytime · December';
 if(!daysList.includes(dow)&&!(arc==='Death'&&d==='2011-07-18'))return 'Outside usual schedule';
 return rank===0?'Check unlock / schedule':'Possible today';
}
function directoryAvailabilityStatus(l,d){
 const status=linkStatus(l,d),record=juneCalendarData?.[d]||julyCalendarData?.[d];
 if(!record?.availabilitySource)return status;
 const arc=l[0]+' Arcana',day=(record.dayLinks||[]).some(x=>x[0]===arc),night=(record.nightLinks||[]).some(x=>x[0]===arc);
 const listed=day&&night?'Daily guide: daytime and nighttime':day?'Daily guide: daytime':night?'Daily guide: nighttime':'Not listed in daily guide';
 return listed+' · weekly estimate: '+status;
}
function dayLinkRows(d){return linkDirectory.filter(l=>d>=l[2]).map(l=>[l,linkStatus(l,d)]).filter(([l,s])=>/Possible today|Check afternoon|Check evening|Check at home|Check daytime|Check unlock \/ schedule/.test(s))}
function dailyScheduleCard(d){
 const r=scheduleDay(d);if(skippedLateDate(d))return card('Daily availability','<p>No regular playable day indexed between February 14 and March 20.</p>');
 const indexed=juneCalendarData?.[d]||julyCalendarData?.[d];
 const slots=r?'<div class="row"><b>Afternoon</b><span>'+esc(slotLabels[r[2]])+'</span></div><div class="row"><b>Evening</b><span>'+esc(slotLabels[r[3]])+'</span></div>'+(r[4]?'<p>'+esc(r[4])+'</p>':''):'<p class="small">Exact time-slot restrictions not yet indexed for this date.</p>';
 if(indexed?.availabilitySource){
  const rows=items=>(items&&items.length?items.map(x=>'<div class="row"><span><b>'+esc(x[0])+'</b><br><span class="small">'+esc(x[2]||'Date-specific guide candidate; conditions apply.')+'</span></span></div>').join(''):'<p class="small">No standard meetings listed for this slot.</p>');
  return card('Daily availability',slots+'<h3>Daytime candidates</h3>'+rows(indexed.dayLinks)+'<h3>Nighttime candidates</h3>'+rows(indexed.nightLinks)+(indexed.studyActivities?.length?'<h3>Study opportunities</h3>'+rows(indexed.studyActivities):'')+(indexed.availabilityNotes?'<p class="small">'+esc(indexed.availabilityNotes)+'</p>':'')+'<p class="small">Source: '+esc(indexed.availabilitySource)+'. Candidate lists, not guaranteed appearances. Rank, weather, job, invitation, dungeon-clear and fixed-event conditions may change access. The directory below shows usual weekly patterns and special access.</p><button data-go="Social links">Social link directory →</button>');
 }
 const candidates=dayLinkRows(d);
 return card('Daily availability',slots+'<h3>Possible social links</h3>'+(candidates.length?candidates.map(([l,status])=>'<div class="row"><span>'+esc(l[1])+' · '+esc(l[0])+'</span><span class="small">'+esc(status)+'</span></div>').join(''):'<p>No candidates in the usual schedule; check in-game for exceptions.</p>')+'<p class="small">Weekly estimates, not guaranteed NPC availability. Story progress, school breaks, rain and rank can override. Bring a matching Arcana Persona when appropriate.</p><button data-go="Social links">Social link directory →</button>');
}
function socialDirectoryPage(){
 const rows=linkDirectory.filter(l=>state.date>=l[2]||Number(state.links?.[l[0]]||0)>0);
 const names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
 return heading('Daily life','Social links','The daily card uses date-specific walkthrough candidates; the directory below adds usual weekly estimates and special access.')+dailyScheduleCard(state.date)+card('Link directory',rows.map(l=>{
 const [arc,n,start,time,ds,rain,loc,req]=l;const rank=Number(state.links?.[arc]||0);const status=directoryAvailabilityStatus(l,state.date);
 const matched=state.roster.filter(p=>{const known=personaData.find(x=>x[0].toLowerCase()===String(p.name).toLowerCase());return known?.[2]===arc||p.arcana===arc});
 return '<section class="answer-entry"><div class="row"><b>'+esc(n)+' · '+esc(arc)+'</b>'+select('links.'+arc,Array.from({length:11},(_,i)=>i),rank)+'</div><p>'+esc(status)+' · '+esc(time)+(ds.length?' · '+esc(ds.map(d=>names[d]).join(', ')):'')+'</p><p class="small">'+esc(loc)+' · '+esc(req)+'</p>'+(['Day','Night','Special','Variable night'].includes(time)?'<p class="small">Matching Arcana: '+esc(matched.length?matched.map(p=>p.name).join(', '):'Not identified in tracked roster (partial Persona index)')+'</p>':'')+rankChoiceCard(arc,rank)+'</section>';
 }).join(''))+card('Rank-up answers','<p>Eight links have next-rank choice cards above (Jester through rank 6). Other links use the external Golden guides for now. External guides can reveal future scenes; stop at your next rank.</p><p><a target="_blank" rel="noopener noreferrer" href="https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses">Rank-up response reference</a></p><p><a target="_blank" rel="noopener noreferrer" href="https://www.rpgsite.net/feature/9830-persona-4-golden-adachi-social-link-choices-unlock-guide">Jester choices and dates</a></p>');
}
function dungeonAvailable(d){return d==='Marukyu'?state.date>='2011-06-25'&&!!state.done?.spoilerThirdDungeonReached:true}
function thirdBossCard(){
 if(!dungeonAvailable('Marukyu'))return '';
 const reached=!!state.done?.spoilerEncounter3Reached;
 return card('Later encounter guidance',check('spoilerEncounter3Reached','I have reached this encounter')+(reached?'<p>Suggested level: 35–36 on Normal. Prepare for consecutive encounters, save first, and keep healing / SP supplies ready.</p><details><summary>Reveal encounter tactics</summary><p>Survive the opening sequence, avoid the encounter’s resisted element, guard against charged attacks, maintain attack debuffs, and protect allies with relevant weaknesses.</p></details><p class="small">Optional revisit guidance is available only after you confirm that you have reached the optional encounter.</p>':'<p class="small">Later encounter details remain hidden until you confirm that you have reached this encounter.</p>'));
}
