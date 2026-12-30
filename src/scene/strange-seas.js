import * as T from 'three'
import {chartPoint} from '../data/chart.js'
import {scenery,district} from './scenery.js'
import {time,swell} from './tide.js'

const {sin,cos,PI}=Math
const tau=2*PI
const midnight=0x171933,iron=0x405471

// Each gate has a pair of tall, ribbed leaves and flanking breakwaters.
// Leave the middle channel open to the escaping ship.
function gates(s){
  const {drum,box}=s
  for(const [u,v,a] of [[3721,1152,1.19],[3851,1158,-1.15],[3791,1194,.02]]){
    const {x,y:z}=chartPoint(u,v)
    for(const dir of [-1,1]){
      const dx=dir*cos(a),dz=-dir*sin(a)
      const tx=x+dx*15,tz=z+dz*15
      drum(tx,-1,tz,4.4,3.8,24,iron,10)
      drum(tx,23,tz,4.05,3.96,2,0xaecbd6,10)
      drum(tx,25,tz,3.7,1.5,3,0x7488a4,10)
      box(x+dx*10,-1,z+dz*10,8,21,3.2,0x95abbb,a)
      for(let j=7;j<14;j+=2)box(x+dx*j,.1,z+dz*j,.58,20,3.8,0x536d8f,a)
      for(let j=4;j<=20;j+=5)box(x+dx*10,j,z+dz*10,8,.95,3.93,iron,a)
      box(x+dx*22,-1,z+dz*22,13,9.3,4,0x667387,a)
      box(x+dx*22,8.2,z+dz*22,13,1.05,4.4,0xaecbd6,a)
    }
  }
}

