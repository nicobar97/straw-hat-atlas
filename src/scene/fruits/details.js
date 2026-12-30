import {group,turn,surface,stroke,orb,ring,sweep,blend,green,leaves,sprout,sin,cos,pi,tau,part} from './sculpt.js'
import {BoxGeometry} from 'three'

const quakeInk={color:0x344c86,fracture:true}
function gura(root){
  const tone=blend(0x9bd6f9,0x263e94)
  function point(a,t){
    const y=2*t-1,r=.91*Math.sqrt(1-y**4)*(1-.235*y)
    const crinkle=.023*Math.max(0,1-t*2)*sin(21*a+19*t)*cos(16*a-37*t)
    return [r*(1+crinkle)*sin(a),1.182*y,r*(1+crinkle)*cos(a)]
  }
  surface(root,(u,v)=>tone(Math.abs(v-.5)*1.76+.08*sin(tau*u*6)),point,{ink:quakeInk,cols:18,rows:10,v:90})
  for(let i=0;i<18;i++){
    const a=i*tau/18,h=.524+.148*sin(i*8.371)
    const crack=(b,t)=>{
      const [x,y,z]=point(b,t)
      return [x*1.015,y,z*1.015,.022*(1.07-t/h)]
    }
    const path=Array.from({length:14},(_,j)=>crack(a+.116*sin(12*i+j*1.6)+.041*sin(i*2+j*4.1),j*h/13))
    sweep(root,0x12244a,path)
    for(const j of [3,6,9])sweep(root,0x172b52,[path[j],crack(a+.176,(j+1)*h/13),crack(a+.152,(j+2)*h/13),crack(a+.294,(j+3)*h/13)])
  }
  sprout(root,1.116,{scale:1.168})
}
function nui(root){
  const fabric=[0x8ac051,0x3e92cc,0xdb4981,0x8556b6,0xf39234,0x4ab79a,0xd95649,0x5b74c1]
  const g=group(root)
  g.rotation.y=pi/8
  const seam=(a,b)=>[sin(a)*cos(b),sin(b),cos(a)*cos(b)]
  surface(g,u=>fabric[Math.min(7,Math.floor(u*8))],(a,v)=>{
    const [x,y,z]=seam(a,pi*(v-.5))
    const r=1-.033*cos(a*8)
    return [r*x,y,r*z]
  },{ink:0x744976,cols:16,rows:8,u:160})
  ring(g,8,p=>{
    for(let i=-6;i<=6;i++){
      const b=i*.211
      stroke(p,0xffe6be,[-1,0,1].map(s=>[s*.068,sin(b)*1.004,cos(b)*(.988+.054*(1-Math.abs(s)))]),.019)
    }
  })
  const steel=0x9aa7cf
  sweep(root,steel,[[0,-1.286,0,0],[0,-.927,0,.048],[0,1.132,0,.057],[0,1.386,0,.04]])
  stroke(root,steel,Array.from({length:31},(_,i)=>[.133*sin(i*tau/30),1.482+.211*cos(i*tau/30),0]),.043)
  sweep(root,green,[[-.871,1.62,0,0],[-.747,1.599],[-.719,1.747],[-.87,1.808],[-1.005,1.64],[-.825,1.444],[-.35,1.422,-.086],[0,1.475],[.537,1.583,.155],[.832,1.519,.15,.074]],.042)
}
function hobi(root){
  orb(root,0xd75229,0,0,0,.95,.94,.95,{ink:0x682b18,cols:18,rows:9})
  const mount=group(root)
  mount.rotation.y=-.58
  const side=group(mount,.61)
  side.rotation.z=-pi/2
  for(let i=0;i<5;i++){
    const r=.723-i*.138
    orb(side,i%2?0xffef99:0xffc63f,0,i*.104,0,r,.212,r)
  }
  for(const s of [-1,1]){
    const loop=Array.from({length:33},(_,i)=>[s*(.353+.34*cos(tau*i/32)),1.461+.337*sin(tau*i/32),0])
    stroke(root,green,loop,.068)
  }
  stroke(root,green,[[0,.864],[0,1.5]],.062)
}
function memo(root){
  orb(root,0xffcc18,0,0,0,1.066,.764,1.066,{ink:0x814014,cols:12,rows:6})
  ring(root,8,p=>{
    // Curl a film strip back on itself. Perforations follow the local tangent.
    for(let i=0;i<29;i++){
      const t=i/28,a=t*pi*1.79
      const r=.415-.208*t
      const y=.727+cos(a)*r,z=.538+sin(a)*r
      const tile=group(p,0,y,z)
      tile.rotation.x=Math.atan2(cos(a),-sin(a))
      part(tile,new BoxGeometry(.283,r*.227,.03),0x642616)
      if(i%4!==0)part(tile,new BoxGeometry(.203,r*.222,.039),0xf98b23)
      for(const s of [-1,1])part(tile,new BoxGeometry(.022,.02,.042),0xffda73).position.x=s*.119
    }
  })
  leaves(root,.926,8,.555,.15,0xffb819,.31)
  sprout(root,1.05,{color:0x23afa6,right:'curl'})
}
function suna(root){
  const ridge=(a,r,y)=>[sin(a)*r*(.94+.06*cos(12*a)),y,cos(a)*r*(.94+.06*cos(12*a))]
  const sand=u=>cos(u*tau*6)>.01?0xf9dc94:0xb67c34
  turn(root,sand,[[0,-.98],[.732,-.701],[1,.03],[.756,.715],[0,.893]],{ink:0x9f753c,cols:24,rows:12,u:144,deform:ridge})
  for(const s of [-1,1]){
    const arm=group(root,s*.974,.089)
    arm.rotation.z=-s*.817
    turn(arm,sand,[[0,-.56],[.28,-.35],[.245,.49],[.166,.651],[0,.73]],{deform:ridge})
  }
  leaves(root,.902,17,.592,.056,0x308332,-.106)
  sprout(root,.91,{left:'hook',right:'curl'})
}
function goro(root){
  const color=blend(0xff9a0b,0xfff377)
  orb(root,(u,v)=>color(v),0,0,0,.953,.927,.953,{ink:0xba4808,cols:9,rows:5})
  for(let j=-2;j<=2;j++){
    const b=j*.563
    ring(root,10-2*Math.abs(j),(p,i)=>{
      const thorn=group(p)
      thorn.rotation.x=-b
      const size=.282+.24*Math.abs(sin(i+5*j))
      sweep(thorn,0xffb521,[[0,0,.831,.204],[0,0,1,.112],[.134,0,1+size,0]])
      sweep(thorn,0xfccc21,[[0,0,.973,.071],[-.102,.045,1.18,0]])
    },j*.65)
  }
  sweep(root,green,[[-.64,1.252,0,0],[-.2,1.185,0,.087],[.19,1.37,0,.131],[.4,1.775,0,.148]])
  sweep(root,green,[[0,.857,0,.103],[-.054,1.217,0,.052]])
}
export const details={gura,nui,hobi,memo,suna,goro}
