import {createIcons,MapPin,Users,PawPrint,Compass} from 'lucide'
import {places,modelId} from '../src/data/places.js'
import {categories,subgroups,groupOptions} from '../src/ui/character-groups.js'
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
const memberships=new Map(people.map(person=>[person.name,[]]))
for(const group of subgroups.values()){
  for(const name of group.names)memberships.get(name).push(group)
}

function showMemberships(entry){
  for(const {category,label} of memberships.get(entry.name)){
    const button=document.createElement('button')
    button.textContent=t(label)
    button.dataset.group=label
    button.title=t(category)+' / '+t(label)
    button.onclick=()=>{
      const active=$('#subgroup').value===label
      $('#category').value=active?'':category
      groupOptions($('#subgroup'),$('#category').value,active?'':label)
      $('#filter').value=''
      $('#query').value=''
      listEntries(entry)
      $('nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})
    }
    $('#memberships').append(button)
  }
}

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
  const category=$('#category')
  category.add(new Option(t('All categories'),''))
  for(const [key] of categories)category.add(new Option(t(key),key))
  category.onchange=()=>groupOptions($('#subgroup'),category.value)
  $('#subgroup').onchange=event=>{
    if(event.target.value){
      const label=event.target.value
      category.value=subgroups.get(label).category
      groupOptions($('#subgroup'),category.value,label)
    }
  }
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
  $('#people-filters').hidden=key!=='people'
  if(key==='people'){
    $('#category').value=''
    groupOptions($('#subgroup'),'')
  }
  filter.hidden=key==='regions'
  filter.ariaLabel=t(isPlace?'Filter locations':key==='people'?'All locations':groups[key].title)
  if(isPlace)filter.replaceChildren(...locationFilters)
  else if(key==='animals')filter.replaceChildren(new Option(t('Animals'),''),new Option(t('Sea life'),'sea'),new Option(t('Sea Kings'),'kings'),new Option(t('Named animals'),'named'))
  else filter.replaceChildren(new Option(t('All locations'),''),...regions.map(r=>new Option(r.label,r.name)))
  filter.value=''
}

export function listEntries(entry){
  const group=groups[entry.section],q=$('#query').value, term=normalize(q),filter=$('#filter').value
  const person=characterFor(q)
  const links=[]
  const category=$('#category').value
  const subgroup=subgroups.get($('#subgroup').value)
  for(const button of $('#memberships').children){
    button.setAttribute('aria-pressed',String(button.dataset.group===subgroup?.label))
  }
  const inGroup=entry.section==='people'&&subgroup
  const items=inGroup?subgroup.names.map(name=>cast.get(name)):group.items
  for(const item of items){
    const affiliations=entry.section==='people'?memberships.get(item.name):null
    if(affiliations&&category&&!affiliations.some(g=>g.category===category))continue
    if(filter){
      if(entry.section==='people'&&![...item.appearances,...item.related].some(p=>p.region===filter))continue
      if(filter==='sea'&&!item.model||filter==='named'&&!item.animal||filter==='kings'&&!item.seaKing)continue
    }
    const names=[item.name,item.label,item.waters,item.region,item.waters&&t(item.waters),item.region&&t(item.region)]
    if(term&&affiliations){
      for(const {label,category} of affiliations)names.push(label,t(label),category,t(category))
    }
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
  if(entry.section==='people')showMemberships(entry)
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
