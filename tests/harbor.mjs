import assert from 'node:assert/strict'
import {places} from '../src/data/places.js'
import {shipsAt} from '../src/catalog/island-ships.js'
import {buildModel} from '../src/scene/models.js'
import {addHarbor} from '../src/scene/ships/harbor.js'
import {animateModel,disposeModel} from '../src/scene/island-life.js'
import {time,siteWidth} from '../src/scene/tide.js'

const expected={
  0:[],5:['Going Merry','Coffin Boat','Dreadnaught Sabre'],
  8:['Going Merry'],17:['Going Merry'],19:['Thousand Sunny'],
  20:['Thousand Sunny','Mini-Merry II'],21:['Thousand Sunny'],23:[],
  24:['Moby Dick','Polar Tang','Red Force','Jewelry Margherita','Nostra Castello','Victoria Punk'],
  26:['Thousand Sunny','Perfume Yuda'],28:['Thousand Sunny','Mini-Merry II'],
  29:['Thousand Sunny','Queen Mama Chanter'],
  32:['Thousand Sunny','Polar Tang','Red Force','Queen Mama Chanter','Victoria Punk'],
  46:['Oro Jackson'],63:['Thriller Bark'],65:['Polar Tang']
}
for(const place of places){
  const {id}=place
  if(!shipsAt(id).length&&!expected[id])continue
  const scene=buildModel(place,true)
  const harbor=addHarbor(scene,id,siteWidth(place)/536)
  const mounts=harbor?.children??[]
  const names=mounts.map(m=>m.children[0].children[0].name)
  if(expected[id])assert.deepEqual(names,expected[id],place.name)
  const roster=shipsAt(id).map(entry=>entry.ship.id)
  for(const mount of mounts){
    assert.ok(roster.includes(mount.name))
    const [ship]=mount.children
    for(const figure of ship.children[1].children){
      assert.ok(figure.geometry.attributes.position.count>0)
      assert.ok(figure.geometry.attributes.position.count<150000,'Oversized deck figure '+figure.name)
    }
    assert.ok(mount.position.toArray().every(Number.isFinite))
    assert.ok(mount.scale.x>0&&mount.scale.x<1)
    assert.ok(Math.hypot(mount.position.x,mount.position.z)<1.55)
  }
  if(harbor){
    time.value=1
    animateModel(scene)
    assert.notEqual(mounts[0].children[0].position.y,0)
    const owned=mounts.filter(m=>m.name!=='ship-going-merry'&&m.name!=='ship-thousand-sunny')
    let released=0
    for(const m of owned)m.children[0].children[0].geometry.addEventListener('dispose',()=>released++)
    disposeModel(scene)
    assert.equal(released,owned.length)
    assert.equal(harbor.parent,null)
  }else disposeModel(scene)
}
console.log('Island ship placement, story exclusions, motion and disposal passed')
