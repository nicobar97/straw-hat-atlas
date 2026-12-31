import {gearShapes} from './gear-shapes.js'
import {formsFor} from './transformations.js'

// Scene keys belong to a person. The stop is the story setting, including
// flashbacks and appearances before joining. Only listed pairs can be built.
const wardrobes=new Map()
function register(name,rows){
  const looks=new Map()
  for(const [id,stop,title,palette,styles='',powers=''] of rows){
    const [top,bottom,trim='gold']=palette.split(' ')
    const tags=new Set(styles.split(' '))
    const keys=new Set(powers.split(' ').filter(Boolean))
    if(name==='Monkey D. Luffy')for(const row of gearShapes){
      if(row.variant&&keys.has(row.parent)&&stop>=row.start&&stop<=row.end)keys.add(row.key)
    }
    for(const power of ['base',...keys]){
      const key='look-'+id+(power==='base'?'':'-'+power)
      if(looks.has(key)||power!=='base'&&!Object.hasOwn(formsFor(name),power))
        throw new Error('Invalid appearance '+name+' '+key)
      const label=power==='base'?title:title+' · '+formsFor(name)[power]
      looks.set(key,{key,id,stop,title,label,top,bottom,trim,power,early:stop!=null&&stop<26,has:tag=>tags.has(tag)})
    }
  }
  wardrobes.set(name,looks)
}
register('Monkey D. Luffy',[
  ['east',0,'East Blue · Red vest','red blue','vest'],
  ['child',0,'Foosha · Childhood','white blue blue','child'],
  ['drum',12,'Drum · Winter parka','orange blue white','cold'],
  ['desert',13,'Alabasta · Desert cloak','red blue cream','vest desert'],
  ['sky',15,'Skypiea · Wristband','red navy black','vest band','goldenrifle'],
  ['afro',16,'Long Ring Long Land · Afro Luffy','red brown white','boxing'],
  ['return',19,'Water 7 · Galley-La','white blue navy','galley'],
  ['lobby',18,'Enies Lobby · Black shorts','red ink gold','vest pocket','g2 g3 small'],
  ['bark',20,'Thriller Bark · Orange vest','orange red','vest','g2 g3 small'],
  ['knight',20,'Thriller Bark · Knight','silver red gold','armor steel'],
  ['grove',21,'Sabaody · Blue vest','sky navy','vest','g2 g3 small'],
  ['lily',22,'Amazon Lily · Light blue vest','teal wine','vest flowers','g2'],
  ['prison',23,'Impel Down · Infiltration','teal wine','vest','g2 g3 small'],
  ['ford',24,'Marineford · Yellow vest','yellow red','vest','g2 g3 small'],
  ['training',25,'Rusukaina · Recovery','white red','bandage'],
  ['fish',27,'Fish-Man Island · Criminal shirt','sky blue white','tee stripes'],
  ['snow',28,'Punk Hazard · Coat','red blue white','cold stripes'],
  ['lucy',29,'Dressrosa · Lucy','black blue gold','gladiator flowers'],
  ['rosa',29,'Dressrosa · Sunflowers','ink blue yellow','flowers','g2 g3'],
  ['zou',30,'Zou · Laced shirt','red brown gold','lace'],
  ['cake',31,'Whole Cake · Frilled shirt','white red wine','ruffle','g2 g3 g4 tankman snakeman'],
  ['tea',31,'Tea Party · Red suit','wine red black','tie'],
  ['samurai',32,'Wano · Samurai armor','red navy gold','armor'],
  ['farewell',32,'Wano · Farewell','red red white','kimono stripes'],
  ['wano',32,'Wano · Luffytaro','red blue teal','kimono pattern'],
  ['udon',32,'Udon · Prisoner','ink red','cuffs'],
  ['raid',32,'Onigashima · Captain’s cape','red ochre violet','cape','g2 g3 g4 snakeman'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','ink ink gold','beasts'],
  ['egg',33,'Egghead · SSG','red orange white','tech','g4 snakeman g5 giant'],
  ['elbaf',34,'Elbaf · Warrior','wine brown gold','north']
])
register('Roronoa Zoro',[
  ['east',1,'East Blue · Haramaki','white ink green','tee'],
  ['child',1,'Shimotsuki · Dojo training','white white ink','child dojo'],
  ['arlong',6,'Arlong Park · Hawaiian shirt','blue ink white','flowers'],
  ['drum',12,'Drum · Fur collar','navy ink cream','cold'],
  ['desert',13,'Alabasta · Desert wrap','white ink sand','tee desert'],
  ['sky',15,'Skypiea · Goggles','navy black blue','tank goggles'],
  ['return',19,'Water 7 · Galley-La','ink ink white','galley'],
  ['lobby',18,'Enies Lobby · Zip jacket','yellow ink green','open','asura'],
  ['bark',20,'Thriller Bark · Black shirt','ink black green','tee'],
  ['grove',21,'Sabaody · Striped shirt','white ink red','tee stripes'],
  ['training',25,'Kuraigana · Bandages','white ink green','bandage'],
  ['snow',28,'Punk Hazard · Winter coat','cream ink white','cold'],
  ['rosa',29,'Dressrosa · Suit','black black white','tie shades beard'],
  ['zou',30,'Zou · Blue shirt','blue ink pine','tee sash'],
  ['wano',32,'Wano · Zorojuro','white green pine','kimono pattern bun'],
  ['raid',32,'Onigashima · Bandana','ink ink red','robe bandana','asura'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','ink black green','beasts open'],
  ['egg',33,'Egghead · Future coat','green black white','tech'],
  ['elbaf',34,'Elbaf · Swordsman','pine ink gold','north']
])
register('Nami',[
  ['east',2,'East Blue · Striped shirt','white orange blue','stripes skirt covered'],
  ['arlong',6,'Arlong Park · Dress','green green white','dress pattern covered'],
  ['child',6,'Cocoyasi · Young cartographer','white orange blue','child book dress'],
  ['log',7,'Loguetown · Pinwheel','white orange blue','stripes skirt'],
  ['drum',12,'Drum · Winter jacket','pink blue white','cold'],
  ['desert',13,'Alabasta · Traveler','blue white sky','desert dress'],
  ['dancer',13,'Alabasta · Dancer','blue sky gold','dancer long veil'],
  ['jaya',16,'Long Ring Long Land · Davy Back Fight','yellow white ink','tee'],
  ['sky',15,'Skypiea · Cloud sea','navy yellow white','dancer skirt'],
  ['water',17,'Water 7 · City','blue white navy','tee skirt tie'],
  ['lobby',18,'Enies Lobby · Battle','wine sky cream','dancer skirt'],
  ['return',19,'Water 7 · Galley-La','cream cream ink','galley dress'],
  ['pool',19,'Water 7 · Pool','white white violet','dancer shorts'],
  ['depart',19,'Water 7 · Departure','sky blue white','zip skirt'],
  ['castle',20,'Thriller Bark · Hogback’s castle','pink red white','tee skirt'],
  ['escape',20,'Thriller Bark · Escape','wine navy pink','tee shorts skull'],
  ['sail',20,'Thriller Bark · Departure','wine wine violet','dress pattern'],
  ['bark',20,'Thriller Bark · Wedding dress','white white cream','bridal long veil'],
  ['grove',21,'Sabaody · Camie rescue','orange white white','tee shorts pattern'],
  ['training',25,'Weatheria · Studies','white blue sky','tee lace'],
  ['snow',28,'Punk Hazard · Snow coat','ink blue white','cold'],
  ['rain',28,'New World · Raincoat','pink blue white','hood zip'],
  ['rosa',29,'Dressrosa · Floral top','white blue pink','tee shorts pattern jewels'],
  ['zou',30,'Zou · Mink dress','violet purple gold','dress long jewels'],
  ['cake',31,'Whole Cake · Cracker battle','red white white','dress stripes'],
  ['tea',31,'Tea Party · Red dress','red red gold','dress long jewels'],
  ['wano',32,'Wano · O-Nami','pink pink sky','kimono skirt pattern bun'],
  ['raid',32,'Onigashima · Kunoichi','red red yellow','kimono skirt pattern'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','black black gold','beasts skirt'],
  ['egg',33,'Egghead · Future jacket','white pink orange','tech skirt'],
  ['elbaf',34,'Elbaf · Navigator','brown brown cream','north skirt']
])
register('Usopp',[
  ['east',4,'Syrup Village · Overalls','brown brown cream','bib'],
  ['child',4,'Syrup Village · Childhood','yellow brown green','child'],
  ['drum',12,'Drum · Parka','green brown cream','cold'],
  ['desert',13,'Alabasta · Desert sniper','white brown sand','desert'],
  ['sky',15,'Skypiea · Expedition','brown brown gold','bib goggles'],
  ['water',17,'Water 7 · Duel','white brown red','bandage'],
  ['sogeking',18,'Enies Lobby · Sogeking','brown brown red','bib mask cape'],
  ['training',25,'Boin Archipelago · Training','brown brown cream','bib round'],
  ['snow',28,'Punk Hazard · Snow gear','olive yellow white','cold'],
  ['rosa',29,'Dressrosa · Disguise','orange yellow blue','beard hat'],
  ['wano',32,'Wano · Usohachi','navy olive cream','kimono stripes bun'],
  ['raid',32,'Onigashima · Samurai','red yellow gold','armor'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','ink brown gold','beasts bib'],
  ['egg',33,'Egghead · Headset','yellow black white','tech'],
  ['elbaf',34,'Elbaf · Sniper','orange brown gold','north']
])
register('Sanji',[
  ['baratie',5,'Baratie · Cook','ink ink blue','suit'],
  ['child',5,'Germa · Number three','ink white yellow','child'],
  ['iron',5,'Germa · Iron mask','white gray silver','child iron'],
  ['chef',5,'Baratie · Chef whites','white ink sky','chef'],
  ['drum',12,'Drum · Winter coat','navy ink white','cold'],
  ['desert',13,'Alabasta · Desert traveler','blue ink cream','desert'],
  ['prince',13,'Alabasta · Mr. Prince','black ink orange','shades'],
  ['sky',15,'Skypiea · Pink shirt','pink black ink','shirt'],
  ['train',17,'Water 7 · Sea train','ink ink orange','suit'],
  ['lobby',18,'Enies Lobby · Black suit','ink ink sky','suit','diable'],
  ['bark',20,'Thriller Bark · Formal','navy black yellow','suit','diable'],
  ['grove',21,'Sabaody · Casual','teal ink black','shirt','diable'],
  ['snow',28,'Punk Hazard · Parka','sky black cream','cold'],
  ['rosa',29,'Dressrosa · Suit','black black white','suit','diable'],
  ['disguise',29,'Dressrosa · Disguise','black black white','shades beard'],
  ['cake',31,'Whole Cake · Vinsmoke','white black gold','royal cape','diable'],
  ['tea',31,'Tea Party · Wedding tuxedo','white white cream','wedding'],
  ['wano',32,'Wano · Sangoro','yellow white green','kimono stripes'],
  ['raid',32,'Onigashima · Burgundy suit','wine wine black','suit','diable ifrit'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','black ink yellow','beasts'],
  ['egg',33,'Egghead · Future shoes','blue black white','tech','diable'],
  ['elbaf',34,'Elbaf · Cook','black black cream','north']
])
register('Tony Tony Chopper',[
  ['drum',12,'Drum · Pink top hat','tan wine pink','classic','heavy walk guard horn'],
  ['hiriluk',12,'Drum · Hiriluk’s patient','white wine white','patient'],
  ['desert',13,'Alabasta · Desert wrap','white wine sky','desert'],
  ['sky',15,'Skypiea · Aviator','tan wine blue','goggles'],
  ['lobby',18,'Enies Lobby · Rumble Ball','tan wine pink','rage','monster'],
  ['training',25,'Torino · Chopper Mask','tan wine green','mask'],
  ['snow',28,'Punk Hazard · Winter','orange red white','cold'],
  ['zou',30,'Zou · Doctor','white orange green','doctor'],
  ['cake',31,'Whole Cake · Forest','green yellow white','hat','kungfu'],
  ['tea',31,'Tea Party · Formal','red red white','tie'],
  ['wano',32,'Wano · Chopperemon','green navy white','ninja'],
  ['raid',32,'Onigashima · Samurai','red wine gold','armor','monster kungfu baby'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','black brown gold','beasts'],
  ['egg',33,'Egghead · DOM shoes','pink blue white','tech'],
  ['elbaf',34,'Elbaf · Doctor','brown red cream','north']
])
register('Nico Robin',[
  ['sunday',13,'Alabasta · Miss All Sunday','purple purple white','cowboy cape skirt'],
  ['child',13,'Ohara · Young scholar','purple purple wine','child book dress'],
  ['sky',15,'Skypiea · Explorer','blue navy white','cowboy shorts'],
  ['water',17,'Water 7 · Hooded cloak','black black navy','hood cape skirt'],
  ['lobby',18,'Enies Lobby · Captive','ink ink silver','zip cuffs skirt'],
  ['bark',20,'Thriller Bark · Dress','purple purple gold','dress pattern'],
  ['grove',21,'Sabaody · Vacation','yellow blue gold','tee shorts'],
  ['training',25,'Tequila Wolf · Winter','brown black cream','cold'],
  ['snow',28,'Punk Hazard · Winter','black wine white','cold'],
  ['rosa',29,'Dressrosa · Disguise','ink ink gold','dress hat shades'],
  ['zou',30,'Zou · Dress','violet purple gold','dress long jewels'],
  ['wano',32,'Wano · O-Robi','purple violet red','kimono long pattern bun'],
  ['raid',32,'Onigashima · Kimono','black black red','kimono long pattern','gigante demonio'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','black black violet','beasts skirt'],
  ['egg',33,'Egghead · Future jacket','black black blue','tech shorts'],
  ['elbaf',34,'Elbaf · Archaeologist','purple brown gold','north bangs skirt']
])
register('Franky',[
  ['water',17,'Water 7 · Franky Family','red navy yellow','pomp'],
  ['child',17,'Water 7 · Cutty Flam','yellow navy black','child'],
  ['return',19,'Water 7 · Sunny construction','wine navy yellow','pomp towel'],
  ['bark',20,'Thriller Bark · Hawaiian','purple navy white','pomp'],
  ['grove',21,'Sabaody · Shirt','violet navy red','pomp'],
  ['training',25,'Karakuri · Winter','orange navy white','cold pomp'],
  ['snow',28,'Punk Hazard · Winter','blue black red','cold'],
  ['rosa',29,'Dressrosa · Disguise','black black white','beard hat'],
  ['corrida',29,'Dressrosa · Corrida','sky black white','shirt'],
  ['zou',30,'Zou · T-shirt','pine navy gold','shirt'],
  ['wano',32,'Wano · Franosuke','navy white navy','kimono bun'],
  ['raid',32,'Onigashima · Armored','black red gold','armor'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','black red gold','beasts'],
  ['egg',33,'Egghead · Future cyborg','violet orange white','tech'],
  ['elbaf',34,'Elbaf · Shipwright','brown navy gold','north beard']
])
register('Brook',[
  ['bark',20,'Thriller Bark · Gentleman','ink ink yellow','gentleman'],
  ['living',20,'Rumbar Pirates · Living Brook','ink navy yellow','living coat'],
  ['training',25,'Namakura · Ritual','ink ink purple','cape'],
  ['snow',28,'Punk Hazard · Winter','green ink white','cold stripes'],
  ['rosa',29,'Dressrosa · Long coat','wine ink gold','coat'],
  ['zou',30,'Zou · Tattered coat','purple ink sky','coat shades'],
  ['cake',31,'Whole Cake · Infiltration','white black lilac','desert shades coat'],
  ['tea',31,'Tea Party · Disguise','white white red','hood'],
  ['wano',32,'Wano · Honekichi','white white sky','ghost'],
  ['raid',32,'Onigashima · Samurai','black black red','bicolor coat'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','black ink purple','beasts coat'],
  ['egg',33,'Egghead · Future musician','black black yellow','tech'],
  ['elbaf',34,'Elbaf · Musician','navy brown gold','north']
])
register('Jinbe',[
  ['child',23,'Fish-Man Island · Karate student','white white ink','child dojo'],
  ['sun',23,'Sun Pirates · Crew','pine black cream','stripes young'],
  ['captain',23,'Sun Pirates · Captain','white violet lilac','diamond young'],
  ['ace',23,'Ace duel · Dark robe','navy black white','young'],
  ['prison',23,'Impel Down · Prisoner','orange purple ink','diamond cuffs'],
  ['ford',24,'Marineford · Escape','orange purple ink','diamond cape'],
  ['recovery',25,'Amazon Lily · Recovery','brown orange black','plain'],
  ['fish',27,'Fish-Man Island · Reunion','mint orange black','cape'],
  ['cake',31,'Whole Cake · Helmsman','yellow green black','cape'],
  ['raid',32,'Onigashima · Arrival','orange wine black','diamond cape'],
  ['infiltrate',32,'Onigashima · Infiltration','orange wine black','armor shades diamond'],
  ['beasts',32,'Onigashima · Beasts Pirates disguise','black brown gold','beasts'],
  ['egg',33,'Egghead · Tropical shirt','pink black yellow','tech'],
  ['elbaf',34,'Elbaf · Helmsman','cream brown gold','north']
])

// Repeated stops reuse one selectable outfit, including its compatible powers.
register('Buggy',[
  ['east',2,'East Blue · Pirate captain','red teal purple','','chop'],
  ['prison',23,'Impel Down · Prisoner','white black gray','','chop'],
  ['war',24,'Marineford · Salvaged Marine coat','white teal purple','','chop']
])
register('Koby',[
  ['shells',1,'Shells Town · Cabin boy','white navy blue'],
  ['cadet',19,'Water 7 · Marine uniform','white white blue']
])
register('Hatchan',[
  ['arlong',6,'Arlong Park · Six swords','brown navy gold']
])
register('Smoker',[
  ['east',7,'Loguetown · Marine jacket','white navy green','','smoke']
])
register('Tashigi',[
  ['east',7,'Loguetown · Fur-trimmed jacket','blue navy white']
])
register('Rob Lucci',[
  ['dock',17,'Water 7 · Galley-La shipwright','white brown black'],
  ['cp9',18,'Enies Lobby · CP9','black black white']
])
register('Kaku',[
  ['dock',17,'Water 7 · Galley-La foreman','orange blue white'],
  ['cp9',18,'Enies Lobby · CP9','black black white']
])
register('Caesar Clown',[
  ['gastino',31,'Whole Cake Island · Gangster Gastino','blue black teal','','gas']
])
register('Dracule Mihawk',[
  ['farm',56,'Kuraigana Island · Farming','white navy brown','civilian']
])
register('Crocodile',[
  ['alabasta',13,'Alabasta · Baroque Works','orange brown gold','','sand'],
  ['prison',23,'Impel Down · Striped uniform','white black gold','','sand']
])
register('Sakazuki',[
  ['ohara',35,'Ohara · Vice Admiral','white white navy'],
  ['admiral',24,'Marineford · Admiral','red red white','','magma']
])
register('Jaygarcia Saturn',[
  ['council',62,'Mary Geoise · Council suit','ink ink purple']
])
register('Blueno',[
  ['bar',17,'Water 7 · Bartender','black black yellow','civilian'],
  ['mask',17,'Water 7 · Painted mask','black black white','masked'],
  ['bear',17,'Water 7 · Bear mask','black black white','masked'],
  ['cp0',null,'CP0 · White suit','white white navy']
])
register('Jabra',[
  ['cp0',null,'CP0 · White uniform','white white wine']
])
register('Hannyabal',[
  ['chief',null,'Impel Down · Warden after the time skip','black black gold']
])
register('Trafalgar Law',[
  ['east',21,'Sabaody · Yellow hoodie','black blue yellow'],
  ['punk',28,'Punk Hazard · Long coat','black blue yellow'],
  ['rosa',29,'Dressrosa · Corazon coat','black blue white'],
  ['wano',32,'Wano · Yukata','navy black orange','robe'],
  ['basket',32,'Wano · Basket disguise','navy black orange','robe civilian'],
  ['raid',32,'Onigashima · Captain’s cloak','yellow blue black'],
  ['child',37,'Flevance · Childhood','white navy white','child']
])
register('Bepo',[
  ['wano',32,'Wano · Fish yukata','ochre ochre navy']
])
register('Gol D. Roger',[
  ['young',46,'God Valley · Young captain','red black gold'],
  ['execution',7,'Loguetown · Execution','red brown white','civilian']
])
register('Gecko Moria',[
  ['ford',24,'Marineford · Fur mantle','black orange purple','','asgard']
])
register('Pica',[
  ['family',39,'Donquixote family · Vest','wine purple gold']
])
for(const duke of ['Inuarashi','Nekomamushi'])register(duke,[
  ['voyage',17,'Before Zou · Uninjured',duke==='Inuarashi'?'navy white wine':'white pink red'],
  ['raid',32,duke==='Inuarashi'?'Onigashima · Sword leg':'Onigashima · Double-barreled gun',duke==='Inuarashi'?'navy white wine':'white pink red']
])
register('Mr. 9',[['later',null,'After the timeskip · Family portrait','pine black pink']])
register('Wapol',[['king',62,'Mary Geoise · Black Drum king','wine wine black']])
register('Charlos',[['home',62,'Mary Geoise · Without air bubble','white white green']])
const repeatStops={
  'Mr. 9':{},Wapol:{},Charlos:{},
  Inuarashi:{},Nekomamushi:{},
  'Gecko Moria':{},Pica:{40:39},
  'Trafalgar Law':{22:21,24:21,39:37,40:37,41:37},Bepo:{},'Gol D. Roger':{},
  Hannyabal:{},
  Blueno:{},Jabra:{},
  'Jaygarcia Saturn':{},
  Sakazuki:{28:24},
  Crocodile:{},
  'Caesar Clown':{},'Dracule Mihawk':{},
  Buggy:{3:2,7:2},Koby:{24:19},Smoker:{13:7,24:7},Tashigi:{13:7,24:7},
  Hatchan:{},'Rob Lucci':{},Kaku:{}
}
export function castLook(name,stop,power='base'){
  if(!Object.hasOwn(repeatStops,name))return
  return sceneLooks(name,stop,power)[0]
}

export const lookFor=(name,key)=>wardrobes.get(name)?.get(key)
export function sceneLooks(name,stop,power){
  stop=repeatStops[name]?.[stop]??stop
  return [...wardrobes.get(name)?.values()??[]].filter(a=>a.stop===stop&&a.power===power)
}
export function appearancesFor(name){
  const result={...formsFor(name)}
  for(const [key,look] of wardrobes.get(name)??[])result[key]=look.label
  return result
}
// Primary deck appearances are explicit. Never carry a temporary disguise
// or a flashback into the next stop just because it comes last in the list.
const defaults={
  'Monkey D. Luffy':{17:'east',29:'rosa',32:'raid'},
  'Roronoa Zoro':{17:'east',32:'raid'},
  Nami:{19:'return',20:'castle',32:'raid'},
  Usopp:{19:'east',20:'east',21:'east',32:'raid'},
  Sanji:{32:'raid'},
  'Tony Tony Chopper':{19:'drum',20:'drum',21:'drum',32:'raid'},
  'Nico Robin':{32:'raid'},
  Franky:{32:'raid'},
  Brook:{32:'raid'},
  Jinbe:{23:'prison',32:'raid'}
}
export function outfitAt(name,stop,power='base'){
  if(Object.hasOwn(repeatStops,name))return castLook(name,stop,power)?.key??power
  const looks=[...wardrobes.get(name)?.values()??[]].filter(a=>a.power===power&&!a.has('child'))
  const preferred=defaults[name]?.[stop]
  const match=looks.find(a=>a.id===preferred)??looks.find(a=>a.stop===stop)
  if(match)return match.key
  if(stop>=26)return power
  // The voyage also lets readers inspect previously unlocked techniques.
  // Show their most recent compatible version from the same era.
  if(power!=='base')return looks.filter(a=>a.stop<stop).sort((a,b)=>b.stop-a.stop)[0]?.key??power
  if(name==='Nami'&&stop>=7)return 'look-log'
  if(name==='Nico Robin'&&stop>=15)return 'look-sky'
  return looks.find(a=>a.stop<=stop)?.key??power
}

// These place records are outside the numbered voyage or describe someone
// before they came aboard. Their IDs do not indicate a post-timeskip scene.
const flashbacks={
  'Nico Robin':{Ohara:'child','Tequila Wolf':'training','Whisky Peak':'sunday'},
  'Roronoa Zoro':{'Shimotsuki Village':'child','Kuraigana Island':'training'},
  'Monkey D. Luffy':{'Dawn Island':'child'},
  'Tony Tony Chopper':{'Torino Kingdom':'training'},
  Sanji:{'Germa Kingdom':'child'},
  Usopp:{'Boin Archipelago':'training'},
  Nami:{Weatheria:'training'},
  Brook:{'Namakura Island':'training','Twin Cape':'living'},
  Franky:{'Karakuri Island':'training'}
}
export function storyAppearance(name,place){
  const scene=flashbacks[name]?.[place?.name]
  if(scene)return 'look-'+scene
  if(!wardrobes.has(name)||!place)return 'base'
  if(place.id>34)return castLook(name,place.id)?.key??'base'
  return outfitAt(name,place.id)
}

// A row maps each compatible power to the existing renderer and preview key.
// Keep the original standalone forms together under the standard design.
export function outfitOptions(name){
  const standard={key:'base',title:'Standard',forms:new Map([['base','base']])}
  for(const power of Object.keys(formsFor(name)))standard.forms.set(power,power)
  const rows=new Map([['base',standard]])
  for(const look of wardrobes.get(name)?.values()??[]){
    if(look.power==='base'){
      const {key,title,early,stop}=look
      rows.set(look.id,{key,title,early,stop,forms:new Map()})
    }
    rows.get(look.id).forms.set(look.power,look.key)
  }
  return [...rows.values()].sort((a,b)=>(a.stop??-1)-(b.stop??-1))
}
