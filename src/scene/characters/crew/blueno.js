import {around,pi,sides} from '../shapes.js'
import {ink,surface,sweep} from './sculpt.js'

export function bluenoHair(p,look){
  p.ball(ink,0,.224,-.248,.674,.623,.49)
  p.drum(ink,0,.658,0,.538,.644,.254,.92)
  for(const s of sides){
    sweep(p,ink,[[s*.412,.491,0,.176],[s*.898,.664,0,.134],[s*1.126,.95,.012,.104],[s*1.039,1.35,.034,0]])
    p.line(ink,.041,[s*.571,.461,.138],[s*.54,-.284,.284],[s*.39,-.616,.375],[0,-.719,.411])
  }
  for(let i=-2;i<=2;i++)p.rod(ink,[i*.147,-.687,.406],[i*.147,-.52,.533],.086,.008,5)
  if(!look?.has('masked'))return
  const bear=look.id==='bear'
  p.ball('cream',0,-.028,.511,.728,.826,.341)
  for(const s of sides){
    p.ball(ink,s*.268,.062,.826,.089,.045,.022)
    if(bear)p.ball('cream',s*.584,.616,.49,.224,.239,.149)
    else p.line('wine',.022,[s*.277,.062,.842],[s*.29,-.29,.806],[s*.372,-.536,.724])
  }
  if(bear){
    p.ball(ink,0,-.154,.861,.097,.063,.029)
    p.line(ink,.024,[-.27,-.264,.815],[0,-.392,.83],[.27,-.264,.815])
  }else p.ball('red',0,-.379,.823,.151,.068,.028)
}

export function bluenoSuit(p,look,leg,height){
  if(look?.id==='bar'){
    p.box('cream',0,.482,.321,.578,.581,.083)
    p.box('cream',0,.042,.302,.738,.596,.08)
    for(const s of sides)p.line('cream',.041,[s*.262,.73,.339],[s*.241,.937,.139],[s*.231,.916,-.144])
    return
  }
  if(look?.has('masked')){
    const hem=(.311-leg)/height
    for(let i=0;i<16;i++)for(let j=0;j<7;j++){
      surface(p,(i+j)%2?ink:'white',4,3,(u,v)=>{
        const a=pi*2*(i+u)/16,t=(j+v)/7,r=.951-.223*t-.426*t**12
        return [r*Math.sin(a),hem+(1.024-hem)*t,r*.78*Math.cos(a)]
      },true)
    }
    for(let i=0;i<2;i++)around(22,(x,z)=>p.ball(i?'gold':'red',x*.712,.797-Math.max(0,z)*(.167+i*.167),z*.596,.067))
    return
  }
  const fleet=look?.id==='cp0',c=fleet?0x172b59:0x323445
  p.drum(c,0,.832,0,.337,.317,.132,.84)
  sweep(p,c,[[0,.546,.357,.021],[0,.753,.339,.223,.071],[0,.847,.217,.289,.126]])
  for(const s of sides)p.line(fleet?'silver':'black',.023,[s*.319,.831,.194],[s*.219,.663,.321],[0,.46,.344])
  p.rod(fleet?0xa9d2d7:'white',[.274,.661,.284],[.326,.729,.263],.089,0,4)
}
