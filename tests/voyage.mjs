import {shapeGroup} from '../src/data/shapes.js'
import assert from 'node:assert/strict'
import {time} from '../src/scene/tide.js'
import {voyage,usesBurst} from '../src/scene/voyage.js'
import {crewAt} from '../src/data/crew.js'
import {journey} from '../src/data/places.js'
import {formsFor} from '../src/data/transformations.js'

const member=(stop,role)=>crewAt(stop).find(c=>c.role===role)
const keys=(stop,role='Captain')=>member(stop,role).forms.map(([key])=>key)
const catalog=new Map()
for(const {id} of journey){
  const trip=voyage(id),crew=crewAt(id)
  assert.deepEqual(trip.crew.children.map(o=>o.name),crew.map(c=>c.name))
  assert.deepEqual(trip.crew.children.map(o=>o.userData.appearance),crew.map(c=>c.appearance))
  // Compare resting heights without the breathing animation.
  trip.tick(false)
  for(const a of crew)for(const b of crew){
    if(a.height>b.height)assert.ok(trip.crew.getObjectByName(a.name).scale.y>trip.crew.getObjectByName(b.name).scale.y)
  }
  for(const {name,join,forms} of crew){
    assert.ok(join<=id)
    if(!catalog.has(name))catalog.set(name,new Set())
    for(const [key] of forms){
      // Verify story unlocks against this stop, excluding gallery-only techniques.
      const group=shapeGroup(name,key,id)
      if(group)assert.equal(key,group.parent,'Only the parent unlocks in the story')
      for(const option of group?.options??[{key}])catalog.get(name).add(option.key)
    }
  }
  trip.dispose()
}
for(const [name,keys] of catalog)assert.deepEqual(keys,new Set(Object.keys(formsFor(name))),name)
assert.deepEqual(crewAt(0).map(c=>c.name),['Monkey D. Luffy'])
assert.deepEqual(crewAt(1).map(c=>c.role),['Captain','Swordsman'])
assert.deepEqual(crewAt(31).map(c=>c.role),['Captain','Navigator','Cook','Doctor','Musician'])
assert.equal(crewAt(22).length,1)
assert.equal(crewAt(26).length,9)
for(const [stop,bounty] of [[0,0],[5,0],[6,30e6],[13,100e6],[19,300e6],[24,400e6],[29,500e6],[31,1500e6],[32,3000e6]])
  assert.equal(member(stop,'Captain').bounty,bounty)
assert.equal(member(13,'Archaeologist').bounty,79e6)
assert.equal(member(20,'Musician').bounty,33e6)
assert.equal(member(19,'Doctor').bounty,50)
assert.equal(member(30,'Doctor').bounty,100)
assert.equal(member(32,'Doctor').bounty,1000)
const shapesAt=(key,id)=>shapeGroup('Monkey D. Luffy',key,id).options.map(o=>o.key)
assert.deepEqual(shapesAt('look-lobby-g3',18),['g3','giantballoon','giantaxe','giantwhip','small'])
assert.deepEqual(shapesAt('g3',26),['g3','giantballoon','giantaxe','giantwhip','jetshell'])
assert.deepEqual(shapesAt('g4',29),['g4','kingkong','rhino','culverin','spent'])
assert.deepEqual(shapesAt('look-cake-g4',31),['g4','tankman','snakeman','kingkong','kingcobra','kongorgan','blackmamba','rhino','culverin','spent'])
assert.deepEqual(shapesAt('g4',32),['g4','snakeman','kingkong','kingcobra','kongorgan','blackmamba','rhino','culverin','spent'])
assert(!shapesAt('g2',18).includes('redhawk')&&shapesAt('g2',27).includes('redhawk'))
assert(!shapesAt('g3',27).includes('grizzly')&&shapesAt('g3',28).includes('grizzly'))
assert(!shapesAt('g5',32).includes('baseball')&&shapesAt('look-egg-g5',33).includes('baseball'))
assert(!shapesAt('g5',33).includes('feral')&&shapesAt('g5',34).includes('feral'))
assert(!shapesAt('g4',33).includes('partial')&&shapesAt('g4',34).includes('partial'))
assert.deepEqual(keys(0),[])
assert.deepEqual(keys(15),['goldenrifle'])
assert.deepEqual(keys(18),['g2','g3'])
assert.ok(keys(20).includes('nightmare')&&!keys(21).includes('nightmare'))
assert.ok(!keys(28).includes('g4')&&keys(29).includes('g4'))
assert.ok(!keys(31).includes('g5')&&keys(32).includes('g5'))
assert.ok(keys(32,'Cook').includes('raid')&&!keys(33,'Cook').includes('raid'))
assert.ok(!keys(12,'Doctor').includes('monster')&&keys(18,'Doctor').includes('monster'))
assert.equal(member(25,'Captain').age,17)
assert.equal(member(26,'Captain').age,19)

