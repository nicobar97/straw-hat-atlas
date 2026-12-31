import {chartPoint} from './chart.js'

// Smaller destinations on XADS181’s chapter 1150 chart. These are geographic
// details, independent of the order and saved IDs of the voyage. Braces on
// the source indicate conjecture. Preserve that distinction in the atlas.
function group(region,rows){
  return rows.map(([label,u,v,kind,stop,alias])=>({
    name:label.replace(/[{}]/g,''),...chartPoint(u,v),region,kind,stop,alias,
    conjecture:label.startsWith('{')
  }))
}
export const blueLands=[
  ...group('North Blue',[
    ['{Vodk Wolf}',830,160,'wall',null,'Vodka Wolf'],
    ['Whiteland Kingdom',1334,195,'winter'],
    ['{Roshwan Kingdom}',1199,252,'winter'],
    ['{Beef Kingdom}',1299,299,'keep'],
    ['{Micqueot}',1477,269,'village'],
    ['Kuen Village',833,321,'village'],
    ['Rakesh',663,521,'town'],
    ['Downs Island',993,487,'forest'],
    ['Notice Town',1058,573,'town'],
    ['{Czacho Kingdom}',1117,389,'keep'],
    ['Deul Kingdom',1578,494,'keep'],
    ['{Gingaball Kingdom}',1399,602,'keep'],
    ['{Sankan Kingdom}',478,593,'keep']
  ]),
  ...group('East Blue',[
    ['Frauce Kingdom',2685,277,'keep'],['Cozia Island',2458,334,'forest'],
    ['Mirror Ball Island',2904,365,'disco'],['Oykot Kingdom',2615,717,'keep'],
    ['Kumate Island',3481,536,'forest'],['Sixis Island',3538,735,'desert'],
    ['Nagagutsu Kingdom',3340,257,'keep'],['Yotsuba Island',3526,236,'forest',1],
    ['G-77',3301,372,'base'],['Satsuruzu Kingdom',3644,275,'keep'],
    ['Nazawaka City',3753,228,'town'],['Gosa Village',2614,448,'village',6],
    ['Cocoyasi Village',2572,465,'grove',6,'Cocoyashi'],['G-16',2726,478,'base'],
    ['Goat Island',3514,338,'forest'],['Organ Islands',3165,438,'grove',2],
    ['Conomi Islands',2601,403,'region',6],['Polestar Islands',2271,734,'region',7],
    ['Sambas Region',2886,738,'region',5],['Gecko Islands',2930,468,'region',4],
    ['Goa Kingdom',3584,393,'district',0],['Mount Corvo',3596,382,'district',0,'Mount Colubo'],
    ['G-153',3465,327,'district',1]
  ]),
  ...group('West Blue',[
    ['{Jambalaya Kingdom}',662,1411,'keep'],['{Shishano Kingdom}',1071,1514,'keep'],
    ['Ballywood Kingdom',527,1746,'town'],['G-80',705,1656,'base'],
    ['{The Land of Ice}',399,1866,'glacier'],['Las Camp Region',625,1909,'region'],
    ['{Rum Wolf}',1040,1925,'wall'],['Soja Island',1370,1597,'forest'],
    ['{Cameron Kingdom}',1279,1800,'keep'],['{Besfland Kingdom}',1251,1865,'keep'],
    ['{Gingaball Kingdom}',1522,1516,'keep']
  ]),
  ...group('South Blue',[
    ['Samba Kingdom',2636,1466,'keep'],['Taya Kingdom',2699,1703,'keep'],
    ['{South Fire Kingdom}',2438,1865,'volcano'],['Kutsukku Island',2907,1549,'forest'],
    ['Judo Island',2903,1804,'village'],['{Burbon Wolf}',2821,1921,'wall',null,'Bourbon Wolf'],
    ['{Tajine Kingdom}',3087,1865,'keep'],['Vespa Kingdom',3066,1752,'keep'],
    ['Roshwan Kingdom',3200,1658,'winter'],['{Ringo Kingdom}',3375,1845,'keep'],
    ['Evil Black Drum Kingdom',3530,1721,'foundry'],['Tumi',3525,1481,'town'],
    ['Elderly Village',3648,1613,'district',49],['Castle Town',3657,1595,'district',49],
    ['Sorbet Church',3666,1620,'district',49],['Treasure Island',3163,1424,'district',48]
  ])
]

