/* Name generators: word lists + patterns. Works in the browser and in Node (for build-time examples). */
(function(root){
const R=a=>a[Math.floor(Math.random()*a.length)];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const title=s=>s.split(' ').map(w=>/^(of|the|and|in|on|a|at|to|for)$/.test(w)?w:/[A-Z]/.test(w.slice(1))?w:cap(w)).join(' ').replace(/^./,c=>c.toUpperCase());
const plural=w=>/(s|x|ch|sh)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':/(wolf|knife|wife|leaf|thief|life)$/.test(w)?w.replace(/f(e)?$/,'ves'):w+'s';
const sing=w=>/(zombies|movies|cookies|goblins)$/.test(w)?w.replace(/s$/,''):/(wolves|knives|thieves|leaves)$/.test(w)?w.replace(/ves$/,/thie|lea/.test(w)?'f':/kni/.test(w)?'fe':'f'):w.replace(/ies$/,'y').replace(/(ches|shes|xes|sses)$/,m=>m.slice(0,-2)).replace(/s$/,'');

/* ================= BAND ================= */
const BAND={
  rock:{adj:['electric','wild','broken','burning','restless','howling','golden','rusted','loud','reckless','midnight','crimson','gravel','neon','stone','iron','runaway','hollow','savage','fading','velvet','last','lucky','thunder','highway'],
        noun:['horses','kings','engines','rebels','wolves','saints','sinners','arrows','hearts','bones','satellites','vultures','canyons','highways','rivers','outlaws','thieves','jackals','pilots','ghosts','strangers','animals','machines','hurricanes','diamonds']},
  metal:{adj:['black','grim','blood','frozen','infernal','eternal','ashen','abyssal','rotting','unholy','iron','molten','cursed','obsidian','dead','severed','burning','venom','plague','raven','dread','savage','frost','void','doom'],
        noun:['throne','serpent','legion','abyss','crypt','pyre','storm','oath','skull','dominion','revenant','tomb','wraith','hammer','tyrant','covenant','inferno','ruin','harbinger','maw','monolith','requiem','eclipse','carnage','sepulchre']},
  indie:{adj:['paper','quiet','tiny','soft','pastel','sleepy','velvet','secret','gentle','lost','little','polaroid','neon','analog','honey','cardboard','foggy','silver','tender','faded','swimming','late','bright','postcard','lazy'],
        noun:['foxes','balloons','bicycles','lanterns','sparrows','cassettes','oceans','teeth','planets','gardens','moths','umbrellas','tangerines','satellites','whales','houseplants','telephones','fireflies','postcards','shadows','sundays','mountains','pillows','comets','dolphins']},
  punk:{adj:['angry','rotten','bad','dirty','teenage','broke','toxic','cheap','sick','stupid','mean','feral','busted','plastic','bored','screaming','useless','bloody','riot','cranky','sour','spitting','grumpy','loose','rabid'],
        noun:['rats','brats','kids','dogs','cops','robots','scabs','teeth','fists','zombies','lunatics','delinquents','pigeons','germs','misfits','vandals','reptiles','goblins','weasels','mutants','spiders','wrecks','crooks','gremlins']},
  pop:{adj:['sugar','golden','starry','cherry','bubblegum','sunset','pink','lucky','shiny','sweet','velvet','crystal','glitter','dreamy','summer','heartbeat','fever','candy','rainbow','electric','neon','paradise','satin','dazzle','dancing'],
        noun:['hearts','girls','boys','kisses','stars','lights','dreams','diamonds','angels','queens','skies','roses','parade','echo','avenue','fever','superstars','lovers','sparks','daydreams','waves','city','club','motion','sirens']},
  electronic:{adj:['digital','binary','neon','pulse','vapor','analog','hyper','chrome','static','sub','quantum','modular','lunar','laser','ultra','glass','phantom','solar','neural','kinetic','silicon','deep','infra','cyber','synthetic'],
        noun:['signal','circuit','frequency','grid','waveform','echo','orbit','prism','system','sequence','vector','pixel','drift','voltage','horizon','matrix','spectrum','transmission','motion','engine','cascade','current','sector','nova','loop']},
  hiphop:{adj:['young','lil','big','golden','cold','real','true','street','smooth','royal','midnight','dirty','heavy','fresh','dope','raw','ice','supreme','lucky','famous','paper','gold','top','slick','boss'],
        noun:['kings','crew','mob','gang','money','dreams','tape','flow','vision','legend','empire','syndicate','prophets','hustle','district','wave','dynasty','block','cartel','blessings','soldiers','jewels','fam','posse','assassins']},
  folk:{adj:['wandering','old','willow','river','autumn','wild','lonesome','meadow','oak','hollow','morning','barefoot','prairie','cedar','harvest','silver','misty','evening','copper','northern','highland','juniper','orchard','winter','pine'],
        noun:['ramblers','sparrows','pines','travellers','fiddlers','lanterns','hollows','rivers','crows','orchards','sisters','brothers','wanderers','foxes','creek','hills','ballads','shepherds','fields','strings','sons','daughters','kin','choir','mountain']},
  jazz:{adj:['blue','smooth','velvet','midnight','smoky','cool','after-hours','late','silver','moonlit','brass','golden','sapphire','lazy','swinging','satin','indigo','crimson','rainy','whiskey','downtown','quiet','muted','dusky','evening'],
        noun:['notes','quartet','trio','sessions','cats','lounge','standards','groove','shadows','avenue','rhythm','orchestra','serenade','ensemble','tones','district','steps','collective','harmony','club','swing','keys','sounds','bureau','society']}
};
const BAND_FIRST=['Johnny','Ruby','Max','Lola','Jack','Mia','Billy','Nina','Ziggy','Stella','Frankie','Rosa','Charlie','Vera','Sonny','Ivy','Danny','Pearl','Eddie','Mabel'];
const BAND_X=['and the','with the'];
function band(o){
  const g=BAND[o.style]||BAND[R(Object.keys(BAND))],A=g.adj,N=g.noun,all=BAND[R(Object.keys(BAND))];
  const pats=[
    ()=>'The '+R(A)+' '+R(N),
    ()=>R(A)+' '+R(N),
    ()=>sing(R(N))+' '+R(N),
    ()=>R(N)+' of the '+R(A)+' '+sing(R(N)),
    ()=>'The '+R(N),
    ()=>R(A)+' '+sing(R(N)),
    ()=>/^(rock|indie|folk|pop|punk)$/.test(o.style||'rock')?R(BAND_FIRST)+' '+R(BAND_X)+' '+R(N):'The '+R(A)+' '+R(N),
    ()=>{const a=R(A),n=sing(R(N));return (a+n).length<=11&&!/-/.test(a)?a+n.toLowerCase():a+' '+n},
    ()=>R(A)+' '+R(all.noun),
    ()=>'We Are the '+R(N),
  ];
  return title(R(pats)());
}

/* ================= PODCAST ================= */
const POD={
  topics:{truecrime:['crime','murder','mystery','case','evidence','alibi','cold case','verdict','motive','suspect'],comedy:['laughs','nonsense','chaos','banter','jokes','shenanigans','mischief','giggles','madness','tangents'],
    business:['startup','money','hustle','growth','founders','profit','strategy','deals','leadership','side hustle'],tech:['code','tech','gadgets','AI','bytes','algorithms','the cloud','pixels','silicon','the future'],
    health:['wellness','fitness','mindset','balance','recovery','healthy habits','nutrition','sleep','longevity','calm'],sports:['the game','game day','overtime','the bench','the locker room','the playbook','extra time','the pitch','the court','the end zone'],
    history:['history','the past','empires','forgotten stories','old maps','time','archives','legends','the ages','ancestors'],gaming:['games','respawn','loot','the lobby','checkpoints','pixels','level up','controllers','the meta','boss fights'],
    culture:['pop culture','the zeitgeist','screens','fandoms','trends','headlines','the feed','hot takes','the spotlight','binge watching']},
  show:['show','hour','diaries','files','podcast','sessions','club','report','lab','lounge','corner','radio','briefing','collective','chronicles','table','room','hangout','dispatch','talk'],
  adj:['curious','unfiltered','honest','late night','weekly','daily','little','big','unexpected','uncommon','quiet','loud','everyday','hidden','unscripted','brutally honest','casual','deep','tiny','modern'],
  pref:['Off the','Behind the','Beyond the','Inside the','Under the','After the','Into the','Outside the'],
  pnoun:['record','mic','script','headlines','noise','curtain','numbers','map','clock','fold','grid','line','box','bench','chart','lens'],
};
function podcast(o){
  const T=POD.topics[o.style]||POD.topics[R(Object.keys(POD.topics))];
  const topic=(o.word&&o.word.trim())?o.word.trim():R(T);
  const host=o.host&&o.host.trim();
  const pats=[
    ()=>'The '+topic+' '+R(POD.show),
    ()=>R(POD.adj)+' '+topic,
    ()=>topic+' '+R(['unfiltered','uncovered','after dark','decoded','explained','unplugged','on tap','in focus','for beginners','and chill','without the fluff','in 15 minutes']),
    ()=>R(POD.pref)+' '+R(POD.pnoun),
    ()=>'Talking '+topic,
    ()=>'All About '+topic,
    ()=>'The '+R(POD.adj)+' '+R(POD.show),
    ()=>R(['Two','Three','Four'])+' '+R(['Friends','Guys','Minds','Strangers','Nerds'])+' Talk '+topic,
    ()=>'Notes on '+topic,
    ()=>'The '+topic+' '+R(['Effect','Theory','Rabbit Hole','Breakdown','Pulse','Signal','Edit','Deep Dive','Takeover','Debrief']),
    ()=>R(['Real','Simply','Just','Mostly','Totally','Barely'])+' '+topic,
  ];
  if(host)pats.push(()=>host+"'s "+R(POD.show),()=>R(['Coffee','Late Nights','Lunch','Drinks','Walks'])+' with '+host,()=>'The '+host+' '+R(POD.show));
  return title(R(pats)());
}

/* ================= D&D ================= */
const DND={
  human:{m:{a:['Al','Bran','Cor','Ed','Gar','Hal','Jor','Mar','Ro','Tho','Wil','Ber','Dun','Os','Ced','Fen'],b:['ric','den','win','mund','ald','ton','vin','bert','las','ard','an','rick','wyn','mar']},
         f:{a:['Ad','Bri','Cel','El','Gwen','Is','Lyn','Mar','Ro','Sa','Ther','Vi','Ali','Ma','Ev','Ka'],b:['a','wyn','lia','ella','ra','eth','ina','ise','enna','ora','iel','anne','dra','ys']},
         last:{a:['Ash','Black','Brook','Fair','Green','Hawk','Iron','Moor','Oak','Red','Stone','Thorn','West','Wolf','Hart','Cross'],b:['wood','well','ford','field','ridge','ley','water','more','hill','worth','gate','vale','shaw','by']}},
  elf:{m:{a:['Ael','Cael','Ere','Fae','Gal','Ith','Lae','Mir','Nae','Quel','Sae','Thal','Vael','Ari','Ely','Lor'],b:['ion','ar','indel','oril','anor','eth','ithil','ros','dir','iel','orn','las','vain','amir']},
       f:{a:['Ael','Ara','Cyl','Ela','Fae','Ili','Lia','Mae','Nim','Sha','Syl','Tia','Vae','Yse','Ela','Ari'],b:['wen','lia','ndra','riel','thia','na','lune','sira','ielle','ara','enya','ith','ae','eth']},
       last:{a:['Moon','Star','Silver','Leaf','Dawn','Wind','Mist','Night','Sun','Gold','Shadow','Song','River','Frost','Ever','Willow'],b:['whisper','bloom','song','shade','brook','breeze','gleam','weaver','walker','petal','fall','glade','dancer','thorn']}},
  dwarf:{m:{a:['Bal','Bor','Dain','Dur','Gim','Grun','Har','Kil','Mor','Rur','Thor','Tor','Ul','Brom','Dol','Hel'],b:['in','or','ek','grim','dal','bek','gar','rak','din','nar','dun','rik','mund','ath']},
         f:{a:['Ama','Bar','Dag','Eld','Gun','Hel','Ilde','Kat','Mar','Ris','Tor','Vis','Bryn','Dis','Fin','Gur'],b:['dis','ra','ga','hild','na','bera','vi','runn','wyn','dra','rid','tra','ja','ka']},
         last:{a:['Iron','Stone','Gold','Battle','Deep','Fire','Granite','Hammer','Ale','Coal','Bronze','Rock','Steel','Forge','Ember','Under'],b:['fist','beard','hammer','shield','delver','forge','brow','helm','anvil','axe','mantle','vein','heart','mug']}},
  halfling:{m:{a:['Bil','Cor','Fin','Lan','Mer','Per','Rob','Sam','Ted','Wel','Mil','Pip','Ned','Tob','Dod','Hob'],b:['bo','rin','nick','do','ry','lo','by','wise','kin','fast','ton','wick','ly','ber']},
            f:{a:['An','Bel','Cal','Dai','Lav','Mer','Pop','Ros','Tan','Ver','Bri','Lil','Mar','Pan','Sel','Wil'],b:['ie','la','ly','sy','en','ra','pea','a','ina','ella','py','ette','lie','dy']},
            last:{a:['Tea','Good','Under','High','Green','Brush','Thistle','Apple','Honey','Tall','Warm','Quick','Hill','Bramble','Merry','Fair'],b:['leaf','barrel','foot','hill','bottle','gather','top','water','toes','pot','dale','brook','kettle','burrow']}},
  orc:{m:{a:['Gro','Thra','Ug','Mak','Kru','Dur','Gor','Shag','Ur','Brak','Rok','Zug','Mog','Kar','Grub','Nar'],b:['mash','kk','gar','nak','zog','ush','thok','grim','rak','dush','gul','bash','oth','gar']},
       f:{a:['Ba','Gra','Kan','Mur','Ova','Sha','Ush','Vol','Yev','Ekk','Neg','Ruu','Sut','Engo','Kat','Myev'],b:['gha','ka','sha','ra','gra','nka','ga','ki','tha','ruk','ya','dra','vi','sk']},
       last:{a:['Skull','Blood','Bone','Gut','Iron','Tusk','Rot','Black','Ash','War','Grim','Doom','Broken','Red','Night','Spine'],b:['crusher','splitter','fang','maw','ripper','breaker','tooth','eye','hide','gore','fist','howl','claw','smasher']}},
  tiefling:{m:{a:['Ak','Bar','Dam','Ek','Ia','Kai','Leu','Mel','Mor','Pel','Sko','Zar','Ama','Ner','Vel','Xan'],b:['menos','akas','akos','emon','ados','ion','cius','eth','ius','oth','ras','tel','vor','ax']},
            f:{a:['Akt','Bry','Cri','Dam','Ea','Kal','Lev','Mak','Nem','Ori','Ri','Ves','Zai','Lil','Sev','Ash'],b:['a','seis','ella','aia','ista','ika','eia','ia','ara','ys','iss','era','ith','ena']},
            virtue:['Ambition','Carrion','Despair','Glory','Hope','Ideal','Music','Nowhere','Open','Poetry','Quest','Random','Reverence','Sorrow','Temerity','Torment','Weary','Ember','Vigil','Whisper','Lament','Mercy','Riddle','Solace']},
  dragonborn:{m:{a:['Ar','Bal','Bhar','Don','Gher','Hes','Kriv','Med','Nad','Pan','Pat','Rho','Sham','Tor','Kri','Vor'],b:['jhan','asar','ash','aar','ash','kan','iv','rash','ar','djed','rin','gar','ash','inn']},
              f:{a:['Ak','Bir','Dar','Far','Har','Hav','Jhe','Kav','Kor','Mis','Nala','Per','Rai','Sor','Sur','Thav'],b:['ra','ri','nna','ideh','ann','ilar','ri','a','inn','hann','la','ra','ann','ra']},
              last:{a:['Clethtinth','Daardendrian','Delmirev','Drachedandion','Fenkenkabradon','Kepeshkmolik','Kerrhylon','Kimbatuul','Linxakasendalor','Myastan','Nemmonis','Norixius','Ophinshtalajiir','Prexijandilin','Shestendeliath','Turnuroth','Verthisathurgiesh','Yarjerit'],b:['']}},
  gnome:{m:{a:['Al','Bod','Dim','Fon','Frug','Gim','Glim','Jeb','Kel','Nam','Orr','Roon','Seeb','Sind','War','Zook'],b:['ston','dyn','ble','kin','gle','wick','fen','eck','ryn','bo','zle','ri','bik','dle']},
         f:{a:['Bim','Bree','Car','Ell','Lil','Lor','Nis','Nyx','Or','Roy','Sha','Tan','Wal','Zan','Ella','Fizz'],b:['pin','na','lin','ywick','li','ilin','sa','ybell','la','wyn','ket','nab','ki','yra']},
         last:{a:['Beren','Daerg','Folk','Garr','Nack','Murn','Ning','Raul','Scheppen','Timber','Turen','Cog','Fizzle','Tinker','Gear','Sprocket'],b:['','el','or','ick','le','ers','wick','spark','bottom','widdle','whistle','nose','gadget','sprocket']}},
  duergar:{m:{a:['Durg','Grak','Thrag','Vorn','Krad','Mord','Zulg','Brug','Skar','Druk','Gorm','Hrak','Turg','Varg','Rhul','Krag'],b:['ath','in','rum','ak','ul','gar','oth','dun','rik','zar','grim','mok','dar','ek']},
         f:{a:['Ghel','Vra','Druz','Kel','Mor','Thra','Zuld','Hel','Brak','Skel','Vor','Grus','Nurz','Dral','Kesh','Rug'],b:['a','ra','ga','hild','mra','ka','dis','ruth','na','zah','esh','unn','ith','dra']},
         last:{a:['Ash','Black','Deep','Gray','Grim','Iron','Shadow','Slag','Stone','Under','Cinder','Gloom','Rust','Soot','Dark','Chain'],b:['delve','forge','hammer','vein','shaft','brand','maul','cleaver','chain','helm','pit','grip','heart','anvil']}},
};
const EPI=['the Bold','the Grey','the Wanderer','Stormborn','the Quiet','of the Vale','the Unbroken','the Lucky','the Wise','Oathkeeper','the Red','Ashwalker','the Cunning','Lightbringer','the Patient','Duskblade'];
function dnd(o){
  const race=DND[o.style]||DND[R(Object.keys(DND))];
  const sex=o.sex==='m'||o.sex==='f'?o.sex:R(['m','f']);
  const s=race[sex];const join=(x,y)=>{for(let i=0;i<20;i++){const p=R(x),q=R(y);const w=(p+q).toLowerCase();if(q&&p.slice(-1).toLowerCase()===q[0])continue;if(q&&(q.toLowerCase().slice(0,4)===p.toLowerCase().slice(0,4)||p.toLowerCase().includes(q.toLowerCase())))continue;if(/[aeiouy]{3}/.test(w)||/([^aeiouy])\1\1/.test(w))continue;return p+q}return R(x)+R(y)};
  let first=join(s.a,s.b);
  first=first.replace(/(.)\1\1/g,'$1$1');first=cap(first.toLowerCase());
  let last='';
  if(race.virtue&&Math.random()<0.4)return R(race.virtue);
  if(race.last){last=join(race.last.a,race.last.b);last=cap(last.toLowerCase())}
  let n=first+(last?' '+last:'');
  if(o.epithet)n+=' '+R(EPI);
  return n;
}

/* ================= CLAN ================= */
const CLAN={
  tough:{adj:['savage','iron','blood','brutal','grim','steel','feral','wrath','dark','toxic','venom','rogue','ruthless','storm','reaper','chaos','fury','shadow','silent','lethal'],noun:['wolves','reapers','vipers','hounds','titans','raiders','butchers','berserkers','jackals','spartans','vandals','marauders','ravagers','sharks','outlaws','predators','warlords','hydras','scorpions','rhinos']},
  elite:{adj:['apex','prime','zenith','elite','supreme','omega','alpha','royal','obsidian','immortal','phantom','eclipse','sovereign','vanguard','onyx','platinum','nova','infinite','aurora','ascendant'],noun:['legion','dynasty','syndicate','order','empire','collective','division','squadron','council','covenant','directive','guard','regime','monarchy','federation','elite','circle','assembly','cartel','union']},
  funny:{adj:['angry','confused','sleepy','lag','salty','spicy','wobbly','sweaty','soggy','crispy','grumpy','chunky','feral','silly','sneaky','cursed','caffeinated','respawning','unpaid','tactical'],noun:['potatoes','noobs','nuggets','penguins','pigeons','goblins','toasters','llamas','waffles','ducks','hamsters','bananas','pancakes','squirrels','gremlins','muffins','gnomes','raccoons','geese','turtles']},
  tactical:{adj:['silent','black','ghost','delta','echo','recon','covert','night','strike','task','zero','bravo','shadow','phantom','tactical','iron','cobalt','spectre','apex','rapid'],noun:['ops','unit','squad','force','division','company','brigade','battalion','command','protocol','directive','element','team','sector','operators','corps','recon','strike','cell','detachment']},
  mythic:{adj:['ancient','celestial','eternal','fallen','sacred','forsaken','astral','arcane','runic','infernal','divine','mythic','primal','elder','lunar','solar','frost','ember','storm','void'],noun:['valkyries','titans','phoenix','dragons','olympians','spartans','druids','paladins','sentinels','oracles','gryphons','leviathans','wardens','templars','krakens','einherjar','sirens','basilisks','minotaurs','furies']},
};
function clan(o){
  const g=CLAN[o.style]||CLAN[R(Object.keys(CLAN))];
  const w=o.word&&o.word.trim();
  const N=g.noun,A=g.adj;
  const pats=[()=>R(A)+' '+R(N),()=>'The '+R(A)+' '+R(N),()=>'Order of the '+R(A)+' '+sing(R(N)),()=>sing(R(N))+' '+R(['Legion','Squad','Clan','Army','Crew','Pack','Syndicate','Gang','Order','Union']),()=>{const a=cap(R(A)),n=sing(R(N));return (a+n).length<=11?a+n.toLowerCase()+(Math.random()<0.5?'':' '+R(['Gaming','eSports','Clan','Squad'])):a+' '+cap(n)+' '+R(['Gaming','Clan','Squad'])},()=>'House '+cap(R(A))];
  if(w)pats.push(()=>w+' '+R(N),()=>R(A)+' '+w,()=>'The '+w+' '+R(['Legion','Army','Pack','Order','Syndicate','Squad']));
  const name=title(R(pats)());
  const words=name.replace(/^(The|Order of the|House) /,'').split(' ').filter(x=>!/^(of|the)$/i.test(x));
  let tag=words.map(x=>x[0]).join('').toUpperCase();
  if(tag.length<2)tag=words[0].slice(0,3).toUpperCase();
  tag=tag.slice(0,4);
  return name+'  ['+tag+']';
}


/* ================= TAVERN ================= */
const TAV={
  classic:{adj:['prancing','golden','sleeping','laughing','wandering','jolly','merry','silver','crooked','winking','green','old','red','white','lucky','singing','dancing','hungry','faithful','gentle'],
           noun:['pony','dragon','griffin','boar','stag','lantern','kettle','crown','owl','badger','goose','hound','swan','bell','hearth','wheel','fox','hare','oak','plough']},
  seedy:{adj:['rusty','drunken','broken','muddy','blind','grinning','leaky','black','one-eyed','rotten','gutter','sloshing','crooked','sticky','howling','lost','sly','mangy','soggy','toothless'],
         noun:['rat','bucket','dagger','barrel','cutpurse','gallows','wyvern','ogre','goblin','boot','eel','tankard','gutter','crow','mongrel','dice','knuckle','lamp','cellar','pig']},
  fancy:{adj:['gilded','velvet','silver','royal','emerald','ivory','sapphire','crimson','opal','gentle','golden','marble','noble','radiant','starlit','amber','pearl','regal','scarlet','satin'],
         noun:['goblet','swan','rose','unicorn','chalice','peacock','crown','lily','harp','phoenix','garden','fountain','lyre','candle','throne','orchid','mirror','sceptre','dove','griffin']},
  seaside:{adj:['salty','drowned','barnacled','briny','sunken','stormy','rolling','tidal','foggy','drifting','tipsy','rusty','windswept','sandy','bilge','lucky','green','merry','singing','sea-worn'],
           noun:['mermaid','anchor','kraken','gull','lobster','compass','oar','harpoon','barnacle','whale','lighthouse','cutlass','net','pearl','shell','crab','tide','keel','parrot','sail']},
  dwarven:{adj:['iron','stone','molten','granite','copper','deep','frothing','bearded','anvil','golden','smoky','ember','hammered','foaming','sturdy','rumbling','old','mithril','coal','bronze'],
           noun:['anvil','tankard','pickaxe','forge','hammer','beard','mine','keg','ingot','helm','axe','boulder','furnace','barrel','cart','gem','tunnel','bellows','vault','mug']},
};
const TAV_PL=['Rest','Head','Arms','Inn','Tavern','Alehouse','Hearth','Den','Tap','Respite','Haven','Hall','Taproom','Lodge'];
const TAV_NM=['Mabel','Old Tom','Hilda','Bram','Greta','Wendel','Mother Moss','Barnaby','Ysolde','Gorm','Marta','Pip','Dorran','Agnes','Fenwick','Elsie'];
function tavern(o){
  const g=TAV[o.style]||TAV[R(Object.keys(TAV))],A=g.adj,N=g.noun;
  const pats=[()=>'The '+R(A)+' '+R(N),()=>'The '+R(A)+' '+R(N),()=>{const x=R(N);let y=R(N);while(y===x)y=R(N);return 'The '+x+' and '+y},()=>'The '+R(N)+"'s "+R(TAV_PL),()=>R(TAV_NM)+"'s "+R(TAV_PL),()=>'The '+R(A)+' '+R(N)+' '+R(['Inn','Tavern','Alehouse','Taproom'])];
  return title(R(pats)()).replace(/-([a-z])/g,(m,c)=>'-'+c);
}

/* ================= TOWN ================= */
const TOWN={
  village:{a:['ash','oak','willow','elder','thorn','mill','green','bram','apple','hazel','barley','meadow','fern','briar','rush','honey','lark','pebble','clover','birch'],b:['ford','wick','bury','dale','stead','ton','by','field','brook','hollow','combe','ley','well','thorpe','den','hurst']},
  city:{a:['kings','high','gold','silver','bright','crown','raven','lion','stone','white','north','great','iron','amber','storm','sun','star','red','grand','ever'],b:['haven','gate','spire','hold','reach','crest','bridge','port','helm','watch','vale','march','mont','bourne','cester','keep']},
  port:{a:['salt','gull','tide','anchor','storm','shell','coral','brine','wave','cliff','harbour','fog','sea','mist','pearl','sand','wreck','rope','oyster','gale'],b:['haven','port','mouth','bay','cove','wick','sound','reach','point','strand','quay','water','head','holm','landing','ness']},
  dwarven:{a:['Khaz','Kar','Dun','Thar','Grim','Bar','Mor','Gund','Bel','Dol','Kael','Zar','Hel','Dur','Vor','Brun'],b:['dum','gath','dor','grund','drak','hold','khar','bar','zul','mar','heim','thrum','gar','dukar','rhun','mok']},
  elven:{a:['Ael','Lor','Sil','Thal','Ith','Cael','Elen','Mir','Nae','Quel','Sae','Ara','Fae','Ely','Lae','Ser'],b:['thalas','wen','ithil','lond','nor','duil','iel','marin','dor','ion','vanya','lindor','anor','esse','thien','ara']},
  ruined:{a:['ash','grave','black','dead','hollow','grim','bone','shadow','ruin','mourn','cinder','wither','dusk','rot','raven','gloom','blight','sorrow','scar','dread'],b:['moor','fall','mire','hollow','barrow','fen','reach','gate','marsh','crag','vale','haven','wold','end','watch','keep']},
};
function town(o){
  const g=TOWN[o.style]||TOWN[R(Object.keys(TOWN))];
  let n='';for(let i=0;i<20;i++){const a=R(g.a),b=R(g.b);if(a.slice(-1).toLowerCase()===b[0]||a.toLowerCase()===b)continue;n=cap((a+b).toLowerCase());break}
  const r=Math.random();
  if(/village|city|port/.test(o.style||'')&&r<0.12)return R(['Little','Upper','Lower','Old','East','West','North','South'])+' '+n;
  if(r<0.2&&!/dwarven|elven/.test(o.style||''))return n+' '+R(['Cross','Green','Bridge','Market','Hill','End','on-Sea','Abbey']).replace('on-Sea',/port/.test(o.style||'')?'on-Sea':'Down');
  if(r<0.26&&!/dwarven|elven/.test(o.style||''))return n+'-upon-'+cap(R(['avon','mere','brook','tide','wold','fen']));
  return n;
}


/* ================= PARTY ================= */
const PARTY={
  heroic:{adj:['silver','golden','valiant','dawn','bright','iron','crimson','sun','noble','brave','storm','lion','oak','starlit','white','true'],noun:['blades','shields','lanterns','wardens','oaths','banners','hearts','spears','swords','knights','guardians','lions','griffins','torches','hawks','stars']},
  mercenary:{adj:['black','red','bloody','iron','grey','rusted','broken','free','hired','grim','gold','dire','scarred','wild','steel','last'],noun:['blades','sellswords','hounds','crows','lances','fangs','wolves','axes','claws','daggers','jackals','vultures','boars','spurs','ravens','coins']},
  shadowy:{adj:['silent','hidden','whispering','masked','crooked','velvet','midnight','smoke','ashen','shadow','nameless','grey','veiled','black','hollow','quiet'],noun:['daggers','hands','masks','knives','cloaks','ravens','whispers','shadows','fingers','vipers','moths','keys','coins','rats','thorns','locks']},
  arcane:{adj:['arcane','astral','eldritch','starbound','runic','silver','violet','crystal','moonlit','ember','azure','mystic','gilded','wandering','umbral','elder'],noun:['stars','tomes','sigils','scrolls','candles','wands','owls','orbs','runes','spheres','lanterns','quills','seekers','comets','keys','mirrors']},
  funny:{adj:['questionable','unpaid','mostly honest','slightly cursed','overconfident','tired','loud','lucky','soggy','reluctant','hungry','lost','accidental','well-meaning','sticky','dramatic'],noun:['heroes','adventurers','goblins','murder hobos','mimics','gremlins','chickens','bards','potatoes','ducks','rogues','geese','snacks','loot goblins','regulars','kobolds']},
};
const sg=x=>sing(x).replace(/^ax$/i,'axe');
const PLACE=['the Vale','the North','Ashford','the Broken Crown','the Last Light','the Deep Roads','Dawn','the Sunken Road','the Red Road','the Lost Coast','the Silver Pass','Thornwick','the Ninth Gate','Saltmouth','the Old Bridge','Blackmere'];
function party(o){
  const k=PARTY[o.style]?o.style:R(Object.keys(PARTY)),g=PARTY[k];
  const A=g.adj,N=g.noun,w=o.word&&o.word.trim();
  const pats=[()=>'The '+R(A)+' '+R(N),()=>'The '+R(A)+' '+R(N),()=>R(A)+' '+R(N),()=>'The '+R(N)+' of '+R(PLACE),()=>'The '+R(['Three','Four','Five','Six','Seven','Nine'])+' '+R(N),()=>'Order of the '+R(A)+' '+sg(R(N)),()=>R(A)+' '+sg(R(N))+' '+R(['Company','Fellowship','Brigade','Guild','Society','Band'])];
  if(k==='funny')pats.push(()=>'The '+R(A)+' '+R(N),()=>R(A)+' '+cap(R(N))+' Inc.',()=>'Definitely Not '+R(N),()=>'The '+R(['Tavern','Snack','Side Quest','Wrong Door','Nap','Loot'])+' '+R(['Club','Committee','Society','Union']));
  if(k==='mercenary')pats.push(()=>'The '+R(A)+' Company',()=>R(A)+' '+R(N)+' for Hire');
  if(w)pats.push(()=>'The '+w+' '+R(N),()=>R(A)+' '+w,()=>'The '+w+' '+R(['Company','Fellowship','Society','Guild']));
  for(let t=0;t<12;t++){const n=title(R(pats)());const ws=n.toLowerCase().split(/\s+/).filter(x=>x.length>3);if(!ws.some((x,i)=>ws.some((y,j)=>j>i&&x.slice(0,4)===y.slice(0,4))))return n}
  return title('The '+R(A)+' '+R(N));
}

const GENS={band,podcast,dnd,clan,tavern,town,party};
function generate(kind,o,n){
  const out=new Set(),f=GENS[kind];let guard=0;
  const first=o.letter&&o.letter.trim().toUpperCase();
  const maxw=o.maxWords?+o.maxWords:0;
  while(out.size<n&&guard++<n*80){
    let s=f(o).replace(/\s+/g,' ').replace(/ \[/,'  [').trim();
    if(first&&!s.replace(/^The /,'').toUpperCase().startsWith(first))continue;
    if(maxw&&s.replace(/\s+\[.*\]$/,'').split(' ').length>maxw)continue;
    if(o.must&&!s.toLowerCase().includes(o.must.toLowerCase()))continue;
    out.add(s);
  }
  return [...out];
}
const API={generate,BAND,POD,DND,CLAN};
if(typeof module!=='undefined')module.exports=API;else root.NG=API;
})(this);
