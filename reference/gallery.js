import {reveal} from '../src/ui/motion.js'
import {creatorLinks} from '../src/ui/creator.js'
import {renderCharacterStats} from '../src/ui/character-stats.js'
import {sectionLinks,selectSection,referenceEntry,listEntries,describe,fieldNotes} from './sections.js'
import './sections.css'
import {createIcons,BookOpen,Box,Map as MapIcon,MapPin,Languages,Search,Waves} from 'lucide'
import {places,modelId} from '../src/data/places.js'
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
  let site,section
  const entries=$('#entries')
  function atlasLinks(path){
    const destination=localizedHref(path)
    for(const link of document.querySelectorAll('.brand,#open,#atlas-link'))link.href=destination
  }

  if(studies){
    $('#studies').hidden=$('#study-rights').hidden=false
    $('#filter').add(new Option(t('Needs a location image'),'gaps'))
  }
  for(const region of new Set(sites.map(p=>p.region))) $('#filter').add(new Option(t(region),region))

  connectFullList()
  sectionLinks()
  $('#sections').onclick=e=>{
    const link=e.target.closest('a')
    if(link&&link.hash===location.hash)render()
  }
  function list(){
    if(site.section)return listEntries(site)
    listLocations(site,sites,studies)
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
      site=entry
      atlasLinks(describe(entry))
      const modeled=!!(entry.owner||entry.kind||entry.model||entry.character||entry.section==='ships')
      $('#studies').hidden=!modeled
      if(modeled){
        if(studies)studies.show(entry)
        else import('./studies.js').then(module=>{if(entries.isConnected&&site===entry)module.show(entry)})
      }
    }else renderPlace(visit)
    fieldNotes(site,entry?null:visit)
    reveal($('main > .heading'))
    reveal(entry?$('#connections'):$('.lore'),45)
    document.title=[$('h1').textContent,t('References'),'Straw Hat Atlas'].join(' · ')
    list()
    $('nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})
    window.scrollTo(0,0)
  }
  function renderPlace(visit){
    $('#studies').hidden=!studies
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
  $('#query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('nav a')?.click()}
  $('#filter').onchange=list
  $('#people-filters').onchange=()=>{
    list()
    $('nav').scrollTo(0,0)
    if(!$('nav [aria-current]'))$('nav a')?.click()
  }
  window.addEventListener('hashchange',event=>{
    if(entries.isConnected&&location.pathname==='/reference/')render(event)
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
