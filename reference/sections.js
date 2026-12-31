import {thumbnail} from '../src/viewer/thumbnail.js'
import {shipNotes} from '../src/catalog/ship-notes.js'
import {topics,connections,deckFor,citations,islandNotes} from '../src/catalog/wiki.js'
import {shipsAt} from '../src/catalog/island-ships.js'
import {cascade} from '../src/ui/motion.js'
import {createIcons,MapPin,Users,PawPrint,Compass,Apple,Swords,Ship,Flag,Sparkles,Zap,Shirt,Clapperboard} from 'lucide'
import {groups as originalGroups,memberships,cast,namedAnimals,regions,wildlife} from './catalog.js'
import {places} from '../src/data/places.js'
import {categories,subgroups,groupOptions} from '../src/ui/character-groups.js'
import {lore} from '../src/data/lore.js'
import {characterFor,normalize} from '../src/data/lore-search.js'
import {placeCopy,placeName,t} from '../src/i18n/index.js'

const groups={...originalGroups,...topics}
const $=selector=>document.querySelector(selector)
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
  const icons={places:'map-pin',people:'users',animals:'paw-print',regions:'compass',ships:'ship',fruits:'apple',swords:'swords',groups:'flag',forms:'sparkles',techniques:'zap',outfits:'shirt',scenes:'clapperboard'}
  for(const key of Object.keys(icons)){
    const title=key==='places'?'Places':groups[key].title
    const a=document.createElement('a')
    a.href='#'+key
    a.textContent=t(title)
    const icon=document.createElement('i')
    icon.dataset.lucide=icons[key]
    a.prepend(icon)
    a.dataset.section=key
    $('#sections').append(a)
  }
  createIcons({icons:{MapPin,Users,PawPrint,Compass,Apple,Swords,Ship,Flag,Sparkles,Zap,Shirt,Clapperboard}})
}
export function selectSection(key){
  const isPlace=key==='places'
  for(const a of $('#sections').children){
    if(a.dataset.section===key)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
  $('#sections [aria-current]').scrollIntoView({block:'nearest',inline:'nearest'})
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
  filter.hidden=!topics[key]&&!['places','people','animals'].includes(key)
  filter.ariaLabel=t(isPlace?'Filter locations':key==='people'?'All locations':groups[key].title)
  if(isPlace)filter.replaceChildren(...locationFilters)
  else if(key==='groups'){
    filter.replaceChildren(new Option(t('All categories'),''),...categories.map(([name])=>new Option(t(name),name)))
  }else if(topics[key]){
    const owners=[...new Set(topics[key].items.map(e=>e.owner))].sort((a,b)=>a.label.localeCompare(b.label))
    filter.replaceChildren(new Option(t('Characters'),''),...owners.map(p=>new Option(p.label,p.id)))
  }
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
      if(item.owner&&item.owner.id!==filter)continue
      if(item.members&&item.category!==filter)continue
      if(entry.section==='people'&&![...item.appearances,...item.related].some(p=>p.region===filter))continue
      if(filter==='sea'&&!item.model||filter==='named'&&!item.animal||filter==='kings'&&!item.seaKing)continue
    }
    const names=[...item.keywords??[],item.name,item.label,item.waters,item.region,item.waters&&t(item.waters),item.region&&t(item.region)]
    if(item.history)names.push(item.study,...item.history.map(h=>h.owner),item.alias)
    if(deckFor(item))names.push(item.alias,...deckFor(item))
    if(term&&affiliations){
      for(const {label,category} of affiliations)names.push(label,t(label),category,t(category))
    }
    if(item.seaKing)names.push('Sea Kings',t('Sea Kings'))
    if(term&&item.name!==person&&!(person&&item.owner?.name===person)&&!names.some(name=>name&&normalize(name).includes(term)))continue
    const a=document.createElement('a')
    a.href='#'+item.id
    a.textContent=item.label
    if(item===entry)a.setAttribute('aria-current','page')
    if(item.owner){
      a.className='variant'
      const owner=document.createElement('small')
      owner.textContent=item.owner.label
      a.append(owner)
    }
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
  cascade($('nav'))
}

