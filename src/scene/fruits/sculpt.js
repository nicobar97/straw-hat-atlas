import * as T from 'three'
import {ParametricGeometry} from 'three/addons/geometries/ParametricGeometry.js'

export const pi=Math.PI,tau=2*pi
export const {sin,cos}=Math
export const green=0x9aca39
export function group(parent,x=0,y=0,z=0){
  const node=new T.Group()
  node.position.set(x,y,z)
  parent.add(node)
  return node
}
export function ring(parent,count,draw,offset=0){
  for(let i=0;i<count;i++){
    const pivot=group(parent)
    pivot.rotation.y=offset+i*tau/count
    draw(pivot,i)
  }
}

// A repeating, staggered ink pattern. Rasterize the strokes once, including
// their neighbours across tile edges. This also runs without a browser canvas.
function rind(ink,fracture){
  const size=256,pixels=new Uint8Array(size*size*4).fill(255)
  const rgb=[ink>>16,(ink>>8)&255,ink&255]
  function dot(x,y,r){
    x*=size/2
    y*=size/2
    for(let i=Math.floor(x-r);i<=x+r;i++)for(let j=Math.floor(y-r);j<=y+r;j++){
      const outside=Math.min(1,Math.max(0,Math.hypot(i-x,j-y)-r+1))
      const k=4*((i&255)+size*(j&255))
      for(let c=0;c<3;c++)pixels[k+c]=Math.min(pixels[k+c],rgb[c]+(255-rgb[c])*outside)
    }
  }
  for(let row=0;row<2;row++)for(let col=0;col<2;col++){
    const x=col+row*.5,y=row
    for(let i=0;i<=740;i++){
      const t=i/720,a=t*2.85*pi+1.12,r=.016+.58*t
      dot(x+r*cos(a),y+r*sin(a)/.89,2.3+1.05*t)
    }
  }
  // Whitebeard’s fruit changes from swirls to fractures around its middle.
  const height=fracture?size*5:size
  const data=fracture?new Uint8Array(size*height*4):pixels
  if(fracture){
    for(let i=0;i<data.length;i++){
      const v=i/data.length
      const amount=T.MathUtils.smoothstep(v,.44,.68)
      data[i]=255-(255-pixels[i%pixels.length])*amount
    }
  }
  const map=new T.DataTexture(data,size,height)
  map.wrapS=map.wrapT=T.RepeatWrapping
  if(fracture)map.wrapT=T.ClampToEdgeWrapping
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true
  map.colorSpace=T.SRGBColorSpace
  map.needsUpdate=true
  return map
}
const paints=new Map()
function paint(ink){
  if(!paints.has(ink)){
    paints.set(ink,new T.MeshStandardMaterial({
      vertexColors:true,side:T.DoubleSide,roughness:.43,map:ink==null?null:rind(ink.color??ink,ink.fracture)
    }))
  }
  return paints.get(ink)
}

export function part(parent,geometry,color,ink){
  const pos=geometry.attributes.position,uv=geometry.attributes.uv
  const colors=new T.BufferAttribute(new Float32Array(pos.count*3),3)
  const shade=new T.Color()
  if(typeof color!=='function')shade.set(color)
  for(let i=0;i<pos.count;i++){
    if(typeof color==='function')shade.set(color(uv.getX(i),uv.getY(i),pos.getX(i),pos.getY(i),pos.getZ(i)))
    colors.setXYZ(i,shade.r,shade.g,shade.b)
  }
  geometry.setAttribute('color',colors)
  const mesh=new T.Mesh(geometry,paint(ink))
  parent.add(mesh)
  return mesh
}
export function blend(a,b){
  const from=new T.Color(a),to=new T.Color(b),out=new T.Color()
  return t=>out.lerpColors(from,to,Math.min(1,Math.max(0,t)))
}
export function surface(parent,color,point,{ink,cols=10,rows=5,u=72,v=48}={}){
  const geo=new ParametricGeometry((s,t,p)=>p.set(...point(s*tau,t)),u,v)
  // A collapsed pole has no longitudinal tangent. Make its normal explicit
  // so the glossy skin stays lit all the way up to the stem.
  const normals=geo.attributes.normal
  for(let i=0;i<=u;i++){
    normals.setXYZ(i,0,-1,0)
    normals.setXYZ(v*(u+1)+i,0,1,0)
  }
  const obj=part(parent,geo,color,ink)
  const uv=geo.attributes.uv
  for(let i=0;i<uv.count;i++){
    const s=uv.getX(i),t=uv.getY(i),a=s*tau
    uv.setXY(i,s*cols/2+.11+.065*sin(a*3+12*t),(t*rows/2+.05+.076*sin(a*2-15*t))/(ink?.fracture?5:1))
  }
  return obj
}
// Control pairs run from the bottom pole to the top, in radius/height order.
export function turn(parent,color,profile,options={}){
  const curve=new T.CatmullRomCurve3(profile.map(([r,y])=>new T.Vector3(r,y,0)))
  const deform=options.deform??((a,r,y)=>[sin(a)*r,y,cos(a)*r])
  return surface(parent,color,(a,t)=>{
    const {x:r,y}=curve.getPointAt(t)
    return deform(a,r,y,t)
  },options)
}
export function orb(parent,color,x,y,z,w,h=w,d=w,opts={}){
  const o=surface(parent,color,(a,t)=>{
    const b=pi*(t-.5)
    return [w*cos(b)*sin(a),h*sin(b),d*cos(b)*cos(a)]
  },{u:opts.ink?64:24,v:opts.ink?40:16,...opts})
  o.position.set(x,y,z)
  return o
}

