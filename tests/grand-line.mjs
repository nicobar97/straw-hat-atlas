import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {landmarks,landmarkPoint,totto} from '../src/data/sea-chart.js'
import {journey} from '../src/data/places.js'
import {sailingCourse,shiftStation} from '../src/data/course.js'
import {siteWidth,time} from '../src/scene/tide.js'
import {archipelago} from '../src/scene/archipelago.js'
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
for(const point of totto){
  const pos=landmarkPoint(point)
  for(const path of route)for(let k=0;k<=128;k++){
    const ship=path.at(k/128)
    assert(Math.hypot(pos.x-ship.x,pos.y-ship.y)>12,point.name+' must leave a navigable passage')
  }
}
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
