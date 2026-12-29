import {ships} from './ships.js'

// Arrival snapshots for the journey, including the surrounding waters.
// Side stories use their own scene. Catalog stops, the full arc cast and
// earlier/later events in the story are not evidence of a ship at arrival.
// Ch. 498 gathers eleven rookies from nine crews. Reconstruct their moorings
// separately from confirmed sightings using the ships seen in ch. 581 and
// Law's submarine. Teach was not one of the eleven at the archipelago.
export const sabaodyReconstructions=[
  'polar-tang','victoria-punk','jewelry-margherita','nostra-castello',
  'liberal-hind','grudge-dolph','stay-tune','hanjomaru'
]
const sightings=[
  // The Merry reaches Enies Lobby only for the rescue (ch. 430).
  // Franky builds Sunny after the return to Water 7 (ch. 431–436).
  ['going-merry',[5,6,7,8,9,10,11,12,13,14,15,16,17]],
  ['thousand-sunny',[20,21,26,27,28,29,30,31,32,33,34]],
  ...sabaodyReconstructions.map(key=>[key,[21],'Reconstruction']),
  // Marineford when Luffy falls into the bay (ch. 557). Law, Shanks
  // and the offshore spectators belong to the end of the war (578–581).
  ['moby-dick',[24]],
  ['polar-tang',[30,32]], // The Heart Pirates sail from Zou to Wano ahead of Luffy.
  ['maxim',[15]],
  ['big-top',[2,7]],
  ['mini-merry-ii',[20,28]],
  ['perfume-yuda',[25,26]],
  // Sabaody's patrol is reconstructed. Kizaru arrives later (507).
  ['marine-battleship',[21],'Reconstruction'],
  // One representative of the guard fleet at Impel Down (525–526).
  ['marine-battleship',[23,24,26]],
  // The Dutchman takes a separate route during the eruption (607).
  ['noah',[27]],
  // Big Mom's ship arrives late at Dressrosa, Zou and Wano (730, 812, 930).
  ['queen-mama-chanter',[31]],
  ['nostra-castello',[31]],
  // The giants reach Egghead later (1106). At Elbaf the clash between
  // Shanks and Kid (1079) predates the Straw Hats' voyage there (1126).
  ['great-eirik',[34]],
  ['baratie',[5]],
  ['thriller-bark',[20]],

  // Independent scenes outside the Straw Hats' route.
  ['numancia-flamingo',[39,40]],
  ['oro-jackson',[46],'Flashback'],
  ['jewelry-margherita',[49]],
  ['thriller-bark',[63]],
  ['polar-tang',[65]]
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
