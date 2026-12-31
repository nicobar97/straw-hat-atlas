import {cast,groups} from './index.js'
import {subgroups} from './groups.js'
import {collections} from './models.js'
import {normalize} from '../data/lore-search.js'
import {crewAt} from '../data/crew.js'
import {places} from '../data/places.js'
import {detailsFor} from '../data/transformations.js'
import {gearByKey} from '../data/gear-shapes.js'
import {lookFor} from '../data/wardrobe.js'
import {moveFor} from '../data/shapes.js'
import {t} from '../i18n/index.js'
import notes from './wiki-notes.json' with {type:'json'}
import {wiki} from '../data/fandom.js'
import hakiSources from './haki-sources.json' with {type:'json'}
import fandom from './fandom.json' with {type:'json'}

export const topics={
  groups:{title:'Groups',items:[]},
  forms:{title:'Transformations',items:[]},
  techniques:{title:'Techniques',items:[]},
  outfits:{title:'Outfits',items:[]},
  scenes:{title:'Story appearances',items:[]}
}
for(const [name,{category,names}] of subgroups){
  const members=names.map(n=>cast.get(n))
  const appearances=places.filter(p=>members.some(m=>m.appearances.includes(p)))
  topics.groups.items.push({id:'group-'+normalize(name),name,label:t(name),category,members,appearances,
    keywords:[category,...names,...members.map(m=>m.label)]})
}

// Only index renderable variants. The same move in different clothes shares one article.
for(const {base,entries} of collections){
  if(!base.character)continue
  const owner=cast.get(base.name)
  for(const {form,title,originalTitle} of entries){
    if(!form)continue
    const look=lookFor(owner.name,form)
    const move=moveFor(owner.name,form)
    const scene=move?.category==='Story appearances'
    if(look&&look.power!=='base'||move&&!scene&&lookFor(owner.name,move.base))continue
    const gear=owner.name==='Monkey D. Luffy'&&gearByKey.get(form)
    const detail=detailsFor(owner.name,form)
    const section=scene?'scenes':move||gear?.category==='Techniques'?'techniques':look?'outfits':'forms'
    const stop=places[look?.stop??move?.stop??gear?.start]??places.find(p=>p.name===detail?.arc||detail?.arc==='Wano'&&p.name==='Wano Country')
    const parent=move?.base??gear?.parent
    const note=detail?.description??notes.moves[owner.name]?.[move?.label]??
      (look&&!stop?'This outfit has no assigned visit on the atlas route.':undefined)
    const label=scene||!move?title:t(move.label)
    topics[section].items.push({
      id:section+'-'+owner.id+'-'+form,name:originalTitle,label,owner,form,note,stop,parent,
      category:move?.category??gear?.category,keywords:[owner.name,owner.label,stop?.name,detail?.arc,note]
    })
  }
}
for(const topic of Object.values(topics))topic.start=topic.items[0]

export const wikiRecord=entry=>fandom[entry.id]

export function hakiCitations(entry){
  return (entry.stats?.haki?.types??[]).map(type=>{
    const {title,revision}=hakiSources[type]
    return [wiki(title)+'?oldid='+revision,t('Haki')+' · '+t(type)]
  })
}

export function citations(entry){
  const record=wikiRecord(entry)
  if(!record)return new Map()
  const links=new Map([[wiki(record.title)+'?oldid='+record.revision,record.title]])
  if(record.infobox)links.set(wiki(record.infobox)+'?oldid='+record.boxRevision,t('Infobox'))
  return links
}

const decks=new Map(groups.ships.items.map(ship=>[
  ship,ship.deck??crewAt(ship.crewStop).map(member=>member.name)
]))
export const deckFor=ship=>decks.get(ship)

export function connections(person){
  const items=[]
  for(const topic of Object.values(topics)){
    const rows=topic.items.filter(e=>e.owner===person||e.members?.includes(person))
    if(rows.length)items.push([topic.title,rows])
  }
  for(const key of ['ships','fruits','swords']){
    const {title,items:rows}=groups[key]
    items.push([title,rows.filter(e=>deckFor(e)?.includes(person.name)||e.relations?.some(h=>h.owner===person.name))])
  }
  return items
}

export {islandNotes} from './island-notes.js'
