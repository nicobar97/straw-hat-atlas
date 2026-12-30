import {Group,Vector3} from 'three'
import {miniatureHeight,miniatureScale} from '../data/character-heights.js'
import {mainAppearance} from '../data/shapes.js'
import {islandCast} from '../data/island-cast.js'
import {placeCharacter} from './voyage.js'
import {characterIdle} from './characters/idle.js'

// First billing for the local encounter. Fill spare positions from the actual
// visit roster. The two visits to Water 7 and Sabaody share only the terrain.
const leads={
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

// Project the combined solid mesh onto a local height field. This also works
// on decks, sky islands and bridges where a coastline cannot locate the floor.
const seats=new Map()
function landingSpots(mesh,id){
  const {index,attributes:{position}}=mesh.geometry
  const key=id+':'+position.count
  if(seats.has(key))return seats.get(key)
  const n=81,step=.03,mid=(n-1)/2
  const heights=new Float32Array(n*n)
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
      if(u>=0&&v>=0&&u+v<=1)heights[j*n+k]=Math.max(heights[j*n+k],a.y+u*b.y+v*c.y)
    }
  }
  const options=[]
  for(let j=2;j<n-2;j++)for(let k=2;k<n-2;k++){
    const i=j*n+k,y=heights[i]
    // Ignore breakers, moats and the wet edge of the beach.
    if(y<.07)continue
    const x=(k-mid)*step,z=(j-mid)*step
    const flat=Math.max(Math.abs(heights[i-2]-y),Math.abs(heights[i+2]-y),
      Math.abs(heights[i-2*n]-y),Math.abs(heights[i+2*n]-y))
    const front=.34*x+.94*z,side=.94*x-.34*z
    // Trace the close-up camera's sight line from ankle height. Prefer
    // clearings over an otherwise flat spot behind a tower or tree.
    let obstacle=0
    const dx=id===18?1.15:.35
    for(let d=2;d<=32&&j+d<n;d++){
      const col=k+Math.round(d*dx)
      if(col>=n-1)break
      const ray=(j+d)*n+col
      obstacle=Math.max(obstacle,Math.max(heights[ray-1],heights[ray],heights[ray+1])-y-.04-.32*d*step)
    }
    const cost=Math.abs(front-.69)+Math.min(1,flat*9)+Math.abs(y-.2)*.54
    options.push({x,y,z,side,cost:cost+Math.min(2,obstacle*6)})
  }
  const spots=[]
  for(const target of [0,-.45,.45]){
    let best,score=Infinity
    for(const o of options){
      if(spots.some(s=>Math.abs(s.side-o.side)<.26))continue
      const value=o.cost+1.6*Math.abs(target-o.side)
      if(value<score){score=value;best=o}
    }
    if(best)spots.push(best)
  }
  // The park wheel and its trees overhang the walkable roots.
  if(id===21||id===26)spots.splice(0,3,
    {x:0,y:.12,z:.824,side:0},{x:-.55,y:.12,z:.516,side:-.48},{x:.59,y:.12,z:.49,side:.46})
  if(id===33)spots[2]={x:.63,y:1.002,z:.36,side:.45}
  seats.set(key,spots)
  return spots
}

export function addIslandActors(model,place){
  const cast=islandCast(place)
  if(!cast.length)return
  const terrain=model.children.at(-1)
  const spots=landingSpots(terrain,place.id)
  const group=new Group()
  group.name='Island cast'
  group.userData.life='cast'
  model.add(group)
  const order=[...new Set([...(leads[place.id]??[]),...cast.map(c=>c.name)])]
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
      const whale=member.name==='Laboon'
      if(whale) pivot.position.set(place.id===8?1.04:.75,-.10,place.id===8?.08:.72)
      else pivot.position.set(x,y-.002,z)
      pivot.rotation.y=.35-side*1.12
      group.add(pivot)
      const pose=i===0&&appearance?appearance:member.appearance
      const cm=miniatureHeight(member.name,pose,member.stop)
      const height=whale?.44:.26*miniatureScale(cm)
      const actor=placeCharacter(pivot,member.name,0,0,0,height,0,pose,true,member.stop)
      // Budget for wide poses, including articulated parts, independently of billing.
      actor.scale.setScalar(Math.min(height,(whale?.54:.59)/actor.userData.span))
      actor.castShadow=true
      const idle=characterIdle(actor,i*2.35)
      const fighter=member.powers.some(p=>p.appearance===mainAppearance(member.name,pose))
      motions.push(t=>{
        const phase=t*(fighter?1.65:1.04)+i*2.35
        const lean=Math.max(0,Math.sin(phase))**6
        idle(t)
        pivot.rotation.y=.35-side*1.12+.18*Math.sin(phase*.72)
        pivot.rotation.x=(fighter?.135:.05)*lean-.02
        pivot.rotation.z=.035*Math.sin(phase)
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
