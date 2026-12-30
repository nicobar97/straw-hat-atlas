import * as T from 'three'
import {railway,shiftStation} from '../data/course.js'
import {H,W} from '../data/chart.js'
import {shipyard,ink,cream,red,brass,gold,iron,sides} from './ships/yard.js'

const {PI,sin,cos}=Math
const gauge=4.4,railTop=1.98
// Build tracks in chart units, with the ground in XZ and Y up.
function tracks(){
  const yard=shipyard()
  for(const path of railway){
    const n=Math.ceil(path.length/3.6)
    for(let i=0;i<n;i++){
      const a=path.at(i/n),b=path.at((i+1)/n),dx=b.x-a.x,dy=b.y-a.y
      const x=(a.x+b.x)/2,y=(a.y+b.y)/2,length=Math.hypot(dx,dy)
      const u=dx/length,v=dy/length
      yard.rod(0x754937,[x-v*3.6,.7,y+u*3.6],[x+v*3.6,.7,y-u*3.6],.79,.79,4)
      for(const s of sides){
        const h=gauge*.5*s
        yard.rod(0xa6bac4,[a.x-h*v-u*.18,railTop-.4,a.y+h*u-v*.18],
          [b.x-h*v+u*.18,railTop-.4,b.y+h*u+v*.18],.4,.4,6)
      }
    }
  }
  signalBox(yard)
  const mesh=yard.finish()
  mesh.name='Sea Train'
  return mesh
}

// The junction has four approaches. Keep the switches visible between
// the piles and the windows high enough to see the sea from every side.
function signalBox({box,ball,rod,ring}){
  const {x,y:z}=shiftStation
  for(const d of sides){
    for(const k of sides){
      rod(0x7d5037,[x+d*6,-1,z+k*2.6],[x+d*6,5,z+k*2.6],.52)
      rod(iron,[x+d*6,1,z+k*2.6],[x+d*3.1,4.9,z+k*2.6],.23)
      box(brass,x+d*6,4.4,z+k*2.6,1.28,.6,1.32)
    }
    box(cream,x+d*4.44,7.36,z,.45,4.25,5.5)
    box(ink,x+d*4.71,7.52,z,.23,2.68,1.78)
    box(0xe2a451,x+d*4.82,7.47,z,.17,2.12,1.29)
    box(cream,x,6.13,z+d*2.53,8.94,1.89,.36)
    box(iron,x,8.1,z+d*2.48,8.92,2.4,.42)
    for(let i=-2;i<=2;i++)box(0x73c0cf,x+i*1.72,8.13,z+d*2.66,1.39,1.66,.25)
    box(red,x,10.22,z+d*1.87,10.91,.54,4.51,0,d*.493)
    box(brass,x,5.86,z+d*3.62,14,.18,.21)
    for(let i=-3;i<=3;i++)rod(brass,[x+i*2,5,z+d*3.62],[x+i*2,5.92,z+d*3.62],.11)
    ball(gold,x+d*6.9,6.2,z+3.54,.48)
    ring(cream,x+d*4,4.81,z+4.22,.91,.23)
  }
  box(0x8c4a34,x,4.74,z,15,.71,8)
  box(cream,x,5.16,z,15.25,.25,8.25)
  box(brass,x,11.38,z,11.16,.5,.5)
  rod(ink,[x+6,5,z],[x+6,16.75,z],.28)
  box(red,x+8.45,15.49,z,5.63,1.25,.42,.26)
  box(cream,x+10.41,16.01,z,.62,1.28,.49,.26)
  for(const d of sides){
    ball(ink,x+6,14+d,z,.85)
    ball(d>0?red:0x45df81,x+6,14+d,z+.54,.52)
  }
}

// A drive axle has two flanged wheels. Its spokes and crank rotate as
// one piece and the coupling rods follow the crank pins on both sides.
function axle(radius){
  const y=shipyard()
  for(const s of sides){
    const z=s*gauge/2
    y.rod(ink,[0,0,z-.46],[0,0,z+.46],radius,radius,18)
    y.ring(0xb9c9d5,0,0,z+s*.47,radius*.85,.15)
    for(let j=0;j<4;j++)y.box(iron,0,0,z+s*.51,radius*1.72,.24,.14,j*PI/4)
    y.ball(brass,0,0,z+s*.56,.52)
    y.ball(gold,0,radius*.51,z+s*.76,.31)
  }
  return y.finish()
}

