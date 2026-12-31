import {islandShips} from './island-ships.js'
import {cascade,reveal} from './motion.js'
import {lore} from '../data/lore.js'
import {places} from '../data/places.js'
import {characterName,formName,placeCopy,placeName,t} from '../i18n/index.js'
import {islandCast} from '../data/island-cast.js'
import {cast as charactersByName} from '../catalog/index.js'
import {renderCharacterStats} from './character-stats.js'
import {thumbnail} from '../viewer/thumbnail.js'
import {normalize,characterFor} from '../data/lore-search.js'
import {createElement,Box,LayoutGrid,Search} from 'lucide'
import './lore.css'

import {escapeText} from './escape.js'
export {escapeText}

function sourceLabel(url){
  const title=decodeURIComponent(new URL(url).pathname.slice('/wiki/'.length)).replaceAll('_',' ')
  if(title.startsWith('Chapter '))return t('Chapter {number}',{number:title.slice(8)})
  const arc=title.endsWith(' Arc')
  const base=arc?title.slice(0,-4):title
  const place=places.find(p=>p.name===base)
  const name=place?placeName(place):base
  return arc?t('{name} Arc',{name}):name
}

export function readingLabel(reading){
  return reading.split(' · ').map(part=>{
    const format=[
      [/^Ch\. (.+)$/,'Ch. {number}'],
      [/^From ch\. (.+)$/,'From ch. {number}'],
      [/^SBS vol\. (.+)$/,'SBS vol. {number}'],
      [/^Covers (.+)$/,'Covers {number}']
    ].find(([pattern])=>pattern.test(part))
    return format?t(format[1],{number:part.match(format[0])[1]}):t(part)
  }).join(' · ')
}

function localCast(container,place){
  const members=islandCast(place)
  if(!members.length)return
  const list=container.querySelector('.local-cast')
  const changed=members.filter(m=>m.changedSince).length
  const grid=list.querySelector('.cast-grid')
  const input=list.querySelector('input')
  input.before(createElement(Search))
  const empty=list.querySelector('.cast-empty')
  function filterCast(){
    const query=normalize(input.value),exact=characterFor(input.value)
    const changes=list.classList.contains('changes-only')
    let count=0
    for(const row of grid.children){
      const name=row.dataset.character
      const matches=name===exact||normalize(name).includes(query)||normalize(characterName(name)).includes(query)
      row.hidden=!matches||(changes&&!row.dataset.since)
      if(!row.hidden)count++
    }
    empty.hidden=count>0
    cascade(grid)
    reveal(list.querySelector('h4'))
    list.querySelector('h4').textContent=t('Key appearances')+' · '+count
  }
  input.oninput=filterCast
  if(changed){
    const filter=list.querySelector('.cast-changes')
    filter.hidden=false
    filter.textContent=t('Changes')+' · '+changed
    filter.title=t('Changes since the previous appearance')
    const note=document.createElement('span')
    note.className='changes-note'
    note.textContent=t('New marks changes since a character’s previous stop.')
    filter.after(note)
    filter.onclick=()=>{
      const active=list.classList.toggle('changes-only')
      filter.setAttribute('aria-pressed',String(active))
      filterCast()
    }
  }
  for(const member of members){
    const {name,appearance,powers,changedSince}=member
    const row=document.createElement('div')
    row.className='island-person'
    row.dataset.character=name
    if(changedSince)row.dataset.since=placeName(changedSince)
    const display=characterName(name)
    row.innerHTML=`<button type="button" class="cast-portrait" aria-haspopup="dialog"></button>
      <div class="cast-info"><button type="button" class="cast-name"></button>
      <dl class="character-stats"></dl></div>`
    const portrait=row.querySelector('.cast-portrait')
    portrait.dataset.figure=name
    portrait.title=t('{name} 3D model',{name:display})
    portrait.setAttribute('aria-label',portrait.title)
    const key=charactersByName.get(name).id+(appearance==='base'?'':'-'+appearance)
    portrait.append(thumbnail({key}),createElement(Box))
    const link=row.querySelector('.cast-name')
    link.textContent=display
    link.title=t('Find locations for {name}',{name:display})
    renderCharacterStats(row.querySelector('dl'),member)
    if(powers.length){
      const preview=document.createElement('button')
      preview.type='button'
      preview.className='cast-preview'
      preview.setAttribute('aria-haspopup','dialog')
      const total=1+powers.reduce((sum,p)=>sum+Math.max(1,p.shapes.length),0)
      preview.append(createElement(LayoutGrid),t('Preview')+' · '+total)
      const labels=document.createElement('span')
      for(const power of powers){
        const label=document.createElement('span')
        label.textContent=formName(power.label)
        if(power.debut)label.className='new-stat'
        labels.append(label)
      }
      preview.append(labels)
      row.append(preview)
    }
    if(changedSince){
      for(const badge of row.querySelectorAll('.new-stat')){
        badge.dataset.new=t('New')
        badge.title=t('Since {place}',{place:placeName(changedSince)})
      }
    }
    grid.append(row)
  }
}

