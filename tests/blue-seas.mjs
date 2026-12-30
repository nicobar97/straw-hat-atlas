import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {W,H} from '../src/data/chart.js'
import {blueLands} from '../src/data/sea-chart.js'
import {blueSeas} from '../src/scene/blue-seas.js'
import {shelf} from '../src/scene/tide.js'

const world=new Group(),flat=new Group()
const {draw,surf}=blueSeas(world,flat)
assert.equal(blueLands.filter(p=>p.kind==='wall').length,3)
assert.equal(world.children.length,5)
assert.equal(flat.children.length,0)
draw({globe:false,x:-1732,y:-225,extra:true})
assert.equal(flat.children.length,world.children.length)
const v=new Vector3()
for(const mesh of world.children){
  const chart=flat.getObjectByName(mesh.name)
  const [a,b,c]=chart.children
  assert.equal(a.geometry,b.geometry)
  assert.equal(c.position.x-a.position.x,W*2)
  const globe=mesh.geometry.attributes.position
  const chartPos=b.geometry.attributes.position
  assert.equal(chartPos.count,globe.count)
  const samples=[]
  for(let i=0;i<globe.count;i++){
    v.fromBufferAttribute(globe,i)
    const height=chartPos.getZ(i)
    assert(Math.abs((v.length()-1)*536-height)<.001)
    assert(Math.abs(Math.atan2(v.x,v.z)*W/(2*Math.PI)-chartPos.getX(i))<.001)
    assert(Math.abs(Math.asin(v.y/v.length())*H/Math.PI+height*.67-chartPos.getY(i))<.001)
    samples.push(height)
  }
  assert(samples.some(y=>y<0)&&samples.some(y=>y>18),'Submerged foot and skyline for '+mesh.name)
}
assert(surf.every(p=>Number.isFinite(p.x+p.y+p.r)))
const shore=shelf(false,[],surf)
assert(shore.image.data.some(x=>x>200))
assert(shore.image.data.every((x,i)=>!(i%2)||!x))
for(const globe of [true,false]){
  draw({globe,x:0,y:0,extra:false})
  const scene=globe?world:flat
  assert(!scene.getObjectByName('Kingdoms, outposts and bridges').visible)
  assert.equal(scene.children.filter(m=>m.visible).length,4)
}
console.log('Verified raised shores, settlements, wave depth and chart wrap in all four Blues')
