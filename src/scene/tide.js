import * as T from 'three'
import {places} from '../data/places.js'
// A shared time uniform keeps the surf, river channels and rain in sync in both renderers.
export const time={value:0}
export const extraIslands={value:1}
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

export function siteWidth(p){return p.id===3?19:p.id===16?38:p.id===27?52:p.extra?31:p.id<8?34:49}

// Bake shelf depth in charts of the two projections, keeping the optional islands independent.
export function shelf(flat){
  const w=2048,h=1024,values=new Uint8Array(w*h*2)
  for(const p of places){
    if([8,19,26,62].includes(p.id))continue
    const radius=siteWidth(p)*2.12
    const sx=(flat?1:Math.max(.18,Math.cos(p.y*Math.PI/1550)))*3600/w
    const sy=1550/h
    const cx=w*(.5+p.x/3600),cy=h*(.5-p.y/1550)
    for(let j=Math.max(0,Math.floor(cy-radius/sy));j<Math.min(h,cy+radius/sy);j++){
      for(let i=Math.floor(cx-radius/sx);i<cx+radius/sx;i++){
        const d=Math.hypot((i+.5-cx)*sx,(j+.5-cy)*sy)/radius
        const k=2*(j*w+(i+w)%w)+Number(!!p.extra)
        values[k]=Math.max(values[k],Math.min(255,Math.round((1-d)*417)))
      }
    }
  }
  const tex=new T.DataTexture(values,w,h,T.RGFormat)
  tex.magFilter=tex.minFilter=T.LinearFilter;tex.wrapS=T.RepeatWrapping;tex.needsUpdate=true
  return tex
}

export const surf=new T.ShaderMaterial({
  uniforms:{clock:time,waves:{value:swell}},transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`
    varying vec2 uv0;
    varying float edge;
    void main(){
      uv0=position.xz;
      edge=uv.x;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
  fragmentShader:`
    uniform sampler2D waves;
    uniform float clock;
    varying vec2 uv0;
    varying float edge;
    void main(){
      vec4 f=texture2D(waves,uv0*.7+vec2(.02,.015)*clock);
      float e=edge+.18*(f.x-.5)+.1*(f.y-.5);
      float crest=sin(17.*e+clock*2.6+f.z*2.);
      float foam=smoothstep(.57,1.04,crest*.4+f.y+.14*f.z);
      float alpha=(1.-smoothstep(.26,1.,edge))*(.33+.65*foam);
      vec3 color=mix(vec3(.24,.91,.85),vec3(.97,1.,.98),foam);
      gl_FragColor=vec4(color,alpha);
    }`
})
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