// Sweep a tapered section along a spine. Optional fourth coordinates are
// radii, interpolated at the same curve parameters as the centerline.
export function sweep(parent,color,points,width=.04,{sides=10,steps=points.length*5,ink,cols=4,rows=6}={}){
  const path=new T.CatmullRomCurve3(points.map(([x,y,z=0])=>new T.Vector3(x,y,z)))
  const frames=path.computeFrenetFrames(steps,false)
  const geo=new T.TubeGeometry(path,steps,1,sides)
  const p=geo.attributes.position,uv=geo.attributes.uv
  for(let i=0;i<=steps;i++){
    const t=i/steps,index=path.getUtoTmapping(t)*(points.length-1)
    const k=Math.min(points.length-2,Math.floor(index))
    const r=T.MathUtils.lerp(points[k][3]??width,points[k+1][3]??width,index-k)
    const c=path.getPointAt(t)
    for(let j=0;j<=sides;j++){
      const a=j*tau/sides
      const pt=c.clone().addScaledVector(frames.normals[i],-cos(a)*r).addScaledVector(frames.binormals[i],sin(a)*r)
      p.setXYZ(i*(sides+1)+j,pt.x,pt.y,pt.z)
    }
  }
  geo.computeVertexNormals()
  const obj=part(parent,geo,color,ink)
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getY(i)*cols/2,uv.getX(i)*rows/2)
  return obj
}
export function stroke(parent,color,points,width=.022){
  return sweep(parent,color,points,width,{sides:7,steps:Math.max(points.length*2,16)})
}
export function spiral(parent,color,x,y,z,r,width=.016,angle=0,depth=0){
  const pts=Array.from({length:42},(_,i)=>{
    const t=i/41,a=angle+t*tau*1.36
    return [x+cos(a)*t*r,y+sin(a)*t*r,z-depth*t*t,width*(.5+.5*t)]
  })
  stroke(parent,color,pts,width)
}
export function sprout(parent,y,{color=green,left='curl',right='cut',scale=1}={}){
  const g=group(parent,0,y)
  g.scale.setScalar(scale)
  sweep(g,color,[[0,-.06,0,.15],[0,.03,0,.109],[0,.13,0,.047],[0,.34,0,.052],[0,.41,0,.07]])
  for(const [s,tip] of [[-1,left],[1,right]]){
    const arm=group(g)
    arm.scale.x=s
    let path=[[0,.39,0,.059],[.22,.44,0,.053],[.53,.5,0,.067],[.76,.46,0,.093]]
    if(tip==='curl')path=[[0,.39,0,.06],[.35,.3,0,.05],[.61,.32,0,.045],[.73,.46,0,.043],[.65,.62,0,.042],[.49,.62,0,.038],[.46,.51,0,.029],[.54,.48,0,.004]]
    if(tip==='hook')path=[[0,.39,0,.055],[.31,.32,0,.049],[.62,.39,0,.056],[.73,.56,0,.038],[.66,.68,0,.002]]
    if(tip==='mushroom')path=[[0,.39,0,.061],[.28,.32,0,.045],[.56,.31,0,.045],[.73,.4,0,.049],[.76,.59,0,.06]]
    sweep(arm,color,path,.05,{sides:16})
    if(tip==='cut'){
      const end=orb(arm,0xeaf594,.762,.46,0,.024,.088,.088)
      end.rotation.z=-.2
    }
    if(tip==='mushroom'){
      const cap=group(arm,.76,.56)
      turn(cap,color,[[0,-.05],[.14,-.02],[.16,.045],[.105,.18],[0,.25]],{u:32,v:16})
    }
  }
  orb(g,color,0,.39,0,.083,.061,.059)
  return g
}
export function leaves(parent,y,n,length,width,color=green,lift=.2){
  const crown=group(parent,0,y)
  ring(crown,n,(p,i)=>{
    const h=lift*(i%2?.8:1)
    sweep(p,color,[[0,0,0,.04],[0,h*.65,length*.36,width],[0,h*.94,length*.74,width*.65],[0,h*.72,length,.001]],.05).scale.x=1.7
  })
  return crown
}
