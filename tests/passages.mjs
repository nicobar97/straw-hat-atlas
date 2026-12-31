import assert from 'node:assert/strict'
import {Group,Vector3,Euler} from 'three'
import {chartPoint,reverseMountain,belt,H,W,chartTilt} from '../src/data/chart.js'
import {journey} from '../src/data/places.js'
import {railway,sailingCourse,sailingHeading,anchorage} from '../src/data/course.js'
import {ridgeGeometry,mountainRun} from '../src/scene/ridge.js'
import {seaTrain} from '../src/scene/sea-train.js'
import {routeTrack,streamHeight} from '../src/scene/route-track.js'
import {knockUpStream} from '../src/scene/knock-up.js'
import {siteWidth} from '../src/scene/tide.js'
import {redLineGrid} from '../src/scene/red-line.js'
import {buildModel} from '../src/scene/models.js'
import {addHarbor} from '../src/scene/ships/harbor.js'
import {disposeModel} from '../src/scene/island-life.js'
import {below,submergeIsland,undersea} from '../src/scene/undersea.js'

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

// The Merry must be able to reach Dock 1 from open water. Checking just
// the berth misses a ship trapped inside the Shift Station triangle.
const tracks=railway.flatMap(line=>sample(line,Math.ceil(line.length)))
for(const globe of [true,false]){
  const arrival=sailingCourse(journey[16],journey[17],siteWidth,null,globe)
  const visit=routeTrack({kind:'visit',stop:17},globe)
  assert(distance(arrival.at(1),visit.at(0))<1e-6,'Merry stays at the same berth')
  assert(Math.cos(sailingHeading(arrival,1,globe).yaw-visit.heading.yaw)>.99,'Bow stays aligned at Dock 1')
  // Allow for the half-length of the hull, sleepers and sampling gaps.
  for(const p of sample(arrival))for(const q of tracks){
    assert(distance(p,q)>20,'Water 7 approach must clear the Sea Train tracks')
  }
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
// Project the tracked sea position back into the real island frame. This
// catches chart foreshortening, globe curvature and mismatched harbor slots.
function localPoint(p,port,globe){
  const width=siteWidth(port)
  if(!globe)return {x:(p.x-port.x)/width,z:(p.y-port.y)/width/Math.sin(chartTilt)}
  const normal=new Vector3(0,0,1).applyEuler(new Euler(p.y*Math.PI/H,p.x*2*Math.PI/W,0,'YXZ'))
  normal.applyEuler(new Euler(-port.y*Math.PI/H,-port.x*2*Math.PI/W,0,'XYZ'))
  return {x:normal.x*536/width,z:-normal.y*536/width}
}
const bank=redLineGrid(1),trench=undersea(world,flat)
for(const globe of [true,false]){
  const beat=(stop,kind)=>routeTrack({kind,stop},globe)
  const dive=beat(26,'dive'),enter=beat(26,'sail'),fish=beat(27,'visit')
  const surface=beat(27,'surface'),exit=beat(27,'sail')
  const arrive=beat(29,'sail'),zou=beat(30,'visit'),leave=beat(30,'sail')
  for(const [a,b] of [[dive,enter],[enter,fish],[fish,surface],[surface,exit],[arrive,zou],[zou,leave]]){
    assert(distance(a.at(1),b.at(0))<1e-6,'Continuous approach at '+b.beat.stop)
    assert.equal(a.depth??0,b.depth??0)
    assert(Math.cos(a.heading.yaw-b.heading.yaw)>.99,'Heading at '+b.beat.kind)
  }
  for(const visit of [fish,zou]){
    const port=journey[visit.beat.stop],model=buildModel(port,true)
    const dock=addHarbor(model,port.id).getObjectByName('ship-thousand-sunny')
    const {x,z}=localPoint(visit.at(.5),port,globe)
    assert(Math.hypot(x-dock.position.x,z-dock.position.z)<1e-6)
    if(visit===fish){
      submergeIsland(model)
      const shell=model.getObjectByName('Ryugu bubble')
      assert(shell.layers.isEnabled(below))
      const inside=p=>Math.hypot(p.x,p.z,shell.position.y)<shell.geometry.parameters.radius
      assert(inside({x,z})&&Math.abs(x)<.01&&z>.93)
      for(const path of [enter,surface]){
        const points=sample(path).map(p=>localPoint(p,port,globe))
        assert(points.every(p=>Math.hypot(p.x,p.z)>.94),'Clear of the sand')
        assert.equal(points.filter((p,i)=>i&&inside(p)!==inside(points[i-1])).length,1)
      }
    }else{
      assert(x<-.36&&Math.hypot(x+.266,z-.338)<.46,'Close beside the western foreleg')
      for(const point of [...sample(arrive),...sample(leave)]){
        const p=localPoint(point,port,globe)
        for(const u of [-.266,.266])for(const v of [-.338,.338])
          assert(Math.hypot(p.x-u,p.z-v)>.156+.2,'Clear of all four legs')
        assert(Math.hypot(p.x,p.z-.94)>.093+.2,'Clear of the trunk')
      }
    }
    disposeModel(model)
  }
  let prevX=-Infinity
  for(const path of [dive,enter,surface,exit])for(let i=0;i<=400;i++){
    const p=path.at(i/400)
    assert(p.x>=prevX-1e-6,'Sail east through the chart seam')
    prevX=p.x
    const col=Math.round(((p.x-W/2)*4096/W-bank.xs[0])/bank.step)
    const row=1+Math.round((p.y*4096/W+1042.5-bank.ys[1])/bank.step)
    if(bank.shore[row*bank.xs.length+col]>-12)assert.equal(path.depth,1,'Submerged under the Red Line')
    if(path.depth>=.5){
      trench({...p,globe,x:p.x>W/2?p.x-W:p.x})
      const reef=(globe?world:flat).getObjectByName('Red Line submarine passage')
      assert(reef.layers.isEnabled(below)&&!reef.layers.isEnabled(0))
      if(!globe)assert(Math.abs(reef.position.x+p.x)<1e-6)
    }
  }
}
console.log('Verified channel crossings, Rocketman, Knock Up Stream, Fish-Man Island and Zou in both projections')
