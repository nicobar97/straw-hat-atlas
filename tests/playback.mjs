import {sailingCourse,anchorage,railway} from '../src/data/course.js'
import {W,H} from '../src/data/chart.js'
import {siteWidth} from '../src/scene/tide.js'
import {elders,playbackAt,routeFraming,sceneKey} from '../src/data/playback.js'
import {routeStage} from '../src/scene/route-stage.js'
import {voyage} from '../src/scene/voyage.js'
import {Group} from 'three'
import assert from 'node:assert/strict'
import {journey} from '../src/data/places.js'

const timeline=journey.map((_,i)=>playbackAt(i))
assert.deepEqual(timeline.flat().filter(b=>b.burst).map(b=>b.stop),[19,31,33])
assert.deepEqual(timeline[18].slice(-2).map(b=>b.kind),['sail','farewell'])
assert.equal(timeline[19][1].kind,'launch')
assert.deepEqual(timeline[21].slice(-2).map(b=>b.kind),['scatter','sail'])
assert.equal(timeline[21].at(-1).transport,'paw')
assert.equal(timeline[26][0].kind,'reunion')
assert.deepEqual(timeline[32].filter(b=>b.kind==='fight').map(b=>b.opponent),['Kaido','Black Maria','Queen','King','Kaido'])
const clashes=stop=>timeline[stop].filter(b=>b.kind==='fight')
assert.deepEqual(clashes(18).map(b=>b.defender),['base','hybrid','hybrid','hybrid'])
assert.deepEqual(clashes(27).map(b=>b.defender),['inflate','overdose','overdose'])
assert.deepEqual(clashes(32).map(b=>b.defender),['base','spider','hybrid','base','dragon'])
assert.deepEqual(clashes(33).map(b=>b.defender),['awakened','light','awakened'])
assert.equal(clashes(6)[0].appearance,'look-arlong~move-dragon-twister')
assert.equal(clashes(6)[2].appearance,'look-east~move-gum-gum-axe')
assert.equal(clashes(16)[0].appearance,'look-afro')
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
assert.deepEqual(kinds(0),['visit','promise','fight','sail'])
assert.deepEqual(kinds(1),['visit','courtyard','fight','swordsman','sail'])
assert.deepEqual(kinds(4),['visit','fight','merry','sail'])
assert.deepEqual(kinds(6),['visit','help','fight','fight','fight','sail'])
assert.deepEqual(kinds(7),['visit','scaffold','smoker','storm','sail'])
assert.deepEqual(kinds(11),['visit','giants','wax','fight','hakoku','sail'])
assert.deepEqual(kinds(12),['visit','flag','fight','doctor','blossoms','sail'])
assert.deepEqual(kinds(13).slice(-3),['rain','crosses','sail'])
assert.deepEqual(kinds(14),['visit','shadows','fight','sky','sail'])
assert.deepEqual(kinds(15).slice(3,5),['bell','sun'])
assert.deepEqual(kinds(18).slice(1,5),['fight','burnFlag','robin','fight'])
assert.deepEqual(kinds(19),['shipwright','launch','apology','sail'])
assert.deepEqual(kinds(20),['visit','florian','fight','fight','dawn','pain','reprise','sail'])
assert.deepEqual(kinds(21).slice(2,5),['pacifista','rescue','scatter'])
assert.deepEqual(kinds(23),['visit','venom','respite','fight','sacrifice','gate','sail'])
assert.deepEqual(kinds(25),['message','scattered','training','sail'])
assert.deepEqual(kinds(24),['visit','iceAge','fight','waxKey','ace','brothers','quake','sail'])
assert.deepEqual(kinds(26),['reunion','fight','coating','dive','sail'])
assert.deepEqual(kinds(27).slice(-4),['noah','blood','surface','sail'])
assert.deepEqual(kinds(28),['visit','duel','fight','children','sail'])
assert.deepEqual(kinds(29),['visit','corrida','flame','cage','fight','fight','release','sail'])
assert.deepEqual(kinds(30),['visit','shower','raizo','stone','jack','sail'])
assert.deepEqual(kinds(31),['visit','lunch','wedding','mirror','fight','wave','sail'])
assert.deepEqual(kinds(32),['visit','fight','split','fight','fight','fight','fight','landing','falls','sail'])
assert.deepEqual(kinds(33),['visit','fight','fight','bonney','fight','elders','escape','haki','sail'])
assert.deepEqual(kinds(34),['visit','elbaf'])
assert.equal(timeline.flat().filter(b=>b.environment&&!b.story).length,16)
const events=timeline.flat().filter(b=>b.environment).map(b=>b.kind)
assert.equal(new Set(events).size,events.length,'Each environment event has a stable key')
for(const [i,from] of journey.slice(0,-1).entries()){
  const to=journey[i+1],leg=sailingCourse(from,to,siteWidth)
  for(const [t,p] of [[0,from],[1,to]]){
    // At Water 7 the crew leaves the Merry and boards Rocketman at Blue Station.
    const port=i===17&&t===0?railway[0].at((siteWidth(p)+14)/railway[0].length):anchorage(p,siteWidth)
    assert(Math.abs((leg.at(t).x-port.x)/W-Math.round((leg.at(t).x-port.x)/W))<1e-8)
    assert(Math.abs(leg.at(t).y-port.y)<1e-8)
    for(let j=0;j<=100;j++){
      const point=leg.at(j/100),dx=point.x-p.x
      const x=(dx-W*Math.round(dx/W))*Math.cos(p.y*Math.PI/H)
      // The Sunny enters the bubble and moors between the front leg and
      // trunk at Zou. The model-space clearances are in passages.mjs.
      const r=siteWidth(p),limit=p.id===27?.95*r:p.id===30?.85*r:r+5
      assert(Math.hypot(x,point.y-p.y)>limit,from.name+' near '+p.name)
    }
  }
}
assert.equal(routeFraming(timeline[6],1,0),0)
assert.equal(routeFraming(timeline[6],1,.5),1)
assert.equal(routeFraming(timeline[6],2,0),1)
assert.equal(routeFraming(timeline[6],4,1),0)
assert.equal(routeFraming(timeline[6],5,.5),0)
const stage=routeStage()
let frame
const renderer={clearDepth(){},render(scene){frame=scene;scene.updateMatrixWorld();scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite),o.name))}}
for(let i=0;i<journey.length;i++){
 const v=voyage(i),deck=new Group()
 deck.add(v.root)
 const beats=timeline[i]
 assert.equal(new Set(beats.map(sceneKey)).size,beats.length,'Unique scene links at '+i)
 assert.equal(beats.filter(b=>b.kind==='sail').length,Number(i<journey.length-1))
 for(const beat of beats){
   assert(beat.duration>0)
   for(const t of [0,.28,.55,.84,1]){
     stage.draw(renderer,beat,t,800,600,400,300,58,v,i%2===0)
     if(beat.kind==='pain'||beat.kind==='scatter'){
       assert.equal(frame.getObjectByName('Bartholomew Kuma').userData.costume,'warlord')
     }
     if(beat.costume==='six-swords'){
       const swords=frame.getObjectsByProperty('name','Octopus sword')
       assert.equal(swords.length,6)
       assert.equal(swords.filter(s=>s.visible).length,t<=.28?6:0)
       assert.equal(frame.getObjectByName('Broken blades').children.length,6)
     }
     if(beat.costume==='auction')assert.equal(frame.getObjectByName('Air bubble').visible,t<.54)
     if(beat.kind==='fight'&&t===.55){
       const gear={
         'axe-hand':['Axe hand',1],'cat-claws':['Cat claw',10],'iron-net':['Iron net',1],
         'knuckles':['Brass knuckles',1],'ordeal':['Surprise clouds',1],'boxing':['Boxing glove',2],
         'warden':['Blood Sucker',1],'shusui':['Flying Dragon Blaze',1]
       }[beat.costume]
       if(gear)assert.equal(frame.getObjectsByProperty('name',gear[0]).length,gear[1],beat.enemy)
       assert.equal(frame.getObjectByName(beat.enemy).userData.appearance,beat.defender)
       if(beat.costume==='pacifista')assert(frame.getObjectByName('Laser emitter'))
       if(beat.power==='redroc'){
         assert(frame.getObjectByName('Skull Dome'))
         assert(frame.getObjectByName('Ryuo').visible)
       }
       if(beat.costume==='decoys')assert.equal(frame.getObjectsByProperty('name','Wax double').length,4)
     }
     if(beat.burst&&t===.28)assert(v.root.getObjectByName('Coup de Burst').visible)
     if(beat.story)assert(frame.getObjectByName(beat.kind)?.children.length>0,beat.kind)
     if(beat.kind==='crosses')assert.equal(frame.getObjectsByProperty('name','X mark').length,6)
     if(beat.kind==='launch'&&i===19)assert(!frame.getObjectByName('Usopp').visible)
     if(beat.kind==='reprise')assert(frame.getObjectByName('Laboon’s promise').visible)
     if(beat.kind==='scattered')for(const member of timeline[21].at(-2).order)if(member!=='Monkey D. Luffy')assert(frame.getObjectByName(member))
     if(beat.kind==='sacrifice')assert.equal(frame.getObjectByName('Bon Clay').visible,!frame.getObjectByName('Magellan').visible)
     if(beat.kind==='laboon'&&t>.8)assert(frame.getObjectByName('Laboon’s promise').scale.x>.99)
     if(beat.kind==='hakoku'&&t>.8)assert(frame.getObjectByName('Hakoku opening').geometry.attributes.position.getX(0)>1.2)
     if(beat.kind==='waxKey')assert.equal(frame.getObjectByName('Wax key').visible,t<.84)
     if(beat.kind==='ace'){
       const arm=frame.getObjectByName('Magma fist'),mark=frame.getObjectByName('Scorched opening')
       assert.equal(mark.visible,t>.4)
       const fist=arm.getWorldPosition(arm.position.clone())
       const chest=mark.getWorldPosition(mark.position.clone())
       if(t===.55)assert(Math.abs(fist.distanceTo(chest)-.51)<.001,'Magma passes through the shield')
       if(t===.84)assert(fist.distanceTo(chest)>1,'The arm retracts before the farewell')
     }
     if(beat.kind==='brothers'){
       const ace=frame.getObjectByName('Portgas D. Ace')
       assert(!frame.getObjectByName('Magma arm'))
       assert.equal(ace.userData.costume,'freed')
       if(t===1)assert(ace.rotation.z<-.8,'Ace collapses')
     }
     if(beat.kind==='noah'){
       for(const name of ['Shirahoshi','Striped Sea King','Whiskered Sea King','Noah'])assert(frame.getObjectByName(name))
     }
     if(beat.kind==='corrida'){
       assert(frame.getObjectByName('Corrida Colosseum'))
       assert.equal(frame.getObjectByName('Monkey D. Luffy').userData.appearance,'look-lucy')
     }
     if(beat.kind==='flame'){
       assert.equal(frame.getObjectByName('Sabo').userData.costume,'finalist')
       assert.equal(frame.getObjectByName('Flame-Flame Fruit').visible,t<.47)
       assert.equal(frame.getObjectByName('First flame').visible,t>.47)
     }
     if(beat.kind==='raizo')for(const name of ['Raizo','Nekomamushi','Inuarashi'])assert(frame.getObjectByName(name))
     if(beat.kind==='stone')assert(frame.getObjectByName('Road Poneglyph'))
     if(beat.kind==='jack'&&t===.55)assert(frame.getObjectByName('Zunesha’s trunk').rotation.z>1)
     if(beat.kind==='lunch')assert(frame.getObjectByName('Lunch basket'))
     if(beat.kind==='wedding')assert.equal(frame.getObjectByName('Sanji').userData.appearance,'look-tea')
     if(beat.kind==='mirror'){
       assert.equal(frame.getObjectByName('Mirro-World').visible,t>.55)
       assert.equal(frame.getObjectByName('Charlotte Katakuri').userData.appearance,'base')
     }
     if(beat.kind==='landing'){
       assert.equal(frame.getObjectByName('Kozuki Momonosuke').userData.appearance,'dragon')
       if(t>=.84)assert(frame.getObjectByName('Onigashima').position.y<-1.22)
     }
     if(beat.kind==='bonney'){
       assert.equal(frame.getObjectByName('Jewelry Bonney').userData.appearance,'child')
       assert.equal(frame.getObjectByName('Jaygarcia Saturn').userData.appearance,'gyuki')
       assert.equal(frame.getObjectByName('Bartholomew Kuma').userData.costume,'father')
     }
     if(beat.kind==='elbaf')for(const level of ['Underworld','Sun World','Heaven World'])assert(frame.getObjectByName(level))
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
