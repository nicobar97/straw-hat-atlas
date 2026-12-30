import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {W,H} from '../src/data/chart.js'
import {ridgeGeometry} from '../src/scene/ridge.js'
import {poolRadius} from '../src/scene/tide.js'
import {ocean} from '../src/scene/ocean.js'

// Across a single latitude, XADS181's northern headlands and southern
// hook alternate between rock and open water. A single width cannot fit.
const landmarks=[
  [[1680,440,true],[2200,440,false],[2280,440,true],
   [2100,1575,true],[2160,1575,false],[2200,1575,true]],
  [[-270,470,true],[-270,550,false],[350,205,true],[350,440,false]]
]
const globe=ridgeGeometry('globe'),sphere=globe.attributes.position
const v=new Vector3()
// Outside the polar transition the two meshes still follow the same
// coordinates. At each pole the two sides must share a strip of land.
const projected=[],joins=[[],[]]
for(let i=0;i<sphere.count;i++){
  v.fromBufferAttribute(sphere,i)
  const radius=v.length()
  v.normalize()
  if(Math.hypot(v.x,v.z)>.33)projected.push(i)
  if(Math.abs(v.z)<1e-7&&radius>1.003)joins[Number(v.y<0)].push(i)
}
let offset=0
for(const side of [0,1]){
  const flat=ridgeGeometry('flat',side),paper=flat.attributes.position
  const samples=landmarks[side].map(()=>false)
  for(let i=0;i<paper.count;i++){
    const x=paper.getX(i),y=-paper.getY(i)
    const lon=x*2*Math.PI/W+side*Math.PI,lat=y*Math.PI/H
    if(Math.cos(lat)>.33){
      v.fromBufferAttribute(sphere,projected[offset++]).normalize()
      assert(Math.abs(v.x-Math.sin(lon)*Math.cos(lat))<1e-6)
      assert(Math.abs(v.z-Math.cos(lon)*Math.cos(lat))<1e-6)
      assert(Math.abs(v.y+Math.sin(lat))<1e-6)
    }
    if(paper.getZ(i)<=0)continue
    for(const [j,[u,w]] of landmarks[side].entries()){
      if(Math.hypot(x*4096/W+(side?0:2048)-u,y*2085/H+1042.5-w)<5)samples[j]=true
    }
  }
  assert.deepEqual(samples,landmarks[side].map(p=>p[2]))
  flat.dispose()
}
assert.equal(offset,projected.length)
const faces=globe.index.array,neighbors=new Uint8Array(sphere.count)
const a=new Vector3(),b=new Vector3()
for(let i=0;i<faces.length;i+=3){
  v.fromBufferAttribute(sphere,faces[i])
  a.fromBufferAttribute(sphere,faces[i+1])
  b.fromBufferAttribute(sphere,faces[i+2])
  assert(v.dot(a.cross(b))>0,'Collapsed or inverted triangle')
  for(let j=0;j<3;j++){
    const z=sphere.getZ(faces[i+(j+1)%3])
    if(Math.abs(z)>1e-7)neighbors[faces[i+j]]|=z>0?1:2
  }
}
for(const join of joins){
  assert(join.some(i=>sphere.getX(i)<-.035)&&join.some(i=>sphere.getX(i)>.035))
  assert(join.every(i=>neighbors[i]===3),'Both halves must use the same polar vertices')
}
globe.dispose()

for(const fine of [false,true]){
  const model=ridgeGeometry('local',0,fine),p=model.attributes.position
  for(let i=0;i<p.count;i++)assert(Math.hypot(p.getX(i),p.getZ(i))<poolRadius)
  model.dispose()
}

// Even on the back of the globe, the waves and surf must use the same
// longitude as the land. The two UV edges meet at the antimeridian.
const sea=ocean(false,[]),{position,uv}=sea.geometry.attributes
for(let i=0;i<position.count;i++){
  const lon=(uv.getX(i)-.5)*2*Math.PI,lat=(uv.getY(i)-.5)*Math.PI
  assert(Math.abs(position.getX(i)-Math.sin(lon)*Math.cos(lat))<1e-6)
  assert(Math.abs(position.getZ(i)-Math.cos(lon)*Math.cos(lat))<1e-6)
  assert(Math.abs(position.getY(i)-Math.sin(lat))<1e-6)
}
sea.geometry.dispose()
sea.material.uniforms.depthMap.value.dispose()
sea.material.dispose()
console.log('Verified Red Line headlands, polar joins, globe projection, cutaway bounds and ocean coordinates')
