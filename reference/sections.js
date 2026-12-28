import {createIcons,MapPin,Users,PawPrint,Compass} from 'lucide'
import {places,modelId} from '../src/data/places.js'
import {lore} from '../src/data/lore.js'
import {characterFor,normalize} from '../src/data/lore-search.js'
import {seaLife} from '../src/data/wildlife.js'
import {designs} from '../src/scene/characters/designs.js'
import {characterName,locale,placeCopy,placeName,t} from '../src/i18n/index.js'

const $=selector=>document.querySelector(selector)
const species=new Set('sea dog lion cow whale duck otter vulture horse bird snake rabbit frog elephant spider star panther shark owl'.split(' '))
const cast=new Map()
for(const place of places){
  const {characters=[],connections=[]}=lore[place.name]
  for(const name of [...characters,...connections]){
    if(!cast.has(name)){
      const animal=species.has(designs[name]?.split(' ')[0])
      cast.set(name,{
        id:(animal?'animal-':'person-')+normalize(name),name,label:characterName(name),
        character:designs[name]?name:null,animal,appearances:[],related:[],refs:[]
      })
    }
    const entry=cast.get(name)
    if(characters.includes(name))entry.appearances.push(place)
    else entry.related.push(place)
  }
}
const byName=(a,b)=>a.label.localeCompare(b.label,locale)
const people=[...cast.values()].filter(p=>!p.animal).sort(byName)
const namedAnimals=[...cast.values()].filter(p=>p.animal).sort(byName)
const regions=Array.from(new Set(places.map(p=>p.region)),name=>({
  id:'region-'+normalize(name),name,label:t(name),
  locations:places.filter(p=>p.region===name&&modelId(p.id)===p.id)
}))
const wildlife=seaLife.map(a=>({...a,label:t(a.name),refs:[]}))
const groups={
  people:{title:'People',start:cast.get('Monkey D. Luffy'),items:people},
  animals:{title:'Animals',start:wildlife[0],items:[...wildlife,...namedAnimals]},
  regions:{title:'Regions',start:regions[0],items:regions}
}
const entries=new Map()
for(const [key,group] of Object.entries(groups)){
  entries.set(key,group.start)
  for(const item of group.items){
    item.section=key
    entries.set(item.id,item)
  }
}
export const referenceEntry=hash=>entries.get(hash)
let locationFilters
export function sectionLinks(){
  locationFilters=Array.from($('#filter').options)
  const icons={places:'map-pin',people:'users',animals:'paw-print',regions:'compass'}
  for(const [key,title] of Object.entries({places:'Places',people:'People',animals:'Animals',regions:'Regions'})){
    const a=document.createElement('a')
    a.href='#'+key
    a.textContent=t(title)
    const icon=document.createElement('i')
    icon.dataset.lucide=icons[key]
    a.prepend(icon)
    a.dataset.section=key
    $('#sections').append(a)
  }
  createIcons({icons:{MapPin,Users,PawPrint,Compass}})
}
export function selectSection(key){
  const isPlace=key==='places'
  for(const a of $('#sections').children){
    if(a.dataset.section===key)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
  $('.filters h2 span').textContent=t(isPlace?'Locations':groups[key].title)
  $('.filters h2 svg').replaceWith($('#sections [aria-current] svg').cloneNode(true))
  $('nav').ariaLabel=t(isPlace?'Locations':groups[key].title)
  $('#query').value=''
  $('#query').placeholder=t(isPlace?'Islands or characters':groups[key].title)
  $('#query').ariaLabel=t(isPlace?'Search locations, characters and subjects':groups[key].title)
  const filter=$('#filter')
  filter.hidden=key==='regions'
  filter.ariaLabel=t(isPlace?'Filter locations':groups[key].title)
  if(isPlace)filter.replaceChildren(...locationFilters)
  else if(key==='animals')filter.replaceChildren(new Option(t('Animals'),''),new Option(t('Sea life'),'sea'),new Option(t('Sea Kings'),'kings'),new Option(t('Named animals'),'named'))
  else filter.replaceChildren(new Option(t('All locations'),''),...regions.map(r=>new Option(r.label,r.name)))
  filter.value=''
}

export function listEntries(entry){
  const group=groups[entry.section],q=$('#query').value, term=normalize(q),filter=$('#filter').value
  const person=characterFor(q)
  const links=[]
  for(const item of group.items){
    if(filter){
      if(entry.section==='people'&&![...item.appearances,...item.related].some(p=>p.region===filter))continue
      if(filter==='sea'&&!item.model||filter==='named'&&!item.animal||filter==='kings'&&!item.seaKing)continue
    }
    const names=[item.name,item.label,item.waters,item.region,item.waters&&t(item.waters),item.region&&t(item.region)]
    if(item.seaKing)names.push('Sea Kings',t('Sea Kings'))
    if(term&&item.name!==person&&!names.some(name=>name&&normalize(name).includes(term)))continue
    const a=document.createElement('a')
    a.href='#'+item.id
    a.textContent=item.label
    if(item===entry)a.setAttribute('aria-current','page')
    if(item.model){
      const badge=document.createElement('small')
      badge.textContent=t('Sea life')
      a.append(badge)
    }
    if(item.name===person)links.unshift(a)
    else links.push(a)
  }
  $('#count').textContent=links.length?links.length+' / '+group.items.length:t('No results')
  $('nav').replaceChildren(...links)
}

function groupLinks(heading,items,label,detail){
  if(!items.length)return
  const block=document.createElement('section')
  const h=document.createElement('h2')
  h.textContent=t(heading)+' · '+items.length
  block.append(h)
  for(const item of items){
    const link=document.createElement('a')
    link.href='#'+item.id
    link.textContent=label(item)
    const note=document.createElement('small')
    note.textContent=detail(item)
    link.append(note)
    block.append(link)
  }
  $('#connections').append(block)
}
const storyTitle=p=>placeCopy(p).title??lore[p.name].title
export function describe(entry){
  const group=groups[entry.section]
  $('h1').textContent=entry.label
  $('#region').textContent=t(group.title)+(entry.model?'   /   '+t(entry.waters):'')
  const destination=entry.appearances?.[0]??entry.related?.[0]??entry.locations?.[0]
  if(entry.model){
    const habitat=regions.find(r=>r.name===entry.region)
    groupLinks('Regions',[habitat],r=>r.label,()=>t(entry.waters))
    groupLinks('Places',[places[entry.place]],placeName,()=>t('Chapter {number}',{number:entry.chapter}))
    return '/?animal='+entry.model
  }
  if(entry.locations){
    groupLinks('Places',entry.locations,placeName,storyTitle)
    groupLinks('Sea life',wildlife.filter(a=>a.region===entry.name),a=>a.label,a=>t(a.waters))
    const local=namedAnimals.filter(a=>a.appearances.some(p=>p.region===entry.name))
    groupLinks('Named animals',local,a=>a.label,a=>placeName(a.appearances.find(p=>p.region===entry.name)))
  }else{
    groupLinks('Key appearances',entry.appearances,placeName,storyTitle)
    groupLinks('Related places',entry.related,placeName,storyTitle)
  }
  return '/?place='+destination.id
}
