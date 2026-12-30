import {legs} from './course.js'
import {journey} from './places.js'
import {outfitAt} from './wardrobe.js'
import {moveFor} from './shapes.js'

// All keys are departure stops, including the two separate visits to Water 7
// and Sabaody. A burst is an escape, never an arrival effect on the next ship.
export const playbackShipScale=.40

// Stay close from port to port. Give consecutive story scenes a single
// wide shot and ease back to the deck as the last one finishes.
export function routeFraming(beats,index,progress){
  const wide=beat=>beat&&!['visit','sail','launch','reunion'].includes(beat.kind)
  const beat=beats[index]
  if(!wide(beat))return 0
  const ease=ms=>{
    const f=Math.min(1,ms/680)
    return f*f*(3-2*f)
  }
  return Math.min(wide(beats[index-1])?1:ease(progress*beat.duration),
    wide(beats[index+1])?1:ease((1-progress)*beat.duration))
}

const bursts=new Set([19,31,33])
export const usesBurst=(from,to)=>to===from+1&&bursts.has(from)

const luffy='Monkey D. Luffy',zoro='Roronoa Zoro',sanji='Sanji'
// A move without a gallery key uses a choreographed strike in the period
// outfit. Keep clashes distinct from victories, especially at Egghead.
const fights={
  0:[[luffy,'Lord of the Coast','Gum-Gum Pistol','punch','base~move-gum-gum-pistol']],
  1:[[zoro,'Morgan','Sword strike','cut']],
  2:[[luffy,'Buggy','Gum-Gum Bazooka','push']],
  4:[[luffy,'Kuro','Gum-Gum Bell','head']],
  5:[[luffy,'Don Krieg','Gum-Gum Giant Gavel','throw']],
  6:[[zoro,'Hatchan','Dragon Twister','spin','base~move-dragon-twister'],[sanji,'Kuroobi','Mouton Shot','kick'],[luffy,'Arlong','Gum-Gum Axe','drop','base~move-gum-gum-axe']],
  10:[[zoro,'Miss Monday','Skull grip','grip']],
  11:[[luffy,'Mr. 3','Gum-Gum Stamp','kick']],
  12:[[luffy,'Wapol','Gum-Gum Bazooka','push']],
  13:[[sanji,'Bon Clay','Veau Shot','kick'],[zoro,'Mr. 1','Lion’s Song','cut'],[luffy,'Crocodile','Gum-Gum Storm','rise']],
  14:[[luffy,'Bellamy','One punch','punch']],
  15:[[sanji,'Satori','Concassé','kick','base~move-concasse'],[luffy,'Enel','Gum-Gum Golden Rifle','punch','goldenrifle']],
  16:[[luffy,'Foxy','Gum-Gum Flail','spin']],
  17:[[luffy,'Usopp','Gum-Gum Bullet','punch']],
  18:[[luffy,'Blueno','Jet Bazooka','push','jetbazooka'],[sanji,'Jabra','Diable Jambe · Flambage Shot','kick','diable~move-diable-jambe-flambage-shot'],
    [zoro,'Kaku','Asura · Ichibugin','cut','asura'],[luffy,'Rob Lucci','Jet Gatling','barrage','jetgatling']],
  20:[[zoro,'Ryuma','Flying Dragon Blaze','cut'],[luffy,'Gecko Moria','Gigant Jet Shell','rush','jetshell']],
  21:[[luffy,'Charlos','One punch','punch']],
  22:[[luffy,'Boa Marigold','Jet Bazooka','push','jetbazooka']],
  23:[[luffy,'Hannyabal','Jet Gatling','barrage','jetgatling']],
  24:[[luffy,'Monkey D. Garp','Gear Second · Punch','punch','g2']],
  26:[[luffy,'Bartholomew Kuma','Jet Pistol','punch','jetpistol','PX-5']],
  27:[[sanji,'Wadatsumi','Hell Memories','kick','base~move-hell-memories'],
    [zoro,'Hyouzou','Purgatory Oni Giri','cut'],[luffy,'Hody Jones','Elephant Gatling','barrage','elephantgatling']],
  28:[[luffy,'Caesar Clown','Grizzly Magnum','push','grizzly']],
  29:[[zoro,'Pica','Ichidai Sanzen Daisen Sekai','spin'],[luffy,'Donquixote Doflamingo','King Kong Gun','drop','kingkong']],
  31:[[luffy,'Charlotte Katakuri','King Cobra','punch','kingcobra']],
  32:[[sanji,'Queen','Ifrit Jambe · Bœuf Burst','kick','ifrit~move-ifrit-jambe-boeuf-burst'],
    [zoro,'King','King of Hell · Dragon Damnation','cut','base~move-king-of-hell-dragon-damnation'],
    [luffy,'Kaido','Bajrang Gun','drop','bajrang']],
  33:[[luffy,'Rob Lucci','Dawn Rocket','punch','rocket'],[luffy,'Borsalino','White Star Gun','spin','star'],[zoro,'Rob Lucci','Hahava Hunt','cut']]
}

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
  4:['launch','Going Merry · A gift from Kaya'],
  19:['launch','Thousand Sunny · Franky joins'],
  25:['training','Rayleigh · Two years of training'],
  26:['reunion','Two years later · The crew reunites']
}
// These events are anchored to the island, not the next crossing.
const beforeCombat={
  24:['iceAge','Marineford · Kuzan freezes the tidal waves'],
  28:['duel','Two years earlier · Sakazuki vs Kuzan · Ten days of fire and ice',5100],
  29:['cage','Doflamingo closes the Birdcage'],
  30:['shower','Zunesha · Eruption Rain'],
  32:['split','Luffy and Kaido split the sky']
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
  const arrival=arrivals[stop]
  add(arrival?.[0]??'visit',arrival?.[1]??'',arrival?2400:1850)
  function event(entry){
    if(!entry)return
    const [kind,label,duration=3100]=entry
    add(kind,label,duration,{environment:true})
  }
  event(beforeCombat[stop])
  for(const [hero,enemy,move,strike,key='base',opponent=enemy] of fights[stop]??[]){
    const [power,slug]=key.split('~')
    const outfit=outfitAt(hero,stop,power)
    const dressed=slug?outfit+'~'+slug:outfit
    const appearance=slug&&!moveFor(hero,dressed)?key:dressed
    const defender=enemy==='Usopp'?outfitAt(enemy,stop):'base'
    add('fight',move,2400,{hero,enemy,defender,opponent,strike,appearance,authored:key!=='base'})
  }
  event(afterCombat[stop])
  // Ch. 1121–1122: Sunny leaves the lab before the knot is untied.
  // Mars has already been launched away. Saturn stays on Egghead.
  if(stop===33){
    event(['elders','Egghead · The Five Elders',4300])
    add('escape','Coup de Burst',2100,{burst:true})
    event(['haki','Emet releases Joy Boy’s Haki',4900])
  }
  const exit=departures[stop]
  if(exit)add(exit[0],exit[1],stop===21?4800:stop===8?8500:2400,stop===21?{order:separationOrder}:{})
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
