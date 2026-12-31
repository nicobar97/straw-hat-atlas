import {form,sweep,stance,shoe,ink} from './sculpt.js'
import {face} from './faces.js'
import {sides,pi} from '../shapes.js'

const skin=0xbc8e7c,cloth=0x203622,rust=0xa5522a,mark=0x792625

function portrait(h){
  face(h,'Zoro',skin,({pen,oval,fill})=>{
    for(const s of sides){
      fill(0x5c423c,(u,t)=>[s*(.049+.232*u),.023+.041*u+.083*Math.sin(pi*u)*(2*t-1)],.014)
      fill('white',(u,t)=>[s*(.065+.192*u),.043+.045*u+.022*Math.sin(pi*u)*(2*t-1)],.019)
      oval(ink,s*.136,.063,.017,.024,.024)
      pen(ink,.011,[[s*.039,.071],[s*.142,.113],[s*.283,.153]],.029)
      for(let j=0;j<3;j++)pen(0x724b41,.006,[[s*.116,-.021-j*.017],[s*.239,-.012-j*.013]])
      for(let j=0;j<11;j++){
        const x=j*.027,y=-.466+1.79*x*x
        pen(ink,.004,[[s*x,y],[s*(x+.007),y+.041+(j%3)*.008]])
      }
    }
    pen(0x623d35,.012,[[.036,.058],[.051,-.131],[-.054,-.157]])
    pen(ink,.009,[[-.17,-.277],[-.08,-.242],[.079,-.253],[.158,-.282]])
    for(let i=0;i<4;i++){
      const y=.274-.158*i,x=.214+.057*Math.sin(i*1.41)
      pen(mark,.017,[[x,y+.093],[x+.094,y],[x,y-.091],[x-.095,y],[x,y+.093]],.036)
      if(i!==1)oval(mark,x,y,.031,.034,.038)
    }
    fill(ink,(u,t)=>[(u-.5)*.232*t,.184+.335*t],.014)
  })
  h.ball(ink,0,.443,-.071,.351,.156,.371)
  h.ball(ink,0,.222,-.178,.461,.376,.489)
  for(const s of sides){
    h.ball(skin,s*.407,.006,.003,.065,.132,.066)
    h.ball(ink,s*.364,.231,.019,.081,.176,.201)
    for(let j=0;j<8;j++){
      const a=j*pi/8
      const x=s*.367*Math.sin(a),y=.422*Math.cos(a)+.11
      sweep(h,ink,[[x,y,-.101,.134],[x*1.24,y*1.11,-.397,.156],[x*1.877,y*1.511-.053,-.953+.113*(j%3),0]],7)
    }
  }
}

export function dragon(parent,{parts}){
  const [legs,p]=stance(parent,parts,3.8,1,1)
  for(const s of sides){
    shoe(legs,parts,s*1.059,0,s,ink,'shoe',1.477)
    legs.rod(ink,[s*1.059,.224,0],[s*.372,3.882,0],.212,.293)
  }
  form(p,cloth,[[.197,2.053,1.027],[.619,1.961,.978],[2.816,1.421,.791],[3.567,1.506,.823],[4.19,1.326,.768],[5.387,1.079,.647],[5.686,.921,.539],[5.774,.427,.373]],{
    folds:13,ripple:.074,segments:104,
    distort([x,y,z],a,t){
      const drape=.296*Math.sin(5.1*t+2*a)*Math.sin(t*pi)
      return [x+.119*Math.sin(3*t),y+drape+.092*Math.cos(3*a)*(1-t),z]
    }
  })
  form(p,skin,[[5.569,.447,.411,0,.184],[5.837,.377,.349,0,.054],[6.231,.246,.181,0,-.041]])
  for(const s of sides){
    sweep(p,rust,[[0,5.493,.667,.061],[s*.343,5.812,.456,.126],[s*.563,5.952,.063,.137],[0,6.027,-.324,.168]])
    for(let j=0;j<2;j++)sweep(p,j?cloth:0x345331,[[0,5.427,.682,.061],[s*.488,5.61-j*.121,.481,.141],[s*(.691+j*.102),5.829-j*.121,.063,.167],[0,5.939-j*.109,-.323,.243]])
    sweep(p,0x182b1a,[[0,5.406,.711,.024],[s*.32,5.016,.711,.061],[s*.731,4.81,.551,.061],[s*1.03,4.87,.229,0]])
  }
  p.ball(cloth,0,5.821,-.372,.759,.298,.432)
  p.ball(ink,0,5.401,.699,.064)
  const h=p.group('Head',0,6.246,.181)
  h.rotation.y=-.129
  h.scale.set(.821,.981,.847)
  portrait(parts(h))
}