// Both views use the same local records. The names double as search shortcuts.
export function showLore(container,place,search,selectShip){
  const {title,reading,events,characters,connections,sources}=lore[place.name]
  const copy=placeCopy(place)
  function cast(label,people){
    if(!people?.length)return ''
    return `<section class="cast"><h4>${t(label)} · ${people.length}</h4>
      <div>${people.map(name=>{
        const display=characterName(name)
        const model=escapeText(t('{name} 3D model',{name:display}))
        return `<span class="cast-person"><button type="button" title="${escapeText(t('Find locations for {name}',{name:display}))}">${escapeText(display)}</button><button type="button" data-figure="${escapeText(name)}" title="${model}" aria-label="${model}" aria-haspopup="dialog">3D</button></span>`
      }).join('')}</div></section>`
  }
  container.innerHTML=`
    <div class="account">
      <div class="reading">${readingLabel(reading)} · ${t('Spoilers')}</div>
      <h3>${escapeText(copy.title??title)}</h3>
      ${(copy.events??events).map(event=>`<p>${escapeText(event)}</p>`).join('')}
    </div>
    <div class="people">
      ${characters?.length?`<section class="cast local-cast">
        <div class="cast-header"><h4>${t('Key appearances')} · ${characters.length}</h4>
        <button type="button" class="cast-changes" aria-pressed="false" hidden></button></div>
        <label class="cast-search"><input type="search" autocomplete="off" placeholder="${t('Search characters')}" aria-label="${t('Search characters')}"></label>
        <div class="cast-grid"></div>
        <div class="cast-empty" role="status" hidden>${t('No characters found')}</div></section>`:''}
      ${cast('Related characters',connections)}
      <div class="guide">${characters?t('Includes local flashbacks and nearby waters.')+' ':''}${connections?t('Related characters are linked by the story, without a scene here.')+' ':''}${t('Select a name to find locations.')}</div>
    </div>
    <div class="citations"><h4>${t('Wiki sources')}</h4>${sources.map(url=>`<a href="${url}" target="_blank" rel="noopener noreferrer" title="${new URL(url).hostname}">${escapeText(sourceLabel(url))} ↗</a>`).join('')}</div>`
  const ships=islandShips(place,selectShip)
  if(ships)container.querySelector('.people').before(ships)
  localCast(container,place)
  container.onclick=async e=>{
    const button=e.target.closest('.cast button')
    if(!button)return
    if(button.classList.contains('cast-changes'))return
    const preview=button.classList.contains('cast-preview')
    const name=preview?button.closest('.island-person').dataset.character:button.dataset.figure
    if(!name)return search(button.textContent)
    const {openCharacter}=await import('./character-viewer.js')
    if(!button.isConnected)return
    if(preview){
      const {previewVisit}=await import('./form-picker.js')
      const local=islandCast(place).find(member=>member.name===name)
      previewVisit(local,place,local.appearance,value=>openCharacter(name,search,place,value))
    }else openCharacter(name,search,place)
  }
}
