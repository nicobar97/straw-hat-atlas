import {sculptFruit} from './fruits/index.js'
import {swordFinish} from '../data/treasures.js'
import * as T from 'three'

const tau=Math.PI*2
const materials=new Map(),bladeMaterials=new Map()
function mesh(parent,geometry,color,x=0,y=0,z=0){
  if(color?.isColor)color=color.getHex()
  if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.48,side:T.DoubleSide}))
  const part=new T.Mesh(geometry,materials.get(color))
  part.position.set(x,y,z)
  parent.add(part)
  return part
}
function cord(parent,color,r,points){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  return mesh(parent,new T.TubeGeometry(curve,points.length*2,r,6),color)
}
function ball(parent,color,x,y,z,w,h,d){
  const part=mesh(parent,new T.SphereGeometry(1,20,16),color,x,y,z)
  part.scale.set(w,h,d)
  return part
}
// Full width at the heel is twice the first value. The next two values
// control curvature and how late the blade narrows into its point.
const profiles={
  'Wado Ichimonji':[.073,.17,16], 'Sandai Kitetsu':[.084,.32,13],
  Yubashiri:[.067,.255,20], Shusui:[.095,.27,13], Enma:[.09,.295,17],
  'Ame no Habakiri':[.082,.18,21], Yoru:[.192,.4,10], Ace:[.103,.38,12],
  Gryphon:[.092,.49,15], Kikoku:[.084,.32,18], Shigure:[.068,.235,15],
  'Nidai Kitetsu':[.088,.355,16], 'Soul Solid':[.035,.13,23],
  Funkfreed:[.13,.345,9], Napoleon:[.154,.58,8], Raiu:[.092,.215,13],
  Gram:[.186,0,13], 'Flower Room saber':[.075,.445,18]
}

