import {swordFinish} from '../data/treasures.js'
import * as T from 'three'

const tau=Math.PI*2
const materials=new Map()
function mesh(parent,geometry,color,x=0,y=0,z=0){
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
function sword(root,{color,guard:shape}){
  const gold=0xe7b34f,black=shape==='cross'||shape==='black'
  const width=shape==='cross'||shape==='great'?.18:shape==='cane'?.035:.078
  const bend=shape==='saber'?.45:shape==='great'?0:.22
  const length=shape==='nodachi'?3.9:3
  const edge=(t,f)=>[bend*t*t+width*f*(1-t**18),length*t,0]
  for(const [a,b,tint] of [[-1,-.66,0xe7f7ff],[-.66,.6,black?0x242235:0x8597ae],[.6,1,black?0x504460:0xc2dae9]]){
    const outline=new T.Shape()
    outline.moveTo( ...edge(0,a).slice(0,2))
    for(let i=1;i<=32;i++)outline.lineTo(...edge(i/32,a).slice(0,2))
    for(let i=31;i>=0;i--)outline.lineTo(...edge(i/32,b).slice(0,2))
    mesh(root,new T.ExtrudeGeometry(outline,{depth:.038,bevelEnabled:false}),tint,0,0,-.019)
  }
  mesh(root,new T.CylinderGeometry(.075,.07,.87,20),color,0,-.44)
  for(const sign of [-1,1]){
    cord(root,0xffe6ae,.009,Array.from({length:100},(_,i)=>[.074*Math.cos(i*.38),-.06-i*.0077,sign*.074*Math.sin(i*.38)]))
  }
  for(const y of [-.86,-.1,0])mesh(root,new T.CylinderGeometry(.089,.089,.056,24),gold,0,y)
  if(shape==='cross'||shape==='great'){
    mesh(root,new T.BoxGeometry(1.65,.165,.14),gold)
    for(let i=-3;i<=3;i++)ball(root,i%2?0x3aa9a5:0xb62444,i*.24,0,.079,.063,.065,.044)
    ball(root,gold,0,-.92,0,.13,.15,.13)
  }else if(shape==='clover'){
    for(let i=0;i<3;i++)ball(root,gold,.129*Math.cos(i*tau/3),0,.129*Math.sin(i*tau/3),.15,.04,.15)
  }else{
    mesh(root,new T.CylinderGeometry(.24,.22,.056,32),gold)
    if(shape==='saber')cord(root,gold,.036,[[-.2,0,0],[-.31,-.27,0],[-.24,-.64,0],[0,-.85,0]])
  }
  root.rotation.z=-.79
}
function fruit(root,item){
  const seed=[...item.id].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0)
  const [hex,shape]=item.style?.split(' ')??[null,['pear','lobes','apple','round','cluster','spikes'][seed%6]]
  const color=hex?new T.Color('#'+hex):new T.Color().setHSL(seed%359/359,.68,.53)
  const accent=color.clone().offsetHSL(.015,0,color.getHSL({}).l>.72?-.19:.19)
  const green=shape==='bomb'?0xffce34:shape==='thread'?0xdc3185:0x75af38
  const cap=shape==='mushroom'
  const tall=cap?.53:shape==='pear'?1.21:item.style?1:.86+(seed%37)/100
  // Map both the rind and raised spirals through the same lobed surface.
  function point(a,b){
    const y=Math.sin(b),c=Math.cos(b)
    let r=c
    if(shape==='pear')r*=.89-.33*y
    if(shape==='heart')r*=1+.52*y
    if(shape==='souls')r*=1-.5*y
    if(shape==='film')r*=.76
    if(shape==='apple'||shape==='peach')r*=1+.14*y
    if(['lobes','cactus','cluster','scales'].includes(shape))r*=.94+.08*Math.cos(a*8)
    if(shape==='rings')r*=.9+.11*Math.cos(12*b)
    return [r*Math.sin(a),tall*y+(shape==='souls'?.5:shape==='heart'?-.5:0)*y**6*Math.cos(a)**6,r*Math.cos(a)]
  }
  const geo=new T.SphereGeometry(1,80,48),pos=geo.attributes.position,uv=geo.attributes.uv
  for(let i=0;i<pos.count;i++)pos.setXYZ(i,...point(tau*uv.getX(i),Math.PI*(uv.getY(i)-.5)))
  geo.computeVertexNormals()
  if(shape!=='bananas')mesh(root,geo,color)
  for(let row=-2;row<=2&&shape!=='bananas';row++){
    const count=11-2*Math.abs(row)
    for(let i=0;i<count;i++){
      const a=(i+row*.5)*tau/count,b=row*.51
      const center=point(a,b)
      if(shape==='dots'||shape==='spots'){
        ball(root,shape==='spots'?0x33262b:0xffbb39,...center,.13,.13,.13)
      }else{
        const points=Array.from({length:27},(_,j)=>{
          const u=j*.39,r=.027+.0076*j
          return point(a+r*Math.cos(u)/Math.cos(b),b+r*Math.sin(u))
        })
        cord(root,shape==='peach'?0x381c41:accent,.024,points)
      }
      if(['fire','spikes','scales','bubbles','wax'].includes(shape)){
        const part=ball(root,shape==='fire'?0xffa31b:color,...center,.24,.34,.23)
        part.rotation.y=a
        part.rotateX(.42)
        if(shape==='fire'||shape==='spikes')mesh(part,new T.ConeGeometry(.89,1.8,14),shape==='fire'?0xffb728:accent,0,1,0)
      }
    }
  }
  if(shape==='film')for(let i=0;i<6;i++){
    const strip=new T.Group()
    strip.rotation.y=i*tau/6
    root.add(strip)
    for(let j=0;j<12;j++){
      const a=j*.18
      const tile=mesh(strip,new T.BoxGeometry(.2,.099,.024),0x382438,0,.91+.52*Math.sin(a),.11+.52*(1-Math.cos(a)))
      tile.rotation.x=a
      mesh(tile,new T.BoxGeometry(.14,.07,.029),0xffe6a1)
    }
  }
  if(shape==='souls')for(let i=0;i<7;i++){
    const face=new T.Group()
    face.rotation.y=i*tau/7
    root.add(face)
    ball(face,0xe29bef,0,-.28,1,.24,.31,.16)
    for(const s of [-1,1])ball(face,0x461951,s*.084,-.24,1.15,.036,.07,.022)
    cord(face,0xe29bef,.065,[[0,-.06,1],[.12,.11,1],[.06,.31,.91]])
  }
  if(shape==='spots')for(const s of [-1,1]){
    mesh(root,new T.ConeGeometry(.29,.62,3),color,s*.64,.91,0).rotation.z=-s*.32
  }
  if(shape==='skull')for(let i=0;i<4;i++)ball(root,color,(i-1.5)*.29,-.89,.23,.15,.25,.21)
  if(cap)mesh(root,new T.CylinderGeometry(.29,.48,.99,32),0xffedcd,0,-.76)
  if(shape==='bananas')for(let i=0;i<4;i++){
    const part=cord(root,color,.21,[[0,.96,0],[.57,.31,0],[.66,-.5,0],[.36,-1,0]])
    part.rotation.y=i*tau/4+.45
  }
  if(shape==='horns')for(const s of [-1,1])mesh(root,new T.ConeGeometry(.22,.75,24),0xffecd4,s*.67,.98).rotation.z=-s*.53
  if(shape==='metal'||shape==='thread')for(let i=0;i<6;i++)mesh(root,new T.TorusGeometry(1.015,.034,8,64),shape==='metal'?0xfabe47:0xffedf9).rotation.set(i*.51,i*.86,0)
  if(shape==='skull'||shape==='jaw')for(const s of [-1,1])ball(root,0x542734,.34*s,.12,.91,.2,.24,.08)
  if(shape==='brush')mesh(root,new T.ConeGeometry(.75,1,24),color,0,1.12)
  const petals=shape==='flower'
  for(let i=0;shape!=='film'&&i<(petals?12:5);i++){
    const a=i*tau/(petals?12:5)
    const leaf=ball(root,petals?0xffafcd:shape==='scales'?0xff833e:green,0,tall*.92,0,.21,.08,petals?.65:.38)
    leaf.rotation.y=a
    leaf.translateZ(petals?.67:.29)
    leaf.rotateX(shape==='leaves'?1.1:-.23)
  }
  if(petals)ball(root,0xffbf32,0,1,0,.42,.26,.42)
  cord(root,green,.067,[[0,tall-.15,0],[-.09,tall+.26,0],[.1,tall+.48,0],[.46,tall+.48,0],[.52,tall+.32,0],[.38,tall+.31,0]])
}
export function treasureModel(item){
  const root=new T.Group()
  if(item.kind==='fruit')fruit(root,item)
  else sword(root,swordFinish(item.name))
  // Rock the display under the gallery lights without changing the saved
  // blade angle or pivot. Derive each frame from time so pauses never drift.
  const isFruit=item.kind==='fruit'
  root.userData.surface=seconds=>{
    const t=seconds??0
    root.rotation.y=(isFruit?.23:.14)*Math.sin(t*.86)
    root.position.y=(isFruit?.039:.024)*Math.sin(t*1.72)
  }
  return root
}
