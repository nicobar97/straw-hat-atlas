import assert from 'node:assert/strict'
import {statSync} from 'node:fs'
import {fleet,ships} from '../src/catalog/ships.js'
import {shipsAt} from '../src/catalog/island-ships.js'
import {cast} from '../src/catalog/index.js'
import {places} from '../src/data/places.js'
import {filterModels} from '../src/features/models/filter.js'
import {modelScene} from '../src/viewer/model-scene.js'
import {time} from '../src/scene/tide.js'

// The island panel lists vessels physically present, independently of their
// crew's appearances, the playable voyage ship and broader reference links.
const local=id=>shipsAt(id).map(({ship})=>ship.name)
for(const place of places){
  const names=local(place.id)
  assert.equal(new Set(names).size,names.length,place.name)
  assert.ok(!names.includes('Saber of Xebec'),place.name)
}
assert.deepEqual(local(0),[])
assert.deepEqual(local(5),['Going Merry','Baratie'])
assert.deepEqual(local(17),['Going Merry'])
assert.deepEqual(local(18),[])
assert.deepEqual(local(19),[])
assert.ok(!local(21).includes('Perfume Yuda'))
assert.equal(shipsAt(21).filter(s=>s.note==='Reconstruction').length,9)
assert.ok(local(21).includes('Marine Battleship'))
assert.deepEqual(local(26),['Thousand Sunny','Perfume Yuda','Marine Battleship'])
assert.deepEqual(local(28),['Thousand Sunny','Mini-Merry II'])
assert.deepEqual(local(29),['Thousand Sunny'])
assert.deepEqual(local(65),['Polar Tang'])
assert.deepEqual(local(22),[])
assert.deepEqual(local(23),['Marine Battleship'])
assert.deepEqual(local(27),['Thousand Sunny','Noah'])
assert.deepEqual(local(24),['Moby Dick','Marine Battleship'])
assert.deepEqual(local(30),['Thousand Sunny','Polar Tang'])
assert.deepEqual(local(32),['Thousand Sunny','Polar Tang'])
assert.deepEqual(local(33),['Thousand Sunny'])
assert.deepEqual(local(34),['Thousand Sunny','Great Eirik'])
assert.equal(shipsAt(46)[0].note,'Flashback')
for(const place of places.filter(p=>!p.extra)){
  assert.ok(!shipsAt(place.id).some(({note})=>note==='Flashback'),place.name)
}

const study=modelScene()
assert.equal(new Set(ships.map(s=>s.id)).size,ships.length)
assert.deepEqual(ships.filter(s=>s.crewStop!=null).map(s=>s.id),['ship-going-merry','ship-thousand-sunny'])
assert.equal(filterModels({type:'ships'}).total,ships.length)
for(const [q,id] of [['Bepo','ship-polar-tang'],['Hitsugibune','ship-coffin-boat'],['Ship of Promise','ship-noah']]){
  assert.deepEqual(filterModels({type:'ships',q}).groups.map(g=>g.base.id),[id])
}
for(const {id,name,deck,stops} of fleet){
  assert.ok(stops.length&&stops.every(i=>places[i]),name)
  assert.ok(deck.every(person=>cast.get(person)?.character),name)
  assert.equal(new Set(deck).size,deck.length)
  assert.ok(statSync(new URL('../public/icons/'+id+'.webp',import.meta.url)).size>500)
  // Workers receive only the model identity, without ship-specific fields.
  const item={id,name}
  for(const angle of ['front','back','overhead','overview']){
    const root=study.show(item,true,angle)
    study.fit(7/6)
    assert.ok(study.camera.projectionMatrix.elements.every(Number.isFinite),name)
    assert.equal(root.children[0].name,name)
    if(id==='ship-moby-dick'){
      const size=person=>root.getObjectByName(person).scale.y
      assert.ok(size('Edward Newgate')>size('Jozu')&&size('Jozu')>size('Marco'))
    }
    assert.deepEqual(root.getObjectByName('Deck crew').children.map(c=>c.name),deck)
    assert.ok(statSync(new URL('../reference/models/'+id+'-'+angle+'.png',import.meta.url)).size>1000)
  }
  const model=study.show(item,true,'front',true)
  const play=study.playback()
  time.value=0
  play()
  const origin=model.position.y
  time.value=1
  play()
  assert.notEqual(model.position.y,origin)
  study.clear()
}
console.log(fleet.length,'independent ship models and',fleet.flatMap(s=>s.deck).length,'deck figures verified')
