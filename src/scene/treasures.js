import {sculptFruit} from './fruits/index.js'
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
  if(item.style)return sculptFruit(root,item.style)
  // The atlas uses seeded studies only for fruits with no published design.
  const seed=[...item.id].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0)
  const shape=['pear','lobes','apple','round','cluster','spikes'][seed%6]
  const color=new T.Color().setHSL(seed%359/359,.68,.53)
  const accent=color.clone().offsetHSL(.015,0,.19)
  const green=0x75af38
  const tall=shape==='pear'?1.21:.86+(seed%37)/100
  function point(a,b){
    const y=Math.sin(b)
    let r=Math.cos(b)
    if(shape==='pear')r*=.89-.33*y
    if(shape==='apple')r*=1+.14*y
    if(shape==='lobes'||shape==='cluster')r*=.94+.08*Math.cos(a*8)
    return [r*Math.sin(a),tall*y,r*Math.cos(a)]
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
        const part=ball(root,color,...center,.24,.34,.23)
        part.rotation.y=a
        part.rotateX(.42)
        mesh(part,new T.ConeGeometry(.89,1.8,14),accent,0,1,0)
      }
    }
  }
  for(let i=0;i<5;i++){
    const leaf=ball(root,green,0,tall*.92,0,.21,.08,.38)
    leaf.rotation.y=i*tau/5
    leaf.translateZ(.29)
    leaf.rotateX(-.23)
  }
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
