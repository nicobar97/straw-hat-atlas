// Development-only orthographic reference views. No ambient weather or motion.
import * as T from 'three'
import {buildModel} from '../../src/scene/models.js'
import {disposeModel} from '../../src/scene/island-life.js'

const renderer = new T.WebGLRenderer({antialias:true, alpha:true})
renderer.setSize(840, 720)
const scene = new T.Scene()
const sun = new T.DirectionalLight(0xffefd7, 2.52)
sun.position.set(-4,7,3)
const back = new T.DirectionalLight(0xadeeff,1.58)
back.position.set(1,2,-4)
scene.add(sun,back,new T.HemisphereLight(0xe4f6ff,0xd3c2b9,1.59))

export function render(place, detail, angle) {
  const mesh = buildModel(place, detail)
  scene.add(mesh)
  const camera = new T.OrthographicCamera(-1,1,1,-1,.01,100)
  const direction = angle === 'overhead' ? [0,1,.001] : angle === 'back' ? [-.58,.42,-1] : [.36,place.id===8 ? 1.65 : .61,1]
  camera.position.set(...direction).setLength(10)
  camera.lookAt(0,0,0)
  camera.updateMatrixWorld()
  // Fit actual vertices in camera space so tall landmarks and cutaways stay visible.
  mesh.updateMatrixWorld()
  const bounds = new T.Box3(), point = new T.Vector3()
  mesh.traverse(obj => {
    if (!obj.isMesh) return
    const mat = new T.Matrix4().multiplyMatrices(camera.matrixWorldInverse, obj.matrixWorld)
    const pos = obj.geometry.attributes.position
    for(let i=0;i<pos.count;i++) bounds.expandByPoint(point.fromBufferAttribute(pos,i).applyMatrix4(mat))
  })
  const size = bounds.getSize(new T.Vector3()), center = bounds.getCenter(new T.Vector3())
  const h = Math.max(size.y, size.x*6/7)*.55, w = h*7/6
  if (!(h>0 && Number.isFinite(h))) throw new Error('Empty or invalid model '+place.name)
  Object.assign(camera,{left:center.x-w,right:center.x+w,top:center.y+h,bottom:center.y-h})
  camera.updateProjectionMatrix()
  renderer.render(scene,camera)
  const png = renderer.domElement.toDataURL()
  scene.remove(mesh)
  disposeModel(mesh)
  return png
}