export const paradise=[
  ...group('Paradise',[
    ['Cactus Island',2348,999,'district',10],['Kyuka Island',2504,1017,'town'],
    ['Renaisse',2641,1042,'village'],['Skull Island',2591,1113,'skull'],
    ['{Bourgeois Kingdom}',2496,1150,'keep'],['Nanimonai Island',2746,991,'desert'],
    ['Foolshout Island',2778,1102,'village'],['{Vodka Kingdom}',2806,1176,'keep'],
    ['Sandy Island',2802,912,'region',13],['Rainbase',2779,933,'district',13,'Rain Dinners'],
    ['Yuba',2778,943,'district',13],['Alubarna',2805,930,'district',13],['Erumalu',2783,957,'district',13],
    ['Nanohana',2808,957,'district',13],['Tamarisk',2829,942,'district',13],
    ['Ukkari Island',3045,918,'forest'],['{Birka}',3116,900,'sky',15],
    ['Giant shadows',2990,974,'shadows',14,'Skypiean shadows'],
    ['Mock Town',2966,1015,'district',14],['Knock Up Stream',3024,1053,'spout',14],
    ['Upper Yard',3074,1005,'district',15,'Shandora'],['Angel Island',3099,1037,'district',15],
    ['{Shade Port}',2981,1178,'town'],['{Aoi Kingdom}',3071,1133,'keep'],
    ['G-8',3190,1036,'base'],['Kenzan Island',3180,1190,'forest'],
    ['{Eigis Kingdom}',3250,976,'keep'],['Harahettania',3275,1157,'district',60],
    ['{G-3}',3407,918,'base'],['{Rommel Kingdom}',3493,919,'keep'],
    ['Banaro Island',3506,992,'mesa'],['Scrap Island',3485,1051,'district',17],
    ['Blue Station',3519,1097,'district',17,'Water 7 station'],
    ['Sea Train',3569,1119,'rail',17,'Sea railway Rocketman Puffing Tom'],
    ['Pucci',3358,1067,'pucci',17],['Shift Station',3413,1119,'rail',17],
    ['San Faldo',3381,1180,'carnival',17],['St. Poplar',3497,1163,'poplar',17,'Saint Poplar'],
    ['Guanhao',3604,1184,'base'],['Florian Triangle',3654,982,'florian',20,'Thriller Bark fog'],
    ['Rumbar Pirates’ ship',3589,1030,'derelict',20,'Brook ghost ship'],
    ['Flying Fish Riders base',3802,1044,'riders',21,'Rosy Life Riders'],
    ['Lulusia Kingdom',3863,986,'keep'],['G-2',3905,939,'base'],
    ['Tarai Current',3791,1171,'current',23,'Tub Current'],
    ['Gates of Justice',3721,1152,'gate',18],['Red Port',3926,1128,'port',24]
  ])
]
export const newSeas=[
  ...group('New World',[
    ['New Marineford',187,946,'base',null,'G-1'],['G-5',176,1149,'base'],
    ['Mystoria Island',292,974,'forest'],['Risky Red Island',312,1025,'volcano'],
    ['Raijin Island',291,1082,'thunder'],['{Porco Kingdom}',404,912,'keep'],
    ['Coastal Ruins',417,972,'ruins'],['{Port Chibaralta Island}',469,1043,'town'],
    ['Majitatsuka Kingdom',385,1168,'keep'],['Standing Kingdom',530,904,'keep'],
    ['Mogaro Kingdom',491,955,'keep'],['Cartel Island',603,967,'village'],
    ['Prodence Kingdom',552,1159,'keep'],['Broc Coli Island',679,906,'forest'],
    ['Applenine Island',712,1029,'grove'],['Green Bit',667,1055,'bridge',29],
    ['Flower Hill',616,1068,'district',29],['Royal Palace',625,1082,'district',29],
    ['Acacia',601,1109,'district',29],['Corrida Colosseum',614,1094,'district',29,'Corrida Coliseum Lucy'],
    ['Yukiryu Island',734,1194,'winter'],['{Baltigo}',894,1192,'ruins'],
    ['{Pepe Kingdom}',954,1153,'keep'],['Karai Bari Island',1118,1172,'circus'],
    ['Foodvalten Island',1178,1040,'forest'],['Balloon Terminal',1143,956,'balloon'],
    ['Marine G5 General Hospital',1262,1118,'hospital'],['{Mount Kintoki}',1245,1185,'mesa'],
    ['G-14',1310,1099,'base'],['Sphinx Island',1400,1084,'village'],
    ['Doerena Kingdom',1433,1178,'keep'],['{Vira}',1631,1180,'village'],
    ['Whale Tree',1041,1118,'district',30],['Onigashima',1266,949,'district',32,'Skull Dome'],
    ['Kuri',1236,900,'district',32],['Kibi',1266,889,'district',32],
    ['Ringo',1299,904,'district',32],['Flower Capital',1273,911,'district',32],
    ['Udon',1257,929,'district',32],['Hakumai',1286,930,'district',32],
    ['Heaven World',1464,937,'district',34],['Sun World',1463,973,'district',34],
    ['Underworld',1463,1010,'district',34]
  ])
]

