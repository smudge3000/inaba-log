// Source-backed reference data only. Never seed these values into player save state.
const socialProgressionSources={
 gamefaqs:{label:'GameFAQs · TenSquare3 · Social Links: Rank Up Events',url:'https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses',pointBasis:'Base CP before the matching-Arcana Persona multiplier.'},
 rpgsite:{label:'RPG Site · Dojima Social Link guide',url:'https://www.rpgsite.net/feature/9839-persona-4-golden-dojima-hierophant-social-link-choices-unlock-guide',pointBasis:'Cross-check for the Expression requirement and dialogue wording.'},
 arcanafuse:{label:'ArcanaFuse · Nanako Social Link guide',url:'https://arcanafuse.com/p4-golden/social-links/nanako-dojima/',pointBasis:'Cross-check for Nanako rank labels, choices and the Expression gate.'}
};
const socialProgressionAnswers=[
 {id:'priestess-3-4',arcana:'Priestess',character:'Yukiko',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'For some reason, an unusually pungent smell hangs in the air...',choices:[{text:"Let's Eat!",points:15,requires:{stat:'Courage',rank:3}},{text:"My stomach's kinda...",points:5},{text:'Did you taste it?',points:5}]},
  {text:'Yukiko looks sad...',choices:[{text:"There's always next time",points:10},{text:"This won't cut it",points:0},{text:'Can I toss this?',points:0}]},
  {text:"Umm... I'm sorry to drag you around...",choices:[{text:"It's okay",points:5},{text:"I'm having fun",points:10},{text:"Just don't feed me again",points:5}]}
 ]},
 {id:'hierophant-3-4',arcana:'Hierophant',character:'Dojima',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',sourceAlso:['rpgsite'],pointUnit:'CP',gate:{stat:'Expression',rank:3},prompts:[
  {text:"All we've got is instant, though. How do you take it?",choices:[{text:'Black',points:10},{text:'With cream',points:15},{text:'Cream and sugar',points:10},{text:'Surprise me',points:15}]},
  {text:"Go watch TV with Nanako. I'll bring it to you when it's ready.",choices:[{text:"You don't have to do that",points:10},{text:'Thank you',points:5}]}
 ]},
 {id:'chariot-2-3',arcana:'Chariot',character:'Chie',rankFrom:2,rankTo:3,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'But me, I totally lose it... Kinda funny, huh?',choices:[{text:"It's cute",points:15,requires:{stat:'Courage',rank:3}},{text:"It's very feminine",points:10},{text:"It's hilarious",points:5}]}
 ]},
 {id:'strength-3-4-basketball',arcana:'Strength',character:'Kou',branch:'basketball',branchLabel:'Basketball club',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'Just the other day I was greeting people at one of those high society gatherings. Can you imagine? Me, at one of those things?',choices:[{text:"It's hard to imagine",points:5},{text:'I can see that',points:5}]},
  {text:'Kou tries to sound cheerful...',choices:[{text:"That's good for you",points:5},{text:'Cheer up, man',points:5},{text:'......',points:0}]}
 ]},
 {id:'temperance-2-3',arcana:'Temperance',character:'Eri',rankFrom:2,rankTo:3,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'I guess he wants to see his father.',choices:[{text:'Probably',points:5},{text:"I don't know",points:5}]},
  {text:"*sigh* He's so inconsiderate...",choices:[{text:'Do you love Yuuta?',points:0},{text:'Do you love your husband?',points:0}]}
 ]},
 {id:'sun-3-4-music',arcana:'Sun',character:'Ayane',branch:'music',branchLabel:'Music club',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:"Shoot... I still can't play the part I was messing up last time.",choices:[{text:'Can you practice at home?',points:0},{text:'Can it wait until tomorrow?',points:0},{text:"Why don't you give up?",points:15,requires:{stat:'Courage',rank:3}}]},
  {text:"It'd be nice to be able to play outside, but I'd embarrass myself if I went alone...",choices:[{text:'Outside?',points:0,statGains:['Expression']},{text:'Want me to help out?',points:10,statGains:['Understanding','Expression']},{text:'Alright, follow me!',points:15,requires:{stat:'Courage',rank:3},statGains:['Expression']}]},
  {text:"Oh... I'm distracting you from your own practice, aren't I...",choices:[{text:'Yep.',points:0},{text:"No, you're not.",points:10,requires:{stat:'Understanding',rank:3}},{text:'Just hang in there',points:5,statGains:['Diligence']}],sceneStatGain:'Expression'}
 ]},
 {id:'jester-2-3',arcana:'Jester',character:'Adachi',rankFrom:2,rankTo:3,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'Oh, uh, sorry for using you like that. You were a big help.',choices:[{text:"Why don't you come over for real?",points:5},{text:"You shouldn't lie to her",points:0}]},
  {text:"But Dojima-san's still at work, right? Does that mean it'll be just us? Isn't that weird?",choices:[{text:"I'm a good cook",points:10},{text:'Nanako will be happy',points:5}]},
  {text:'When I was in high school, I never gave cooking a single thought.',choices:[{text:'What did you do instead?',points:0},{text:'What kind of student were you?',points:0},{text:'I was a big...kelp?',points:0}]},
  {text:'But that works out when you\'re a student.',choices:[{text:'Is having a job hard?',points:0},{text:"You don't enjoy yourself now?",points:0}]}
 ]},
 {id:'fool-3-4',arcana:'Fool',character:'Investigation team',rankFrom:3,rankTo:4,kind:'story',status:'story',note:'This link advances through story progression. No selectable dialogue-answer sequence is indexed here.'},
 {id:'magician-3-4',arcana:'Magician',character:'Yosuke',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:"Phew, I'm beat... I am not the complaints department...",choices:[{text:'That must be hard',points:5},{text:"Don't strain yourself",points:5},{text:"You're incredible",points:10}]},
  {text:'I have to do what I can...',choices:[{text:"That's the spirit!",points:5},{text:"Don't get too excited",points:0},{text:'What can you do',points:0}]}
 ]},
 {id:'justice-2-3',arcana:'Justice',character:'Nanako',rankFrom:2,rankTo:3,kind:'dialogue',status:'disputed',source:'gamefaqs',sourceAlso:['arcanafuse'],pointUnit:'CP',gateDisputed:'GameFAQs lists Expression 3 alongside this rank event. ArcanaFuse places the Expression 3 start gate at Rank 4. The exact scene-level gate is disputed; check the in-game rank-up prompt rather than treating it as certain.',prompts:[
  {text:"Dad'll be disappointed.",choices:[{text:"I'll go buy some",points:15},{text:"Let's go buy some together",points:15},{text:"He'll live",points:0}]},
  {text:'Nanako looks sad...',choices:[{text:'I am sorry',points:0},{text:'Hear her out',points:0,requires:{stat:'Expression',rank:3}},{text:"It's not Nanako's fault",points:15,requires:{stat:'Courage',rank:3}}]}
 ]},
 {id:'hermit-2-3',arcana:'Hermit',character:'Fox',rankFrom:2,rankTo:3,kind:'quest',status:'quest',note:'Quest-based progression through shrine requests. Use the accepted-quest tracker; reporting a completed request consumes a time slot. No dialogue-answer list is applicable.'},
 {id:'aeon-4-5',arcana:'Aeon',character:'Marie',rankFrom:4,rankTo:5,kind:'locked',status:'story-gated',unlockAfter:'2011-07-24',note:'This rank is gated behind later story progress. Its scene choices are story responses, not point-optimization answers; prompt details are intentionally not indexed here.'}
];
const socialPlanSources={
 adachi:{label:'Megami Tensei Wiki · Adachi Social Link',url:'https://www.megatenwiki.com/wiki/Gameplay%3ATohru_Adachi'},
 keyDates:{label:'PlayStation Trophies · Golden key dates',url:'https://www.playstationtrophies.org/game/persona-4-golden-ps4/guide/persona-4-golden-key-dates-list'},
 marie:{label:'Evergamer · Marie Social Link guide',url:'https://persona4revival.evergamer.com/marie-social-link'},
 nanako:{label:'ArcanaFuse · Nanako Social Link guide',url:'https://arcanafuse.com/p4-golden/social-links/nanako-dojima/'},
 dojima:{label:'Quest Compendium · Dojima Social Link',url:'https://questcompendium.com/guides/persona-4-golden/ryotaro-dojima/'},
 stats:{label:'Megami Tensei Wiki · Social Stats',url:'https://megatenwiki.com/wiki/Social_Stats'},
 jobs:{label:'Evergamer · Social Stats and jobs',url:'https://persona4revival.evergamer.com/social-stats'},
 level:{label:'LastWord on Gaming · Recommended boss levels',url:'https://lastwordongaming.com/2023/02/15/persona-4-golden-recommended-boss-level-guide/'},
 levelOverview:{label:'Evergamer · Golden boss level table',url:'https://persona4revival.evergamer.com/persona-4-bosses'},
 socialLinks:{label:'GameFAQs · Social Link rank requirements',url:'https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links'},
 party:{label:'GameFAQs · Social Link abilities',url:'https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/gameplay-mechanics'}
};
const socialProgressionDeadlineData=[
 {id:'jester-hard',arcana:'Jester',date:'2011-11-01',kind:'hard-cutoff',targetRank:6,confidence:'high',sourceIds:['adachi','keyDates'],reward:'Magatsu-Izanagi fusion key item'},
 {id:'aeon-conservative',arcana:'Aeon',date:'2011-12-22',kind:'conservative-target',confidence:'medium',sourceIds:['marie','keyDates'],reward:'Old Bamboo Comb · Kaguya fusion · Golden bonus route'},
 {id:'justice-lockout',arcana:'Justice',lockoutAfter:'2011-11-03',returns:'2012-01-23',kind:'temporary-story-lockout',confidence:'high',sourceIds:['nanako','keyDates']},
 {id:'hierophant-lockout',arcana:'Hierophant',lockoutAfter:'2011-11-02',returns:'2012-01-24',kind:'temporary-story-lockout',confidence:'high',sourceIds:['dojima','keyDates']},
 {id:'general-final-window',date:'2012-02-05',kind:'general-availability-window',confidence:'medium',sourceIds:['keyDates']}
];
const socialStatMilestones=[
 {stat:'Expression',rank:3,kind:'required-gate',confidence:'high',sourceIds:['dojima','nanako'],window:'Before the next family-link rank gate',identityArcanas:['Hierophant','Justice'],affects:[{arcana:'Hierophant',label:'Dojima rank 4 gate'},{arcana:'Justice',label:'Nanako rank 4 gate'}],genericLabel:'Family-link rank gate · names hidden until encounter confirmation',note:'Expression 3 is the next clear target for the currently tracked family-link ranks.'},
 {stat:'Knowledge',rank:3,kind:'required-gate',confidence:'high',sourceIds:['stats','socialLinks'],window:'Before starting the Velvet Room request',identityArcana:'Empress',affects:[{arcana:'Empress',label:'Margaret unlock'}],genericLabel:'Velvet Room Social Link unlock · identity details hidden',note:'This requirement applies once the associated encounter is confirmed.'},
 {stat:'Diligence',rank:3,kind:'required-gate',confidence:'high',sourceIds:['jobs'],window:'Before accepting the hospital job',affects:['Hospital job'],note:'The hospital job requires Diligence 3.'},
 {stat:'Courage',rank:3,kind:'recommended-target',confidence:'medium',sourceIds:['socialLinks','stats'],window:'Before the relevant dialogue choices and later link access',identityArcanas:['Chariot','Sun','Moon'],affects:[{arcana:'Chariot',label:'Chariot dialogue bonus'},{arcana:'Sun',label:'Sun dialogue bonus'},{arcana:'Moon',label:'Moon link access'}],genericLabel:'Dialogue bonus and later access target · details hidden until confirmation'},
 {stat:'Understanding',rank:3,kind:'disputed-requirement',confidence:'disputed',sourceIds:['stats','socialLinks'],window:'Before the relevant link introduction',identityArcana:'Hanged Man',affects:[{arcana:'Hanged Man',label:'Hanged Man introduction'}],genericLabel:'Disputed Social Link access requirement · identity details hidden',note:'Some guides list this gate and others do not. Do not treat it as universally mandatory.'},
 {stat:'Expression',rank:4,kind:'required-gate',confidence:'high',sourceIds:['dojima'],window:'Before the next Dojima rank gate',identityArcana:'Hierophant',minLinkRank:4,affects:[{arcana:'Hierophant',label:'Dojima rank 5 gate'}]},
 {stat:'Expression',rank:5,kind:'required-gate',confidence:'high',sourceIds:['nanako'],window:'Before the later Nanako rank gate',identityArcana:'Justice',minLinkRank:5,affects:[{arcana:'Justice',label:'Nanako rank 6 gate'}]},
 {stat:'Knowledge',rank:5,kind:'required-gate',confidence:'high',sourceIds:['socialLinks','keyDates'],targetDate:'2011-10-21',identityArcana:'Fortune',affects:[{arcana:'Fortune',label:'Fortune link unlock'}],genericLabel:'Later Social Link unlock · identity details hidden',note:'Reach this target by October 21; the exact date stays behind the seven-day boundary.'},
 {stat:'Courage',rank:5,kind:'required-gate',confidence:'high',sourceIds:['socialLinks','keyDates'],targetDate:'2011-10-21',identityArcana:'Fortune',affects:[{arcana:'Fortune',label:'Fortune link unlock'}],genericLabel:'Later Social Link unlock · identity details hidden',note:'Reach this target by October 21; the exact date stays behind the seven-day boundary.'},
 {stat:'Understanding',rank:5,kind:'optional-goal',confidence:'medium',sourceIds:['jobs','socialLinks'],window:'Before taking the optional Tutor job',identityArcana:'Tower',affects:[{arcana:'Tower',label:'Tower link via Tutor job'}],genericLabel:'Optional Tutor job goal · link details hidden',note:'Optional route, not a main-story requirement.'}
];
const protagonistLevelBands=[
 {stage:1,min:12,max:15,kind:'recommended-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:2,min:23,max:28,kind:'recommended-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:3,min:35,max:40,kind:'recommended-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:4,min:45,max:45,kind:'approximate-target',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:5,min:50,max:55,kind:'recommended-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:6,min:60,max:null,kind:'minimum-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:7,min:75,max:null,kind:'minimum-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:8,min:80,max:80,kind:'recommended-target',alternateBossLevel:90,source:'level',sourceIds:['level','levelOverview'],confidence:'medium'}
];
