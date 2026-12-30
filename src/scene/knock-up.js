import * as T from 'three'
import {knockUp} from '../data/course.js'
import {H,W} from '../data/chart.js'
import {streamHeight,cloudTilt} from './route-track.js'
import {voyage} from './voyage.js'
import {sculpt} from './sculpt.js'
import {time} from './tide.js'

const {PI,sin,cos}=Math
const {smoothstep:ease}=T.MathUtils

// Build the seawater, striations and spray in the tangent frame of the
// eruption. The lower ring is fixed to the seabed as the column grows.
function geyser(){
  const root=new T.Group()
  root.name='Knock Up Stream'
  const water=new T.CylinderGeometry(11,14,1,39,41)
  water.translate(0,.5,0)
  const pos=water.attributes.position
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),h=pos.getY(i)
    const a=Math.atan2(z,x)
    const r=1+.088*sin(a*7+h*5)+.063*sin(a*4+h*11)+.54*(1-h)**8+.16*h**6
    pos.setXYZ(i,r*x,h,r*z)
  }
  water.computeVertexNormals()
  const phase={value:0}
  const material=new T.MeshStandardMaterial({color:0xffffff,roughness:.36,metalness:.06})
  material.defines={USE_UV:1}
  material.onBeforeCompile=shader=>{
    shader.uniforms.phase=phase
    shader.fragmentShader='uniform float phase;\n'+shader.fragmentShader
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      float u=vUv.x*6.2831853;
      float v=vUv.y;
      float stream=sin(9.*u-3.*v+sin(u*3.+phase))+sin(19.*u-v*6.+.75*phase);
      float rush=sin(v*21.-phase*7.+stream)+.4*sin(u*37.-v*11.);
      float ice=smoothstep(.55,1.56,stream+.45*rush);
      vec3 deep=mix(vec3(.006,.21,.53),vec3(.039,.67,.91),.49+.32*stream);
      float crest=clamp(ice+.55*pow(v,5.)+.39*pow(1.-v,6.),0.,1.);
      diffuseColor.rgb=mix(deep,vec3(.64,.99,1.),crest);
    `)
  }
  const column=new T.Mesh(water,material)
  root.add(column)
  const white=sculpt(),spray=sculpt()
  for(let j=0;j<35;j++){
    const a=j*2.399,r=24+(j%8)*6.19
    const size=4.79+j%5*2.13
    // Part the foreground bank around the water. Keep wisps behind the
    // mast and a clear central window when paused halfway up.
    const x=r*cos(a),z=r*sin(a)*.59
    if(z<0||Math.abs(x)>23+size)white.oval(j%4?0xf9fcff:0xc2e3ff,x,sin(j*3.1)*4,z,size*1.35,size*.62,size*.94)
    const d=11+(j%3)*1.48
    spray.oval(j%2?0xa9faff:0xe9fdff,d*cos(a),.78*sin(j),d*sin(a),2.2,1.72+(j%5)*.49,2.4,.51*cos(a))
  }
  const cloud=white.mesh(),crest=spray.mesh(),foot=crest.clone()
  cloud.position.y=streamHeight*.77
  cloud.name='White Sea'
  foot.scale.set(1.47,.56,1.47)
  root.add(cloud,crest,foot)
  const foam=new T.MeshBasicMaterial({color:0xd9fcff})
  const ripple=new T.TorusGeometry(1,.036,6,56)
  const rings=Array.from({length:5},()=>{
    const r=new T.Mesh(ripple,foam)
    root.add(r);r.rotation.x=PI/2
    return r
  })
  return {root,update(h,t,clouds){
    phase.value=t
    column.scale.y=Math.max(.15,h)
    foot.rotation.y=t*.27
    crest.position.y=h
    crest.rotation.y=-t*.73
    cloud.visible=clouds>0
    cloud.scale.setScalar(clouds)
    if(cloud.visible)cloud.rotation.y=.066*sin(t)
    for(const [i,r] of rings.entries()){
      const f=(t*.41+i*.2)%1
      const base=i<2
      r.position.y=base?.63:f*h
      const size=base?15+f*10:12.5+2.73*(1-f)+3.6*(1-f)**7
      r.scale.set(size,size,.84)
    }
  }}
}

export function knockUpStream(world,flat){
  const jet=geyser()
  const {root}=jet
  const mount=new T.Group()
  root.add(mount)
  let ferry
  const {x,y}=knockUp
  const scale=new T.Vector3()
  return (view,playing)=>{
    const climb=playing?.beat.kind==='sky'
    const crossing=playing?.beat.stop===14&&playing.beat.kind==='sail'
    const active=climb||crossing
    root.visible=active||view.extra
    if(!root.visible)return
    if(view.globe){
      if(root.parent!==world)world.add(root)
      root.matrixAutoUpdate=true
      root.rotation.set(y*PI/H,x*2*PI/W,0,'YXZ')
      root.position.set(0,0,1).applyQuaternion(root.quaternion)
      root.rotateX(PI/2)
      root.scale.setScalar(1/536)
    }else{
      if(root.parent!==flat)flat.add(root)
      root.matrixAutoUpdate=false
      root.matrix.set(1,0,0,x-view.x,0,cloudTilt,-1,view.y-y,0,1,0,0,0,0,0,1)
      root.matrixWorldNeedsUpdate=true
    }
    const p=playing?.progress??0
    const swell=climb?ease(p,0,.196):crossing?1-ease(p,.29,.88):0
    const draw=active?.29+.71*swell:.29
    const h=climb?playing.altitude:crossing?Math.max(32,playing.altitude):32
    // Keep a smaller, permanently visible jet on the open map.
    for(const child of root.children){
      if(child===mount)continue
      child.visible=!climb||p>.13
    }
    root.scale.setScalar((view.globe?1/536:1)*draw)
    if(!view.globe)root.matrix.scale(scale.setScalar(draw))
    const clouds=climb?ease(p,.12,.33):crossing?1-ease(p,.31,.77):0
    jet.update(h/draw,active?(climb?0:8)+p*8:time.value,clouds)
    mount.visible=climb
    if(!climb)return
    if(!ferry){
      ferry=voyage(14)
      mount.add(ferry.root)
      mount.name='Merry on the stream'
    }
    const offset=playing.path.sea.at(ease(p,0,.21))
    mount.position.set((offset.x-x)/draw,(h+1.35)/draw,(offset.y-y)/draw)
    mount.scale.setScalar((9.5+7*playing.wide)/draw)
    mount.rotation.set(0,-.52+.47*sin(p*PI),.41*sin(ease(p,.19,.84)*PI)+.028*sin(44*p))
    ferry.tick(false)
  }
}