// Radiating confectionery islands around Whole Cake, measured separately
// from the central cake. Leave the southern shipping lane open to Zou.
export const totto=group('Totto Land',[
  ['Sanshoku',782,896],['Rokumitsu',831,891],['Kinko',895,882],['Fruits',938,884],
  ['100% Island',984,883],['Milenge',1007,895],['Potato',1050,907],
  ['Komugi',778,934],['Yakigashi',835,911],['Noko',884,914],['Margarine',874,932],
  ['Cutlery',926,936],['Ice',961,930],['Kibo',1016,932],['Milk',1070,944],
  ['Futoru',828,952],['Tanega',792,971],['Poripori',872,977],['Jelly',985,976],
  ['Liqueur',1035,968],['Piepie',781,1004],['Black',827,997],['Biscuits',875,1011],
  ['Nuts',929,1022],['Candy',969,1010],['Funwari',1037,1012],['Unique',813,1022],
  ['Kimi',854,1045],['Cheese',904,1041],['Jam',958,1045],['Cacao',1004,1041],
  ['Topping',815,1059],['Package',877,1072],['Flavor',934,1073],['Loving',982,1067]
].map(([name,x,y])=>[name.endsWith('Island')?name:name+' Island',x,y,'sweet',31,
  name==='Cacao'?'Chocolat Town':name==='Nuts'?'Nuts City':undefined]))
const points=[...blueLands,...paradise,...newSeas,...totto]
const slug=s=>s.toLowerCase().replace(/’/g,'').replace(/%/g,'-percent').replace(/[^a-z0-9]+/g,'-')
// Keep links independent of the order of the four seas. XADS181 has
// several alternate placements for the same kingdom.
export const landmarks=points.map((p,index)=>{
  const multiple=points.some(q=>q!==p&&q.name===p.name)
  return {...p,index,key:slug((multiple?p.region+' ':'')+p.name)}
})

// A few berths overlap at miniature scale. Leave open water around Whole
// Cake and the ship's course, keeping the measured positions above.
const inland={
  'Kyuka Island':[6,6],'Nanimonai Island':[-2,5],'G-8':[3,-23],
  'Flying Fish Riders base':[5,-17],'Red Port':[5,-2],'G-14':[1,3],
  'Cutlery Island':[0,-4],'Nuts Island':[2,11],'Candy Island':[13,-9],'Cacao Island':[-4,10]
}
export function landmarkPoint(p){
  const [dx,dz]=inland[p.name]??[0,0]
  return {x:p.x+dx,y:p.y+dz}
}
