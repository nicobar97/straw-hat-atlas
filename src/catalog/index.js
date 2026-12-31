import {devilFruits as fruits,swords as blades} from '../data/treasures.js'
import {ships} from './ships.js'
import {sabaodyReconstructions} from './island-ships.js'
import {places,modelId} from '../data/places.js'
import {subgroups} from './groups.js'
import {lore} from '../data/lore.js'
import {normalize} from '../data/lore-search.js'
import {seaLife} from '../data/wildlife.js'
import {designs} from '../scene/characters/designs.js'
import {characterStats} from '../data/character-stats.js'
import {characterName,itemName,locale,t} from '../i18n/index.js'

const species=new Set('sea dog lion cow whale duck otter vulture horse bird snake rabbit frog elephant spider star panther shark owl'.split(' '))
const cast=new Map()
for(const place of places){
  const {characters=[],connections=[]}=lore[place.name]
  for(const name of [...characters,...connections]){
    if(!cast.has(name)){
      const animal=species.has(designs[name]?.split(' ')[0])
      cast.set(name,{
        id:(animal?'animal-':'person-')+normalize(name),name,label:characterName(name),
        character:designs[name]?name:null,stats:characterStats.get(name),animal,appearances:[],related:[],refs:[]
      })
    }
    const entry=cast.get(name)
    if(characters.includes(name))entry.appearances.push(place)
    else entry.related.push(place)
  }
}
const byName=(a,b)=>a.label.localeCompare(b.label,locale)
const people=[...cast.values()].filter(p=>!p.animal).sort(byName)
const memberships=new Map(people.map(person=>[person.name,[]]))
for(const group of subgroups.values()){
  for(const name of group.names)memberships.get(name).push(group)
}

const namedAnimals=[...cast.values()].filter(p=>p.animal).sort(byName)
const regions=Array.from(new Set(places.map(p=>p.region)),name=>({
  id:'region-'+normalize(name),name,label:t(name),
  locations:places.filter(p=>p.region===name&&modelId(p.id)===p.id)
}))
const wildlife=seaLife.map(a=>({...a,label:t(a.name),refs:[]}))
const vessels=ships.map(ship=>({...ship,label:itemName(ship.name),refs:[],appearances:ship.stops.map(id=>places[id]),related:sabaodyReconstructions.includes(ship.key)?[places[21]]:[]}))
const localizedItem=item=>({...item,label:itemName(item.name)})
const devilFruits=fruits.map(localizedItem),swords=blades.map(localizedItem)
const groups={
  fruits:{title:'Devil Fruits',start:devilFruits[0],items:devilFruits},
  swords:{title:'Swords',start:swords[0],items:swords},
  ships:{title:'Ships',start:vessels[0],items:vessels},
  people:{title:'People',start:cast.get('Monkey D. Luffy'),items:people},
  animals:{title:'Animals',start:wildlife[0],items:[...wildlife,...namedAnimals]},
  regions:{title:'Regions',start:regions[0],items:regions}
}

export {groups,memberships,cast,namedAnimals,regions,wildlife}
