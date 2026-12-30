import {sailingCourse,anchorage} from '../src/data/course.js'
import {W,H} from '../src/data/chart.js'
import {siteWidth} from '../src/scene/tide.js'
import {elders,playbackAt,routeFraming} from '../src/data/playback.js'
import {routeStage} from '../src/scene/route-stage.js'
import {voyage} from '../src/scene/voyage.js'
import {Group} from 'three'
import assert from 'node:assert/strict'
import {journey} from '../src/data/places.js'

const timeline=journey.map((_,i)=>playbackAt(i))
assert.deepEqual(timeline.flat().filter(b=>b.burst).map(b=>b.stop),[19,31,33])
assert.deepEqual(timeline[18].slice(-2).map(b=>b.kind),['sail','farewell'])
assert.equal(timeline[19][0].kind,'launch')
assert.deepEqual(timeline[21].slice(-2).map(b=>b.kind),['scatter','sail'])
assert.equal(timeline[21].at(-1).transport,'paw')
assert.equal(timeline[26][0].kind,'reunion')
assert.deepEqual(timeline[32].filter(b=>b.kind==='fight').map(b=>b.opponent),['Kaido','Black Maria','Queen','King','Kaido'])
const clashes=stop=>timeline[stop].filter(b=>b.kind==='fight')
assert.deepEqual(clashes(18).map(b=>b.defender),['base','hybrid','hybrid','hybrid'])
assert.deepEqual(clashes(27).map(b=>b.defender),['inflate','overdose','overdose'])
assert.deepEqual(clashes(32).map(b=>b.defender),['base','spider','hybrid','base','dragon'])
assert.deepEqual(clashes(33).map(b=>b.defender),['awakened','light','awakened'])
assert.equal(clashes(32)[0].appearance,'look-raid-redroc')
assert.equal(clashes(32)[1].appearance,'look-raid-demonio')
assert.equal(clashes(32)[3].costume,'unmasked')
assert.equal(clashes(32)[4].costume,'flaming-drum')
assert.equal(clashes(26)[0].costume,'pacifista')
assert.equal(clashes(26)[0].opponent,'PX-5')
assert.equal(clashes(15)[1].defender,'amaru')
assert.equal(clashes(31)[0].costume,'mirror-world')
assert.equal(clashes(20)[1].defender,'asgard')
assert.equal(clashes(22)[0].defender,'cobra')
assert.equal(clashes(28)[0].defender,'shinokuni')
assert.equal(clashes(29)[0].defender,'stone')
assert.equal(clashes(5)[0].hero,'Dracule Mihawk')
const kinds=stop=>timeline[stop].map(b=>b.kind)
assert.deepEqual(kinds(24),['visit','iceAge','fight','quake','sail'])
assert.deepEqual(kinds(28),['visit','duel','fight','sail'])
assert.deepEqual(kinds(29),['visit','cage','fight','fight','release','sail'])
assert.deepEqual(kinds(33).slice(-4),['elders','escape','haki','sail'])
assert.equal(timeline.flat().filter(b=>b.environment).length,16)
for(const [i,from] of journey.slice(0,-1).entries()){
  const to=journey[i+1],leg=sailingCourse(from,to,siteWidth)
  for(const [t,p] of [[0,from],[1,to]]){
    const port=anchorage(p,siteWidth)
    assert(Math.abs((leg.at(t).x-port.x)/W-Math.round((leg.at(t).x-port.x)/W))<1e-8)
    assert(Math.abs(leg.at(t).y-port.y)<1e-8)
    for(let j=0;j<=100;j++){
      const point=leg.at(j/100),dx=point.x-p.x
      const x=(dx-W*Math.round(dx/W))*Math.cos(p.y*Math.PI/H)
      assert(Math.hypot(x,point.y-p.y)>siteWidth(p)+5,from.name)
    }
  }
}
assert.equal(routeFraming(timeline[6],1,0),0)
assert.equal(routeFraming(timeline[6],1,.5),1)
assert.equal(routeFraming(timeline[6],2,0),1)
assert.equal(routeFraming(timeline[6],3,1),0)
assert.equal(routeFraming(timeline[6],4,.5),0)
const stage=routeStage()
let frame
const renderer={clearDepth(){},render(scene){frame=scene;scene.updateMatrixWorld();scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite),o.name))}}
for(let i=0;i<journey.length;i++){
 const v=voyage(i),deck=new Group()
 deck.add(v.root)
 const beats=timeline[i]
 assert.equal(beats.filter(b=>b.kind==='sail').length,Number(i<journey.length-1))
 for(const beat of beats){
   assert(beat.duration>0)
   for(const t of [0,.28,.55,.84,1]){
     stage.draw(renderer,beat,t,800,600,400,300,58,v,i%2===0)
     if(beat.kind==='fight'&&t===.55){
       assert.equal(frame.getObjectByName(beat.enemy).userData.appearance,beat.defender)
       if(beat.costume==='pacifista')assert(frame.getObjectByName('Laser emitter'))
       if(beat.power==='redroc'){
         assert(frame.getObjectByName('Skull Dome'))
         assert(frame.getObjectByName('Ryuo').visible)
       }
       if(beat.costume==='decoys')assert.equal(frame.getObjectsByProperty('name','Wax double').length,4)
     }
     if(beat.burst&&t===.28)assert(v.root.getObjectByName('Coup de Burst').visible)
     if(beat.kind==='duel'){
       const terrain=frame.getObjectByName('Punk Hazard').children[0]
       assert.equal(terrain.geometry.morphAttributes.position.length,1)
       if(t===0||t===1)assert.equal(terrain.morphTargetInfluences[0],1-t)
     }
     if(beat.kind==='elders'&&t===.55){
       for(const [name] of elders)assert(frame.getObjectByName(name).scale.x>.99)
     }
     if(beat.kind==='haki'&&t===1){
       assert(frame.getObjectByName('Emet'))
       assert(!frame.getObjectByName('Marcus Mars'))
       const remaining=frame.children.filter(o=>elders.some(([name])=>name===o.name)&&o.scale.x>0)
       assert.deepEqual(remaining.map(o=>o.name),['Jaygarcia Saturn'])
     }
     if(beat.kind==='sail'&&!beat.transport)assert.equal(v.root.parent.scale.x,.40)
     if(beat.kind==='farewell')assert(!v.crew.visible)
   }
 }
 stage.reset()
 assert(frame.children.every(o=>o.isLight))
 assert.equal(v.root.parent,deck)
 assert(v.crew.visible)
 v.dispose()
}
console.log('Playback verified across',journey.length,'stops and',timeline.flat().filter(b=>b.kind==='fight').length,'fights')
