import assert from 'node:assert/strict'
import {Box3} from 'three'
import {lore} from '../src/data/lore.js'
import {crew} from '../src/scene/characters/crew/index.js'
import {characterGroups} from '../src/data/character-groups.js'
import {designs} from '../src/scene/characters/designs.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'

const names=new Set(Object.values(lore).flatMap(({characters=[],connections=[]})=>[...characters,...connections]))
const signatures=new Set()
assert.deepEqual(new Set(Object.keys(designs)),names)
assert.deepEqual(Object.keys(crew),characterGroups.Pirates['Straw Hats'])
assert.equal(new Set(Object.values(designs)).size,names.size)
assert.throws(()=>createCharacter('unknown'),RangeError)
for(const name of names){
  const figure=createCharacter(name)
  assert.equal(figure.name,name)
  const bounds=new Box3().setFromObject(figure,true)
  assert(!bounds.isEmpty()&&Number.isFinite(bounds.max.length()+bounds.min.length()),name)
  assert(bounds.max.y-bounds.min.y>1,name)
  // Distinct descriptions should also produce distinct visible assemblies.
  const meshes=[]
  figure.traverse(o=>{
    if(!o.isMesh)return
    if(o.geometry.type==='BufferGeometry'){
      const normal=o.geometry.attributes.normal
      for(let i=0;i<normal.count;i++){
        const length=Math.hypot(normal.getX(i),normal.getY(i),normal.getZ(i))
        assert(Math.abs(length-1)<.001,'Invalid surface normal on '+name)
      }
    }
    meshes.push([o.geometry.type,o.geometry.attributes.position.count,o.material.color.getHex(),o.matrixWorld.toArray()])
  })
  assert(meshes.length>10,name)
  const signature=JSON.stringify(meshes)
  assert(!signatures.has(signature),'Duplicate assembly for '+name)
  signatures.add(signature)
  disposeCharacter(figure)
}
console.log(names.size,'character models built and disposed')