function tarai(){
  const {x,y:z}=chartPoint(3791,1171),s=scenery(771),uv=[]
  // A continuous surface on the sphere. The outer flow runs west past
  // Marineford, south along Enies Lobby and back east past Impel Down.
  for(let i=0;i<=144;i++){
    const a=tau*i/144
    for(let j=0;j<=16;j++){
      const r=j/16
      const k=s.vertex(x-sin(a)*r*67,1+.34*sin(r*28-a*3),z-cos(a)*r*37,0xffffff)
      uv.push(i/144,r)
      if(i&&j){
        s.face(k-18,k-1,k)
        s.face(k-18,k,k-17)
      }
    }
  }
  const geo=s.geometry()
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const material=new T.ShaderMaterial({
    uniforms:{clock:time,waves:{value:swell}},side:T.DoubleSide,transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform float clock;
      uniform sampler2D waves;
      varying vec2 coord;
      void main(){
        float r=coord.y;
        float a=coord.x-.076*clock;
        vec4 water=texture2D(waves,vec2(4.*a,r*2.-clock*.043));
        float crests=sin(44.*r+18.84956*a+water.r*2.7);
        float foam=smoothstep(.57,1.2,crests)*smoothstep(.24,.84,water.g+.16);
        float flow=smoothstep(.58,.98,sin(a*56.5487-r*9.));
        vec3 col=mix(vec3(.015,.065,.18),vec3(.02,.5,.69),r*.68+.21*crests);
        col+=vec3(.71,.95,1.)*foam*(.42+.67*flow)*smoothstep(.035,.22,r);
        gl_FragColor=vec4(col,.85*(1.-smoothstep(.77,1.,r)));
      }`
  })
  return {geo,material}
}

function silhouettes(s){
  const {drum,loft,box}=s
  const dark=0x101329
  const {x,y:z}=chartPoint(3654,982)
  for(const i of [-1,0,1]){
    const u=x+i*28,v=z+(i?4:-5),h=i===0?78:i<0?51:56
    loft(u,v,[[-3,13,dark],[8,11,dark],[h*.52,6,dark,i],[h*.87,4,dark,i*2],[h,0,dark,i*3]],11,0,.7,.13)
    for(const d of [-1,1]){
      const eye=u+i*2+d*1.94
      box(eye,h*.81,v+2.94,1.7,1.77,1.05,0xfe203c)
      box(eye,h*.81+.29,v+3.46,.75,1,.31,0xffdba8)
    }
  }
  const p=chartPoint(3589,1030)
  loft(p.x,p.y,[[-2,10,midnight],[2,15,0x51363d],[3.4,15,0x88705d],[4.4,15.2,midnight]],12,.21,.39)
  for(let i=-1;i<=1;i++){
    const u=p.x+i*8,h=i?15:23
    drum(u,4,p.y,.62,.34,h-4,0x674847)
    box(u,h-3,p.y,11,.62,.7,0x483337)
    for(let j=0;j<5;j++){
      const start=h-6-4*s.random()
      box(u+j*2-4,start,p.y+.5,1.98,h-3-start,.45,j%2?0xa9a098:0xc2b39e)
    }
  }
}

// The Jaya figures have wings and spears, distinct from the featureless
// columns rising out of the mist in the Florian Triangle.
export function wingedShadows(s,p){
  const {loft,drum}=s
  for(const i of [-1,0,1]){
    const x=p.x+i*28,z=p.y+(i?3:-4),h=i?39:55
    for(const d of [-1,1]){
      loft(x+d*5,z,[[-1,2.4,midnight],[h*.26,1.35,midnight,-1*d],
        [h*.47,2.5,midnight,-3*d]],7)
      // Taper the feathers and let the forward arm meet the spear.
      for(let j=0;j<4;j++)loft(x,z-2,[
        [h*(.56+.04*j),1.6,midnight,d*3],
        [h*(.62+.04*j),2.3,midnight,d*(6+j)],
        [h*(.64+.1*j),0,midnight,d*(10+1.79*j)]],6)
      const reach=d<0?-12:10
      loft(x,z,[[h*(d<0?.46:.39),1.4,midnight,reach],[h*.57,1.33,midnight,d*8],
        [h*.73,2,midnight,d*4]],7)
    }
    loft(x,z,[[h*.39,4,midnight],[h*.54,3,midnight],[h*.72,6,midnight],
      [h*.78,3,midnight],[h*.84,1.8,midnight]],9)
    loft(x,z,[[h*.8,1,midnight],[h*.88,3.8,midnight],[h*.96,3.6,midnight],[h,1.4,midnight]],9)
    drum(x-12,2,z,.49,.5,h*.91,midnight)
    drum(x-12,h*.91,z,1.5,0,5,midnight)
  }
}

function mist(){
  const {x,y:z}=chartPoint(3651,996)
  const s=scenery(205)
  for(let i=0;i<32;i++){
    const a=2.4*i,r=Math.sqrt(i/32),h=1+s.random()*9,w=19+s.random()*18
    s.loft(x+sin(a)*92*r,z+cos(a)*49*r,
      [[-4,w*.42,0x535f84],[h,w,0x7388a8],[h+8,w*.84,0x8ea5be],[h+16,0,0xadbfd7]],14,a,.71)
  }
  const geo=s.geometry(),p=geo.attributes.position,uv=[]
  for(let i=0;i<p.count;i++)uv.push((p.getX(i)-x)/150,(p.getZ(i)-z)/110)
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const material=new T.ShaderMaterial({
    uniforms:{clock:time,waves:{value:swell}},transparent:true,depthWrite:false,
    vertexShader:`
      varying vec3 fogNormal;
      varying vec2 coord;
      void main(){
        coord=uv;
        fogNormal=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform float clock;
      uniform sampler2D waves;
      varying vec3 fogNormal;
      varying vec2 coord;
      void main(){
        vec4 mist=texture2D(waves,coord+clock*vec2(.017,.005));
        vec4 high=texture2D(waves,coord*2.7+mist.gr*.19+clock*vec2(.028,-.007));
        float a=smoothstep(.03,.93,normalize(fogNormal).z);
        vec3 col=mix(vec3(.12,.17,.34),vec3(.69,.77,.91),.49*mist.r+.41*high.b);
        gl_FragColor=vec4(col,a*(.19+.45*high.r));
      }`
  })
  return {geo,material}
}

export function strangeSeas(world,flat){
  const landmarks=scenery(451)
  silhouettes(landmarks)
  gates(landmarks)
  wingedShadows(landmarks,chartPoint(2990,971))
  const raised=district(world,flat,landmarks.geometry(),'Florian Triangle, Gates of Justice and Jaya')
  const current=tarai(),fog=mist()
  const swirl=district(world,flat,current.geo,'Tarai Current',current.material)
  const cloud=district(world,flat,fog.geo,'Florian fog',fog.material)
  return view=>{
    raised(view,view.extra)
    swirl(view,view.extra)
    cloud(view,view.extra)
  }
}
