import {modelId} from '../data/places.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {basic,construction} from './islands/construction.js'
import {eastBlue} from './islands/eastBlue.js'
import {paradise} from './islands/paradise.js'
import {newWorld} from './islands/newWorld.js'
import {otherSeas} from './islands/otherSeas.js'
import {outposts} from './islands/outposts.js'

export {modelId}
const builders={...eastBlue,...paradise,...newWorld,...otherSeas,...outposts,61:paradise[15]}

// Miniatures share construction tools, but have their own coastlines and landmarks.
// The overview drops fine trim. Both versions use the same local waterline and Y-up frame.
export function buildModel(place,detail=false){
  const id=modelId(place.id), group=new T.Group(),parts=[]
  group.name=place.name
  const build=builders[id]
  if(!build)throw Error('Missing 3D model for '+place.name)
  const custom=build(construction(id,detail,group,parts))
  if(custom)return custom
  const combined=mergeGeometries(parts)
  combined.computeBoundingBox()
  const mesh=new T.Mesh(combined,basic)
  mesh.castShadow=mesh.receiveShadow=true
  group.add(mesh)
  return group
}
