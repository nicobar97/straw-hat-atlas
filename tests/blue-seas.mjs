import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {W,H,chartPoint} from '../src/data/chart.js'
import {blueLands} from '../src/data/sea-chart.js'
import {blueSeas,eastBlueOutline} from '../src/scene/blue-seas.js'
import {shelf} from '../src/scene/tide.js'

const world=new Group(),flat=new Group()
// A square on the source chart must stay square on the tangent plane,
// even at the latitude of the northern Yotsuba and Frauce headlands.
for(const [x,y] of [[3506,212],[2798,258],[2899,430],[2615,717]]){
  const project=(u,v)=>{
    const p=chartPoint(u,v),lon=2*Math.PI*p.x/W,lat=p.y*Math.PI/H
    return new Vector3(Math.sin(lon)*Math.cos(lat),-Math.sin(lat),Math.cos(lon)*Math.cos(lat))
  }
  const outline=eastBlueOutline([x-25,y-25,x+25,y-25,x+25,y+25,x-25,y+25,x,y])
  const [a,b,c,,center]=Array.from({length:5},(_,i)=>project(outline[2*i],outline[2*i+1]))
  assert(center.distanceTo(project(x,y))<1e-8)
  assert(Math.abs(a.distanceTo(b)/b.distanceTo(c)-1)<1e-5)
}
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
  const east=mesh.name==='Four Blues · EN'
  if(east)assert.notEqual(chartPos.count,globe.count)
  else assert.equal(chartPos.count,globe.count)
  const samples=[]
  for(let i=0;i<globe.count;i++){
    v.fromBufferAttribute(globe,i)
    if(east){
      const height=(v.length()-1)*536
      assert(Number.isFinite(height)&&height>=-3&&height<100)
      samples.push(height)
      continue
    }
    const height=chartPos.getZ(i)
    assert(Math.abs((v.length()-1)*536-height)<.001)
    if(mesh.name.startsWith('Kingdoms')&&chartPos.getX(i)>0&&chartPos.getY(i)>0){
      assert(Math.abs(Math.atan2(v.x,v.z)*W/(2*Math.PI)-chartPos.getX(i))<13)
      assert(Math.abs(Math.asin(v.y/v.length())*H/Math.PI+height*.67-chartPos.getY(i))<8)
      samples.push(height)
      continue
    }
    assert(Math.abs(Math.atan2(v.x,v.z)*W/(2*Math.PI)-chartPos.getX(i))<.001)
    assert(Math.abs(Math.asin(v.y/v.length())*H/Math.PI+height*.67-chartPos.getY(i))<.001)
    samples.push(height)
  }
  assert(samples.some(y=>y<0)&&samples.some(y=>y>18),'Submerged foot and skyline for '+mesh.name)
}
assert(surf.every(p=>Number.isFinite(p.x+p.y+p.r)))
for(const flat of [true,false]){
  const matching=surf.filter(p=>p.chartOnly==null||p.chartOnly===flat)
  assert(matching.length<surf.length)
  assert.deepEqual(shelf(flat,[],surf).image.data,shelf(flat,[],matching).image.data)
}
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
