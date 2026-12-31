import {fights} from './encounters.js'

// Reuse the defender's actual form and costume. The duelist flag only
// controls the choreography of Zoro's existing East Blue model.
const labels={
  breaker:'Foosha Village · Sea attack','axe-hand':'Shells Town · Axe hand',
  'cat-claws':'Syrup Village · Cat claws','iron-net':'Baratie · Iron net',
  'six-swords':'Arlong Park · Drawn blades',karate:'Arlong Park · Fish-Man Karate',
  'map-room':'Arlong Park · Map room',knuckles:'Whisky Peak · Brass knuckles',
  decoys:'Little Garden · Wax decoy',cannon:'Drum Island · Mouth cannon',
  'swan-shoes':'Alabasta · Swan shoes',ordeal:'Skypiea · Ordeal of Balls',
  boxing:'Long Ring Long Land · Boxing gloves',duel:'Water 7 · Duel bandages',
  tekkai:'Enies Lobby · Iron Body',shusui:'Thriller Bark · Shusui',
  auction:'Sabaody · Auction house',warden:'Impel Down · Vice Warden with Blood Sucker',
  family:'Marineford · Family',pacifista:'Sabaody · Pacifista',
  'god-thread':'Dressrosa · God Thread','mirror-world':'Mirror World · Uncovered face',
  rooftop:'Onigashima · Rooftop',unmasked:'Onigashima · Unmasked',
  'flaming-drum':'Onigashima · Flaming Drum Dragon'
}
const scenes=new Map()
function add(name,parent,stop,costume,label){
  const rows=scenes.get(name)??[]
  rows.push({parent,stop,costume,label,key:'scene-'+costume,category:'Story appearances'})
  scenes.set(name,rows)
}
for(const [stop,rows] of Object.entries(fights)){
  for(const {enemy,defender,costume} of rows){
    if(labels[costume])add(enemy,defender,+stop,costume,labels[costume])
  }
}
// The island renderer swaps these meshes by stop even with the same outfit.
add('Chinjao','base',29,'flattened','Dressrosa · Flattened crown')
add('Chinjao','base',29,'bent','Dressrosa · Bent drill')
add('Laboon','base',9,'unpainted','Twin Cape · Before the promise')
add('Roronoa Zoro','look-east',5,'wado','Baratie · Wado Ichimonji alone')
add('Roronoa Zoro','look-east',7,'loguetown','Loguetown · Sandai Kitetsu and Yubashiri')
add('Roronoa Zoro','base',26,'shusui-set','Return to Sabaody · Shusui')
add('Chouchou','base',2,'guard','Orange Town · Guarding the shop')
add('Dracule Mihawk','base',5,'baratie','Baratie · Drawn sword')
add('Sabo','base',29,'finalist','Dressrosa · Colosseum finalist')
add('Bartholomew Kuma','base',21,'warlord','Sabaody · Warlord')
add('Bartholomew Kuma','base',33,'father','Egghead · Battle damage')
add('Portgas D. Ace','base',24,'prisoner','Marineford · Prisoner')
add('Portgas D. Ace','base',24,'freed','Marineford · Freed')
for(const [id,stop] of Object.entries({east:2,lobby:18,grove:21,lily:22,prison:23,ford:24,training:25,return:26,fish:27,cake:31})){
  add('Monkey D. Luffy','look-'+id,stop,'solemn','Solemn')
}
add('Monkey D. Luffy','look-ford',24,'grief','Grief')
for(const id of ['cake','tea'])add('Sanji','look-'+id,31,'serving','Serving')
export function scenesFor(name,parent){
  return scenes.get(name)?.filter(row=>row.parent===parent)??[]
}