function rocketman(){
  const root=new T.Group(),yard=shipyard()
  root.name='Rocketman'
  const {box,ball,rod,ring}=yard,steel=0x818e9e,boiler=0x586579
  const radius=2.1
  box(ink,0,4.26,0,24,1.46,6.65)
  box(red,0,4.92,0,24.5,.51,6.9)
  box(boiler,-8.6,8.05,0,6.2,6.1,6.4)
  box(ink,-8.6,11.31,0,7.37,.78,7.24)
  box(steel,-8.6,11.71,0,7,.25,7)
  rod(steel,[-5.58,7.29,0],[8.93,7.29,0],3.24,3.24,24)
  for(const x of [-4.6,-.65,4.25])ring(iron,x,7.29,0,3.24,.26,'x')
  rod(ink,[5.2,9.7,0],[5.2,13.2,0],.93,1.57)
  rod(iron,[5.2,13.2,0],[5.2,14.01,0],1.84)
  ball(brass,-2.49,10.3,0,1.24,1.45,1.24)
  ball(steel,8.56,7.3,0,4.88,3.22,3.21)
  // Painted grin, eyes, cab glass and side piping.
  for(const s of sides){
    const z=s*3.24
    for(const x of [-10.12,-7.55]){
      box(brass,x,8.94,z,2.28,2.91,.14)
      box(ink,x,8.94,z+s*.1,1.96,2.57,.14)
      box(0x68b4c6,x,9.21,z+s*.2,1.61,1.69,.13)
    }
    rod(brass,[-5.7,6.2,z],[6.1,6.2,z],.18)
    ball(ink,8.18,8.34,s*3.04,1.31,.53,.23,-.33)
    ball(cream,8.18,8.28,s*3.21,.69,.32,.13,-.33)
    ball(ink,8.52,8.17,s*3.31,.24)
    ball(0x852735,9,6.24,s*3.02,3.24,.83,.3,-.08)
    for(let i=0;i<6;i++){
      const x=6.9+i*.85,b=6.74-i*.065
      rod(cream,[x,b,s*3.32],[x+.22,b-.8,s*3.32],.39,.015,4)
    }
    box(iron,12.31,3.28,s*1.53,1.8,2.4,3.04,-.35)
  }
  root.add(yard.finish())
  const wheels=[-9,-4.5,0,4.5,9].map(x=>{
    const wheel=axle(radius)
    wheel.position.set(x,radius,0)
    root.add(wheel)
    return wheel
  })
  const link=shipyard()
  for(const s of sides)link.box(0xc96737,0,0,s*2.9,18.6,.41,.26)
  const rods=link.finish()
  root.add(rods)
  const vapor=new T.SphereGeometry(1,10,7)
  const steam=Array.from({length:10},()=>{
    const puff=new T.Mesh(vapor,new T.MeshBasicMaterial({color:0xe9f9ff,transparent:true,depthWrite:false}))
    root.add(puff)
    return puff
  })
  return {root,update(distance,t){
    const angle=distance/radius
    for(const wheel of wheels)wheel.rotation.z=-angle
    rods.position.set(radius*.51*sin(angle),radius*(1+.51*cos(angle)),0)
    steam.forEach((puff,i)=>{
      const age=(i/steam.length+t*3.2)%1
      puff.position.set(5.2-age*24,14+Math.sqrt(age)*11,.85*sin(i*2.2+age))
      puff.scale.setScalar(1+age*3)
      puff.material.opacity=.85*(1-age)
    })
  }}
}

export function seaTrain(world,flat){
  const globe=tracks(),chart=globe.clone()
  chart.geometry=globe.geometry.clone().rotateX(PI/2)
  const p=globe.geometry.attributes.position
  for(let i=0;i<p.count;i++){
    const lon=p.getX(i)*2*PI/W,lat=p.getZ(i)*PI/H,r=1+p.getY(i)/536
    p.setXYZ(i,r*cos(lat)*sin(lon),-r*sin(lat),r*cos(lat)*cos(lon))
  }
  globe.geometry.computeVertexNormals()
  world.add(globe)
  flat.add(chart)
  const frame=new T.Group()
  let train
  return (view,playing)=>{
    // Tracks are part of the local seascape even when route dots are off.
    chart.position.set(W*Math.round((view.x-shiftStation.x)/W)-view.x,view.y,0)
    frame.visible=playing?.beat.transport==='train'
    if(!frame.visible)return
    if(!train){
      train=rocketman()
      frame.add(train.root)
    }
    const {path,progress}=playing,t=T.MathUtils.smoothstep(progress,0,1)
    const {x,y}=path.at(t)
    const lat=y*PI/H,lon=x*2*PI/W
    if(view.globe){
      if(frame.parent!==world)world.add(frame)
      frame.matrixAutoUpdate=true
      frame.rotation.set(lat,lon,0,'YXZ')
      frame.position.set(0,0,1+railTop/536).applyQuaternion(frame.quaternion)
      frame.rotateX(PI/2)
      frame.scale.setScalar(1/536)
    }else{
      if(frame.parent!==flat)flat.add(frame)
      // Shear the vertical only. All four ground directions remain on the rails.
      frame.matrixAutoUpdate=false
      frame.matrix.set(1,0,0,0, 0,.72,-1,0, 0,1,0,railTop, 0,0,0,1)
      frame.matrixWorldNeedsUpdate=true
    }
    train.root.rotation.y=playing.heading.yaw
    train.update(path.length*t,progress)
  }
}
