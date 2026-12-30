import {gearShapes} from '../src/data/gear-shapes.js'
import {mainAppearance} from '../src/data/shapes.js'
import assert from 'node:assert/strict'
import {Raycaster,Vector3} from 'three'
import {places,modelId} from '../src/data/places.js'
import {lore} from '../src/data/lore.js'
import {islandCast} from '../src/data/island-cast.js'
import {appearancesFor} from '../src/data/wardrobe.js'
import {buildModel} from '../src/scene/models.js'
import {addLife,animateModel,disposeModel} from '../src/scene/island-life.js'
import {time} from '../src/scene/tide.js'

const member=(id,name='Monkey D. Luffy')=>islandCast(places[id]).find(c=>c.name===name)
for(const stop of [32,33,34]){
  const keys=member(stop).powers.map(p=>p.key)
  assert.equal(keys.filter(key=>key==='g5').length,1)
  assert(!keys.includes('giant'))
}
const variants=id=>member(id).powers.flatMap(power=>power.shapes.map(shape=>shape.value))
assert.ok(variants(32).includes('rope'))
assert.ok(!variants(33).includes('look-egg-rope'))
assert.ok(variants(33).includes('look-egg-baseball'))
assert.ok(!variants(34).includes('baseball'))
const featured=new Set()
assert.equal(member(62,'Imu').appearance,'base')
assert.equal(member(34,'Imu').appearance,'devil')
assert.deepEqual(member(34,'Loki').powers.map(p=>p.key),['beast','hybrid'])
for(const mink of ['Wanda','Sicilian']){
  assert.equal(member(30,mink).appearance,'base')
  assert.equal(member(32,mink).appearance,'sulong')
}
const lucci='Rob Lucci'
assert.equal(member(18,lucci).appearance,'hybrid')
assert.ok(!member(18,lucci).powers.some(p=>p.key==='awakened'))
assert.deepEqual(member(18,lucci).haki.types,[])
assert.equal(member(33,lucci).appearance,'awakened')
assert.deepEqual(member(33,lucci).newHaki,['Observation','Armament'])
assert.equal(member(33,lucci).changedSince.id,18)
assert.equal(member(0).bounty.status,'unconfirmed')
assert.deepEqual(member(0).powers,[])
assert.equal(member(18).bounty.amount,100e6)
assert.equal(member(19).bounty.amount,300e6)
assert.deepEqual(member(21).newHaki,['Conqueror’s'])
assert.deepEqual(member(26,'Roronoa Zoro').newHaki,['Observation','Armament'])
assert.deepEqual(member(29,'Usopp').newHaki,['Observation'])
assert.ok(member(31).newHaki.includes('Future sight'))
assert.ok(member(32).newHaki.includes('Conqueror’s coating'))
assert.deepEqual(member(35,'Nico Robin').powers,[])
assert.equal(member(35,'Nico Robin').base,'look-child')
assert.equal(member(55).bounty.status,'unconfirmed')
assert.equal(member(55,'Curly Dadan').bounty.amount,7_800_000)
assert.ok(member(46,'Monkey D. Garp').haki.types.includes('Conqueror’s'))
assert.equal(member(59,'Sanji').bounty.amount,77e6)
assert.equal(member(59,'Sabo').bounty.status,'unknown')
assert.equal(member(7,'Monkey D. Dragon').bounty.status,'unknown')
assert.equal(member(33,'Dorry').bounty.amount,100e6)
assert.equal(member(34,'Dorry').bounty.amount,1800e6)

// Cast short rays from ankle height, so overhanging branches and bridges
// don't mask an unsupported foot. Laboon swims outside the shoreline.
const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,.1)
function checkSupport(place,terrain,pivot){
  const actor=pivot.children[0]
  if(actor.name==='Laboon')return
  const label=place.name+' / '+actor.name
  const {x,y,z}=pivot.position
  const stance=Math.min(.028,actor.scale.y*.125)
  for(const offset of [0,-stance,stance]){
    down.ray.origin.set(x+offset*Math.cos(pivot.rotation.y),y+.05,z-offset*Math.sin(pivot.rotation.y))
    const hit=down.intersectObject(terrain,false)[0]
    assert.ok(hit&&Math.abs(hit.point.y-y)<(offset===0?.003:.011),label+' lacks support')
  }
  if(place.id===30){
    assert.ok(y>1.29&&y<1.31&&Math.hypot(x,z-.381)<.1,label)
    assert.ok(actor.scale.y<=.1&&actor.scale.y*actor.userData.span<=.061,label)
  }
  if([6,9,34,35].includes(place.id))assert.ok(y>=.16&&y<.21,label)
  if([17,19].includes(place.id))assert.ok(y>.14&&y<.18,label)
  if(place.id===32)assert.ok(y>.61&&y<.62,label)
}

let populated=0,records=0
for(const place of places){
  const people=islandCast(place)
  records+=people.length
  assert.deepEqual(people.map(c=>c.name),lore[place.name].characters??[],place.name)
  for(const person of people){
    const choices=appearancesFor(person.name)
    const keys=new Set()
    for(const power of person.powers){
      assert.ok(power.label&&!keys.has(power.key),person.name)
      for(const shape of power.shapes){
        assert.ok(choices[shape.value],shape.value)
        assert.equal(mainAppearance(person.name,shape.value),power.appearance)
        featured.add(shape.key)
      }
      keys.add(power.key)
      assert.ok(choices[power.appearance],person.name)
    }
    assert.ok(person.base==='base'||choices[person.base],person.name)
  }
  const model=buildModel(place,true)
  const terrain=model.children.at(-1)
  addLife(model,modelId(place.id),place.id)
  const actors=model.getObjectByName('Island cast')
  assert.equal(!!actors,!!people.length,place.name)
  if(actors){
    populated++
    assert.equal(actors.children.length,Math.min(3,people.length),place.name)
    for(const pivot of actors.children){
      const actor=pivot.children[0]
      checkSupport(place,terrain,pivot)
      assert.equal(actor.userData.appearance,member(place.id,actor.name).appearance)
      assert.equal(pivot.position.y>0,actor.name!=='Laboon',place.name)
    }
    const size=name=>actors.getObjectByName(name).scale.y
    if(place.id===30){
      actors.userData.select('Zunesha')
      for(const pivot of actors.children)checkSupport(place,terrain,pivot)
    }
    if(place.id===24){
      const ace='Portgas D. Ace',whitebeard='Edward Newgate'
      const heights=[size(ace),size(whitebeard)]
      assert.ok(heights[1]>2.5*heights[0])
      assert.ok(size(ace)>size('Monkey D. Luffy'))
      actors.userData.select(whitebeard)
      assert.deepEqual([size(ace),size(whitebeard)],heights)
      actors.userData.select(ace,'base')
      assert.equal(size(ace),heights[0])
    }
    if(place.id===11)for(const giant of ['Dorry','Brogy'])assert.ok(size(giant)>2*size('Usopp'))
    if(place.id===12){
      const doctor='Tony Tony Chopper',heavy=size(doctor)
      actors.userData.select(doctor,member(12,doctor).base)
      assert.ok(size(doctor)<heavy)
    }
    function sample(t){
      time.value=t
      animateModel(model)
      model.updateMatrixWorld()
      return actors.children.map(n=>n.children[0].matrixWorld.toArray())
    }
    const start=sample(0)
    assert.notDeepEqual(sample(1.2),start)
    assert.deepEqual(sample(0),start)
  }
  disposeModel(model)
}
console.log(records,'appearances at',populated,'stops. Roster, placement and motion OK')

assert.deepEqual(featured,new Set(gearShapes.map(shape=>shape.key)))