function groupLinks(heading,items,label,detail){
  if(!items.length)return
  const block=document.createElement('section')
  const h=document.createElement('h2')
  h.textContent=t(heading)+' · '+items.length
  block.append(h)
  for(const item of items){
    const link=document.createElement(item.id==null?'div':'a')
    if(item.id!=null)link.href='#'+item.id
    link.textContent=label(item)
    const note=document.createElement('small')
    note.textContent=detail(item)
    if(item.character&&item.id){
      const tile=thumbnail({key:item.id})
      if(tile.childElementCount)link.prepend(tile)
    }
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
  if(entry.study)$('#region').textContent+=' / '+t(entry.study)
  if(entry.members){
    $('#region').textContent+=' / '+t(entry.category)
    groupLinks('People',entry.members,p=>p.label,p=>p.appearances[0]?placeName(p.appearances[0]):'')
    groupLinks('Key appearances',entry.appearances,placeName,p=>entry.members.filter(m=>m.appearances.includes(p)).length+' · '+storyTitle(p))
    return '/?place='+entry.appearances[0].id
  }
  if(entry.owner){
    const {owner,stop,parent}=entry
    $('#region').textContent+=' / '+owner.label
    groupLinks('People',[owner],p=>p.label,()=>t('All appearances'))
    if(stop)groupLinks('Story appearances',[stop],placeName,storyTitle)
    const related=[...topics.forms.items,...topics.outfits.items,...topics.techniques.items,...topics.scenes.items]
      .filter(e=>e.owner===owner&&e!==entry&&(e.form===parent||e.parent===entry.form))
    groupLinks('Related',related,e=>e.label,e=>t(groups[e.section].title))
    if(!stop)groupLinks('Key appearances',owner.appearances,placeName,storyTitle)
    return '/?place='+(stop??owner.appearances[0]??owner.related[0]).id
  }
  if(entry.history){
    for(const [label,past] of [['Current holders',false],['Past holders',true]]){
      const rows=entry.history.filter(h=>(h.end!==Infinity)===past)
      groupLinks(label,rows.map(h=>({...h,id:cast.get(h.owner)?.id})),
        h=>cast.get(h.owner)?.label??h.owner,h=>h.start?placeName(places[h.start]):'')
    }
    const person=entry.history.map(h=>cast.get(h.owner)).find(Boolean)
    return '/?place='+(person?.appearances[0]?.id??0)
  }
  if(deckFor(entry)){
    groupLinks('Deck crew',deckFor(entry).map(name=>cast.get(name)).filter(Boolean),p=>p.label,()=>entry.name)
  }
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
    groupLinks(entry.study||entry.key==='oro-jackson'?'Related places':'Key appearances',entry.appearances,placeName,storyTitle)
    groupLinks('Related places',entry.related,placeName,storyTitle)
  }
  if(entry.character)for(const [title,rows] of connections(entry)){
    groupLinks(title,rows,e=>e.label,e=>e.stop?placeName(e.stop):t(e.category??''))
  }
  return '/?place='+destination.id
}

export function fieldNotes(entry,visit){
  const box=$('#field-notes')
  box.replaceChildren()
  const subject=entry.owner??entry
  const note=entry.note??islandNotes[entry.id]??shipNotes[entry.key]
  if(note){
    const text=document.createElement('p')
    const heading=document.createElement('strong')
    heading.textContent=t('Model notes')
    text.append(heading,note)
    box.append(text)
  }
  if(entry.stop&&!note){
    const link=document.createElement('a')
    link.href='#'+entry.stop.id
    link.textContent=placeName(entry.stop)+' ↗'
    const text=document.createElement('p')
    text.append(link,' · ',placeCopy(entry.stop).story??entry.stop.story)
    box.append(text)
  }
  const links=citations(subject)
  if(links.size){
    const row=document.createElement('div')
    const heading=document.createElement('strong')
    heading.textContent=t('Sources')
    row.append(heading)
    for(const [url,name] of links){
      const a=document.createElement('a')
      a.href=url
      a.target='_blank'
      a.rel='noopener noreferrer'
      a.textContent=name+' · '+new URL(url).hostname+' ↗'
      row.append(a)
    }
    box.append(row)
  }
  if(entry.character){
    const blocks=[...$('#connections').children]
    if(blocks.length>2){
      const index=document.createElement('div')
      index.className='article-index'
      for(const block of blocks){
        const button=document.createElement('button')
        button.textContent=block.firstChild.textContent
        button.onclick=()=>{
          block.firstChild.tabIndex=-1
          block.firstChild.focus({preventScroll:true})
          block.scrollIntoView({block:'start'})
        }
        index.append(button)
      }
      box.append(index)
    }
  }
  if(visit){
    const region=regions.find(r=>r.name===visit.region)
    groupLinks('Regions',[region],r=>r.label,()=>placeName(visit))
    groupLinks('Ships',shipsAt(visit.id).map(e=>({...e,id:e.ship.id})),e=>e.ship.name,e=>t(e.note??''))
    for(const topic of [topics.outfits,topics.scenes,topics.forms,topics.techniques]){
      groupLinks(topic.title,topic.items.filter(e=>e.stop===visit),e=>e.label,e=>e.owner.label)
    }
    $('.lore').after($('#connections'))
  }
}