function sword(root,name){
  const {color,guard:shape}=swordFinish(name)
  const gold=0xe7b34f,black=shape==='cross'||shape==='black'
  const [width,bend,taper]=profiles[name]??[.078,.22,18]
  const length=shape==='nodachi'?3.9:3
  // Each face meets its neighbour on a shared ridge. A single section
  // tapers in both axes, avoiding internal walls between the old strips.
  const section=[[-1,0],[-.6,1],[.61,.91],[1,0],[.61,-.91],[-.6,-1]]
  const steel=black?0x242235:0x8597ae
  const tints=[0xe7f7ff,steel,black?0x504460:0xc2dae9]
  const vertex=(i,k)=>{
    const t=i/40,[x,z]=section[k%6],tip=1-t**taper
    return [bend*t*t+width*x*tip*(1-.18*t),length*t,.026*z*tip*(1-.35*t)]
  }
  for(let k=0;k<6;k++){
    const positions=[],indices=[]
    for(let i=0;i<=40;i++){
      positions.push(...vertex(i,k),...vertex(i,k+1))
      if(i===40)break
      const a=i*2
      indices.push(a,a+1,a+2)
      if(i<39)indices.push(a+1,a+3,a+2)
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const tint=tints[Math.min(k,5-k)]
    if(!bladeMaterials.has(tint)){
      bladeMaterials.set(tint,new T.MeshStandardMaterial({color:tint,metalness:.36,roughness:.29,side:T.DoubleSide}))
    }
    const blade=new T.Mesh(geo,bladeMaterials.get(tint))
    blade.name='Blade'
    root.add(blade)
  }
  mesh(root,new T.CylinderGeometry(.075,.07,.87,20),color,0,-.44)
  for(const sign of [-1,1]){
    cord(root,0xffe6ae,.009,Array.from({length:100},(_,i)=>[.074*Math.cos(i*.38),-.06-i*.0077,sign*.074*Math.sin(i*.38)]))
  }
  for(const y of [-.86,-.1,0])mesh(root,new T.CylinderGeometry(.089,.089,.056,24),gold,0,y)
  if(shape==='cross'||shape==='great'){
    mesh(root,new T.BoxGeometry(shape==='great'?1.45:1.75,.165,.14),gold)
    for(let i=-3;i<=3;i++)ball(root,i%2?0x3aa9a5:0xb62444,i*.24,0,.079,.063,.065,.044)
    ball(root,gold,0,-.92,0,.13,.15,.13)
  }else if(name==='Kikoku'){
    for(let i=0;i<16;i++){
      const a=i*tau/16
      ball(root,i%2?0xede6dc:0xfff9ef,.21*Math.cos(a),0,.21*Math.sin(a),.106,.094,.106)
    }
    mesh(root,new T.CylinderGeometry(.19,.19,.075,24),color)
  }else if(shape==='clover'){
    for(let i=0;i<3;i++)ball(root,gold,.129*Math.cos(i*tau/3),0,.129*Math.sin(i*tau/3),.15,.04,.15)
  }else{
    const radius=shape==='cane'?.105:name==='Shigure'?.177:name==='Raiu'?.289:.24
    const corners=['Yubashiri','Raiu'].includes(name)?4:32
    mesh(root,new T.CylinderGeometry(radius,radius*.92,.056,corners),gold)
    if(shape!=='cane'){
      const trim=new T.TorusGeometry(radius*.81,.014,6,corners)
      mesh(root,trim,color,0,.029,0).rotation.x=Math.PI/2
    }
    if(shape==='saber')cord(root,gold,.036,[[-.2,0,0],[-.31,-.27,0],[-.24,-.64,0],[0,-.85,0]])
  }
  root.rotation.z=-.79
}
function fruit(root,item,seed){
  if(item.style)return sculptFruit(root,item.style)
  // The atlas uses seeded studies only for fruits with no published design.
  const lobes=4+(seed>>>8)%6,lean=((seed>>>16)%9-4)*.04
  const spread=.81+(seed>>>12)%33/100
  const curl=(seed&64?-1:1)*(.78+(seed>>>19)%58/100)
  const shape=['pear','lobes','apple','round','cluster','spikes'][seed%6]
  const color=new T.Color().setHSL(seed%359/359,.68,.53)
  const accent=color.clone().offsetHSL(.015,0,.19)
  const green=0x75af38
  const tall=(shape==='pear'?1.12:.72)+(seed>>>4)%53/100
  function point(a,b){
    const y=Math.sin(b)
    let r=Math.cos(b)
    const rib=Math.cos(a*lobes+.56*y)
    let height=y
    if(shape==='pear')r*=.83-.45*y+.07*Math.cos(5*y)
    if(shape==='apple'){
      r*=1+.24*y+.047*rib
      height-=.22*Math.max(0,y)**12
    }
    if(shape==='lobes')r*=.9+.15*rib
    if(shape==='cluster')r*=.91+.14*rib*Math.cos(6*b)+.1*Math.cos(8*b)
    if(shape==='round'){
      // Each latitude uses the same profile for the skin and raised swirls.
      height*=1-.15*y**6
      if(item.id==='fruit-iba-iba-no-mi')r*=.89+.14*Math.cos(7*a+3*y)
      if(item.id==='fruit-mira-mira-no-mi')r*=.72+.038*Math.cos(12*a)
      if(item.id==='fruit-oshi-oshi-no-mi')height*=.69
      if(item.id==='fruit-batto-batto-no-mi')r*=.88+.34*y+.1*rib
    }
    return [spread*r*Math.sin(a)+lean*y*y,tall*height,r*Math.cos(a)]
  }
  const geo=new T.SphereGeometry(1,80,48),pos=geo.attributes.position,uv=geo.attributes.uv
  for(let i=0;i<pos.count;i++)pos.setXYZ(i,...point(tau*uv.getX(i),Math.PI*(uv.getY(i)-.5)))
  geo.computeVertexNormals()
  mesh(root,geo,color)
  for(let row=-2;row<=2;row++){
    const count=11-2*Math.abs(row)
    for(let i=0;i<count;i++){
      const a=(i+row*.5)*tau/count,b=row*.51
      const center=point(a,b)
      const points=Array.from({length:27},(_,j)=>{
        const u=j*.39,r=.027+.0076*j
        return point(a+r*Math.cos(u)/Math.cos(b),b+r*Math.sin(u))
      })
      cord(root,accent,.024,points)
      if(shape==='spikes'){
        const height=.235+.12*Math.cos(b)+.055*Math.cos(a*lobes)
        const part=ball(root,color,...center,.24,height,.23)
        part.rotation.y=a
        part.rotateX(1.18-b*.74)
        mesh(part,new T.ConeGeometry(.89,1.8,14),accent,0,1,0)
      }
    }
  }
  const crown=point(0,Math.PI/2)[1]
  const leaves=3+(seed>>>9)%5
  for(let i=0;i<leaves;i++){
    const leaf=ball(root,green,lean,crown-.068,0,.165,.064,.326)
    leaf.rotation.y=i*tau/leaves
    leaf.translateZ(.242)
    leaf.rotateX(-.27-.18*Math.cos(i))
  }
  const stalk=[[0,-.17],[-.09,.26],[.1,.48],[.46,.48],[.52,.32],[.38,.31]]
  cord(root,green,.061,stalk.map(([x,y])=>[lean+x*curl,crown+y*Math.abs(curl),0]))
}
export function treasureModel(item){
  const root=new T.Group()
  const seed=[...item.id].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0)
  if(item.kind==='fruit')fruit(root,item,seed)
  else sword(root,item.name)
  // Rock the display under the gallery lights without changing the saved
  // blade angle or pivot. Derive each frame from time so pauses never drift.
  const isFruit=item.kind==='fruit'
  const phase=(seed%113)*tau/113
  root.userData.surface=seconds=>{
    const t=seconds==null?0:seconds*.86+phase
    root.rotation.y=(isFruit?.23:.14)*Math.sin(t)
    root.position.y=(isFruit?.032:.012)*Math.sin(2*t)
  }
  return root
}
