import {fights} from './encounters.js'
import {story} from './story.js'
import {legs} from './course.js'
import {journey} from './places.js'
import {outfitAt} from './wardrobe.js'
import {moveFor} from './shapes.js'

// All keys are departure stops, including the two separate visits to Water 7
// and Sabaody. A burst is an escape, never an arrival effect on the next ship.
export const playbackShipScale=.40

// Keep scene links stable as events are inserted or translated.
export function sceneKey(beat){
  if(beat.kind!=='fight')return beat.kind
  if(beat.power!=='base')return beat.power
  return beat.opponent.toLowerCase().replace(/[^a-z0-9]+/g,'-')
}

// Stay close from port to port. Give consecutive story scenes a single
// wide shot and ease back to the deck as the last one finishes.
export function routeFraming(beats,index,progress){
  const wide=beat=>beat&&!['visit','sail','launch','reunion'].includes(beat.kind)
  const beat=beats[index]
  const ease=ms=>{
    const f=Math.min(1,ms/680)
    return f*f*(3-2*f)
  }
  // Keep the Whale Tree in frame while the ship is beside Zunesha.
  const berth=.36
  if(beat.stop===29&&beat.kind==='sail')return berth*(1-ease((1-progress)*beat.duration*.48))
  if(beat.stop===30){
    if(beat.kind==='visit')return berth
    if(beat.kind==='shower')return berth+(1-berth)*ease(progress*beat.duration)
    if(beat.kind==='jack')return berth+(1-berth)*ease((1-progress)*beat.duration)
    if(beat.kind==='sail')return berth*(1-ease(progress*beat.duration*.48))
  }
  if(!wide(beat))return 0
  return Math.min(wide(beats[index-1])?1:ease(progress*beat.duration),
    wide(beats[index+1])?1:ease((1-progress)*beat.duration))
}

const bursts=new Set([19,31,33])
export const usesBurst=(from,to)=>to===from+1&&bursts.has(from)

// Chapters 512–513. Keep the order independent of the crew's deck slots.
const separationOrder=['Roronoa Zoro','Brook','Usopp','Sanji','Franky','Nami',
  'Tony Tony Chopper','Nico Robin','Monkey D. Luffy']
const departures={
  7:['storm','A storm clears the way to the Grand Line'],
  8:['current','Reverse Mountain · Up the current and over the summit'],
  14:['sky','Knock Up Stream'],
  15:['descent','Octopus balloon · Return to the Blue Sea'],
  21:['scatter','Kuma · Paw-Paw Fruit'],
  23:['gate','Bon Clay opens the Gates of Justice'],
  26:['dive','The coated Sunny dives beneath the Red Line'],
  27:['surface','The Sunny surfaces in the New World'],
  32:['falls','Over the falls of Wano']
}
const arrivals={
  19:['launch','Thousand Sunny · Franky joins'],
  25:['training','Rayleigh · Two years of training'],
  26:['reunion','Two years later · The crew reunites']
}
// These events are anchored to the island, not the next crossing.
const beforeCombat={
  24:['iceAge','Marineford · Kuzan freezes the tidal waves'],
  28:['duel','Two years earlier · Sakazuki vs Kuzan · Ten days of fire and ice',5100],
  29:['cage','Doflamingo closes the Birdcage'],
  30:['shower','Zunesha · Eruption Rain']
}
const afterCombat={
  12:['blossoms','Dr. Hiriluk’s cherry blossoms'],
  13:['rain','Rain returns to Alabasta'],
  15:['sun','The Raigo disperses · Sunlight returns'],
  17:['lagoon','Aqua Laguna strikes Water 7'],
  18:['bombard','Buster Call · Enies Lobby under fire'],
  20:['dawn','Sunrise · The shadows return'],
  24:['quake','Whitebeard splits Marineford'],
  29:['release','The Birdcage falls'],
  31:['wave','Big Mom rides a tidal wave']
}
export const elders=[
  ['Jaygarcia Saturn','gyuki'],['Marcus Mars','itsumade'],
  ['Topman Warcury','fengxi'],['Ethanbaron V. Nusjuro','bakotsu'],['Shepherd Ju Peter','worm']
]
const transport={
  17:'train',21:'paw',22:'marine-battleship',23:'marine-battleship',24:'polar-tang',25:'perfume-yuda'
}

export function playbackAt(stop){
  const beats=[]
  const add=(kind,label,duration,details={})=>beats.push({kind,label,duration,stop,...details})
  moments('arrival')
  const arrival=arrivals[stop]
  add(arrival?.[0]??'visit',arrival?.[1]??'',arrival?2400:1850)
  function event(entry){
    if(!entry)return
    const [kind,label,duration=3100]=entry
    add(kind,label,duration,{environment:true})
  }
  function moments(slot){
    for(const [kind,label,duration] of story[stop]?.[slot]??[])add(kind,label,duration,{story:true,environment:true})
  }
  moments('intro')
  event(beforeCombat[stop])
  moments('before')
  for(const [index,{hero,enemy,move,strike,key,opponent,defender,costume}] of (fights[stop]??[]).entries()){
    const [power,slug]=key.split('~')
    const outfit=outfitAt(hero,stop,power)
    const dressed=slug?outfit+'~'+slug:outfit
    const appearance=slug&&!moveFor(hero,dressed)?key:dressed
    const duration=power==='bajrang'?4800:power==='redroc'?3600:power==='demonio'?3200:2600
    add('fight',move,duration,{hero,enemy,defender,opponent,strike,appearance,power,costume,authored:key!=='base'})
    if(index===0)moments('afterFirst')
    if(stop===33&&enemy==='Borsalino')moments('rescue')
    if(power==='redroc')event(['split','Luffy and Kaido split the sky'])
  }
  moments('won')
  event(afterCombat[stop])
  moments('after')
  // Ch. 1121–1122: Sunny leaves the lab before the knot is untied.
  // Mars has already been launched away. Saturn stays on Egghead.
  if(stop===33){
    event(['elders','Egghead · The Five Elders',4300])
    add('escape','Coup de Burst',2100,{burst:true})
    event(['haki','Emet releases Joy Boy’s Haki',4900])
  }
  const exit=departures[stop]
  if(exit)add(exit[0],exit[1],({8:8500,14:5600,21:4800,26:3600,27:6200})[stop]??2400,stop===21?{order:separationOrder}:{})
  if(stop+1<journey.length){
    const burst=usesBurst(stop,stop+1)&&stop!==33
    const label=burst?'Coup de Burst':stop===17?'Rocketman':stop===24?'Polar Tang':stop===25?'Perfume Yuda':''
    add('sail',label,Math.max(stop===17?6400:4200,Math.round(legs[stop+1].length*15)),{burst,transport:transport[stop]})
  }
  // Merry carries them away from the Buster Call. Her funeral comes
  // on the return crossing, just before the new ship is introduced.
  if(stop===18)add('farewell','Farewell to the Going Merry',3200)
  return beats
}
