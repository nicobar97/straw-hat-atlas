import assert from 'node:assert/strict'
import {Box3,Scene} from 'three'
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
