import assert from 'node:assert/strict'
import {Group,Vector3,Euler} from 'three'
import {chartPoint,reverseMountain,belt} from '../src/data/chart.js'
import {journey} from '../src/data/places.js'
import {railway,sailingCourse,sailingHeading,anchorage} from '../src/data/course.js'
import {ridgeGeometry,mountainRun} from '../src/scene/ridge.js'
import {seaTrain} from '../src/scene/sea-train.js'
import {routeTrack,streamHeight} from '../src/scene/route-track.js'
import {knockUpStream} from '../src/scene/knock-up.js'
import {siteWidth} from '../src/scene/tide.js'

const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const sample=(path,count=400)=>Array.from({length:count+1},(_,i)=>path.at(i/count))
const [town,pass,cape]=journey.slice(7,10)
for(const flat of [false,true]){
  const mesh=ridgeGeometry(flat?'flat':'globe')
  const run=mountainRun(mesh,flat),points=sample(run)
  const approach=sailingCourse(town,pass,siteWidth,run),exit=sailingCourse(pass,cape,siteWidth,run)
  assert(distance(approach.at(1),points[0])<1e-6)
  assert(distance(exit.at(0),points.at(-1))<1e-6)
  assert(distance(exit.at(1),anchorage(cape,siteWidth))<1e-6)
  assert(sample(exit).every(p=>distance(p,cape)>siteWidth(cape)+4))
  const inlet=chartPoint(...reverseMountain.inlet),outlet=chartPoint(...reverseMountain.outlet)
  assert(points[0].y < -belt-50&&points[0].x>pass.x)
  assert(distance(points[0],inlet)<4)
  assert(distance(points.at(-1),outlet)<5)
  assert(points.some(p=>distance(p,pass)<1))
  assert(points.at(-1).x>pass.x+90)
  // The junction moved north, while the outlet still meets Twin Cape.
  // Check both arms against the same chart lines that the dots follow.
  for(const p of points){
    const end=p.y<pass.y?inlet:outlet
    const dx=end.x-pass.x,dy=end.y-pass.y
    assert(Math.abs((p.x-pass.x)*dy-(p.y-pass.y)*dx)/Math.hypot(dx,dy)<1)
    assert(Math.abs(run.liftAt(p.x,end===inlet)-p.lift)<.002)
  }
  assert(points.every((p,i)=>!i||distance(p,points[i-1])<2))
  if(!flat){
    assert(Math.max(...points.map(p=>p.lift))>.19)
    assert(points[0].lift<.002&&points.at(-1).lift<.002)
  }
  for(const [i,p] of points.entries()){
    const {tilt,yaw,pitch}=run.heading(i/400)
    const rotation=new Euler(tilt,yaw,pitch)
    const bow=new Vector3(1,0,0).applyEuler(rotation)
    const up=new Vector3(0,1,0).applyEuler(rotation)
    assert(up.y>0,'The mast must never point down the screen')
    if(p.y<pass.y-25)assert(bow.x<0,'Face into the inlet')
    if(i>290)assert(bow.x>0,'Face toward Twin Cape')
  }
  mesh.dispose()
}

const train=sailingCourse(journey[17],journey[18],siteWidth)
const rail=railway[0],start=(siteWidth(journey[17])+14)/rail.length
const world=new Group(),flat=new Group(),update=seaTrain(world,flat)
for(const globe of [true,false]){
  for(let i=0;i<=100;i++){
    const progress=i/100,f=progress**2*(3-2*progress)
    const {x,y}=train.at(f)
    const heading=sailingHeading(train,f,globe)
    assert(distance({x,y},rail.at(start+train.length*f/rail.length))<1e-5)
    assert(Math.cos(heading.yaw)>.75)
    const view={x,y,globe,zoom:6}
    update(view,{beat:{transport:'train'},path:train,heading,progress})
    const root=globe?world:flat
    root.updateMatrixWorld()
    const engine=root.getObjectByName('Rocketman')
    assert(engine?.parent.visible)
    const origin=engine.getWorldPosition(new Vector3())
    if(globe)assert(Math.abs(origin.length()-1-1.98/536)<1e-6)
    else assert(origin.distanceTo(new Vector3(0,0,1.98))<1e-6)
    update(view,null)
    assert(!engine.parent.visible)
  }
}
const jet=knockUpStream(world,flat)
for(const globe of [true,false]){
  const approach=routeTrack({kind:'sky',stop:14},globe)
  const exit=routeTrack({kind:'sail',stop:14},globe)
  assert(distance(approach.at(0),anchorage(journey[14],siteWidth))<1e-6)
  assert(distance(approach.at(1),exit.at(0))<1e-6)
  assert(distance(exit.at(1),anchorage(journey[15],siteWidth))<1e-6)
  let height=0
  for(let i=0;i<=40;i++){
    approach.progress=i/40
    approach.wide=1
    const surface=approach.at(i/40)
    jet({...surface,globe},approach)
    const jetRoot=(globe?world:flat).getObjectByName('Knock Up Stream')
    const ship=jetRoot.getObjectByName('Merry on the stream')
    assert(ship.visible)
    const scale=globe?jetRoot.scale.y*536:jetRoot.matrix.elements[6]
    assert(Math.abs(ship.position.y*scale-approach.altitude-1.35)<1e-5)
    assert(approach.altitude>=height)
    height=approach.altitude
  }
  assert.equal(height,streamHeight)
}
console.log('Verified both channel crossings, ship attitude, route joins, Rocketman and the Knock Up Stream')
