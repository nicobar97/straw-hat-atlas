import {lore} from '../data/lore.js'
import {places} from '../data/places.js'
import {characterName,placeCopy,placeName,t} from '../i18n/index.js'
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

function readingLabel(reading){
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
      ${cast('Key appearances',characters)}
      ${cast('Related characters',connections)}
      <div class="guide">${characters?t('Includes local flashbacks and nearby waters.')+' ':''}${connections?t('Related characters are linked by the story, without a scene here.')+' ':''}${t('Select a name to find locations.')}</div>
    </div>
    <div class="citations"><h4>${t('Wiki sources')}</h4>${sources.map(url=>`<a href="${url}" target="_blank" rel="noopener noreferrer" title="${new URL(url).hostname}">${escapeText(sourceLabel(url))} ↗</a>`).join('')}</div>`
  container.onclick=async e=>{
    const button=e.target.closest('.cast button')
    if(!button)return
    if(!button.dataset.figure)return search(button.textContent)
    const {openCharacter}=await import('./character-viewer.js')
    if(button.isConnected)openCharacter(button.dataset.figure,search)
  }
}
