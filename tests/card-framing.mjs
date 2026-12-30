// Recheck the audit timestamps on the real gallery projections. Unlike the
// offline estimator this checks every vertex, including blade and feather tips.
import assert from 'node:assert/strict'
import {Matrix4,Vector3} from 'three'
import {models} from '../models/catalog.js'
import {time} from '../src/scene/tide.js'
import {modelScene} from '../src/viewer/model-scene.js'
import {cardOrbit,fitCard} from '../src/viewer/render.js'

const axis=new Vector3(0,1,0),point=new Vector3(),view=new Matrix4(),matrix=new Matrix4()
const keys=new Set(process.argv.slice(2)),failures=[]
let count=0
for(const item of models){
  if(keys.size&&!keys.has(item.key))continue
  if(item.type==='places')continue // Atmospheric particles can cross the crop.
  time.value=0
  const study=modelScene(),{camera,target}=study
  const root=study.show(item,true,'front')
  const direction=camera.position.clone().sub(target)
  const orbit=cardOrbit(root,item)
  fitCard(study,item)
  const play=study.playback()
  let peak=0,when
  for(const t of [0,.25,.6,1,1.6,2.3,3,4,5,6.9,8,10,12,16]){
    time.value=t
    play()
    camera.position.copy(direction).applyAxisAngle(axis,orbit*Math.sin(t*.68)).add(target)
    camera.lookAt(target)
    camera.updateMatrixWorld()
    view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    root.updateMatrixWorld(true)
    root.traverseVisible(node=>{
      if(!node.isMesh||node.material.opacity===0)return
      matrix.multiplyMatrices(view,node.matrixWorld)
      const pos=node.geometry.attributes.position
      for(let j=0;j<pos.count;j++){
        point.fromBufferAttribute(pos,j).applyMatrix4(matrix)
        const extent=Math.max(Math.abs(point.x),Math.abs(point.y))
        if(extent>peak)when=t
        peak=Math.max(peak,extent)
      }
    })
  }
  if(!(peak>0&&peak<=1))failures.push({key:item.key,when,peak})
  count++
  study.clear()
}
assert(count>0)
console.log(count,'animated subjects sampled at 14 timestamps')
assert.deepEqual(failures,[])
