import {reveal} from '../../ui/motion.js'
import {characterName,placeName,t} from '../../i18n/index.js'
import {journey} from '../../data/places.js'
import {sceneKey} from '../../data/playback.js'

export function sceneTitle(beat){
  if(beat.kind==='fight')return characterName(beat.opponent)+' · '+t(beat.label)
  if(beat.kind==='sail')return (beat.label?t(beat.label)+' ':'')+'→ '+placeName(journey[beat.stop+1])
  return beat.label?t(beat.label):placeName(journey[beat.stop])
}

// A native picker keeps all the scenes reachable on narrow touch displays.
// Reuse this row through playback so a keyboard user doesn't lose focus.
export function scenePicker(panel,beats,play){
  const row=document.createElement('div')
  row.className='scene-picker'
  const select=document.createElement('select')
  select.setAttribute('aria-label',t('Play a scene'))
  const label=document.createElement('label')
  const caption=document.createElement('span')
  label.append(caption,select)
  select.add(new Option(t('Play a scene'),''))
  for(const [i,beat] of beats.entries())select.add(new Option((i+1)+' · '+sceneTitle(beat),sceneKey(beat)))
  select.onchange=()=>{
    if(select.selectedIndex)play(select.selectedIndex-1)
    select.selectedIndex=0
  }
  let index=0
  function control(label,icon,delta){
    const button=document.createElement('button')
    button.title=t(label)
    button.setAttribute('aria-label',button.title)
    button.innerHTML='<i data-lucide="'+icon+'"></i>'
    button.onclick=()=>play(index+delta)
    return button
  }
  const prev=control('Previous scene','skip-back',-1)
  const next=control('Next scene','skip-forward',1)
  row.append(prev,label,control('Replay scene','rotate-ccw',0),next)
  panel.querySelector('#tripSummary').before(row)
  function show(i){
    if(index!==i)reveal(caption)
    index=i
    prev.disabled=i<=0
    next.disabled=i>=beats.length-1
    caption.textContent=i<0?t('Play a scene'):t('Scene {n} of {total}',{n:i+1,total:beats.length})
  }
  show(-1)
  return show
}
