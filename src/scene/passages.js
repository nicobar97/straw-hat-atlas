import {H,chartPoint} from '../data/chart.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {time} from './tide.js'

const {sin,cos,PI}=Math
const TAU=2*PI
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:T.DoubleSide})
const cloudPaint=new T.MeshLambertMaterial({color:0xe9f8ff,transparent:true,opacity:.78,depthWrite:false})
const wakePaint=new T.MeshBasicMaterial({color:0xc2ffff,transparent:true,opacity:.66,depthWrite:false,side:T.DoubleSide})
export function join(objects,material=paint){
  const parts=objects.map(([g,x,y,z,c])=>{
    if(g.index)g=g.toNonIndexed()
    g.translate(x,y,z)
    if(g.attributes.color)return g
    const rgb=new Float32Array(g.attributes.position.count*3)
    const color=new T.Color(c??0xffffff)
    for(let i=0;i<rgb.length;i+=3)color.toArray(rgb,i)
    g.setAttribute('color',new T.BufferAttribute(rgb,3))
    return g
  })
  return new T.Mesh(mergeGeometries(parts),material)
}
function cloud(){
  const puffs=[]
  for(const [x,y,z,s] of [[-.83,0,.03,.35],[-.44,.05,-.05,.48],[-.07,.2,0,.58],[.37,.1,.16,.41],[.7,0,0,.32],[.97,0,.01,.17],[-.26,-.04,.24,.31]]){
    puffs.push([new T.SphereGeometry(s,12,8).scale(1,.73,.96),x,y,z])
  }
  return join(puffs,cloudPaint)
}
function sailboat(){
  const group=new T.Group()
  const parts=[
    [new T.SphereGeometry(1,14,9).scale(.32,.23,.69),0,.105,0,0x904321],
    [new T.CylinderGeometry(.34,.32,.079,12).scale(1,1,1.98),0,.24,0,0xefaa47],
    [new T.CylinderGeometry(.023,.037,1.19,7),0,.767,0,0x663521],
    [new T.BoxGeometry(.85,.049,.048),0,1.14,0,0xaa5725],
    [new T.BoxGeometry(.05,.18,.38),0,1.3,-.17,0xe6421b]]
  for(let i=0;i<2;i++){
    const sail=new T.PlaneGeometry(i?.55:.81,i?.41:.66,6,6)
    const pos=sail.attributes.position
    for(let j=0;j<pos.count;j++){
      const v=sail.attributes.uv.getY(j)
      pos.setZ(j,.184*sin(v*PI)+.061)
      pos.setX(j,pos.getX(j)*(1.12-.14*v))
    }
    sail.computeVertexNormals()
    parts.push([sail,0,i?.644:.807,i?.281:0,0xfff0ce])
  }
  group.add(join(parts,paint))
  const wake=[]
  for(const side of [-1,1])for(let j=0;j<10;j++){
    const geo=new T.PlaneGeometry(.035+.022*sin(j*.7),.21-j*.008).rotateX(-PI/2).rotateY(-side*.375)
    wake.push([geo,side*(.21+j*.06),.035,.13-j*.167])
  }
  group.add(join(wake,wakePaint))
  return group
}
// Chart-space passages stay on open water and avoid the Red Line and the Calm Belts.
const routes=[
  [1020,682,109,42,.051],[763,1290,112,21,-.044],[1256,1422,94,44,.039],
  [2534,1298,79,22,.041],[3036,1371,96,39,-.048],[3010,695,102,39,.061],
  [611,202,127,45,-.035],[3198,283,80,54,.041],[875,1351,83,32,.046],
  [3482,1387,117,43,.042],[3315,809,98,28,.053],[438,757,130,38,.049]
].map(([u,v,w,h,s])=>{
  const {x,y}=chartPoint(u,v)
  return [x,y,w,h,s]
})
export function passages(world,flat){
  const seaTraffic=new T.Group(),mapTraffic=new T.Group()
  world.add(seaTraffic);flat.add(mapTraffic)
  const baseCloud=cloud(),baseBoat=sailboat(),items=[]
  for(let i=0;i<routes.length+28;i++){
    const vapor=i>=routes.length
    const obj=(vapor?baseCloud:baseBoat).clone()
    const frame=new T.Group()
    frame.add(obj);seaTraffic.add(frame)
    const chart=frame.clone();mapTraffic.add(chart)
    items.push({obj,frame,chart,vapor,i})
  }
  return function update(view){
    const t=time.value
    const fade=1-T.MathUtils.smoothstep(view.zoom,2.4,4.7)
    seaTraffic.visible=fade>0
    if(!fade&&view.globe)return
    for(const {obj,frame,chart,vapor,i} of items){
      let x,y,size,angle
      if(vapor){
        x=(i*631.71+t*(4.4+i%4))%3600-1800
        y=-575+(i*275.73)%1160+sin(.064*t+i)*8
        size=(21+12*sin(i*3.42))*fade
        angle=sin(i*2.7)*.4
        size*=T.MathUtils.smoothstep(Math.abs(Math.sin(x*PI/1800)),.15,.36)
      }else{
        const [u,v,w,h,s]=routes[i]
        const a=t*s+i*1.77
        x=u+w*cos(a);y=v+h*sin(a)
        angle=Math.atan2(-w*s*sin(a)*cos(y*PI/H),h*s*cos(a))
        size=29*fade
      }
      if(view.globe){
        const lon=PI*x/1800,lat=PI*y/H
        const d=cos(lon-PI*view.x/1800)*cos(lat)*cos(PI*view.y/H)+sin(lat)*sin(PI*view.y/H)
        if(vapor)size*=T.MathUtils.smoothstep(d,.25,.56)
        frame.visible=d>-.08&&size>.05
        if(!frame.visible)continue
        frame.rotation.set(lat,lon,0,'YXZ')
        frame.position.set(0,0,vapor?1.062:1.002).applyQuaternion(frame.quaternion)
        frame.scale.setScalar(size/536)
        obj.rotation.set(PI/2+(vapor?0:.062*sin(1.72*t+i)),angle,vapor?0:.103*sin(2.41*t+i))
        if(!vapor)obj.children[1].scale.z=.81+.16*sin(3*t+i)
      }else{
        chart.visible=size>.05
        chart.position.set(((x-view.x+5400)%3600)-1800,view.y-y,vapor?155:2)
        chart.scale.setScalar(size)
        chart.children[0].rotation.set(vapor?.64:.51,angle,vapor?0:.078*sin(t*2+i))
      }
    }
  }
}
