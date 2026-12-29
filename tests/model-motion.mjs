import assert from 'node:assert/strict'
import {models} from '../models/catalog.js'
import {modelScene} from '../reference/model-scene.js'
import {time} from '../src/scene/tide.js'

// Exercise the same scene and motion setup used by cards and the full viewer.
const study=modelScene()
for(const item of models){
  const mesh=study.show(item,true,'front')
  const play=study.playback()
  function sample(t){
    time.value=t
    play()
    mesh.updateMatrixWorld(true)
    const pose=[]
    mesh.traverse(node=>{
      if(node.isMesh)pose.push(...node.matrixWorld.elements)
      if(node.isInstancedMesh)pose.push(...node.instanceMatrix.array)
    })
    assert.ok(pose.length&&pose.every(Number.isFinite),item.key)
    return pose
  }
  const start=sample(.15),next=sample(1.13)
  if(item.type!=='places')assert.notDeepEqual(next,start,item.key)
  study.clear()
}
console.log(models.length,'model playbacks sampled')
