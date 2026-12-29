import {lore} from '../data/lore.js'
import {places} from '../data/places.js'
import {characterName,formName,placeCopy,placeName,t} from '../i18n/index.js'
import {islandCast} from '../data/island-cast.js'
import {cast as charactersByName} from '../catalog/index.js'
import {renderCharacterStats} from './character-stats.js'
import {thumbnail} from '../../models/thumbnail.js'
import {createElement,Box} from 'lucide'
import './lore.css'

const escapeCharacters={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}
export const escapeText=text=>text.replace(/[&<>"']/g,char=>escapeCharacters[char])

function sourceLabel(url){
  const [,kind,slug]=new URL(url).pathname.split('/')
  if(kind==='chapters')return t('Chapter {number}',{number:slug.replace('one-piece-','')})
  const title=slug.replaceAll('-',' ').replace(/\b[a-z]/g,s=>s.toUpperCase()).replace('Sbs','SBS')
  const place=places.find(p=>p.name.toLowerCase()===title.toLowerCase())
  const name=place?placeName(place):title
  return kind==='arcs'?t('{name} Arc',{name}):name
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
    }
  }
  const grid=list.querySelector('.cast-grid')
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
      const buttons=document.createElement('div')
      buttons.className='cast-powers'
      for(const power of powers){
        const button=document.createElement('button')
        button.type='button'
        button.dataset.appearance=power.appearance
        button.setAttribute('aria-haspopup','dialog')
        button.textContent=formName(power.label)
        if(power.debut)button.classList.add('new-stat')
        buttons.append(button)
      }
      row.append(buttons)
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
export function showLore(container,place,search){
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
        <div class="cast-grid"></div></section>`:''}
      ${cast('Related characters',connections)}
      <div class="guide">${characters?t('Includes local flashbacks and nearby waters.')+' ':''}${connections?t('Related characters are linked by the story, without a scene here.')+' ':''}${t('Select a name to find locations.')}</div>
    </div>
    <div class="citations"><h4>${t('Wiki sources')}</h4>${sources.map(url=>`<a href="${url}" target="_blank" rel="noopener noreferrer" title="${new URL(url).hostname}">${escapeText(sourceLabel(url))} ↗</a>`).join('')}</div>`
  localCast(container,place)
  container.onclick=async e=>{
    const button=e.target.closest('.cast button')
    if(!button)return
    if(button.classList.contains('cast-changes'))return
    const name=button.dataset.figure??(button.dataset.appearance&&button.closest('.island-person').dataset.character)
    if(!name)return search(button.textContent)
    const {openCharacter}=await import('./character-viewer.js')
    if(button.isConnected)openCharacter(name,search,place,button.dataset.appearance)
  }
}
