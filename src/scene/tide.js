import {H,chartTilt} from '../data/chart.js'
import * as T from 'three'
// A shared time uniform keeps the surf, river channels and rain in sync in both renderers.
export const time={value:0}
export const extraIslands={value:new T.Vector4(1,0,0,0)}
const size=256, pixels=new Uint8Array(size*size*4)
let seed=19868
const random=()=>((seed=seed*16807%2147483647)/2147483647)
const mix=(a,b,f)=>a+(b-a)*f
const smooth=x=>x*x*(3-2*x)
for(let c=0;c<4;c++){
 const band=new Float32Array(size*size)
 for(const [freq,weight] of [[8,.5],[16,.25],[32,.14],[64,.075],[128,.035]]){
   const grid=Float32Array.from({length:freq*freq},random)
   for(let j=0;j<size;j++)for(let i=0;i<size;i++){
     const x=i*freq/size,y=j*freq/size,a=Math.floor(x),b=Math.floor(y)
     const u=smooth(x-a),v=smooth(y-b),e=(a+1)%freq,f=(b+1)%freq
     band[j*size+i]+=weight*mix(mix(grid[b*freq+a],grid[b*freq+e],u),mix(grid[f*freq+a],grid[f*freq+e],u),v)
   }
 }
 for(let i=0;i<band.length;i++)pixels[i*4+c]=Math.max(0,Math.min(255,Math.round((band[i]-.16)*375)))
}
export const swell=new T.DataTexture(pixels,size,size)
swell.wrapS=swell.wrapT=T.RepeatWrapping
swell.magFilter=T.LinearFilter;swell.minFilter=T.LinearMipmapLinearFilter;swell.generateMipmaps=true;swell.needsUpdate=true

export {chartTilt}
// Offset in local island radii above the ocean.
export const skyLift=.68
// Closely spaced landmarks share the same scale in the surf and mesh.
const widths={0:16,1:23,3:17,9:19,14:29,15:30,18:29,21:27,22:21,24:25,25:18,26:27,27:33,39:19,40:20,41:19,42:17,55:11,62:28}
export function siteWidth(p){return widths[p.id]??(p.extra?24:p.id<8?29:36)}

// Signed radial clearance in model units. Take the nearest shore so lagoons
// and channels between small islands retain their own breaking waves.
function clearance(coasts,x,z){
  let d=1.2
  for(const coast of coasts){
    const u=x-coast.x,v=(z-coast.z)/.92,r=coast.radii,n=r.length
    // Skip angular interpolation when even the widest shore cannot be closer.
    const distance=Math.sqrt(u*u+v*v)
    if(distance-coast.maxRadius>=d)continue
    const a=(Math.atan2(u,v)/(2*Math.PI)+1)*n
    const i=Math.floor(a)
    d=Math.min(d,distance-mix(r[i%n],r[(i+1)%n],a-i))
  }
  return d
}

function depthTexture(data,w,h){
  const tex=new T.DataTexture(data,w,h,T.RGFormat)
  tex.magFilter=tex.minFilter=T.LinearFilter;tex.wrapS=T.RepeatWrapping;tex.needsUpdate=true
  return tex
}

// The waterline is at 1.12 / 1.28. Non-beach sites get a diffuse shoal only.
function depth(coasts,x,z){
  const d=coasts.length?clearance(coasts,x,z):.32+.23*(x*x+z*z)
  return Math.round(255*T.MathUtils.clamp((1.12-d)/1.28,0,1))
}

export function shelf(flat,models,surf=[]){
  const w=2048,h=1024,values=new Uint8Array(w*h*2)
  for(const {p,coasts,globeSite} of models){
    if(p.id===62)continue
    const lat=-p.y*Math.PI/H,cs=Math.cos(lat),sn=Math.sin(lat)
    const scale=globeSite.scale.x,width=siteWidth(p)
    const cx=w*(.5+p.x/3600),cy=h*(.5-p.y/H)
    const dx=flat?2.4*width*w/3600:w*Math.asin(Math.min(1,2.4*scale/cs))/(2*Math.PI)
    const dy=flat?2.4*width*h/H:h*2.4*scale/Math.PI
    for(let j=Math.max(0,Math.floor(cy-dy));j<Math.min(h,cy+dy);j++){
      const phi=((j+.5)/h-.5)*Math.PI
      const u=Math.cos(phi)/scale,v=Math.sin(phi)/scale
      for(let i=Math.floor(cx-dx);i<cx+dx;i++){
        // Project the sphere back onto the model's east/south tangent axes.
        const lon=(i+.5-cx)*2*Math.PI/w
        const x=flat?(i+.5-cx)*3600/(width*w):u*Math.sin(lon)
        const z=flat?(cy-j-.5)*H/(width*h*Math.sin(chartTilt)):u*sn*Math.cos(lon)-v*cs
        const k=2*(j*w+(i+w)%w)+Number(!!p.extra)
        values[k]=Math.max(values[k],depth(coasts,x,z))
      }
    }
  }
  // Shallow banks outside the physical shore. Only water depth enters
  // this texture. Every beach and headland is raised geometry.
  for(const {x,y,r,extra,chartOnly} of surf){
    if(chartOnly!=null&&chartOnly!==flat)continue
    const cx=w*(.5+x/3600),cy=h*(.5-y/H),n=Math.ceil(2*r*w/3600)
    for(let j=Math.max(0,Math.floor(cy-n));j<Math.min(h,cy+n);j++)for(let i=Math.floor(cx-n);i<cx+n;i++){
      const d=Math.sqrt((i+.5-cx)**2+(j+.5-cy)**2)*3600/w
      const k=2*(j*w+(i+w)%w)+Number(!!extra)
      values[k]=Math.max(values[k],Math.min(225,Math.round((1-d/(r*2))*240)))
    }
  }
  return depthTexture(values,w,h)
}

export const poolRadius=1.59
export function poolShelf(coasts){
  const n=192,values=new Uint8Array(n*n*2)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    values[2*(j*n+i)]=depth(coasts,((i+.5)/n-.5)*2*poolRadius,(.5-(j+.5)/n)*2*poolRadius)
  }
  return depthTexture(values,n,n)
}

export const falls=new T.MeshStandardMaterial({color:0x1ac8ed,roughness:.27,side:T.DoubleSide})
falls.onBeforeCompile=s=>{
  s.uniforms.clock=time
  s.vertexShader='varying vec3 streamPoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstreamPoint=position;')
  s.fragmentShader='uniform float clock; varying vec3 streamPoint;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float phase=streamPoint.y*39.+clock*5.7+sin(dot(streamPoint.xz,vec2(65.,43.)));
    float froth=smoothstep(.45,1.1,sin(phase)+sin(phase*1.6)*.31);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.97,1.),froth*.73);
  `)
}
