import {H,W,belt} from '../src/data/chart.js'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {places} from '../src/data/places.js'
import {habitats} from '../src/data/wildlife.js'
import {wildlife} from '../src/scene/wildlife.js'
import {siteWidth,time} from '../src/scene/tide.js'

const sightings=habitats.flatMap(h=>h.sightings)
const kings=habitats.filter(h=>h.name.endsWith('Sea King'))
assert.equal(new Set(kings.map(h=>h.sightings[0].model)).size,4)
for(const h of kings){
  assert.deepEqual(new Set(h.sightings.map(a=>a.y)),new Set([-belt,belt]))
}
const world=new Group(),flat=new Group()
const draw=wildlife(world,flat)
const view={globe:false,x:1750,y:100,zoom:1,wildlife:true}
draw(view)
flat.updateMatrixWorld()
const designs=new Set()
for(const h of kings){
  const models=h.sightings.map(a=>flat.children[sightings.indexOf(a)].children[0].children[0])
  assert.equal(models[0].geometry,models[1].geometry)
  designs.add(models[0].geometry)
}
assert.equal(designs.size,kings.length,'Sea King designs must use distinct meshes')
for(const [i,a] of sightings.entries()){
  const {x,y,model}=a
  if(model==='fish')assert.ok(y<places[29].y&&Math.abs(x-places[29].x)<70)
  if(model==='cat')assert.ok(Math.hypot(x-places[13].x,y-places[13].y)<130)
  if(model==='whale')assert.ok(x>places[27].x&&x<places[28].x+W&&Math.abs(y)<125)
  for(const p of places){
    const dx=((x-p.x+5400)%3600-1800)*Math.cos(y*Math.PI/H)*Math.PI*536/1800
    const dy=(y-p.y)*Math.PI*536/H
    assert.ok(Math.hypot(dx,dy)>siteWidth(p)+50*a.scale,model+' overlaps '+p.name)
  }
  const pos=flat.children[i].getWorldPosition(new Vector3())
  assert.equal(flat.children[i].children[0].scale.x,.6*a.scale)
  assert.equal(pos.x,(x-view.x+5400)%3600-1800)
  assert.equal(pos.y,view.y-y)
}

// A projection switch or advancing the tide must never relocate an animal.
view.globe=true
for(const [i,{x,y}] of sightings.entries()){
  world.rotation.set(-y*Math.PI/H,-x*Math.PI/1800,0,'ZXY')
  time.value+=3
  draw(view)
  const site=world.children[i]
  assert.ok(site.visible&&site.children.length)
  assert.ok(Math.abs(site.children[0].scale.x*536-.6*sightings[i].scale)<1e-6)
  assert.ok(site.getWorldPosition(new Vector3()).distanceTo(new Vector3(0,0,1.001))<1e-6)
}
draw({...view,zoom:5})
assert.ok(world.children.every(s=>!s.visible))
draw({...view,globe:false,wildlife:false})
assert.ok(flat.children.every(s=>!s.visible))
console.log(sightings.length,'sea life placements, projection changes and layer visibility OK')
