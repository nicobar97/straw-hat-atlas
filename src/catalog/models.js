import {groups,memberships} from './index.js'
import {appearancesFor} from '../data/wardrobe.js'
import {places,modelId} from '../data/places.js'
import {formName,placeName,t} from '../i18n/index.js'
import {characterGroups} from '../data/character-groups.js'

export const categories={people:'Characters',ships:'Ships',animals:'Animals',places:'Locations',fruits:'Devil Fruits',swords:'Swords'}
export const collections=[]

function add(item,type){
  const base={...item,type,key:String(item.id),title:item.label,
    subtitle:item.study?t(item.study):item.region?t(item.region):t(categories[type]),
    affiliations:memberships.get(item.name)??[]}
  const entries=[base]
  for(const [form,originalTitle] of Object.entries(appearancesFor(item.character))){
    const title=formName(originalTitle)
    entries.push({...base,form,key:base.key+'-'+form,title,originalTitle,subtitle:item.label,label:item.label+' · '+title})
  }
  collections.push({base,entries})
}

// The crew follows joining order. Rank the rest by appearances, then related
// stops, retaining the localized alphabetical order for equally frequent names.
const crew=characterGroups.Pirates['Straw Hats']
function priority(item){
  const index=crew.indexOf(item.name)
  return index<0?crew.length:index
}
const people=groups.people.items.filter(item=>item.character)
people.sort((a,b)=>priority(a)-priority(b)||b.appearances.length-a.appearances.length||b.related.length-a.related.length)
for(const person of people)add(person,'people')
for(const ship of groups.ships.items)add(ship,'ships')
for(const animal of groups.animals.items){
  if(animal.character||animal.model)add(animal,'animals')
}
for(const place of places){
  if(place.id===modelId(place.id))add({...place,label:placeName(place)},'places')
}
for(const type of ['fruits','swords'])for(const item of groups[type].items)add(item,type)
export const models=collections.flatMap(group=>group.entries)
