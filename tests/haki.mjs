import {characterIdle} from '../src/scene/characters/idle.js'
import assert from 'node:assert/strict'
import {OrthographicCamera,Vector3} from 'three'
import {models} from '../models/catalog.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'
import {createConquerorsHaki} from '../src/scene/conquerors-haki.js'

const camera=new OrthographicCamera()
const aura=createConquerorsHaki()
const eligible=models.filter(item=>item.stats?.haki?.types.includes('Conqueror’s'))
assert(eligible.length>0)
for(const item of eligible){
  const figure=createCharacter(item.character,item.form)
  const hip=figure.getObjectByName('Haki anchor')??figure.getObjectByName('Waist')
  figure.position.set(2,1,-3)
  aura.follow(figure)
  aura.update(null,camera)
  const localCenter=figure.worldToLocal(aura.root.localToWorld(new Vector3(0,.535,0)))
  if(!hip)assert(Math.hypot(localCenter.x,localCenter.z)<1e-5,item.key)
  const pose=characterIdle(figure)
  for(const [seconds,aspect] of [[null,.55],[.3,1.8],[1,1]]){
    camera.position.set(10,3,7)
    camera.lookAt(10,3,0)
    if(seconds!==null)pose(seconds)
    figure.position.x+=.1
    aura.update(seconds,camera,aspect)
    const center=aura.root.localToWorld(new Vector3(0,.535,0))
    const target=hip?hip.getWorldPosition(new Vector3()):figure.localToWorld(localCenter.clone())
    assert(center.distanceTo(target)<1e-5,item.key+' '+center.toArray()+' vs '+target.toArray())
    assert(aura.root.scale.y>0,item.key)
    assert.equal(Math.abs(aura.root.children[0].rotation.y),0)
  }
  disposeCharacter(figure)
}
aura.dispose()
console.log(eligible.length,'Haki placements checked')
