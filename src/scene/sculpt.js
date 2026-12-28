import * as T from 'three'
import {join} from './passages.js'

const {PI,sin,cos}=Math
const sides=[-1,1],ink=0x17142d,white=0xfffbee

// Build the small details into a single vertex-colored mesh per animal.
export function sculpt(){
  const parts=[]
  function oval(c,x,y,z,w,h,d,roll=0,pitch=0){
    parts.push([new T.SphereGeometry(1,14,9).scale(w,h,d).rotateZ(roll).rotateX(pitch),x,y,z,c])
  }
  function spike(c,a,b,r,end=0){
    const from=new T.Vector3(...a),to=new T.Vector3(...b)
    const axis=to.clone().sub(from)
    const geo=new T.CylinderGeometry(end,r,axis.length(),9)
    geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()))
    parts.push([geo,...from.lerp(to,.5).toArray(),c])
  }
  function bend(c,points,width){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    parts.push([new T.TubeGeometry(path,18,width,10),0,0,0,c])
  }
  // Loft an elliptical surface through [x,y,height,width,tilt] sections.
  // Shared normals smooth the surface while each panel keeps a crisp color.
  function loft(rows,paint,shape){
    const n=28,positions=[],indices=[],colors=[],uv=[]
    for(const [i,[x,y,h,w,tilt=0]] of rows.entries()){
      for(let j=0;j<n;j++){
        const a=j*2*PI/n,u=cos(a),v=sin(a)
        const point=[x-h*u*sin(tilt),y+h*u*cos(tilt),w*v]
        if(shape)shape(point,i,u,v)
        positions.push(...point)
        uv.push(i/(rows.length-1),j/n)
        if(!i)continue
        const k=i*n+j,l=i*n+(j+1)%n
        indices.push(k-n,l-n,k,k,l-n,l)
        const color=new T.Color(typeof paint==='function'?paint(i,cos(a+PI/n)):paint)
        for(let t=0;t<6;t++)colors.push(color.r,color.g,color.b)
      }
    }
    const geo=new T.BufferGeometry()
    geo.setIndex(indices)
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.computeVertexNormals()
    const shell=geo.toNonIndexed()
    shell.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    parts.push([shell,0,0,0])
  }
  function eyes(x,y,z,r,pupil=.64){
    for(const s of sides){
      // Concentric caps keep the iris round from both chart and overhead views.
      function cap(c,radius,angle,up,forward){
        const geo=new T.SphereGeometry(r*radius,18,8,0,2*PI,0,angle)
        geo.rotateX(s*up).rotateZ(-forward)
        parts.push([geo,x,y,z*s,c])
      }
      oval(ink,x,y,z*s,r,r,r)
      cap(white,1.025,1.25,.78,.58)
      cap(ink,1.05,pupil,.65,.79)
      if(pupil>.4)cap(white,1.075,.18,.45,.48)
    }
  }
  return {oval,spike,bend,eyes,loft,mesh:()=>join(parts)}
}
