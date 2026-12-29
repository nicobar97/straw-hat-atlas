import {cascade,dismiss,enableDismiss,reveal} from './motion.js'
import {islandCast} from '../data/island-cast.js'
import {places} from '../data/places.js'
import {cast} from '../catalog/index.js'
import {formPicker} from './form-picker.js'
import {characterFor,normalize} from '../data/lore-search.js'
import {characterName,placeName,t} from '../i18n/index.js'
import {groupOptions,subgroups} from './character-groups.js'
import {designs} from '../scene/characters/designs.js'
import {createCharacterStage} from './character-stage.js'
import {renderCharacterStats} from './character-stats.js'
import './character-viewer.css'

const allCharacters=Object.keys(designs)

export function openCharacter(initial,search,place,initialForm){
  if(document.querySelector('.figure-viewer[open]'))return
  let roster=allCharacters
  const dialog=document.createElement('dialog')
  dialog.className='figure-viewer'
  dialog.setAttribute('aria-labelledby','figure-title')
  dialog.innerHTML=`
    <div class="figure-bar">
      <div class="figure-search">
        <input type="search" autocomplete="off" placeholder="${t('Search characters')}" aria-label="${t('Search characters')}">
        <div class="figure-results" hidden></div>
      </div>
      <select class="figure-groups" aria-label="${t('Character groups')}"></select>
      <span class="figure-number"></span>
      <button class="figure-close" aria-label="${t('Close')}" autofocus>×</button>
    </div>
    <div class="figure-stage">
      <canvas tabindex="0"></canvas>
      <div class="figure-error" hidden>${t('Enable WebGL to explore this model.')}</div>
      <div class="figure-tools">
        <button data-angle="front">${t('Front')}</button>
        <button data-angle="back">${t('Back')}</button>
        <button data-zoom="0.8" aria-label="${t('Zoom out')}">−</button>
        <button data-zoom="1.25" aria-label="${t('Zoom in')}">+</button>
      </div>
    </div>
    <div class="figure-fields"><div class="appearance-fields"></div></div>
    <div class="figure-info">
      <button class="figure-prev" aria-label="${t('Previous character')}">‹</button>
      <div aria-live="polite">
        <div id="figure-title"></div>
        <select class="figure-visit" aria-label="${t('Key appearances')}"></select>
        <dl class="character-stats"></dl>
        <button class="figure-places"></button>
      </div>
      <button class="figure-next" aria-label="${t('Next character')}">›</button>
    </div>`
  document.body.append(dialog)
  enableDismiss(dialog)
  dialog.showModal()
  const $=selector=>dialog.querySelector(selector)
  const input=$('input'), results=$('.figure-results'), canvas=$('canvas')
  const stage=createCharacterStage(canvas)
  function available(ok){
    $('.figure-error').hidden=ok
    $('.figure-tools').hidden=!ok
  }
  available(!!stage)
  canvas.addEventListener('webglcontextlost',()=>available(false))
  canvas.addEventListener('webglcontextrestored',()=>available(true))
  canvas.title=t('Drag to rotate · Scroll or pinch to zoom')
  let index
  const visits=$('.figure-visit')
  function select(name){
    results.hidden=true
    input.value=''
    index=roster.indexOf(name)
    const display=characterName(name)
    $('#figure-title').textContent=display
    reveal($('.figure-info'))
    $('.figure-places').textContent=t('Find locations for {name}',{name:display})+' ↗'
    $('.figure-number').textContent=String(index+1).padStart(3,'0')+' / '+roster.length
    canvas.setAttribute('aria-label',t('{name} 3D model',{name:display}))
    const {appearances:stops,stats}=cast.get(name)
    visits.replaceChildren(new Option(t('All appearances'),''),...stops.map(p=>new Option(placeName(p),p.id)))
    visits.hidden=!stops.length
    visits.value=stops.includes(place)?String(place.id):''
    function displayVisit(requested){
      const visit=places[visits.value]
      const local=visit&&islandCast(visit).find(c=>c.name===name)
      const appearance=requested??local?.appearance??'base'
      function showForm(form){
        renderCharacterStats($('.character-stats'),local??stats,form)
        stage?.show(name,form,{stop:local?.stop})
      }
      formPicker($('.appearance-fields'),canvas,name,showForm,appearance,local,visit)
      showForm(appearance)
    }
    visits.onchange=()=>displayVisit()
    displayVisit(name===initial&&visits.value?initialForm:undefined)
  }
  const group=$('.figure-groups')
  groupOptions(group)
  group.onchange=()=>{
    const current=roster[index]
    roster=subgroups.get(group.value)?.names??allCharacters
    select(roster.includes(current)?current:roster[0])
  }
  const step=dir=>select(roster[(index+dir+roster.length)%roster.length])
  function filter(){
    const q=normalize(input.value), exact=characterFor(input.value)
    const matches=roster.filter(name=>name===exact||normalize(name).includes(q)||normalize(characterName(name)).includes(q))
    if(exact&&matches.includes(exact))matches.unshift(...matches.splice(matches.indexOf(exact),1))
    results.replaceChildren(...matches.map(name=>{
      const button=document.createElement('button')
      button.textContent=characterName(name)
      button.onclick=()=>{select(name);canvas.focus({preventScroll:true})}
      return button
    }))
    if(!matches.length)results.textContent=t('No characters found')
    results.hidden=false
    cascade(results)
    results.scrollTop=0
  }
  input.onfocus=input.oninput=filter
  input.onclick=()=>{if(results.hidden)filter()}
  dialog.onfocusin=e=>{if(e.target!==dialog&&!e.target.closest('.figure-search'))results.hidden=true}
  dialog.onclick=e=>{
    if(e.target===dialog){
      const r=dialog.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss(dialog)
    }
    if(!e.target.closest('.figure-search'))results.hidden=true
    if(e.target.dataset.angle)stage?.view(e.target.dataset.angle)
    if(e.target.dataset.zoom)stage?.zoom(Number(e.target.dataset.zoom))
  }
  dialog.onkeydown=e=>{
    e.stopPropagation()
    if(e.key==='Escape'&&!results.hidden){e.preventDefault();results.hidden=true;return}
    if(e.target===input){
      if(e.key==='Enter'&&!e.isComposing){e.preventDefault();results.querySelector('button')?.click()}
      if(e.key==='ArrowDown'){e.preventDefault();results.querySelector('button')?.focus()}
      return
    }
    if(results.contains(e.target)){
      if(e.key==='ArrowDown')e.target.nextElementSibling?.focus()
      if(e.key==='ArrowUp')(e.target.previousElementSibling??input).focus()
      return
    }
    if(e.target.matches('select'))return
    if(e.key==='ArrowLeft')step(-1)
    if(e.key==='ArrowRight')step(1)
  }
  $('.figure-prev').onclick=()=>step(-1)
  $('.figure-next').onclick=()=>step(1)
  $('.figure-close').onclick=()=>dismiss(dialog)
  $('.figure-places').onclick=()=>{
    dialog.close()
    search(characterName(roster[index]))
  }
  dialog.onclose=()=>{
    stage?.dispose()
    dialog.remove()
  }
  select(initial)
}
