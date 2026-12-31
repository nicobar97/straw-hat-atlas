import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {W,H,chartPoint} from '../src/data/chart.js'
import {blueLands} from '../src/data/sea-chart.js'
import {blueLanding,blueSeas,globeOutline} from '../src/scene/blue-seas.js'
import {shelf} from '../src/scene/tide.js'
import {redLineShore,capBlend,capShore} from '../src/scene/red-line.js'

const world=new Group(),flat=new Group()
// A square on the source chart must stay square on the tangent plane,
// from the Yotsuba headland to the Land of Ice on the opposite hemisphere.
for(const [x,y] of [[3506,212],[2798,258],[2899,430],[2615,717],[1334,195],[399,1866],[3087,1865]]){
  const project=(u,v)=>{
    const p=chartPoint(u,v),lon=2*Math.PI*p.x/W,lat=p.y*Math.PI/H
    return new Vector3(Math.sin(lon)*Math.cos(lat),-Math.sin(lat),Math.cos(lon)*Math.cos(lat))
  }
  const outline=globeOutline([x-25,y-25,x+25,y-25,x+25,y+25,x-25,y+25,x,y])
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
const villages=blueLands.map(blueLanding).filter(Boolean)
const checked=new Set()
for(const mesh of world.children){
  const chart=flat.getObjectByName(mesh.name)
  const [a,b,c]=chart.children
  assert.equal(a.geometry,b.geometry)
  assert.equal(c.position.x-a.position.x,W*2)
  const globe=mesh.geometry.attributes.position
  const chartPos=b.geometry.attributes.position
  const terrain=mesh.name.startsWith('Four Blues')
  if(terrain)assert.notEqual(chartPos.count,globe.count)
  else assert.equal(chartPos.count,globe.count)
  const samples=[]
  for(let i=0;i<globe.count;i++){
    v.fromBufferAttribute(globe,i)
    if(terrain){
      const height=(v.length()-1)*536
      assert(Number.isFinite(height)&&height>=-3.001&&height<100)
      if(height>=0){
        v.normalize()
        const x=2048+Math.atan2(v.x,v.z)*4096/(2*Math.PI)
        const y=1042.5-Math.asin(v.y)*2085/Math.PI
        const polar=capBlend(Math.hypot(v.x,v.z))
        const bank=redLineShore(x,y)*(1-polar)+capShore(v.x,v.z,v.y<0)*polar
        assert(bank<-10,mesh.name+' must leave water between the islands and the Red Line')
      }
      samples.push(height)
      continue
    }
    const height=chartPos.getZ(i)
    assert(Math.abs((v.length()-1)*536-height)<.001)
    // Buildings scale about their own harbour and preserve height and area.
    // The three long bridges remain aligned with their measured endpoints.
    const x=chartPos.getX(i),z=height*.67-chartPos.getY(i)
    const town=villages.find(p=>Math.hypot(p.x-x,p.y-z)<(p.kind==='glacier'?36:16))
    let u=x,w=z
    if(town){
      checked.add(town)
      const depth=Math.sqrt(Math.min(1,2*H/W*Math.cos(town.y*Math.PI/H)))
      u=town.x+(x-town.x)/depth
      w=town.y+(z-town.y)*depth
    }
    assert(Math.abs(Math.atan2(v.x,v.z)*W/(2*Math.PI)-u)<.001)
    assert(Math.abs(-Math.asin(v.y/v.length())*H/Math.PI-w)<.001)
    samples.push(height)
  }
  assert(samples.some(y=>y<0)&&samples.some(y=>y>18),'Submerged foot and skyline for '+mesh.name)
}
assert.equal(checked.size,villages.length)
assert(surf.every(p=>Number.isFinite(p.x+p.y+p.r)&&typeof p.chartOnly==='boolean'))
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
