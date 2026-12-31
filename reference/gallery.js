import * as mobile from '../src/features/mobile/preview.js'
import {captureLayout,cascade,reveal} from '../src/ui/motion.js'
import {creatorLinks} from '../src/ui/creator.js'
import {renderCharacterStats} from '../src/ui/character-stats.js'
import {globalSearch,sectionLinks,selectSection,referenceEntry,listEntries,describe,fieldNotes} from './sections.js'
import './sections.css'
import {createIcons,BookOpen,Box,Map as MapIcon,MapPin,Languages,Search,Waves} from 'lucide'
import {models} from '../src/catalog/models.js'
import {crewAt} from '../src/data/crew.js'
import {mountReader} from '../src/features/references/reader.js'
import {lookFor} from '../src/data/wardrobe.js'
import {moveFor} from '../src/data/shapes.js'
import {places,journey,modelId} from '../src/data/places.js'
import {listLocations,connectFullList} from '../src/features/references/locations.js'
import {referenceRoute} from '../src/features/references/route.js'
import {showMiniature,stopMiniature} from '../src/features/references/miniature.js'
import {showLore} from '../src/ui/lore.js'
import {loadContent,localizedHref,localizePage,placeName,t} from '../src/i18n/index.js'

const $ = selector => document.querySelector(selector)
const [studies]=await Promise.all([
  import.meta.env.DEV ? import('./studies.js') : null,
  loadContent()
])


