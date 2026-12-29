import {BufferGeometry,DoubleSide,Float32BufferAttribute,Vector3,CatmullRomCurve3} from 'three'
import {pi,sides,shade} from '../shapes.js'

export const ink=0x171421, skin=0xffbd8f, fair=0xffd0ad, tan=0xe69d68, brass=0xedb34f
const vec=p=>new Vector3(...p)
export const mix=(a,b,t)=>vec(a).lerp(vec(b),t).toArray()

// Grids wrap across the longitudinal seam. Open grids form collars, cuffs and hems.
export function surface(p,c,cols,rows,point,open=false){
  if(p.miniature){
    cols=Math.min(32,cols>12?Math.ceil(cols/2):cols)
    rows=Math.min(24,rows>8?Math.ceil(rows/2):rows)
  }
  const pos=[],idx=[],stride=cols+Number(open)
  for(let j=0;j<=rows;j++)for(let i=0;i<stride;i++){
    pos.push(...point(i/cols,j/rows))
    if(j===rows||i===cols)continue
    const a=j*stride+i,b=j*stride+(i+1)%stride
    idx.push(a,b,a+stride,b,b+stride,a+stride)
  }
  const geo=new BufferGeometry()
  geo.setAttribute('position',new Float32BufferAttribute(pos,3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  // A tapered strip or closed pole can have coincident vertices with only
  // zero-area triangles. Borrow a nearby normal for lighting and glTF.
  const normals=geo.attributes.normal
  for(let i=0;i<normals.count;i++){
    if(normals.getX(i)||normals.getY(i)||normals.getZ(i))continue
    for(const j of [i-stride,i+stride,i-1,i+1]){
      if(j<0||j>=normals.count)continue
      if(normals.getX(j)||normals.getY(j)||normals.getZ(j)){
        normals.copyAt(i,normals,j)
        break
      }
    }
  }
  const object=p.mesh(geo,c,0,0,0)
  object.material.side=DoubleSide
  return object
}

// Sample a nonuniform series of sections using a local cubic through each pair.
export function sample(rows,t){
  const f=t*(rows.length-1),i=Math.min(Math.floor(f),rows.length-2),u=f-i
  const b=rows[i],c=rows[i+1],a=rows[i-1]??b,d=rows[i+2]??c
  return b.map((v,k)=>{
    const l=(c[k]-a[k])*.42,r=(d[k]-v)*.42
    return v+u*(l+u*(3*(c[k]-v)-2*l-r+u*(2*(v-c[k])+l+r)))
  })
}

// Rows from sole to crown [height, lateral radius, front radius, x, z, front opening in radians].
export function form(p,c,sections,{folds=0,ripple=0,distort,segments=48}={}){
  const rows=sections.map(([y,w,d=w,x=0,z=0,gap=0])=>[y,w,d,x,z,gap])
  const open=rows.some(a=>a[5])
  return surface(p,c,segments,(rows.length-1)*4,(u,t)=>{
    const [y,w,d,x,z,gap]=sample(rows,t),a=gap+u*(2*pi-2*gap)
    const f=1+ripple*Math.cos(folds*a+t*1.35)
    const pt=[x+Math.sin(a)*w*f,y,z+Math.cos(a)*d*f]
    return distort?distort(pt,a,t):pt
  },open)
}

// Variable-width sweep along a curved spine. Each knot is [x,y,z,radius,depth].
export function sweep(p,c,knots,n=14){
  const path=new CatmullRomCurve3(knots.map(vec)),steps=(knots.length-1)*5
  const frames=path.computeFrenetFrames(steps,false)
  const radii=knots.map(([,,,w,d=w])=>[w,d])
  const centers=path.getSpacedPoints(steps)
  // Align each radius sample with the corresponding knot along the curve.
  const at=centers.map((_,j)=>sample(radii,path.getUtoTmapping(j/steps)))
  return surface(p,c,n,steps,(u,t)=>{
    const i=Math.round(t*steps),[w,d]=at[i],a=2*pi*u
    return centers[i].clone().addScaledVector(frames.normals[i],Math.cos(a)*w)
      .addScaledVector(frames.binormals[i],Math.sin(a)*d).toArray()
  })
}

export function limb(p,c,start,end,rows){
  const v=vec(end).sub(vec(start)),len=v.length()
  const mesh=form(p,c,rows.map(([t,r,d=r])=>[len*t,r,d]),{segments:28})
  mesh.position.copy(vec(start))
  mesh.quaternion.setFromUnitVectors(new Vector3(0,1,0),v.normalize())
  return mesh
}

// A sculpted strip joining two curved edges. Useful for inked features and lapels.
export function strip(p,c,a,b){
  return surface(p,c,Math.max(a.length,b.length)*4,4,(u,t)=>mix(sample(a,u),sample(b,u),t),true)
}

export function fist(p,parts,at,c,size=1,angle=0){
  const g=p.group('Hand',...at),q=parts(g)
  g.scale.setScalar(size)
  g.rotation.z=angle
  q.ball(c,0,0,0,.142,.197,.133)
  for(let i=0;i<4;i++){
    const y=.1-.077*i
    q.ball(c,0,y,.077,.138-i*.007,.052,.096)
    q.line(shade(c,.63),.005,[-.043,y-.036,.162],[0,y-.036,.166],[.065,y-.036,.147])
  }
  q.ball(c,.078,.099,.125,.076,.114,.068).rotation.z=.73
  return g
}

export function shoe(p,parts,x,z,s,c,kind='shoe',size=1){
  const g=p.group('Footwear',x,0,z),q=parts(g)
  g.rotation.y=s*.245
  g.scale.setScalar(size)
  const bare=kind==='bare',sandal=bare||kind==='sandal',heel=kind==='heel'
  if(!bare)q.ball(sandal?'tan':ink,0,.076,.137,.175,.064,.369)
  if(heel)q.rod(c,[0,.011,-.107],[0,.224,-.107],.021,.067)
  q.ball(sandal?c:shade(c,1.3),0,bare?.108:.153,.151,.163,.097,.325).rotation.x=heel?.21:.07
  q.ball(c,0,.216,-.008,.134,.157,.171)
  if(sandal){
    for(let i=0;i<5;i++){
      const tx=s*(i*.061-.115)
      q.ball(c,tx,.139,.429-i*.011,.046-i*.004,.057-i*.004,.061)
    }
    if(!bare)for(const j of sides)q.line('brown',.024,[-s*.06,.186,.408],[j*.057,.248,.273],[j*.165,.121,.09])
  }else if(!heel)q.line(shade(c,1.65),.012,[-.128,.128,.281],[0,.234,.285],[.128,.128,.281])
  return g
}

export function trousers(p,parts,c,{hip=3.78,spread=.44,lean=0,slim=false,shoes=ink,heel=false,legs=sides}={}){
  const w=slim?.208:.244
  for(const s of legs){
    const x=s*spread+lean
    const knee=mix([s*.221,hip,0],[x,.18,0],.49)
    knee[2]+=.073
    sweep(p,c,[[s*.21,hip+.035,0,.194],[s*.227,hip-.307,0,w], [...knee,w*.736],
      [x*.91,.995,0,w*.811],[x,.456,0,w*.727],[x,.372,0,w*.812],[x,.302,0,w*.744],[x,.228,0,w*.79],[x,.221,0,.02]],26)
    for(const y of [.425,.574])p.line(shade(c),.012,[x-.113,y,.103],[x,y-.043,.161],[x+.105,y+.024,.106])
    shoe(p,parts,x,0,s,shoes,heel?'heel':'shoe')
  }
}

export function sash(p,c,y,w,d,side=1){
  form(p,c,[[y-.189,w*.88,d*.9],[y-.142,w,d],[y+.021,w*1.02,d],[y+.176,w*.963,d*.98],[y+.189,w*.89,d*.9]],{
    distort:([x,h,z],a)=>[x,h+.07*Math.sin(a),z]
  })
  for(let i=0;i<4;i++){
    const pts=[]
    for(let j=-5;j<=5;j++){
      const a=j*.293
      pts.push([Math.sin(a)*w*1.019,y-.112+.075*i+Math.sin(a)*.09+.023*Math.cos(a*2+i),Math.cos(a)*d*1.027])
    }
    p.line(shade(c,i%2?.71:1.13),.017,...pts)
  }
  p.ball(c,side*w*.759,y+.048,d*.702,.139,.165,.138)
  for(let i=0;i<2;i++){
    const a=[side*w*.8,y+.061,d*.74],b=[side*(w+.016+i*.08),y-.414,.364],e=[side*(w+.247+i*.117),y-1.228+i*.236,.411-i*.148]
    const pts=[a,b,e]
    strip(p,c,pts.map(([x,h,z])=>[x-.098,h,z]),pts.map(([x,h,z])=>[x+.112,h+.047,z+.057]))
    p.line(shade(c),.011,...pts)
  }
}

// Both groups meet at the same hip line. Adjust leg length independently
// of the upper pose, so hands still reach props and portraits stay round.
export function stance(parent,parts,hip,legRatio,width){
  const legs=parent.group('Lower body')
  legs.scale.set(width,legRatio,width)
  const upper=parent.group('Upper body',0,hip*(legRatio-1),0)
  upper.userData.hip=hip
  upper.scale.set(width,1,width)
  return [parts(legs),parts(upper)]
}

// Keep sculpt coordinates unchanged while rotating a whole assembly at its joint.
export function joint(p,parts,name,x,y,z){
  const pivot=p.group(name,x,y,z)
  return parts(parts(pivot).group('',-x,-y,-z))
}
