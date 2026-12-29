import {ships} from './ships.js'

// Physical sightings, including local waters and flashbacks. A ship's catalog
// stops can also be lore references. Never infer presence from them or the cast.
// Visit IDs intentionally keep Water 7 and Sabaody separate from their returns.
const sightings=[
  ['going-merry',[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]],
  ['thousand-sunny',[19,20,21,26,27,28,29,30,31,32,33,34]],
  ['moby-dick',[24]],
  ['moby-dick',[32],'Flashback'], // Washed ashore in Kuri before Oden joined.
  ['polar-tang',[24,22,30,32,65]], // Rescue, Amazon Lily, departure from Zou, raid and wreck.
  ['red-force',[24,32,34]], // Shanks had a different ship at Foosha.
  ['coffin-boat',[5]],
  ['maxim',[15]],
  ['queen-mama-chanter',[29,30,31,32]],
  ['big-top',[2,7]],
  ['bezan-black',[4]],
  ['dreadnaught-sabre',[5]],
  ['mini-merry-ii',[20,28]], // Deployed separately from Sunny.
  ['perfume-yuda',[22,25,26]],
  ['jewelry-margherita',[24,49]],
  ['flying-dutchman',[27]],
  ['noah',[27]],
  ['mammoth',[30]],
  ['nostra-castello',[24,31]],
  ['great-eirik',[33,34]],
  ['victoria-punk',[24,32,34]],
  ['baratie',[5]],
  ['thriller-bark',[20,63]],
  ['st-briss',[14],'Wreck'], // The kingdom commissioned it. The wreck appears off Jaya.
  ['oro-jackson',[46,15,17,21,27,32,30],'Flashback'], // God Valley and Roger's voyage, ch. 967.
  ['numancia-flamingo',[39,40]],
  ['pluton',[32],'Beneath Mt. Fuji'] // Ch. 1055. Blueprints and inscriptions elsewhere.
  // No confirmed identification of Saber of Xebec among Teach's similar vessels.
]

const byId=new Map(ships.map(ship=>[ship.id,ship]))
const visits=new Map()
for(const [slug,stops,note] of sightings){
  const ship=byId.get('ship-'+slug)
  if(!ship)throw new Error('Unknown ship '+slug)
  for(const id of stops){
    if(!visits.has(id))visits.set(id,[])
    visits.get(id).push({ship,note})
  }
}

export function shipsAt(id){
  return visits.get(id)??[]
}
