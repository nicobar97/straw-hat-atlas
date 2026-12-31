import {Group,Vector3} from 'three'
import {miniatureHeight,miniatureScale} from '../data/character-heights.js'
import {mainAppearance} from '../data/shapes.js'
import {islandCast} from '../data/island-cast.js'
import {placeCharacter} from './voyage.js'
import {characterIdle} from './characters/idle.js'

// First billing for the local encounter. Fill spare positions from the actual
// visit roster. The two visits to Water 7 and Sabaody share only the terrain.
export const islandLeads={
  0:['Shanks','Monkey D. Luffy','Makino'],1:['Roronoa Zoro','Koby'],2:['Buggy'],3:['Gaimon'],
  4:['Usopp','Kuro','Kaya'],5:['Sanji','Don Krieg','Zeff'],6:['Arlong','Nami'],
  7:['Smoker','Monkey D. Luffy','Monkey D. Dragon'],8:['Laboon'],9:['Crocus','Laboon'],
  10:['Nefertari Vivi','Nico Robin','Roronoa Zoro'],11:['Dorry','Brogy','Usopp'],
  12:['Tony Tony Chopper','Kureha','Hiriluk'],13:['Crocodile','Nefertari Vivi'],
  14:['Marshall D. Teach','Bellamy'],15:['Enel','Wyper'],16:['Foxy','Tonjit'],
  17:['Franky','Iceburg','Rob Lucci'],18:['Rob Lucci','Monkey D. Luffy','Nico Robin'],
  19:['Franky','Monkey D. Garp'],20:['Gecko Moria','Brook'],21:['Silvers Rayleigh','Eustass Kid','Trafalgar Law'],
  22:['Boa Hancock','Marguerite'],23:['Magellan','Bon Clay'],24:['Portgas D. Ace','Edward Newgate'],
  25:['Silvers Rayleigh'],26:['Monkey D. Luffy','Sanji','Roronoa Zoro'],
  27:['Shirahoshi','Jinbe','Hody Jones'],28:['Trafalgar Law','Caesar Clown','Smoker'],
  29:['Donquixote Doflamingo','Monkey D. Luffy','Sabo'],30:['Carrot','Inuarashi','Nekomamushi'],
  31:['Charlotte Katakuri','Monkey D. Luffy','Sanji'],32:['Kaido','Monkey D. Luffy','Yamato'],
  33:['Rob Lucci','Monkey D. Luffy','Jewelry Bonney'],34:['Loki','Usopp','Monkey D. Luffy'],
  46:['Rocks D. Xebec','Gol D. Roger','Monkey D. Garp'],55:['Monkey D. Luffy','Portgas D. Ace','Sabo'],
  62:['Sabo','Nefertari Vivi','Imu'],63:['Koby','Monkey D. Garp','Kuzan'],
  65:['Trafalgar Law','Marshall D. Teach','Bepo']
}

// Prefer the actual shoreline or deck on sites where flat pools, canals,
// foliage or rooftops can otherwise beat the ground in the sight-line test.
const floors={
  6:.17,9:.17,11:.17,17:.17,19:.17,22:.17,25:.17,27:.11,28:.115,29:.17,
  32:.616,34:.17,36:.546,59:.149
}
// Tight spaces on the ridge, Wano's inner island and Zou's lookout.
const units={8:.115,30:.036,32:.105}

// Laboon spans more than a ship length. Face along the shore so the
// tail clears both the beach and the mooring throughout his dive.
const laboon={
  8:{position:[.90,-.17,.69],heading:.06,length:.88},
  9:{position:[.73,-.19,.79],heading:-.55,length:1.16}
}