export function mount(){
  let site,section
  localizePage(()=>{
    const url=new URL(location.href)
    const form=$('#studies:not([hidden]) .stage > canvas')?.dataset.form
    if(form&&form!=='base'&&!site?.owner)url.searchParams.set('form',form)
    else url.searchParams.delete('form')
    return url
  })
  $('.pages [aria-current]').href=localizedHref('/reference/')
  $('#models-link').href=localizedHref('/models/')
  createIcons({icons:{BookOpen,Box,Map:MapIcon,MapPin,Languages,Search,Waves}})
  const sites = places.filter(p=>p.id===modelId(p.id)).map(p=>({
    ...p, refs:studies?.images.filter(img=>img.id===p.id)??[],
    visits:places.filter(stop=>modelId(stop.id)===p.id)
  }))
  const through=new URLSearchParams(location.search).get('through')
  if(through!==null)return mountReader(through)
  const entries=$('#entries')
  function atlasLinks(path){
    const destination=localizedHref(path)
    for(const link of document.querySelectorAll('.brand,#open,#atlas-link'))link.href=destination
    const id=new URL(path,location.href).searchParams.get('place')
    $('#open').textContent=t('Open atlas ↗')+(id!==null?' · '+placeName(places[id]):'')
  }
  let fallback
  function mapForForm(form){
    if(!site.character||site.owner)return
    const move=moveFor(site.name,form)
    const url=new URL(location.href)
    const request=url.searchParams.get('visit')
    const explicit=journey.find(p=>String(p.id)===request&&crewAt(p.id).some(m=>m.name===site.name))
    if(!explicit)url.searchParams.delete('visit')
    if(form&&!models.some(m=>m.id===site.id&&m.form===form)){
      form=null
      url.searchParams.delete('form')
    }
    if(location.href!==url.href)history.replaceState(history.state,'',url)
    const id=explicit?.id??move?.stop??lookFor(site.name,move?.base??form)?.stop
    atlasLinks(id==null?fallback:'/?place='+id)
    if(id==null&&form&&form!=='base')$('#open').textContent+=' · '+t('Related places')
  }
  $('#studies').addEventListener('atlas-form',e=>mapForForm(e.detail))
  const fields={q:$('#query'),filter:$('#filter'),category:$('#category'),group:$('#subgroup')}
  function restore(){
    const params=new URLSearchParams(location.search)
    for(const [name,input] of Object.entries(fields)){
      if(input.hidden||input.closest('[hidden]'))continue
      input.value=params.get(name)??''
      if(input.selectedIndex===-1)input.value=''
      if(name==='category')input.onchange()
    }
  }
  function save(){
    const url=new URL(location.href)
    for(const [name,input] of Object.entries(fields)){
      if(input.value&&!input.closest('[hidden]'))url.searchParams.set(name,input.value)
      else url.searchParams.delete(name)
    }
    if(location.href!==url.href)history.replaceState(history.state,'',url)
  }

  if(studies){
    $('#studies').hidden=$('#study-rights').hidden=false
    $('#filter').add(new Option(t('Needs a location image'),'gaps'))
  }
  for(const region of new Set(sites.map(p=>p.region))) $('#filter').add(new Option(t(region),region))

  mobile.mobileReference()
  connectFullList()
  sectionLinks()
  const browse=$('#browse')
  function toggle(open){
    if(browse.getAttribute('aria-expanded')===String(open))return
    const settle=captureLayout([$('.filters'),$('#people-filters'),$('.list-summary'),entries,$('main > .heading')])
    browse.setAttribute('aria-expanded',String(open))
    settle()
  }
  browse.onclick=()=>toggle(browse.getAttribute('aria-expanded')!=='true')
  $('#sections').onkeydown=e=>{
    if(e.key==='Escape'){toggle(false);browse.focus()}
  }
  $('#sections').onclick=e=>{
    toggle(false)
    const link=e.target.closest('a')
    if(link&&link.hash===location.hash)render()
  }
  const matches=globalSearch(sites,clearDirectory)
  function list(){
    if(site.section)listEntries(site)
    else listLocations(site,sites,studies)
    matches($('#query').value)
    reveal($('#count'))
    cascade($('#other-results'),4)
    save()
  }

  $('#reset-directory').onclick=clearDirectory
  function clearDirectory(){
    selectSection(section)
    list()
    $('#query').focus()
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

  function render(event){
    const {hash,visit}=referenceRoute(event)
    stopMiniature()
    const entry=referenceEntry(hash)
    renderCharacterStats($('.heading .character-stats'),entry?.stats)
    const key=entry?.section??'places'
    const previous=section
    if(section!==key||location.hash==='#'+key){
      selectSection(key)
      section=key
      $('nav').scrollTo(0,0)
    }
    if(!previous||history.state?.wiki||!event)restore()
    else if(previous!==key&&$('#other-results a[href="#'+entry?.id+'"]'))$('#query').value=new URLSearchParams(location.search).get('q')??''
    $('dialog').close()
    $('#connections').replaceChildren()
    $('#studies').after($('#connections'))
    $('.lore').hidden=!!entry
    $('#visits').replaceChildren()
    $('#memberships').replaceChildren()
    if(entry){
      site=entry
      fallback=describe(entry)
      atlasLinks(fallback)
      mapForForm(new URLSearchParams(location.search).get('form'))
      const modeled=!entry.textOnly&&!!(entry.owner||entry.kind||entry.model||entry.character||entry.section==='ships')
      $('#studies').hidden=!modeled
      if(modeled){
        if(studies)studies.show(entry)
        else import('./studies.js').then(module=>{if(entries.isConnected&&site===entry)module.show(entry)})
      }
    }else renderPlace(visit)
    fieldNotes(site,entry?null:visit)
    if(!entry)$('#reading-mode').after($('.lore'))
    else $('#studies').after($('.lore'))
    const mode=$('#reading-mode')
    mode.replaceChildren()
    const mapStop=new URL($('#open').href).searchParams.get('place')
    const stop=entry?entry.stop??places[mapStop]??entry.appearances?.[0]:visit
    if(stop&&!stop.extra){
      const link=document.createElement('a')
      link.href=localizedHref('/reference/?through='+stop.id+'#'+stop.id)
      link.textContent=t('Through this stop')+' · '+placeName(stop)
      mode.append(link)
    }
    if(!entry&&!visit.extra){
      const row=document.createElement('div')
      row.className='visit-links'
      for(const p of [journey[visit.id-1],journey[visit.id+1]].filter(Boolean)){
        const link=document.createElement('a')
        link.href='#'+p.id
        link.textContent=(p.id<visit.id?'← ':'')+placeName(p)+(p.id>visit.id?' →':'')
        row.append(link)
      }
      $('.account').append(row)
    }
    if(key!==previous)reveal($('.filters'))
    reveal($('main > .heading'))
    reveal(entry?$('#connections'):$('.lore'),45)
    document.title=[$('h1').textContent,t('References'),'Straw Hat Atlas'].join(' · ')
    list()
    $('nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})
    const saved=history.state?.wiki
    window.scrollTo(0,saved?.top??0)
    if(saved){
      entries.scrollTop=saved.y
      entries.scrollLeft=saved.x
    }
  }
  document.addEventListener('click',e=>{
    if(!entries.isConnected||!e.target.closest('a[href]'))return
    const wiki={top:scrollY,y:entries.scrollTop,x:entries.scrollLeft}
    history.replaceState({...history.state,wiki},'',location.href)
  },true)
  function renderPlace(visit){
    $('#studies').hidden=!studies
    site=sites.find(p=>p.id===modelId(visit.id))
    $('h1').textContent=placeName(visit)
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
    if(studies)studies.show({...site,visit})
    else showMiniature(visit)
  }
  document.addEventListener('keydown',event=>{
    if(!entries.isConnected)return
    if(event.key!=='/'||event.target.matches('input,select')||$('dialog[open]')||event.ctrlKey||event.metaKey||event.altKey)return
    event.preventDefault()
    window.scrollTo(0,0)
    $('#query').focus()
    $('#query').select()
  })
  $('#query').oninput=list
  $('#query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)($('#other-results [data-exact]')??$('nav a')??$('#other-results a'))?.click()}
  $('#filter').onchange=list
  $('#memberships').addEventListener('filter-change',list)
  $('#people-filters').onchange=()=>{
    list()
    $('nav').scrollTo(0,0)
    if(!$('nav [aria-current]'))$('nav a')?.click()
  }
  // A filter edit changes the query string with replaceState. History
  // traversal across those URLs can fire popstate without a hashchange.
  let restored
  window.addEventListener('popstate',event=>{
    restored=undefined
    if(!entries.isConnected||location.pathname!=='/reference/'||!event.state?.wiki)return
    render()
    restored=location.href
  })
  window.addEventListener('hashchange',event=>{
    if(entries.isConnected&&location.pathname==='/reference/'&&restored!==location.href)render(event)
    restored=undefined
  })
  render()

  document.querySelector('footer').insertAdjacentHTML('afterbegin', creatorLinks)

  return {
    leave(){if(!studies)stopMiniature()},
    resume(changed){
      if(changed)return render()
      if(studies)return
      if(!site.section)showMiniature(referenceRoute().visit)
      else if(!$('#studies').hidden&&!$('.stage canvas').dataset.model)render()
    }
  }
}
