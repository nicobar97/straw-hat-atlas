import {form,sweep,ink,brass} from './sculpt.js'
import {sides} from '../shapes.js'

const teal=0x106285,lime=0x93bd44
export function kobySpec(look){
  const child=look?.id==='shells',captain=!look
  return {
    width:child?1.09:.94,leg:child?.58:.965,spread:child?.34:.401,
    size:child?.941:.564,turn:0,shirt:'white',cuff:child?'white':'navy',
    belt:child?'navy':ink,coat:captain?'white':null,
    pose:child?[[-.413,4.52,.62],[.331,4.466,.63]]:[[-.85,3.55,.085],[.855,3.562,.09]],
    marks({pen}){
      if(captain)pen(0x9b5849,.009,[[.114,.149],[.179,.093],[.194,.164],[.271,.113]])
    },
    finish(p,q){
      p.ball(look?.id==='cadet'?'white':'navy',0,3.69,0,.403,.245,.238)
      if(child){
        form(p,'white',[[3.71,.56,.391],[4.32,.594,.42],[5.12,.64,.412],[5.47,.601,.335],[5.63,.32,.239]])
        for(const s of sides){
          q.ring(ink,s*.276,-.052,.704,.218,.023)
          q.line(ink,.017,[s*.49,-.052,.704],[s*.612,-.021,.39],[s*.651,-.032,0])
          p.rod('navy',[s*.218,5.585,.248],[s*.056,5.338,.405],.043,.032)
        }
        q.rod(ink,[-.061,-.052,.704],[.061,-.052,.704],.019)
        for(let i=0;i<4;i++)p.ball('navy',0,5.26-i*.29,.423,.031)
        return
      }
      q.drum(lime,0,.39,0,.77,.788,.371)
      for(let j=0;j<14;j++){
        const a=j*Math.PI/7
        q.ball(0x586dad,.765*Math.sin(a),.38+.08*(j%2),.784*Math.cos(a),.055)
      }
      for(const s of sides){
        q.ring(0x392655,s*.263,.417,.796,.213,.041)
        q.ball(0x7d9961,s*.263,.417,.795,.198,.199,.043)
        q.ball('white',s*.263-.072,.501,.835,.048,.027,.014)
        q.line(0x392655,.032,[s*.468,.417,.796],[s*.724,.433,.349],[s*.79,.411,0])
      }
      q.rod(0x392655,[-.064,.404,.793],[.064,.404,.793],.031)
      for(let i=0;i<5;i++)p.drum(i%2?'navy':'white',0,5.514+i*.067, .018,.331,.321,.069)
      sweep(p,brass,[[0,3.91,.331,.018],[0,4.52,.301,.018],[0,5.15,.347,.018],[0,5.784,.344,.018]])
      for(let i=0;i<3;i++)p.drum(teal,0,5.412+i*.067,.04,.492,.39,.117).rotation.z=.082*i
      sweep(p,teal,[[.287,5.57,.412,.098,.064],[.359,5.29,.418,.098,.051],[.318,4.661,.389,.132,.047],[.316,4.537,.378,0,0]])
      if(captain){
        for(const s of sides){
          sweep(p,'white',[[s*.742,5.49,0,.239],[s*.96,4.62,-.112,.244],[s*1.17,3.371,-.19,.281]])
          for(let j=0;j<2;j++)p.drum('navy',s*(1.17-j*.029),3.411+j*.142,-.19,.29,.29,.048)
          for(let j=0;j<4;j++)p.ball(brass,s*(.555+j*.065),5.24-j*.53,.351,.049)
        }
        for(const s of sides)p.box(s<0?'navy':'red',-.469+s*.044,5.028,.393,.083,.237,.03)
        p.ball(brass,-.469,5.16,.413,.121,.121,.036)
      }
    }
  }
}
