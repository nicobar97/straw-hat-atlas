import {possessions} from './treasures.js'
import {outfitAt} from './wardrobe.js'
import {formsFor} from './transformations.js'

// Join stops, post-timeskip ages, heights before/after training, and birthdays.
// https://one-piece.com/strawhatpirates/index.html
const roster=[
  [0,'Monkey D. Luffy','Captain',19,172,174,'05-05'],
  [1,'Roronoa Zoro','Swordsman',21,178,181,'11-11'],
  [2,'Nami','Navigator',20,169,170,'07-03'],
  [4,'Usopp','Sniper',19,174,176,'04-01'],
  [5,'Sanji','Cook',21,177,180,'03-02'],
  [12,'Tony Tony Chopper','Doctor',17,90,90,'12-24'],
  [13,'Nico Robin','Archaeologist',30,188,188,'02-06'],
  [19,'Franky','Shipwright',36,225,240,'03-09'],
  [20,'Brook','Musician',90,266,277,'04-03'],
  [32,'Jinbe','Helmsman',46,301,301,'04-02']
].map(([join,name,role,age,before,height,birthday],slot)=>({join,name,role,age,before,height,birthday,slot}))

export function crewHeight(name,stop){
  const member=roster.find(c=>c.name===name)
  return stop>=26?member?.height:member?.before
}

export const merryStart=4,sunnyStart=19
export const vesselName=stop=>stop<merryStart?'Small boat':stop>=sunnyStart?'Thousand Sunny':'Going Merry'

// Each stop includes its arc's rewards. The post-Enies Lobby posters arrive
// on the separate return to Water 7 stop. Robin and Brook join with posters.
// https://onepiecewanted.com/en/organizations/crews/straw-hat-pirates/bounties/timeline
const posters={
  'Monkey D. Luffy':[[6,30e6],[13,100e6],[19,300e6],[24,400e6],[29,500e6],[31,1500e6],[32,3000e6]],
  'Roronoa Zoro':[[13,60e6],[19,120e6],[29,320e6],[32,1111e6]],
  Nami:[[19,16e6],[29,66e6],[32,366e6]],
  Usopp:[[19,30e6],[29,200e6],[32,500e6]],
  Sanji:[[19,77e6],[29,177e6],[31,330e6],[32,1032e6]],
  'Tony Tony Chopper':[[19,50],[29,100],[32,1000]],
  'Nico Robin':[[13,79e6],[19,80e6],[29,130e6],[32,930e6]],
  Franky:[[19,44e6],[29,94e6],[32,394e6]],
  Brook:[[20,33e6],[29,83e6],[32,383e6]],
  Jinbe:[[32,1100e6]]
}

// Inclusive debut and optional last stop. New catalog forms stay out of the
// voyage until their availability is known.
const forms={
  'Monkey D. Luffy':{goldenrifle:[15,15],g2:[18],g3:[18],nightmare:[20,20],g4:[29],g5:[32]},
  'Roronoa Zoro':{asura:[18]},
  Sanji:{diable:[18],raid:[32,32],ifrit:[32]},
  'Tony Tony Chopper':{heavy:[12],jump:[12,25],arm:[12,25],walk:[12],guard:[12],horn:[12],monster:[18],kungfu:[27],baby:[32,32]},
  'Nico Robin':{gigante:[32],demonio:[32]},
  Franky:{general:[27]},
  Brook:{soul:[27]}
}

// Track types separately from forms. The two-year training period ends at
// Return to Sabaody. Chapter 668 confirms Zoro and Sanji's training later.
const hakiTimeline={
  'Monkey D. Luffy':[
    {start:21,types:['Conqueror’s'],chapter:495},
    {start:25,types:['Observation','Armament'],chapter:597}
  ],
  'Roronoa Zoro':[
    {start:26,types:['Observation','Armament'],chapter:668,sourceStop:28},
    {start:32,types:['Conqueror’s'],chapter:1010}
  ],
  Usopp:[{start:29,types:['Observation'],chapter:758}],
  Sanji:[
    {start:26,types:['Observation','Armament'],chapter:668,sourceStop:28},
    {start:34,types:['Conqueror’s'],chapter:1197}
  ],
  Jinbe:[
    {start:32,types:['Armament'],chapter:1018},
    {start:32,types:['Observation'],chapter:1055}
  ]
}

// The island roster can include members who are away from the ship.
export function crewProgress(name,stop){
  if(!Object.hasOwn(posters,name))return
  const [posterStop,bounty]=posters[name].findLast(([start])=>start<=stop)??[null,0]
  const milestones=(hakiTimeline[name]??[]).filter(event=>event.start<=stop)
  const haki=['Observation','Armament','Conqueror’s'].filter(type=>milestones.some(event=>event.types.includes(type)))
  const hakiSources=milestones.filter(event=>!event.sourceStop||event.sourceStop<=stop)
  return {posterStop,bounty,haki,hakiSources}
}

// Follow Luffy's group during separations, preserving each figure's deck slot.
const away={
  5:['Nami'],
  17:['Usopp','Nico Robin'],
  29:['Nami','Sanji','Tony Tony Chopper','Brook'],
  30:['Sanji'],
  31:['Roronoa Zoro','Usopp','Nico Robin','Franky']
}

// Harbor views precede mid-arc departures and new recruits. In Wano the
// advance party arrived separately, and Jinbe rejoins during the raid.
const offShip={
  30:away[30],
  31:[...away[31],'Sanji'],
  32:away[31]
}
export function crewAt(stop,{arrival=false}={}){
  const trained=stop>=26
  return roster.filter(({join,name})=>{
    if(stop>=22&&stop<=25)return join===0
    if(arrival)return join<stop&&!offShip[stop]?.includes(name)
    return join<=stop&&!away[stop]?.includes(name)
  }).map(({join,name,role,age,before,height,birthday,slot})=>{
    const catalog=formsFor(name)
    const available=Object.entries(forms[name]??{})
      .filter(([key,[start,end=Infinity]])=>catalog[key]&&start<=stop&&stop<=end)
      .map(([key,[start]])=>[key,catalog[key],start])
    return {...possessions(name,stop),join,name,role,age:trained?age:age-2,height:trained?height:before,birthday,slot,
      ...crewProgress(name,stop),appearance:outfitAt(name,stop),forms:available}
  })
}
