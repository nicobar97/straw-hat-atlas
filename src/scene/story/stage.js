import * as T from 'three'
import {outfitAt} from '../../data/wardrobe.js'
import {backdrop,solidSet} from '../battle-set.js'
import {buildModel} from '../models.js'
import {voyage} from '../voyage.js'
import {places} from '../../data/places.js'

export const {smoothstep:ease,lerp}=T.MathUtils
export const {sin,cos,PI}=Math
export const many=(n,make)=>Array.from({length:n},(_,i)=>make(i))
export const luffy='Monkey D. Luffy',ace='Portgas D. Ace',zoro='Roronoa Zoro',chopper='Tony Tony Chopper'
export const sand=0xe6b978,wood=0x8e5238,ink=0x252338,cream=0xfff0cf,foam=0xc9faff,red=0xe23336,gold=0xffb734
export const up=new T.Vector3(0,1,0)

// Turn an existing shoulder to point the wrist at a moving prop. Calculate
// in the socket's parent space so mirrored and non-uniform rigs work too.
export function reachFor(socket){
  const hand=socket?.getObjectByName('Hand')
  if(!hand)return ()=>{}
  const from=socket.worldToLocal(hand.getWorldPosition(new T.Vector3()))
  const axis=from.clone().normalize(),target=new T.Vector3(),aim=new T.Quaternion()
  return (object,strength=1,stretch=1)=>{
    socket.parent.worldToLocal(object.getWorldPosition(target)).sub(socket.position)
    const scale=T.MathUtils.clamp(target.length()/from.length(),1,stretch)
    socket.scale.setScalar(1+strength*(scale-1))
    aim.setFromUnitVectors(axis,target.normalize())
    socket.quaternion.slerp(aim,strength)
  }
}

// The projection of the ship is the origin of each diorama. Use the same
// pass and disposal list as the fights. All poses are sampled from progress,
// including moving attachments, so a pause or seek has no integration error.
export function storyStage({stop,kind},{group,shape,actor,ring,cleanup}){
  const root=group(),castMembers=[],updates=[]
  root.name=kind
  const on=f=>updates.push(f)
  function prop(name,x=0,y=0,z=0,parent=root){
    const g=group(parent)
    g.name=name
    g.position.set(x,y,z)
    return g
  }
  function cast(name,h,x,y=-1.38+h/2,yaw=0,key=outfitAt(name,stop),costume){
    const a=actor(name,key,h,stop,costume)
    root.add(a)
    a.position.set(x,y,0)
    a.rotation.y=yaw
    castMembers.push(a)
    return a
  }
  const shade=(c,alpha)=>backdrop(root,shape,c,alpha)
  const model=(name,build,x=0,y=0,z=0,parent=root)=>{
    const mesh=solidSet(parent,cleanup,build,stop+17)
    mesh.position.set(x,y,z)
    mesh.name=name
    return mesh
  }
  function island(id=stop,size=1.87,x=0,y=-1.1,z=-4){
    const site=buildModel(places[id])
    root.add(site)
    site.position.set(x,y,z)
    site.scale.setScalar(size)
    site.rotation.x=.37
    cleanup.push(()=>site.traverse(o=>o.geometry?.dispose()))
    return site
  }
  function ship(id=stop,size=1,x=0,y=-.76,z=-1,members=[]){
    const vessel=voyage(id,undefined,false,members)
    const mount=prop(vessel.title,x,y,z)
    mount.scale.setScalar(size)
    mount.rotation.set(.19,-.4,0)
    mount.add(vessel.root)
    cleanup.push(()=>vessel.dispose())
    return mount
  }
  function ball(parent,color,x,y,z,w,h=w,d=w,alpha=1){
    const m=shape(parent,new T.SphereGeometry(1,12,8),color,alpha)
    m.position.set(x,y,z)
    m.scale.set(w,h,d)
    return m
  }
  function torus(parent,c,x,y,z,r,w,arc=PI*2){
    const m=shape(parent,new T.TorusGeometry(r,w,7,32,arc),c)
    m.position.set(x,y,z)
    return m
  }
  function line(parent,color,r,points){
    return shape(parent,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),points.length*4,r,6,false),color)
  }
  function floor(color=0x988078,trim=0x554051,y=-1.4,width=3.25){
    const slab=model('Stage',s=>{
      s.loft(0,0,[[-.27,width*.81,trim],[-.12,width,trim],[-.055,width,color],[0,width*.99,color]],32,0,.51)
    },0,y,-.55)
    slab.rotation.x=.22
    return slab
  }
  // Deterministic billows, embers or petals with a start and end envelope.
  function drift({name,n,x=0,y=0,z=0,w=2,h=2,s=.05,colors=[cream],wind=0,start=0,end=1,rate=1,alpha=.9,thin=1,parent=root}){
    const g=prop(name,x,y,z,parent)
    const bits=many(n,i=>ball(g,colors[i%colors.length],0,0,0,1,1,1,Math.min(alpha,.99)))
    on(t=>{
      g.visible=t>=start&&t<=end
      const f=(t-start)/(end-start)
      bits.forEach((b,i)=>{
        const u=(f*rate+i*.618+10)%1,r=s*(.56+.51*cos(i*61)**2)*sin(PI*u)**.6
        b.scale.set(r*thin,r,r*thin)
        b.position.set(w*sin(i*38.9)+.15*sin(i+u*5)+wind*u,h*u,.3*cos(i))
        b.rotation.z=i+u*4
        b.material.opacity=alpha*sin(u*PI)*ease(f,0,.16)*(1-ease(f,.79,1))
      })
    })
    return g
  }
  return {root,group,shape,ring,cast,prop,model,ball,torus,line,shade,island,ship,floor,drift,on,cleanup,
    animate(t){
      for(const a of castMembers)a.userData.pose(t)
      for(const f of updates)f(t)
    }}
}
// Keep the sleeve and fist at the actor's scale. Stretch only the exposed
// part of the arm between the posed wrist and a moving target.
export function rubberArm(api,actor,side='Right'){
  const socket=actor.getObjectByName(side+' shoulder')
  const aim=reachFor(socket),palm=socket.getObjectByName('Hand')
  const start=new T.Vector3(),length=new T.Vector3(),end=new T.Vector3()
  const arm=api.model('Rubber forearm',s=>s.drum(0,0,0,.043,.039,1,0xfab781,12))
  const fist=palm.clone()
  api.root.add(fist)
  fist.rotation.set(0,.82,1.2)
  return (target,progress=1)=>{
    aim(target,progress)
    palm.getWorldPosition(start)
    target.getWorldPosition(end)
    length.subVectors(end,start).multiplyScalar(progress)
    arm.scale.y=length.length()
    arm.position.copy(start)
    fist.position.copy(start).add(length)
    palm.getWorldScale(fist.scale)
    arm.visible=fist.visible=arm.scale.y>.12
    if(arm.visible)arm.quaternion.setFromUnitVectors(up,length.normalize())
    palm.visible=!arm.visible
  }
}
