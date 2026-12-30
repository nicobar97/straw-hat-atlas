import {Mesh} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {botanical} from './botanical.js'
import {paramecia} from './paramecia.js'
import {details} from './details.js'
import {clusters} from './clusters.js'
import {turn,blend,sprout} from './sculpt.js'

// ONE PIECE magazine vol. 6. The upper stalk disappears inside the lip
// of the bell. The little mushroom is on the left end of the sprout.
function hito(root){
  const ivory=blend(0xe4b165,0xffefbd)
  turn(root,(u,v,x,y)=>ivory(.9-2*Math.max(0,y+.61)),
    [[0,-1.23],[.35,-1.21],[.5,-1.13],[.556,-1.01],[.55,-.77],[.514,-.49],[.43,-.29],[0,-.28]],
    {ink:0x68411d,cols:10,rows:4.7}).name='Stalk'
  const scarlet=blend(0x94051a,0xe30b22)
  turn(root,(u,v,x,y)=>scarlet((y+.55)*1.6),
    [[0,-.5],[.54,-.54],[.8,-.49],[.94,-.38],[.958,-.19],[.899,.097],[.757,.395],[.566,.664],[.293,.875],[0,.94]],
    {ink:0x480421,cols:14,rows:7.6}).name='Cap'
  sprout(root,.91,{left:'mushroom',scale:1.04}).name='Sprout'
}
const designs={hito,...clusters,...botanical,...paramecia,...details}
export function sculptFruit(root,style){
  designs[style](root)
  // Petals, stitches and film perforations never animate independently.
  // Bake their transforms and draw the entire study once per rind material.
  if(style==='hito')return
  const batches=new Map()
  root.updateMatrixWorld()
  root.traverse(node=>{
    if(!node.isMesh)return
    if(!batches.has(node.material))batches.set(node.material,[])
    const geometry=node.geometry.applyMatrix4(node.matrixWorld)
    if(node.matrixWorld.determinant()<0){
      const ids=geometry.index.array
      for(let i=0;i<ids.length;i+=3){
        const first=ids[i]
        ids[i]=ids[i+2]
        ids[i+2]=first
      }
    }
    batches.get(node.material).push(geometry)
  })
  root.clear()
  for(const [material,geometries] of batches){
    root.add(new Mesh(mergeGeometries(geometries),material))
  }
}