// Project the combined solid mesh onto a local height field. This also works
// on decks, sky islands and bridges where a coastline cannot locate the floor.
const seats=new Map()
function landingSpots(mesh,id){
  // Keep the lead on the approach bridge, in front of the courthouse.
  if(id===18)return [
    {x:0,y:.2275,z:.7,side:0},
    {x:.06,y:.24,z:.165,side:.42},
    {x:.51,y:.233,z:-.15,side:.65}
  ]
  // The town sits on Zunesha's back. Use its front lookout, above the head.
  if(id===30)return [0,-.067,.067].map(x=>({x,y:1.302,z:.381,side:x*5}))
  const {index,attributes:{position}}=mesh.geometry
  const key=id+':'+position.count
  if(seats.has(key))return seats.get(key)
  const n=161,step=.015,mid=(n-1)/2
  const heights=new Float32Array(n*n)
  // Look beneath the mangroves, Elbaf’s upper terraces and Ohara’s canopy.
  const ceiling=[21,26,34,35].includes(id)?.69:Infinity
  const a=new Vector3(),b=new Vector3(),c=new Vector3()
  for(let i=0;i<(index?.count??position.count);i+=3){
    a.fromBufferAttribute(position,index?index.getX(i):i)
    b.fromBufferAttribute(position,index?index.getX(i+1):i+1)
    c.fromBufferAttribute(position,index?index.getX(i+2):i+2)
    if(Math.max(a.y,b.y,c.y)<.02)continue
    const x0=Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x)/step+mid))
    const x1=Math.min(n-1,Math.floor(Math.max(a.x,b.x,c.x)/step+mid))
    const z0=Math.max(0,Math.ceil(Math.min(a.z,b.z,c.z)/step+mid))
    const z1=Math.min(n-1,Math.floor(Math.max(a.z,b.z,c.z)/step+mid))
    b.sub(a);c.sub(a)
    const det=b.x*c.z-b.z*c.x
    if(Math.abs(det)<1e-10)continue
    for(let j=z0;j<=z1;j++)for(let k=x0;k<=x1;k++){
      const x=(k-mid)*step-a.x,z=(j-mid)*step-a.z
      const u=(x*c.z-z*c.x)/det,v=(z*b.x-x*b.z)/det
      const y=a.y+u*b.y+v*c.y
      if(u>=0&&v>=0&&u+v<=1&&y<ceiling)heights[j*n+k]=Math.max(heights[j*n+k],y)
    }
  }
  const floor=floors[id]
  const options=[]
  for(let j=5;j<n-5;j++)for(let k=5;k<n-5;k++){
    const i=j*n+k,y=heights[i]
    // Ignore breakers, moats and the wet edge of the beach.
    if(y<.07)continue
    const x=(k-mid)*step,z=(j-mid)*step
    // Water 7's moving waterfalls are separate meshes at 45° intervals.
    if((id===17||id===19)&&Math.abs(Math.sin(4*Math.atan2(x,z)))<.43)continue
    // Check the whole stance, including diagonals and the space between
    // feet. A single high point can be a fence, a roof ridge or a branch.
    let flat=0,clearance=0
    for(let dz=-5;dz<=5;dz++)for(let dx=-5;dx<=5;dx++){
      const radiusSq=dx*dx+dz*dz
      if(radiusSq>25)continue
      const rise=heights[i+dz*n+dx]-y
      if(radiusSq<=4)flat=Math.max(flat,Math.abs(rise))
      clearance=Math.max(clearance,rise,radiusSq<=9?-rise:0)
    }
    const front=.34*x+.94*z,side=.94*x-.34*z
    // Trace the close-up camera's sight line from ankle height. Prefer
    // clearings over an otherwise flat spot behind a tower or tree.
    let obstacle=0
    for(let d=4;d<=64&&j+d<n;d++){
      const col=k+Math.round(d*.35)
      if(col>=n-1)break
      const ray=(j+d)*n+col
      obstacle=Math.max(obstacle,Math.max(heights[ray-1],heights[ray],heights[ray+1])-y-.04-.32*d*step)
    }
    const cost=Math.abs(front-.69)+Math.min(4,flat*55)+Math.min(.8,clearance*7)
      +(floor==null?Math.abs(y-.17)*1.25:Math.min(3,Math.abs(y-floor)*140))
    options.push({x,y,z,side,cost:cost+Math.min(2,obstacle*6)})
  }
  const spots=[]
  for(const target of [0,-.45,.45]){
    let best,score=Infinity
    for(const o of options){
      if(spots.some(s=>Math.hypot(s.x-o.x,s.z-o.z)<.25))continue
      const separation=spots.reduce((d,s)=>Math.min(d,Math.abs(s.side-o.side)),.35)
      const value=o.cost+1.6*Math.abs(target-o.side)+(.35-separation)*5
      if(value<score){score=value;best=o}
    }
    if(best)spots.push(best)
  }
  seats.set(key,spots)
  return spots
}

export function addIslandActors(model,place){
  const cast=islandCast(place)
  if(!cast.length)return
  const terrain=model.children.at(-1)
  const spots=landingSpots(terrain,place.id)
  // Use one scale for the entire visit, including alternate forms.
  const unit=units[place.id]??.17
  // Little Garden's separate shoreline clearings leave room for the giants' weapons.
  const maxSpan=place.id===30?.06:place.id===11?.42:unit*2.25
  const group=new Group()
  group.name='Island cast'
  group.userData.life='cast'
  model.add(group)
  const order=[...new Set([...(islandLeads[place.id]??[]),...cast.map(c=>c.name)])]
  const featured=order.map(name=>cast.find(c=>c.name===name)).filter(Boolean)
  const motions=[]
  function select(name,appearance){
    const focus=cast.find(c=>c.name===name)
    if(!focus)return
    group.clear()
    motions.length=0
    const lineup=[focus,...featured.filter(c=>c!==focus)]
    spots.slice(0,cast.length).forEach(({x,y,z,side},i)=>{
      const member=lineup[i]
      const pivot=new Group()
      const whale=member.name==='Laboon'&&laboon[place.id]
      const heading=whale?whale.heading:.35-side*1.12
      if(whale) pivot.position.set(...whale.position)
      else pivot.position.set(x,y-unit*.01,z)
      pivot.rotation.y=heading
      group.add(pivot)
      const pose=i===0&&appearance?appearance:member.appearance
      const cm=miniatureHeight(member.name,pose,member.stop)
      const height=unit*miniatureScale(cm)
      const actor=placeCharacter(pivot,member.name,0,0,0,height,0,pose,true,member.stop)
      // Budget for wide poses, including articulated parts, independently of billing.
      actor.scale.setScalar(whale?whale.length/actor.userData.span:Math.min(height,maxSpan/actor.userData.span))
      actor.castShadow=true
      const idle=characterIdle(actor,i*2.35)
      const fighter=member.powers.some(p=>p.appearance===mainAppearance(member.name,pose))
      motions.push(t=>{
        const phase=t*(fighter?1.65:1.04)+i*2.35
        const lean=Math.max(0,Math.sin(phase))**6
        idle(t)
        pivot.rotation.y=heading+(whale?.09:.18)*Math.sin(phase*.72)
        pivot.rotation.x=(fighter?.05:.025)*lean-.01
        pivot.rotation.z=.018*Math.sin(phase)
        if(whale){
          actor.position.y=.044*Math.sin(phase)
          pivot.rotation.x=.14*Math.cos(phase)
        }
      })
    })
  }
  group.userData.select=select
  group.userData.animate=t=>motions.forEach(move=>move(t))
  select(featured[0].name)
  return group
}
