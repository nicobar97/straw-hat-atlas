import * as T from 'three'
import {H,W} from '../data/chart.js'

const {cos,sin,PI}=Math
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,flatShading:true,side:T.DoubleSide})

// Build each district in a single buffer. X and Z follow the chart, Y is
// elevation above mean sea level. Project vertices, including foundations,
// individually so even a long bridge follows the curvature of the globe.
export function scenery(seed){
  const positions=[],colors=[],indices=[],inks=new Map()
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const pick=a=>a[Math.floor(random()*a.length)]
  function vertex(x,y,z,color,light=1){
    if(!inks.has(color))inks.set(color,new T.Color(color))
    const {r,g,b}=inks.get(color)
    colors.push(r*light,g*light,b*light)
    positions.push(x,y,z)
    return positions.length/3-1
  }
  const face=(a,b,c)=>indices.push(a,b,c)
  // Apply a local footprint correction to just the newly added structure.
  // Its anchor, height and the rest of the batch are unchanged.
  function footprint(x,z,width,depth,build){
    const first=positions.length
    build()
    for(let i=first;i<positions.length;i+=3){
      positions[i]=x+(positions[i]-x)*width
      positions[i+2]=z+(positions[i+2]-z)*depth
    }
  }
  function join(a,b){
    for(let i=0;i<a.length;i++){
      const j=(i+1)%a.length
      face(a[i],a[j],b[i])
      face(a[j],b[j],b[i])
    }
  }
  function cap(ring){
    for(let i=2;i<ring.length;i++)face(ring[0],ring[i-1],ring[i])
  }
  // [elevation, radius, color, optional X and Z offsets] in bottom-up order.
  function loft(x,z,profile,sides=7,angle=0,ratio=1,rough=0){
    const axes=[]
    for(let j=0;j<sides;j++){
      const a=j*2*PI/sides+angle,r=1+rough*(random()-.5)
      axes.push([r*sin(a),r*cos(a)*ratio])
    }
    let previous
    for(const [y,r,c,dx=0,dz=0] of profile){
      if(!r){
        const top=vertex(x+dx,y,z+dz,c)
        for(let i=0;i<sides;i++)face(previous[i],previous[(i+1)%sides],top)
        return
      }
      const ring=axes.map(([u,v])=>vertex(x+dx+u*r,y,z+dz+v*r,c))
      if(previous)join(previous,ring)
      previous=ring
    }
    cap(previous)
  }
  function drum(x,y,z,bottom,top,h,c,sides=7,angle=0){
    loft(x,z,[[y,bottom,c],[y+h,top,c]],sides,angle)
  }
  function box(x,y,z,w,h,d,c,angle=0){
    const a=cos(angle),b=sin(angle)
    const ring=height=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j])=>
      vertex(x+(i*w*a+j*d*b)/2,height,z+(j*d*a-i*w*b)/2,c))
    const bottom=ring(y),top=ring(y+h)
    join(bottom,top);cap(top)
    cap(bottom.reverse())
  }
  function geometry(){
    const geo=new T.BufferGeometry()
    geo.setIndex(indices)
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    return geo
  }
  return {vertex,face,loft,drum,box,random,pick,geometry,footprint}
}

export function projectTerrain(geometry,flat,tilt=.67){
  const p=geometry.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    if(flat)p.setXYZ(i,x,-z+y*tilt,y)
    else{
      const lon=x*2*PI/W,lat=z*PI/H,r=1+y/536
      p.setXYZ(i,r*cos(lat)*sin(lon),-r*sin(lat),r*cos(lat)*cos(lon))
    }
  }
  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()
  return geometry
}

export function district(world,flat,geo,name,material=paint,globeGeo=geo.clone()){
  const globe=new T.Mesh(projectTerrain(globeGeo,false),material)
  globe.name=name
  globe.receiveShadow=true
  world.add(globe)
  let sheet
  return (view,visible=true)=>{
    if(view.globe){
      globe.visible=visible
      return
    }
    if(!sheet){
      sheet=new T.Group()
      const mesh=new T.Mesh(projectTerrain(geo,true),material)
      // A continent can straddle the screen seam when the chart is panned.
      // Let the frustum cull the copies that are wholly off-screen.
      for(const i of [-1,0,1]){
        const copy=mesh.clone()
        copy.position.x=i*W
        sheet.add(copy)
      }
      sheet.name=name
      flat.add(sheet)
    }
    sheet.visible=visible
    sheet.position.set(-view.x,view.y,0)
  }
}
