import {appearancesFor,lookFor} from '../../src/data/wardrobe.js'
import {formsFor,detailsFor} from '../../src/data/transformations.js'
import {mkdir,writeFile} from 'node:fs/promises'
import {Box3} from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {designs} from '../../src/scene/characters/designs.js'
import {createCharacter,disposeCharacter} from '../../src/scene/characters/index.js'
import {characterScale} from '../../src/scene/characters/scale.js'
import {characterFor} from '../../src/data/lore-search.js'

// Node supports Blob but Three's binary exporter uses the FileReader event API.
globalThis.FileReader??=class {
  async readAsArrayBuffer(blob){
    this.result=await blob.arrayBuffer()
    this.onloadend()
  }
}

const variants=process.argv.includes('--forms')
const outfits=process.argv.includes('--outfits')
if(outfits&&variants)throw Error('Use --outfits and --forms in separate runs')
const dir='reference/.work/cast/'+(outfits?'outfits/':variants?'forms/':'models/')
function keysFor(name){
  if(outfits)return Object.keys(appearancesFor(name)).filter(key=>lookFor(name,key))
  return variants?Object.keys(formsFor(name)):['base']
}
const exporter=new GLTFExporter(),loader=new GLTFLoader()
const requested=process.argv.slice(2).filter(arg=>arg!=='--forms'&&arg!=='--outfits')
const names=requested.length?requested.map(query=>{
  const name=characterFor(query)
  if(!name)throw Error('Unknown character '+query)
  return name
}):Object.keys(designs)
await mkdir(dir,{recursive:true})
let bytes=0
let count=0
for(const name of names)for(const key of keysFor(name)){
  const figure=createCharacter(name,key)
  // glTF uses metres. Keep the rig intact and align the feet at ground level.
  const {bounds,height,metersPerUnit}=characterScale(figure,name,key)
  figure.scale.multiplyScalar(metersPerUnit)
  figure.position.multiplyScalar(metersPerUnit)
  figure.position.y-=bounds.min.y*metersPerUnit
  figure.userData.height=height
  if(variants){
    const {label,description,arc}=detailsFor(name,key)
    figure.userData.transformation={character:name,key,label,description,...(arc?{arc}:{})}
  }
  if(outfits){
    const {id,stop,label,power,early}=lookFor(name,key)
    figure.userData.wardrobe={character:name,id,stop,label,power,early}
  }
  count++
  const data=await exporter.parseAsync(figure,{binary:true,trs:true})
  const {scene}=await loader.parseAsync(data,'')
  if(variants){
    const restoredInfo=scene.children[0]?.userData.transformation
    if(JSON.stringify(restoredInfo)!==JSON.stringify(figure.userData.transformation))
      throw Error('Transformation data changed during export of '+name+' '+key)
  }
  if(outfits&&JSON.stringify(scene.children[0]?.userData.wardrobe)!==JSON.stringify(figure.userData.wardrobe))
    throw Error('Wardrobe data changed during export of '+name+' '+key)
  const original=new Box3().setFromObject(figure,true)
  const restored=new Box3().setFromObject(scene,true)
  const tolerance=Math.max(.0001,height.posedCm/100*1e-6)
  if(!(original.min.distanceTo(restored.min)<tolerance&&original.max.distanceTo(restored.max)<tolerance&&Math.abs(restored.min.y)<tolerance))
    throw Error('Geometry changed during export of '+name)
  disposeCharacter(figure)
  disposeCharacter(scene)
  await writeFile(dir+name.replaceAll(' ','-')+(variants||outfits?'-'+key:'')+'.glb',new Uint8Array(data))
  bytes+=data.byteLength
}
console.log('Exported and reloaded',count,'models in',dir,Math.round(bytes/1048576),'MiB')
