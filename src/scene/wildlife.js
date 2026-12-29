import {H} from '../data/chart.js'
import * as T from 'three'
import {habitats} from '../data/wildlife.js'
import {time,chartTilt} from './tide.js'
import {sculpt} from './sculpt.js'
import {seaKings} from './sea-kings.js'
import {join} from './passages.js'

const {sin,cos,PI}=Math
const ink=0x17142d,cream=0xffe6a3,white=0xfffbee,coral=0xff5030
const sides=[-1,1]
const foam=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide})

function seaCat(){
  const {oval,spike,bend,eyes,mesh}=sculpt()
  oval(white,-7,4,0,21,13,14)
  bend(0xef8933,[[-23,-6,0],[-28,8,0],[-37,14,0]],4)
  for(const s of sides)oval(0xf47934,-41,18,s*5,9,3,5,-.74,s*.52)
  oval(white,10,21,0,17,17,20)
  for(const s of sides){
    spike(0xef8433,[5,31,s*12],[1,46,s*21],9)
    spike(0xff9f9e,[10,32,s*13],[5,43,s*20],5)
    oval(white,23,22,s*6,7,6,8)
    oval(white,21,7,s*13,8,6,6)
    for(const d of [-1,1])spike(ink,[24,22,s*10],[24,22+d*4,s*29],.95,.36)
  }
  for(const z of [-7,0,7])oval(0xf78a29,8,36,z,8,2.5,3,.04,-z*.05)
  eyes(20,31,10,4.8)
  oval(0xa73548,29,26,0,2.6,2.3,3.3)
  for(const s of sides)bend(ink,[[30,25,0],[30,22,s*3],[30,23,s*7]],.58)
  return mesh()
}

function islandWhale(){
  const {oval,bend,eyes,mesh}=sculpt()
  const blue=0x354c81,jet=sculpt()
  oval(blue,4,2,0,36,21,19)
  oval(blue,22,6,0,22,21,19)
  oval(0xb3cfeb,24,0,0,21,8,18)
  bend(blue,[[-19,-5,0],[-32,4,0],[-38,14,0]],6)
  for(const s of sides){
    oval(blue,-41,16,s*10,8,3,14,-.27,s*-.34)
    oval(0x27355b,-8,2,s*20,13,4,7,-.2,s*.32)
    jet.bend(0x9fefff,[[0,-2,0],[0,13,2*s],[-3,20,8*s],[-6,18,13*s]],1.65)
    jet.oval(0xe4ffff,-6,17,13*s,2.4,3.5,2)
    jet.oval(0xc0fbff,-8,12,16*s,1.4,2,1.4)
  }
  eyes(29,15,15,4)
  const whale=mesh(),spray=jet.mesh()
  spray.position.set(10,22,0)
  whale.add(spray)
  return whale
}

function fightingFish(){
  const {oval,spike,eyes,mesh}=sculpt()
  oval(coral,-3,9,0,26,15,14)
  oval(0xd43722,15,12,0,15,16,18)
  oval(0xffac55,28,10,0,8,8,13)
  for(const s of sides){
    oval(ink,34,14,s*5,2,2,2.5)
    spike(cream,[12,20,s*12],[9,25,s*24],6,3.6)
    spike(cream,[9,25,s*24],[14,38,s*28],3.7)
    oval(0xffad31,-10,8,s*14,12,3,7,-.4,s*.4)
  }
  for(const d of [-1,1])oval(0xffab2a,-31,10+d*6,0,13,5,4,-d*.8)
  for(let i=0;i<3;i++)spike(0xffab2a,[-3-i*6,21-i*2,0],[-12-i*6,33-i*3,0],5)
  eyes(22,22,12,5)
  return mesh()
}

// Position the foam around the section breaking the surface, below the head.
const waterlines={
  striped:[-24,.65,1.32],whiskered:[-29,.44,.87],hooded:[-19,.42,.95],spiked:[0,1.23,1.64],
  whale:[0,1.06,1.22],cat:[0,.75,.91],fish:[0,.75,.93]
}
function ripples(){
  const arcs=[]
  for(let i=0;i<2;i++)for(let j=0;j<7;j++){
    const arc=new T.RingGeometry(.93+.025*i,1,13,1,j*.898+i*.4,.47+.22*sin(j*12.7+i))
    arc.rotateX(-PI/2).scale(45+i*11,1,18+i*7)
    arcs.push([arc,0,0,0,i?0x83eaff:0xe6ffff])
  }
  return join(arcs,foam)
}

// The reference turntable and atlas share the same model factories.
export const animalModels={...seaKings,cat:seaCat,whale:islandWhale,fish:fightingFish}

export function surfaceMotion(body,spray,phase){
  body.position.y=2.3*sin(phase)
  body.rotation.set(.06*cos(phase),0,.052*sin(phase+.6))
  if(spray)spray.scale.setScalar(.15+.85*T.MathUtils.smoothstep(cos(phase),-.8,.6))
}

export function wildlife(world,flat){
  const models=Object.fromEntries(Object.entries(animalModels).map(([id,build])=>[id,build()]))
  const rings=ripples()
  const animals=habitats.flatMap(h=>h.sightings).map(({x,y,heading,scale,model})=>{
    const globeSite=new T.Group(),chartSite=new T.Group()
    globeSite.rotation.set(PI*y/H,PI*x/1800,0,'YXZ')
    globeSite.position.set(0,0,1.001).applyQuaternion(globeSite.quaternion)
    globeSite.rotateX(PI/2)
    // Project the same Y-up model onto the chart's water plane like the islands.
    chartSite.matrixAutoUpdate=false
    chartSite.matrix.set(1,0,0,0, 0,cos(chartTilt),-sin(chartTilt),0, 0,1,0,.4, 0,0,0,1)
    world.add(globeSite);flat.add(chartSite)
    const group=new T.Group(),body=models[model].clone(),wake=rings.clone()
    const [center,rx,rz]=waterlines[model]
    wake.position.x=center
    group.add(body,wake)
    const spray=model==='whale'?body.children[0]:null
    return {globeSite,chartSite,group,body,spray,wake,rx,rz,x,y,scale,heading}
  })
  const normal=new T.Vector3()
  return function update(view){
    const size=view.wildlife?.6*(1-T.MathUtils.smoothstep(view.zoom,2.7,4.4)):0
    for(const [i,a] of animals.entries()){
      const {globeSite,chartSite,group,body,wake,x,y,scale,heading}=a
      const site=view.globe?globeSite:chartSite
      const depth=view.globe?normal.copy(globeSite.position).applyQuaternion(world.quaternion).z:1
      const fade=T.MathUtils.smoothstep(depth,0,.26)
      site.visible=size*fade>0
      if(!site.visible)continue
      if(group.parent!==site)site.add(group)
      if(!view.globe){
        chartSite.matrix.setPosition((x-view.x+5400)%3600-1800,view.y-y,.4)
        chartSite.matrixWorldNeedsUpdate=true
      }
      const phase=time.value*.95+i*2.4
      group.scale.setScalar(fade*size*scale/(view.globe?536:1))
      group.rotation.y=heading+.085*sin(.65*phase)
      surfaceMotion(body,a.spray,phase)
      const pulse=1+.074*sin(phase-.9)
      wake.scale.set(a.rx*pulse,1,a.rz*pulse)
      wake.rotation.y=.07*cos(phase)
    }
  }
}
