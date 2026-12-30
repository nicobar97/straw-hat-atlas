import {group,turn,surface,orb,ring,sweep,blend,green,leaves,spiral,sprout,sin,cos,pi,tau} from './sculpt.js'

function heart(root,color,ink){
  surface(root,color,(a,t)=>{
    const y=2*t-1,r=Math.sqrt(1-y*y)*(1+y*.44)
    const x=r*sin(a)
    return [x,y-.38*Math.exp(-15*x*x)*Math.max(y,0)**3,.74*r*cos(a)]
  },{ink,cols:10,rows:5,u:100,v:72})
}
function ope(root){
  heart(root,0xe52343,0x640d30)
  sprout(root,.57,{color:0x44905f,scale:1.04})
}
function mero(root){
  for(const s of [-1,1]){
    const cherry=group(root,s*.64,-.25)
    cherry.rotation.z=s*.21
    cherry.scale.setScalar(.624)
    heart(cherry,s===1?0x9047ad:0xeb3c62,0x942449)
    for(const z of [-1,1])for(const x of [-.56,.57]){
      const mark=group(cherry,x,.25,z*.72)
      mark.rotation.y=x*z*.56
      mark.scale.set(.32,.33,.06)
      heart(mark,0xffc7ea)
      spiral(mark,0x9c5e93,0,0,.78,.46,.046)
    }
    sweep(root,green,[[s*.56,.08],[s*.46,.59],[.04+s*.21,.92],[.28,1.14]],.04)
  }
  const tip=group(root,.44,1.26)
  tip.scale.setScalar(.324)
  tip.rotation.z=-.66
  heart(tip,green)
  for(const x of [-.51,.51])spiral(tip,0x41671e,x,.37,.73,.34,.047)
}
function sube(root){
  turn(root,0xffa4cf,[[0,-.8],[.54,-.74],[.92,-.33],[1,.18],[.73,.71],[.36,.9],[0,.8]],{
    ink:0x741447,cols:12,rows:6,deform(a,r,y){
      const x=sin(a)*r
      return [x,y,cos(a)*r*(1-.116*Math.exp(-70*x*x))]
    }})
  sprout(root,.8,{scale:.95})
  spiral(root,green,-.71,1.046,0,.16,.031,5.02)
}
function yomi(root){
  const sun=blend(0xff4624,0xffe028)
  orb(root,(u,v,x,y,z)=>sun(Math.abs(z)-y*-.57),0,0,0,1,1,1,{ink:0x942013,cols:18,rows:9})
  for(const x of [-.48,-.16,.16,.48])orb(root,0xff8526,x,-.92,0,.173,.272,.219,{ink:0xa63c1b,cols:4,rows:2})
  sprout(root,.94,{left:'hook',right:'hook'})
  for(const s of [-1,1])sweep(root,green,[[s*.58,1.3,0,.045],[s*.51,1.47,0,0]])
}
function kage(root){
  orb(root,0x403629,0,0,0,1,1,1,{ink:0x191426,cols:16,rows:9})
  ring(root,10,(p,i)=>{
    const y=.18+.2*(i%2)
    const tip=group(p)
    tip.rotation.z=.31
    sweep(tip,0xb7c342,[[0,-1.19,.06,.02],[0,-.97,.41,.13],[0,-.74,.81,.19],[0,-.3,1,.145],[0,y,1.08,.055],[0,y+.11,1.2,.03],[0,y+.03,1.28,0]]).scale.x=1.84
  })
  sprout(root,.92,{right:'hook'})
}
function bison(root){
  turn(root,0x604231,[[0,-1.08],[.36,-.94],[.62,-.51],[.94,-.09],[.97,.32],[.75,.65],[0,.72]],{ink:0x442718,cols:16,rows:8})
  for(const s of [-1,1]){
    sweep(root,0xffe8be,[[s*.53,.26,0,.24],[s*.86,.52,0,.201],[s*1.12,.99,0,.096],[s*1.38,1.09,0,0]],.1,{sides:22})
  }
  leaves(root,.68,8,.61,.112,0x42942d,.145)
  sprout(root,.73,{scale:.84})
}
function neko(root){
  turn(root,0xfab728,[[0,-.94],[.48,-.84],[.81,-.43],[1,.05],[.79,.61],[0,.77]])
  for(const s of [-1,1]){
    const ear=group(root,s*.65,.626)
    ear.rotation.z=-s*.48
    turn(ear,0xffcb45,[[0,-.29],[.32,-.13],[.28,.19],[.11,.45],[0,.49]],{u:30,v:20}).scale.z=.62
    orb(ear,0xffefd0,0,.165,.135,.186,.244,.056)
    spiral(ear,0xaa680c,0,.173,.19,.124,.012)
  }
  // Broken rosettes instead of solid black studs.
  for(const [count,y,r,tilt] of [[7,-.71,.626,-.67],[11,-.36,.863,-.51],[13,.026,1,0],[11,.414,.924,.52],[7,.64,.676,.91]]){
    ring(root,count,(p,i)=>{
      const spot=group(p,0,y,r-.004)
      spot.rotation.x=-tilt
      spot.rotateZ(3*sin(i*14+y))
      for(let j=0;j<4;j++){
        const a=tau*j/4
        const mark=orb(spot,0x331d22,.107*sin(a),.108*cos(a),0,.076,.044,.024)
        mark.rotation.z=-a
      }
    },y*2)
  }
  sprout(root,.74,{scale:.94})
}
function hebi(root){
  orb(root,0xbc2271,0,0,0,.967,1.12,.967)
  for(let i=0;i<4;i++){
    const y=i*.472-.697,r=.96*Math.sqrt(1-y*y/1.26)
    ring(root,9,p=>{
      const scale=group(p,0,y,r)
      scale.rotation.x=-y*.88
      const leaf=turn(scale,0xd13681,[[0,-.48],[.246,-.2],[.327,.12],[.2,.34],[0,.44]],{u:20,v:16})
      leaf.scale.z=.29
      spiral(scale,0x771048,0,.057,.105,.179,.017,1.8,.015)
    },i*pi/9)
  }
  ring(root,8,(p,i)=>{
    const h=1.45+.22*(i%2)
    sweep(p,0x71962e,[[0,.96,0,.12],[0,h,.47,.088],[0,1.38,.83,.068],[0,.79,1.063,.043]])
    const head=group(p,0,.726,1.057)
    turn(head,0xbddc42,[[0,-.234],[.18,.12],[0,.14]],{u:20,v:12}).scale.z=.55
  })
}
function inu(root){
  const tint=blend(0xdf3909,0xffa11b)
  orb(root,(u,v)=>tint(v*1.4),0,0,0,1,.746,1)
  ring(root,11,p=>{
    const g=group(p,0,.49,.755)
    g.rotation.x=-.831
    spiral(g,0x983916,0,0,.012,.209,.013,4,.024)
    sweep(g,0x983916,[[.202,.053,0,.013],[.189,.23,-.027,.013],[0,.586,-.19,0]])
  })
  leaves(root,.728,6,.545,.149,0xb16c19,.014)
  sprout(root,.72,{color:0xba721b,scale:1.074})
}
function apple(root,artificial){
  const profile=[[0,-.75],[.44,-.86],[.76,-.62],[.99,.16],[.881,.667],[.54,.859],[0,.723]]
  turn(root,artificial?0x5267b6:0xd71831,profile)
  for(const [n,h,r,tilt,size] of [[6,-.6,.768,-.635,.191],[8,-.165,.945,-.277,.212],[8,.29,.989,.15,.233],[6,.688,.857,.764,.194]]){
    ring(root,n,p=>{
      const spot=group(p,0,h,r-.016)
      spot.rotation.x=-tilt
      orb(spot,artificial?0x8db2d7:0xff8622,0,0,0,size,size,.053)
      orb(spot,artificial?0x85bf90:0xffdc48,0,0,.03,size*.58,size*.58,.033)
    },h*2.7)
  }
  sweep(root,artificial?0x4c4460:0x803920,[[0,.656],[0,1],[.13,1.32]],.054)
}
function blades(root,steel){
  const fan=group(root)
  fan.rotation.z=steel?.03:-.16
  const gap=steel?1.03:.91
  for(let i=0;i<(steel?3:4);i++){
    const p=group(fan,-.71,.72,(i-1.5)*.074)
    p.rotation.z=(i-1.5)*(steel?.39:.254)
    p.rotation.y=(i-1.5)*.2
    const spine=[[0,0,0,.088],[.21,-.57,0,.216],[.79,-.978,0,.247],[1.41,-1.06,0,.158],[1.92,-.876,0,.012]]
    const body=sweep(p,steel?0x768ab3:0xa62243,spine,.02,{ink:steel?0x425376:0x520633,sides:24,steps:48,cols:6,rows:11})
    body.scale.y=gap
    if(steel)sweep(p,0xe5edff,spine.map(([x,y,z,r])=>[x-.02,y-r*.49,z,r*.927]),.02,{sides:18})
  }
  const stem=group(fan,-.71,.72)
  sprout(stem,0,{color:steel?0x55a233:green,scale:.84})
  fan.position.x=-.13
}
export const botanical={ope,mero,sube,yomi,kage,bison,neko,hebi,inu,
  smile:g=>apple(g,false),artificial:g=>apple(g,true),supa:g=>blades(g,true),giraffe:g=>blades(g,false)}
