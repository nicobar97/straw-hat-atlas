import { Group } from 'three'
import { designs } from './designs.js'
import { workshop } from './shapes.js'
import { builds, figure } from './figure.js'
import { creature } from './creatures.js'

export function createCharacter(name){
  if(!Object.hasOwn(designs,name))throw new RangeError('Unknown character '+name)
  const [build,hair,style,top,bottom,accent,...details]=designs[name].split(' ')
  const humanoid=Object.hasOwn(builds,build)
  const traits=new Set(humanoid?details:[style,top])
  const has=keys=>keys.split(' ').some(k=>traits.has(k))
  const root=new Group()
  root.name=name
  const model=humanoid?figure:creature
  model(root,{name,build,hair,style,top,bottom,accent,has,slim:build==='slim',parts:workshop()})
  return root
}

export function disposeCharacter(root){
  const resources=new Set()
  root.traverse(o=>{if(o.isMesh){resources.add(o.geometry);resources.add(o.material)}})
  for(const item of resources)item.dispose()
  root.removeFromParent()
}
