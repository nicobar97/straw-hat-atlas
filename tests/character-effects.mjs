import {createConquerorsHaki} from '../src/scene/conquerors-haki.js'
import {characterIdle} from '../src/scene/characters/idle.js'
import assert from 'node:assert/strict'
import {Box3,Scene,Vector3} from 'three'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'
import {effectSources,mountEffects} from '../src/scene/characters/effects.js'

const scene=new Scene()
for(const [name,form,kind] of [
  ['Monkey D. Luffy','g2','steam'],['Monkey D. Luffy','look-lobby-g2','steam'],
  ['Monkey D. Luffy','redhawk','fire'],['Monkey D. Luffy','feralbolt','bolt'],
  ['Monkey D. Luffy','feralbolt','cloud'],['Monkey D. Luffy','runner','dust'],
  ['Monkey D. Luffy','tankman','cloud'],['Jewelry Bonney','nika','cloud'],
  ['Sanji','diable','fire'],['Sanji','ifrit','bolt'],['Smoker','smoke','smoke'],
  ['Monet','snow','flake'],['Portgas D. Ace','fire','spark'],['Borsalino','light','glint'],
  ['Crocodile','sand','dust']
]){
  const root=createCharacter(name,form)
  const sources=effectSources(root)
  assert(sources.some(layer=>layer.sources.some(e=>e.kind===kind)),name+' '+form)
  const bounds=new Box3().setFromObject(root,true)
  const fx=mountEffects(scene,root)
  assert.equal(scene.children.length,sources.length)
  assert(!root.getObjectByName('Atmospheric FX'))
  assert(bounds.equals(new Box3().setFromObject(root,true)))
  root.position.x=2
  fx.update(1.75)
  let disposed=0
  for(const [i,mesh] of scene.children.entries()){
    assert(mesh.matrix.equals(sources[i].node.matrixWorld))
    assert.equal(mesh.material.uniforms.seconds.value,1.75)
    for(const attr of Object.values(mesh.geometry.attributes))assert(attr.array.every(Number.isFinite))
    for(const resource of [mesh.geometry,mesh.material])resource.addEventListener('dispose',()=>disposed++)
  }
  fx.update(null)
  assert.equal(scene.children[0].material.uniforms.seconds.value,0)
  fx.dispose()
  assert.equal(disposed,sources.length*2)
  assert.equal(scene.children.length,0)
  disposeCharacter(root)
}
console.log('Character effect anchors, clock, bounds and disposal OK')

const aura=createConquerorsHaki()
for(const form of ['base','ifrit','diable','look-raid-ifrit']){
  const figure=createCharacter('Sanji',form)
  const play=characterIdle(figure)
  aura.follow(figure)
  for(const time of [0,.5,1.05,1.35]){
    play(time)
    aura.update(time)
    const hip=figure.getObjectByName('Haki anchor').getWorldPosition(new Vector3())
    const center=aura.root.localToWorld(new Vector3(0,.535,0))
    assert(center.distanceTo(hip)<1e-6,form)
    assert.equal(aura.root.position.y,0)
  }
  disposeCharacter(figure)
}
aura.dispose()
