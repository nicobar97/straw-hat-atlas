import {sectionLinks,selectSection,referenceEntry,listEntries,describe} from './sections.js'
import './sections.css'
import {createIcons,BookOpen,Map as MapIcon,MapPin,Languages,Search,Waves} from 'lucide'
import {places,modelId} from '../src/data/places.js'
import {matchPlace,normalize,characterFor,relatedOnly} from '../src/data/lore-search.js'
import {showLore} from '../src/ui/lore.js'
import {count,loadContent,localizedHref,localizePage,placeName,t} from '../src/i18n/index.js'

const $ = selector => document.querySelector(selector)
const [studies]=await Promise.all([
  import.meta.env.DEV ? import('./studies.js') : null,
  loadContent()
])
localizePage()
$('.pages [aria-current]').href=localizedHref('/reference/')
createIcons({icons:{BookOpen,Map:MapIcon,MapPin,Languages,Search,Waves}})
const sites = places.filter(p=>p.id===modelId(p.id)).map(p=>({
  ...p, refs:studies?.images.filter(img=>img.id===p.id)??[],
  visits:places.filter(stop=>modelId(stop.id)===p.id)
}))
const gap = p=>p.refs.every(r=>r.kind==='context')
let site,section
// Keep the article readable while the public island viewer loads.
let preview
async function showMiniature(place){
  const mount=document.createElement('div')
  mount.className='miniature'
  $('.lore .account').after(mount)
  if(!preview){
    const canvas=document.createElement('canvas')
    if(!canvas.getContext('webgl2',{alpha:true,antialias:true})){
      mount.remove()
      return
    }
    const {inspector}=await import('../src/ui/viewer.js')
    if(!mount.isConnected||site!==place)return
    preview=inspector(canvas)
  }
  preview.mount(mount,place)
}

function atlasLinks(path){
  const destination=localizedHref(path)
  for(const link of document.querySelectorAll('.brand,#open,#atlas-link'))link.href=destination
}

if(studies){
  $('#studies').hidden=$('#study-rights').hidden=false
  $('#filter').add(new Option(t('Needs a location image'),'gaps'))
}
for(const region of new Set(sites.map(p=>p.region))) $('#filter').add(new Option(t(region),region))

sectionLinks()
$('#sections').onclick=e=>{
  const link=e.target.closest('a')
  if(link&&link.hash===location.hash)render()
}
function list(){
  if(site.section)return listEntries(site)
  const q = $('#query').value.trim(), filter = $('#filter').value
  const person=characterFor(q), links=[], term=normalize(q)
  let images=0
  for(const p of sites){
    if(filter && !(filter==='gaps'?gap(p):p.region===filter))continue
    // Link straight to a return visit when it matches better than the first.
    const matches=p.visits.map(stop=>({stop,score:matchPlace(stop,q)})).sort((a,b)=>b.score-a.score)
    const {stop,score}=matches[0]
    if(!score && (person || !p.refs.some(r=>[r.name,r.originalName].some(name=>name&&normalize(name).includes(term)))))continue
    const a=document.createElement('a')
    a.href='#'+stop.id
    a.textContent=placeName(p)
    if(site.id===p.id) a.setAttribute('aria-current','page')
    if(relatedOnly(stop,person)){
      const note=document.createElement('small')
      note.textContent=t('Related')
      a.append(note)
    }else if(studies){
      const badge=document.createElement('small')
      badge.textContent=gap(p)?t('Gap'):p.refs.length
      if(gap(p)) badge.className='gap'
      a.append(badge)
    }
    images+=p.refs.length
    links.push({score,a})
  }
  $('#count').textContent=count(links.length,'{n} location','{n} locations')+(studies?' · '+count(images,'{n} image','{n} images'):'')
  $('nav').replaceChildren(...links.sort((a,b)=>b.score-a.score).map(link=>link.a))
}

function search(name){
  $('#filter').value=''
  $('#query').value=name
  list()
  window.scrollTo(0,0)
  $('#query').focus({preventScroll:true})
  $('#query').select()
  $('nav').scrollTo(0,0)
}

function render(){
  const entry=referenceEntry(location.hash.slice(1))
  const key=entry?.section??'places'
  if(section!==key||location.hash==='#'+key){
    selectSection(key)
    section=key
    $('nav').scrollTo(0,0)
  }
  $('dialog').close()
  $('#connections').replaceChildren()
  $('#studies').after($('#connections'))
  $('.lore').hidden=!!entry
  $('#visits').replaceChildren()
  $('#memberships').replaceChildren()
  if(entry){
    preview?.detach()
    site=entry
    atlasLinks(describe(entry))
    const modeled=!!(entry.model||entry.character)
    $('#studies').hidden=!modeled
    if(modeled){
      if(studies)studies.show(entry)
      else import('./studies.js').then(module=>{if(site===entry)module.show(entry)})
    }
  }else renderPlace()
  document.title=[$('h1').textContent,t('References'),'Straw Hat Atlas'].join(' · ')
  list()
  $('nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})
  window.scrollTo(0,0)
}
function renderPlace(){
  $('#studies').hidden=!studies
  const visit=places[Number(location.hash.slice(1))]??places[0]
  site=sites.find(p=>p.id===modelId(visit.id))
  $('h1').textContent=placeName(site)
  $('#region').textContent=t(site.region)
  atlasLinks('/?place='+visit.id)
  $('#visits').replaceChildren(...(site.visits.length===1?[]:site.visits.map((p,i)=>{
    const a=document.createElement('a')
    a.href='#'+p.id
    a.textContent=t(i?'Return':'First visit')+' · '+t('Stop {number}',{number:p.id+1})
    if(p===visit)a.setAttribute('aria-current','page')
    return a
  })))
  showLore($('.lore'),visit,search)
  if(studies)studies.show(site)
  else showMiniature(site)
}
document.addEventListener('keydown',event=>{
  if(event.key!=='/'||event.target.matches('input,select')||$('dialog[open]')||event.ctrlKey||event.metaKey||event.altKey)return
  event.preventDefault()
  window.scrollTo(0,0)
  $('#query').focus()
  $('#query').select()
})
$('#query').oninput=list
$('#query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('nav a')?.click()}
$('#filter').onchange=list
$('#people-filters').onchange=()=>{
  list()
  $('nav').scrollTo(0,0)
  if(!$('nav [aria-current]'))$('nav a')?.click()
}
window.addEventListener('hashchange',render)
render()
