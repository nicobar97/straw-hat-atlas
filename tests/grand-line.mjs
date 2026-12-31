import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {landmarks,landmarkPoint,totto} from '../src/data/sea-chart.js'
import {journey} from '../src/data/places.js'
import {sailingCourse,shiftStation} from '../src/data/course.js'
import {siteWidth,time} from '../src/scene/tide.js'
import {archipelago} from '../src/scene/archipelago.js'
import {treats} from '../src/scene/totto-land.js'
import {scenery} from '../src/scene/scenery.js'
import {buildModel} from '../src/scene/models.js'
import {disposeModel} from '../src/scene/island-life.js'
import {strangeSeas} from '../src/scene/strange-seas.js'
import {seaTrain} from '../src/scene/sea-train.js'
const globe=new Group(),flat=new Group()
const islands=archipelago(globe,flat),weather=strangeSeas(globe,flat)
const train=seaTrain(globe,flat)
assert.equal(totto.length,35)
assert.equal(new Set(totto.map(p=>p.name)).size,totto.length)
assert(landmarks.every(p=>Number.isFinite(p.x+p.y)))
assert(islands.surf.every(p=>Number.isFinite(p.x+p.y)&&p.extra))
const v=new Vector3()
for(const name of ['Paradise','New World','Totto Land','Florian Triangle, Gates of Justice and Jaya','Tarai Current','Florian fog']){
  const mesh=globe.getObjectByName(name)
  assert(mesh?.isMesh)
  const {position}=mesh.geometry.attributes
  for(let i=0;i<position.count;i++){
    const r=v.fromBufferAttribute(position,i).length()
    assert(r>.98&&r<1.17,name+' must be at sea level or above')
  }
  if(name==='Tarai Current'||name==='Florian fog')assert.equal(mesh.material.uniforms.clock,time)
}
const route=[31,32].map(id=>sailingCourse(journey[id-1],journey[id],siteWidth))
const main=journey[31],cake=buildModel(main,false)
const [{radii}]=cake.userData.coasts
const profiles=new Set(),shores=[]
for(const [i,point] of totto.entries()){
  const pos=landmarkPoint(point)
  const s=scenery(157),radius=treats(s,0,0,point.name,i)
  const mesh=s.geometry(),p=mesh.attributes.position
  const elevations=[]
  for(let j=0;j<p.count;j++){
    const height=p.getY(j)
    assert(height>=-1&&height<16&&Math.hypot(p.getX(j),p.getZ(j))<radius*1.1,point.name)
    // Ignore color, footing angle and beach irregularity when comparing models.
    if(height>2.5)elevations.push(height.toFixed(2))
  }
  assert(Math.max(...elevations)>6.5,point.name)
  profiles.add(elevations.sort().join(','))
  mesh.dispose()
  const dx=pos.x-main.x,dz=pos.y-main.y
  assert(Math.hypot(dx,dz)>Math.max(...radii)*siteWidth(main),point.name)
  radii.forEach((value,k)=>{
    const angle=k*2*Math.PI/radii.length,r=value*siteWidth(main)
    const gap=Math.hypot(dx-r*Math.sin(angle),dz-.92*r*Math.cos(angle))-radius
    assert(gap>3,point.name+' must leave water along the beach at Whole Cake')
  })
  for(const other of shores){
    const gap=Math.hypot(pos.x-other.x,pos.y-other.y)-other.radius-radius
    assert(gap>3,point.name+' must have a separate shore from '+other.name)
  }
  shores.push({...pos,name:point.name,radius})
  for(const path of route)for(let k=0;k<=128;k++){
    const ship=path.at(k/128)
    assert(Math.hypot(pos.x-ship.x,pos.y-ship.y)>12,point.name+' must leave a navigable passage')
  }
}
disposeModel(cake)
assert.equal(profiles.size,totto.length,'Each confection needs its own silhouette')
for(const sphere of [true,false]){
  const view={globe:sphere,extra:true,zoom:8,...shiftStation}
  weather(view);islands.draw(view);train(view)
  const map=sphere?globe:flat
  assert(map.children.every(m=>m.visible))
  const railway=map.getObjectByName('Sea Train')
  assert(railway.visible)
  if(!sphere){
    const p=railway.geometry.attributes.position
    for(let i=0;i<p.count;i++)if(p.getZ(i)>4){
      assert(Math.abs(p.getY(i)+shiftStation.y)<6,'Station foundations')
    }
  }
  view.extra=false
  weather(view);islands.draw(view)
  assert(!map.getObjectByName('Totto Land').visible)
}
console.log('Verified Grand Line landforms, weather, the sea train stations and a clear Totto Land passage')
