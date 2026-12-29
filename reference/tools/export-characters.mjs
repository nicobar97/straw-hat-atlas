import {mkdir,writeFile} from 'node:fs/promises'
import {Box3} from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {designs} from '../../src/scene/characters/designs.js'
import {createCharacter,disposeCharacter} from '../../src/scene/characters/index.js'
import {characterFor} from '../../src/data/lore-search.js'

// Node supports Blob but Three's binary exporter uses the FileReader event API.
globalThis.FileReader??=class {
  async readAsArrayBuffer(blob){
    this.result=await blob.arrayBuffer()
    this.onloadend()
  }
}

const dir='reference/.work/cast/models/'
const exporter=new GLTFExporter(),loader=new GLTFLoader()
const requested=process.argv.slice(2)
const names=requested.length?requested.map(query=>{
  const name=characterFor(query)
  if(!name)throw Error('Unknown character '+query)
  return name
}):Object.keys(designs)
await mkdir(dir,{recursive:true})
let bytes=0
for(const name of names){
  const figure=createCharacter(name)
  const data=await exporter.parseAsync(figure,{binary:true,trs:true})
  const {scene}=await loader.parseAsync(data,'')
  const original=new Box3().setFromObject(figure,true)
  const restored=new Box3().setFromObject(scene,true)
  if(!(original.min.distanceTo(restored.min)<.0001&&original.max.distanceTo(restored.max)<.0001))
    throw Error('Geometry changed during export of '+name)
  disposeCharacter(figure)
  disposeCharacter(scene)
  await writeFile(dir+name.replaceAll(' ','-')+'.glb',new Uint8Array(data))
  bytes+=data.byteLength
}
console.log('Exported and reloaded',names.length,'models in',dir,Math.round(bytes/1048576),'MiB')
