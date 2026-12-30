import * as T from 'three'
import {scenery} from './scenery.js'

const {PI,cos,sin}=Math
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,flatShading:true,side:T.DoubleSide})

// A vignette leaves the world visible at the edges without a hard frame.
// The stage itself is solid geometry with a shallow view down onto its floor.
export function backdrop(root,shape,tint=0x101c3c,strength=.91){
  const scrim=shape(root,new T.PlaneGeometry(12.5,8.5),tint,strength)
  scrim.position.z=-12
  scrim.material.defines={USE_UV:1}
  scrim.material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float r=length((vUv-.5)*vec2(.94,1.05));
      diffuseColor.a*=1.-smoothstep(.24,.51,r);
      #include <opaque_fragment>`)
  }
  return scrim
}

export function solidSet(root,cleanup,build,id=1){
  const batch=scenery(id+877)
  build(batch)
  const geometry=batch.geometry()
  geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,paint)
  root.add(mesh)
  cleanup.push(()=>geometry.dispose())
  return mesh
}

function horns(s){
  const bone=0xddbd95
  for(const d of [-1,1]){
    s.loft(2.42*d,-1.16,[[0,.62,0x423045],[.51,.59,0x695366],[.79,.49,0x735660],
      [1,.41,0xa68777],[1.41,.32,bone,.46*d],[1.97,.23,bone,.79*d],
      [2.64,.13,0xffdbac,.93*d],[3.32,0,0xffebc3,.81*d]],12,0,.91,.08)
    for(let i=0;i<5;i++){
      const x=d*(1.16+i*.27)
      s.loft(x,-1.29,[[0,.24,0x3c314e],[.16+i*.047,.21,0x71546a],[.3+i*.068,.12,0x937583]],6,i,.86,.54)
    }
  }
}

function railing(s,wood){
  for(const d of [-1,1]){
    const x=d*2.35
    for(const k of [-.42,.42]){
      s.box(x+k,-.1,-.82,.13,.89,.13,wood)
      s.box(x+k,.68,-.82,.15,.092,.15,0xd1a270)
    }
    for(const y of [.23,.56])s.box(x,y,-.82,1.05,.08,.08,wood)
    s.drum(d*2.34,0,-.39,.27,.25,.58,wood,12)
    for(const y of [.08,.44])s.drum(d*2.34,y,-.39,.278,.27,.055,0x30374c,12)
  }
}
function battlements(s,top){
  for(let i=0;i<19;i++){
    const a=PI*(i/18+.5),x=2.92*sin(a),z=1.34*cos(a)
    const h=.14+.36*Math.abs(sin(a))+.07*s.random()
    s.box(x,0,z,.48,h,.32,top,a)
    s.box(x,h,z,.48,.054,.36,0xe4c4a0,a)
    if(i%2)s.box(x,h+.05,z,.24,.14,.24,top,a)
  }
}

export function battleSet(beat,{group,shape,cleanup}){
  const {stop,enemy}=beat,root=group()
  const wood=[0,5,16,17].includes(stop),sand=[10,11,13,14].includes(stop)
  const wano=stop===32,ice=stop===12||stop===24
  const hue=wano?0x1d0d32:stop===31?0x361534:stop===20?0x100e23:0x0a1734
  backdrop(root,shape,hue)
  const rim=wood?0x53332d:sand?0xb9814e:ice?0x6aaec6:wano?0x372b49:0x4c5568
  const floor=wood?0xa56538:sand?0xe8be75:ice?0xb5e7ee:wano?0x756077:0x9996a3
  const platform=solidSet(root,cleanup,s=>{
    s.loft(0,0,[[-.55,2.52,rim],[-.2,3.04,rim],[-.14,3.1,floor],[-.05,3.08,rim],[0,2.99,floor]],36,0,.55,.033)
    if(wood){
      for(let j=-5;j<=5;j++){
        const w=Math.sqrt(1-(j/6)**2)
        s.box(0,0,j*.252,5.64*w,.027,.244,j%3?0xb1764c:0x945d3e)
        for(const d of [-1,1])s.drum(2.67*d*w,.027,j*.252,.018,.018,.006,0x473431)
      }
      railing(s,0x804632)
    }else{
      // Slabs are separate, with broken facets and a recessed stone lip.
      for(let j=-4;j<=4;j++)for(let i=-6;i<=6;i++){
        const x=i*.434+(j%2)*.171,z=j*.346
        if((x/2.83)**2+(z/1.49)**2>.91)continue
        const hue=new T.Color(floor).multiplyScalar(.72+.39*s.random())
        s.box(x,-.01,z,.427,.02+s.random()*.018,.34,hue)
      }
      if(wano)horns(s)
      else if(stop===31){
        for(const d of [-1,1])for(let i=0;i<3;i++){
          const x=d*(2.15+.34*i),h=1.17+.28*i
          s.box(x,0,-1,.59,h,.12,0xb5774e,d*.39)
          s.box(x,.09,-.92,.47,h-.19,.06,0x785a8d,d*.39)
        }
      }else if(!sand&&!ice)battlements(s,0x7d7780)
      for(let i=0;i<27;i++){
        const a=i*2.4,r=.038+s.random()*.088
        s.loft(2.74*sin(a),1.37*cos(a),[[0,r,rim],[r*.71,r*.75,floor],[r,0,floor]],5,a,.9,.42)
      }
    }
  },stop)
  platform.name=enemy==='Kaido'?'Skull Dome':'Battleground'
  platform.position.set(0,-1.32,-1.85)
  platform.rotation.x=.21
  const shades=[]
  for(let i=0;i<2;i++){
    const shadow=shape(root,new T.CircleGeometry(1,28),0x24172d,.46)
    shadow.scale.set(.74,.124,1)
    shades.push(shadow)
  }
  return (a,b,t)=>{
    platform.rotation.y=.042*sin(t*PI)
    for(const [i,actor] of [a,b].entries()){
      const shadow=shades[i]
      shadow.position.set(actor.position.x,-1.312,-.02)
      shadow.material.opacity=.45-.27*Math.min(1,Math.abs(actor.position.y))
      shadow.visible=Math.abs(actor.position.x)<2.77
    }
  }
}
