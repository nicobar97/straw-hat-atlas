import * as T from 'three'
import {extraIslands,siteWidth,chartTilt} from './tide.js'
import {places} from '../data/places.js'
import {addLife,animateModel,disposeModel} from './island-life.js'
import {wildlife} from './wildlife.js'
import {passages} from './passages.js'
import {ridge} from './ridge.js'
import {buildModel,modelId} from './models.js'
import {ocean} from './ocean.js'
export const W=3600,H=1550
export const wrap=x=>((x+1800)%3600+3600)%3600-1800
const pi=Math.PI
export function makeWorld(canvas){
  if(!canvas.getContext('webgl2',{alpha:true,antialias:true}))return null
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  // Limit the offscreen pixel budget for the animated layer. HTML and type retain full device resolution.
  const scene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,.01,10)
  const perspective=new T.PerspectiveCamera(36,1,.0005,120)
  let camera=ortho
  camera.position.z=4
  const world=new T.Group(),flat=new T.Group()
  const orbit=new T.Group()
  orbit.add(world);scene.add(orbit,flat)
  const traffic=passages(world,flat)
  const seaLife=wildlife(world,flat)
  const view={x:0,y:0,zoom:1,globe:true}
  const mountain=ridge('globe')
  const models=places.filter(p=>p.id!==8&&modelId(p.id)===p.id).map(p=>{
    const obj=buildModel(p)
    const globeSite=new T.Group(),chartSite=new T.Group()
    const lon=p.x*pi/1800,lat=p.y*pi/H
    globeSite.userData.place=chartSite.userData.place=p.id
    globeSite.rotation.set(lat,lon,0,'YXZ')
    globeSite.position.set(0,0,1).applyQuaternion(globeSite.quaternion)
    const width=siteWidth(p),scale=width/536
    const {coasts}=obj.userData
    // Set the beach at the height of the sphere one island radius from center.
    const height=p.id===62?.109:coasts.length?Math.sqrt(1-scale*scale)-1:0
    globeSite.position.multiplyScalar(1+height)
    // Local Y follows the surface normal. Z runs south along the meridian.
    obj.rotation.x=pi/2;globeSite.add(obj)
    const model=obj.clone()
    // Keep the oblique silhouette but make local Y=0 coplanar with the chart.
    model.matrixAutoUpdate=false
    model.matrix.set(1,0,0,0, 0,Math.cos(chartTilt),-Math.sin(chartTilt),0, 0,1,0,0, 0,0,0,1)
    chartSite.add(model);world.add(globeSite);flat.add(chartSite)
    globeSite.scale.setScalar(scale)
    chartSite.scale.setScalar(width)
    return {p,coasts,globeSite,chartSite}
  })
  const water=ocean(false,models)
  world.add(water,mountain)
  const plane=ocean(true,models),a=ridge('flat'),b=ridge('flat',1)
  const maps=[-1,0,1].map(i=>{
    const m=new T.Group(),edge=b.clone()
    edge.position.x=W/2;m.add(plane.clone(),a.clone(),edge);flat.add(m)
    return m
  })
  let focused=null
  function highResolution(id){
    if(focused?.p.id===id)return
    if(focused){
      const site=focused.globeSite
      const old=site.children[1]
      site.remove(old);site.children[0].visible=true
      disposeModel(old)
      focused=null
    }
    const next=models.find(m=>m.p.id===id)
    if(!next)return
    const mesh=buildModel(next.p,true);addLife(mesh,next.p.id);mesh.rotation.x=pi/2
    next.globeSite.children[0].visible=false
    next.globeSite.add(mesh);focused=next
  }
  const light=new T.DirectionalLight(0xffeed9,2.38)
  light.position.set(-2,4,3)
  light.castShadow=true
  light.shadow.mapSize.set(1024,1024)
  Object.assign(light.shadow.camera,{left:-.24,right:.24,top:.24,bottom:-.24,near:.1,far:12})
  light.shadow.bias=-.00015;light.shadow.normalBias=.0008
  light.target.position.set(0,0,1);scene.add(light.target)
  renderer.shadowMap.type=T.PCFShadowMap
  const bounce=new T.DirectionalLight(0xade6ff,1.3);bounce.position.set(4,1,-2)
  scene.add(light,bounce,new T.HemisphereLight(0xfffbef,0xacc5ec,1.77))
  const halo=new T.Mesh(new T.SphereGeometry(1.09,128,64),new T.ShaderMaterial({
    side:T.BackSide,transparent:true,depthWrite:false,
    vertexShader:'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 n;void main(){float a=abs(normalize(n).z);gl_FragColor=vec4(.27,.79,1.,pow(smoothstep(.0,.445,a),3.)*.63);}'
  }))
  scene.add(halo)
  const ray=new T.Raycaster(),pointer=new T.Vector2()
  const clickable=[]
  function pick(px,py){
    pointer.set(px*2/canvas.clientWidth-1,1-py*2/canvas.clientHeight)
    ray.setFromCamera(pointer,camera)
    const result=ray.intersectObjects(clickable,true)[0]
    if(!result)return -1
    let node=result.object
    while(node&&node.userData.place==null)node=node.parent
    return node?.userData.place??-1
  }
  let fence=null
  const gl=renderer.getContext()
  function render(ambient=false){
    // Avoid queuing animation frames behind an in-flight render on slow GPUs.
    if(fence){
      if(ambient&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return
      gl.deleteSync(fence)
    }
    traffic(view)
    seaLife(view)
    for(const {globeSite,chartSite} of models){
      const site=world.visible?globeSite:chartSite
      if(site.visible)animateModel(site.children.at(-1))
    }
    renderer.render(scene,camera)
    fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
  }
  return {
    pick,
    tick:()=>render(true),
    radius(id){return models.find(m=>m.p.id===modelId(id))?.globeSite.scale.x||.165},
    resize(w,h,dpr){renderer.setPixelRatio(Math.min(dpr,Math.max(1,Math.sqrt(2950000/(w*h)))));renderer.setSize(w,h,false)},
    draw(w,h,cx,cy,r,x,y,globe,scale,options,selected,nav){
      Object.assign(view,{x,y,zoom:globe?nav.zoom:1,globe,wildlife:options.wildlife})
      const chosen=places[selected]
      // A searched location stays visible even when the optional layer is off.
      const showSelected=!options.extra&&chosen?.extra
      extraIslands.value.set(options.extra?1:0,showSelected?chosen.x/W:0,
        showSelected?-chosen.y/H:0,showSelected?siteWidth(chosen):0)
      const t=globe?T.MathUtils.smoothstep(nav.zoom,2.7,5.2):0
      const site=modelId(nav.target)
      scene.fog=null
      const submerged=site===27?t:0
      water.material.uniforms.submerged.value=submerged
      canvas.closest('main')?.classList.toggle('submerged',submerged>.5)
      const close=t>.1&&site>=0
      highResolution(close?site:-1)
      if(renderer.shadowMap.enabled!==close){
        renderer.shadowMap.enabled=close
        water.material.needsUpdate=true
      }
      mountain.receiveShadow=true;mountain.castShadow=close&&site===8
      const anchor=site===8?.145:site===62?.109:0
      const halfHeight=site===8?0:(focused?.globeSite.scale.x||0)*.4
      const lift=(anchor+halfHeight)*t
      orbit.rotation.set(-nav.tilt*t,0,nav.yaw*t,'XYZ')
      orbit.position.set(0,0,-1-lift).applyQuaternion(orbit.quaternion)
      orbit.position.z+=1
      camera=t>.004?perspective:ortho
      const size=globe?r:scale
      if(camera===perspective){
        camera.fov=Math.max(.45,36*t);camera.aspect=w/h
        camera.position.z=1+h/(2*r*Math.tan(camera.fov*pi/360))
        const dist=camera.position.z-1
        // At the start of the perspective blend the camera is far from the unit sphere.
        // Enclose the actual scene so depth precision stays stable as the lens narrows.
        camera.near=Math.max(.002,dist-.48)
        camera.far=dist+3.6
        camera.setViewOffset(w,h,nav.panX*t,h*.5-cy+nav.panY*t,w,h)
        scene.fog=new T.Fog(new T.Color(0x9bd3e9).lerp(new T.Color(0x046080),submerged),dist+.065,dist+(.528-.342*submerged)/t)
      }else{
      camera.position.z=globe?4:1000
      camera.near=globe?1:500
      Object.assign(camera,{left:-cx/size,right:(w-cx)/size,top:cy/size,bottom:(cy-h)/size,far:globe?10:2300})
      camera.updateProjectionMatrix()
      }
      light.position.set(-2,globe?4:1.6,globe?3:6)
      world.visible=globe;halo.visible=globe&&t<.1;flat.visible=!globe
      world.rotation.set(-y*pi/H,-x*pi/1800,-.21*(1-t),'ZXY')
      if(!globe)maps.forEach((m,i)=>m.position.set((i-1)*W-x,y,0))
      clickable.length=0
      for(const {p,globeSite,chartSite} of models){
        const enabled=!p.extra||options.extra||modelId(selected)===p.id
        if(globe){
          const d=globeSite.position.clone().applyQuaternion(world.quaternion).z
          globeSite.visible=enabled&&d>-.04&&(!close||site===p.id||d>.86)
          if(globeSite.visible&&d>0)clickable.push(globeSite)
        }else{
          chartSite.visible=enabled
          if(enabled)clickable.push(chartSite)
          chartSite.position.set(wrap(p.x-x),y-p.y,p.id===62?59:0)
        }
      }
      render()
    }
  }
}