const haki=(stop,role)=>new Set(member(stop,role).haki)
const trained=new Set(['Armament','Observation'])
const allTypes=new Set([...trained,'Conqueror’s'])
assert.deepEqual(haki(20,'Captain'),new Set())
assert.deepEqual(haki(21,'Captain'),new Set(['Conqueror’s']))
assert.deepEqual(haki(25,'Captain'),allTypes)
for(const role of ['Swordsman','Cook']){
  assert.deepEqual(haki(21,role),new Set())
  assert.deepEqual(haki(26,role),trained)
  assert.equal(member(26,role).hakiSources.length,0)
  assert.equal(member(28,role).hakiSources[0].chapter,668)
}
assert.deepEqual(haki(28,'Sniper'),new Set())
assert.deepEqual(haki(29,'Sniper'),new Set(['Observation']))
assert.deepEqual(haki(32,'Swordsman'),allTypes)
assert.deepEqual(haki(32,'Helmsman'),trained)
assert.deepEqual(haki(33,'Cook'),trained)
assert.deepEqual(haki(34,'Cook'),allTypes)
for(const role of ['Navigator','Doctor','Archaeologist','Shipwright','Musician'])
  assert.deepEqual(haki(34,role),new Set())

for(const [stop,count,title] of [[0,1,'Small boat'],[3,3,'Small boat'],[4,4,'Going Merry'],[12,6,'Going Merry'],[19,8,'Thousand Sunny'],[32,10,'Thousand Sunny'],[33,10,'Thousand Sunny'],[34,10,'Thousand Sunny']]){
  const trip=voyage(stop)
  assert.equal(trip.title,title)
  assert.equal(trip.crew.children.length,count)
  assert.equal(trip.crew.children.some(o=>o.name==='Franky'),stop>=19)
  const flag=trip.root.getObjectByName('Jolly Roger')
  if(stop<4){
    assert.equal(flag,undefined)
    assert.equal(trip.root.getObjectByName('Mainsail'),undefined)
    trip.dispose()
    continue
  }
  assert.equal(flag.rotation.y,0)
  const pos=flag.geometry.attributes.position
  const sail=trip.root.getObjectByName('Mainsail')
  assert.equal(sail.rotation.y,Math.PI/2)
  const cloth=sail.geometry.attributes.position
  const snapshot=()=>[...pos.array,...cloth.array,...trip.root.position,...trip.root.quaternion]
  trip.tick(false)
  const still=snapshot()
  time.value=1.2
  trip.tick(false,.5)
  assert.deepEqual(snapshot(),still)
  trip.tick(true,1)
  const idle=snapshot(),height=trip.root.position.y
  assert.notDeepEqual(idle.slice(0,pos.array.length),still.slice(0,pos.array.length))
  assert.notDeepEqual([...cloth.array],still.slice(pos.array.length,pos.array.length+cloth.array.length))
  trip.tick(true,.5)
  assert.ok(trip.root.position.y>height)
  assert.notDeepEqual([...pos.array],idle.slice(0,pos.array.length))
  for(let i=0;i<pos.count;i++){
    if(Math.abs(pos.getX(i))<1e-6)assert.equal(pos.getZ(i),still[3*i+2])
  }
  trip.tick(true,1)
  assert.deepEqual(snapshot(),idle)
  const jet=trip.root.getObjectByName('Coup de Burst')
  assert.equal(!!jet,stop>=19)
  trip.tick(true,.35,true)
  if(jet){
    assert.ok(jet.visible)
    assert.ok(trip.root.position.y>.4)
    trip.tick(false,.35,true)
    assert.ok(!jet.visible)
    trip.tick(true,1,true)
    assert.ok(!jet.visible)
    assert.deepEqual(snapshot(),idle)
  }
  trip.dispose()
}

assert.ok(usesBurst(33,34))
assert.ok(!usesBurst(34,33))
assert.ok(!usesBurst(32,33))
assert.ok(!usesBurst(18,19))
