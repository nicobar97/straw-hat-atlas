import {face} from './faces.js'
import {form,sweep,surface,joint,ink} from './sculpt.js'
import {pi,sides} from '../shapes.js'

const skin=0xefbcaf,pink=0xf5aac7,blue=0x284b95,pale=0x80bfe5,white=0xf1f1fc

function portrait(p,parts){
  const g=p.group('Portrait')
  g.scale.set(.391,.573,.469)
  face(parts(g),'Zoro',skin,({pen,oval,fill})=>{
    for(const s of sides){
      const x=s*.175
      oval(0x439b8d,x,.012,.135,.087,.009)
      oval(white,x,-.014,.096,.041,.013)
      oval(ink,x,-.009,.034,.036,.017)
      pen(ink,.011,[[s*.063,.108],[s*.174,.132],[s*.304,.116]])
      pen(ink,.009,[[s*.062,.008],[s*.19,.036],[s*.292,.006]])
      oval(0xd73858,s*.272,-.181,.05,.042,.024)
      p.ball(white,s*.204,.237,0,.088)
    }
    const grid=(u,t)=>{
      const x=2*u-1
      return [.321*x,-.283+.092*x*x+.097*t*(1-.63*x*x)]
    }
    fill(white,(u,t)=>grid(u,2*t-1),.023)
    for(const j of [-1,0,1])pen(ink,.005,[0,.25,.5,.75,1].map(u=>grid(u,j)),.029)
    for(let i=0;i<9;i++)pen(ink,.004,[grid(i/8,-1),grid(i/8,1)],.03)
    oval('rose',0,-.404,.05,.029,.015)
  })
  p.ball(ink,0,.208,-.008,.189,.146,.209)
  p.drum(ink,0,.183,0,.214,.214,.047)
  for(let i=0;i<20;i++)p.ball(0xc9dc7b,.213*Math.sin(i*pi/10),.186,.214*Math.cos(i*pi/10),.017)
}

export function bonClay(p,{parts}){
  form(p,0x563986,[[.821,1.227,.683,0,-.243,1.287],[2.942,.948,.493,0,-.153,1.221],[3.648,.499,.341,0,0,.858],[4.654,.558,.292,0,0,.717]],{folds:12,ripple:.033})
  form(p,blue,[[3.394,.385,.243],[3.753,.318,.214],[4.354,.397,.266],[4.607,.452,.234],[4.776,.131,.122]])
  p.drum(skin,0,4.809,0,.103,.106,.445)
  p.drum(ink,0,4.847,0,.121,.113,.057)
  sweep(p,skin,[[0,4.427,.267,.008],[0,4.641,.215,.136,.047],[0,4.776,.081,.101]])
  portrait(parts(p.group('Head',0,5.143,.039)),parts)
  for(let i=0;i<24;i++)surface(p,i%2?blue:pale,6,18,(u,t)=>{
    const a=pi*(i+u)/12,r=.389+.427*Math.sin(pi*t)**.736
    return [r*Math.sin(a),2.599+.913*t,.619*r*Math.cos(a)]
  },true)
  p.drum(blue,0,2.597,0,.391,.377,.027,.628)
  p.drum('wine',0,3.546,0,.399,.431,.058,.696)
  p.ball('gold',0,3.542,.299,.082,.043,.028)
  p.ball('wine',0,3.542,.321,.047,.021,.013)
  for(const s of sides){
    p.rod(blue,[s*.101,4.466,.218],[s*.346,4.595,.173],.024,.118,4)
    p.line(pale,.031,[s*.234,4.113,.223],[s*.213,4.232,.244],[s*.104,4.091,.258],[s*.234,3.752,.176],[s*.166,3.642,.195],[s*.061,3.746,.219])
    sweep(p,pink,[[s*.412,4.621,.083,.073],[s*.378,3.621,.16,.054],[s*.826,3.181,.116,.061],[s*.969,2.127,.016,.063],[s*1.173,.852,-.035,.069]])
    for(let j=0;j<3;j++)p.ball(white,s*(1.091-.028*j),.803+.204*j,.033,.116)
    for(let j=0;j<6;j++)p.ball(white,s*(.184+.044*j),4.772-.063*j,.088,.092)
    sweep(p,white,[[s*.417,4.635,0,.114],[s*.703,4.773,-.046,.054],[s*.773,4.981,0,.047],[s*.559,5.334,.05,.047],[s*.617,5.505,.071,.104]])
    p.rod('gold',[s*.637,5.494,.136],[s*.918,5.403,.157],.048,.002)
    p.ball(white,s*.624,5.491,.076,.109,.111,.098)
    p.ball(ink,s*.638,5.527,.166,.019)
    for(let j=0;j<5;j++){
      const y=4.574-j*.137
      sweep(p,white,[[s*.383,4.586,-.094,.076],[s*.763,y-.067,-.155,.106],[s*(1.378-.155*j),y,-.19,.078],[s*(1.526-.167*j),y+.104,-.207,0]])
    }
    const arm=joint(p,parts,'Shoulder',s*.415,4.552,0)
    const elbow=s<0?[-1.064,3.988,.232]:[1.077,4.317,.173]
    const wrist=s<0?[-.523,3.559,.443]:[1.233,4.965,.337]
    sweep(arm,pink,[[s*.391,4.541,0,.091],[...elbow,.077],[...wrist,.064]])
    for(let j=0;j<8;j++)arm.ball(white,wrist[0]+.109*Math.cos(j*pi/4),wrist[1]+.067*Math.sin(j*pi/4),wrist[2],.067,.046,.069)
    const hand=parts(arm.group('Hand',...wrist))
    hand.ball(skin,-.052,s*.086,.047,.076,.129,.054).rotation.z=s*.739
    for(let i=0;i<4;i++)hand.rod(skin,[-.096,s*.143,.016+.023*i],[-.289,s*(.202+i*.018),.019+.026*i],.021,.013)
    const x=s*.721
    sweep(p,skin,[[s*.317,2.798,.178,.168],[s*.459,1.954,.143,.109],[s*.503,1.873,.164,.102],[s*.581,1.461,.107,.144],[x,.339,.109,.066]])
    for(let j=0;j<29;j++){
      const t=j/29,a=j*2.39,r=.077+.058*Math.sin(t*pi)
      const u=x-s*.221*t+r*Math.cos(a),y=.898+.926*t,z=.111+r*Math.sin(a)
      p.rod(0x774f43,[u,y,z],[u+.008,y+.029,z],.007,.003)
    }
    const foot=parts(p.group('Foot',x,0,.109))
    foot.parent.rotation.y=s*.796
    foot.drum(skin,0,.246,0,.073,.081,.278)
    foot.ball(pink,0,.081,.141,.129,.081,.359)
    for(const j of sides)foot.line(pink,.023,[j*.108,.117,.274],[-j*.081,.309,.052],[j*.076,.449,.057],[-j*.069,.585,.027])
    foot.drum(pink,0,.611,0,.097,.097,.057)
  }
}
