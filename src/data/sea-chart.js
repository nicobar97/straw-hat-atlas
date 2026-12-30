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
