// Bake the gallery's moving bounds offline. Sampling rigs on the main thread
// when a card scrolls into view would stall rendering.
import {Matrix4,Vector3} from 'three'
import {readFile,writeFile} from 'node:fs/promises'
import {models} from '../../models/catalog.js'
import {modelScene} from '../../src/viewer/model-scene.js'
import {time} from '../../src/scene/tide.js'

const axis=new Vector3(0,1,0),point=new Vector3(),matrix=new Matrix4()
const targetFile=new URL('../../src/viewer/card-framing.json',import.meta.url)
const keys=new Set(process.argv.slice(2))
const previous=keys.size?JSON.parse(await readFile(targetFile,'utf8')):{}
const result={}
for(const item of models){
  if(item.type==='places')continue // Ambient birds and snow can leave the frame.
  if(keys.size&&!keys.has(item.key)){
    if(previous[item.key])result[item.key]=previous[item.key]
    continue
  }
  time.value=0
  const study=modelScene(),{camera,target}=study
  const root=study.show(item,true,'front')
  study.fit(7/6,item.form?.60:.56)
  const play=study.playback()
  const direction=camera.position.clone().sub(target)
  const yaw=root.userData.fixedBackdrop?0:item.character?.25:.35
  const views=(yaw?[-yaw,0,yaw]:[0]).map(angle=>{
    camera.position.copy(direction).applyAxisAngle(axis,angle).add(target)
    camera.lookAt(target)
    camera.updateMatrixWorld()
    return new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  })
  let width=0,top=0,bottom=0
  const duration=root.animations[0]?.duration??18
  // Test orbit extremes independently, as clip and orbit clocks drift apart.
  for(let i=0;i<48;i++){
    time.value=duration*i/48
    play()
    root.updateMatrixWorld(true)
    root.traverseVisible(node=>{
      if(!node.isMesh||node.material.opacity===0)return
      const pos=node.geometry.attributes.position
      for(const view of views){
        matrix.multiplyMatrices(view,node.matrixWorld)
        const step=pos.count>200?11:1
        for(let j=0;j<pos.count;j+=step){
          point.fromBufferAttribute(pos,j).applyMatrix4(matrix)
          width=Math.max(width,Math.abs(point.x))
          top=Math.max(top,point.y)
          bottom=Math.max(bottom,-point.y)
        }
      }
    })
  }
  if(Math.max(width,top,bottom)>.955){
    const shift=Math.round((top-bottom)*50)/100
    const scale=Math.max(1,Math.ceil(Math.max(width,top-shift,bottom+shift)*106)/100)
    result[item.key]=[scale,shift]
  }
  study.clear()
}
await writeFile(targetFile,
  '{\n'+Object.entries(result).map(([k,v])=>'  '+JSON.stringify(k)+': '+JSON.stringify(v)).join(',\n')+'\n}\n')
