import {around,sides,shade} from './shapes.js'
import {sweep,ink} from './crew/sculpt.js'

const granite=0x817987,cliff=0x9b8067
function town(p,c,r){
  p.drum(c,0,.2,0,r*.91,r,.4,.78,14)
  around(32,(x,z,i)=>{
    const h=.14+.26*Math.sin(i*4)**2
    const a=x*r*.81,b=z*r*.63
    p.box(i%2?'cream':'sand',a,.4+h/2,b,.151,h,.158)
    p.drum(i%3?'wine':'navy',a,.44+h,b,0,.137,.11,1,4)
    for(const s of sides)p.box('brown',a,.47,b+s*.08,.046,.09,.014)
  })
}
function stoneHand(p,c,s,x,y,z){
  p.ball(c,x,y,z,.54,.56,.52)
  for(let i=0;i<4;i++){
    const a=x+s*(i-1.5)*.24
    p.box(shade(c,1+i*.047),a,y+.09,z+.337,.237,.677,.424).rotation.x=.26
    p.box(c,a,y-.27,z+.373,.224,.279,.306)
  }
  p.box(shade(c,.86),x-s*.31,y-.126,z+.533,.65,.25,.259).rotation.z=s*.48
}

export function hachinosu(p){
  town(p,cliff,2.079)
  p.ball(cliff,0,1.942,0,1.273,1.257,1.13)
  p.box(cliff,0,1.13,.27,1.64,1.21,1.29)
  around(18,(x,z,i)=>{
    const h=.66+.43*Math.cos(i*3)**2
    p.drum(shade(cliff,.78+i%4*.09),x*1.23,.4+h/2,z*.8, .21,.38,h,1,5)
  })
  for(const s of sides){
    p.ball(ink,s*.48,2.04,1.01,.34,.32,.11)
    p.ball('gold',s*.46,2.04,1.11,.07)
    p.rod(cliff,[s*.15,2.2,1.13],[s*.92,2.5,.67],.13,.23,6)
    p.rod(cliff,[s*.74,2.74,.1],[s*1.63,3.27,.21],.2,0,6)
    const y=s===1?2.9:1.2
    p.rod(cliff,[s*.9,.7,0],[s*2.5,y,0],.44,.38,7)
    for(let i=0;i<4;i++)p.box(cliff,s*(1.1+i*.4),.7+(y-.7)*i/4,.2,.6,.4,.5).rotation.z=s*i*.2
    stoneHand(p,cliff,s,s*2.5,y,.1)
  }
  p.drum(ink,0,1.6,1.12,0,.16,.3,.4,3)
  for(let i=-3;i<=3;i++)p.box('sand',i*.21,1.18,.92,.19,.46,.3)
  p.rod(ink,[0,3.1,0],[0,3.9,0],.03)
  p.box(ink,.27,3.74,0,.54,.3,0.03)
}

export function stoneGiant(p){
  town(p,granite,1.9)
  p.drum(granite,0,1.4,0,1.4,.76,2,.6,9)
  p.ball(granite,0,3.09,0,.68,.81,.67)
  p.drum(ink,0,3.07,0,.69,.7,.25,.98,12)
  p.rod(granite,[0,3.7,0],[0,4.3,0],.29,0,6)
  for(const s of sides){
    p.ball('gold',s*.25,3.09,.65,.13,.04,.03)
    p.rod(granite,[s*.37,2.4,.1],[s*1.4,2.6,0],.5,.7,7)
    p.rod(granite,[s*1.38,2.5,0],[s*1.9,1.64,.2],.52,.34,6)
    p.rod(granite,[s*1.9,1.64,.2],[s*2.1,2.1,1],.39,.51,7)
    stoneHand(p,granite,s,s*2.1,2.16,1.2)
    for(let i=0;i<4;i++){
      const x=s*(.9+i*.25)
      p.rod(granite,[x,2.9,0],[x+s*.2,3.27+.5*Math.sin(i),0],.22,0,5)
      p.box(shade(granite,.8+.06*i),s*.42,1.01+i*.31,.6,.76,.29,.33)
    }
    sweep(p,granite,[[s*.3,2.93,.5,.08],[s*.85,3.16,.56,.11],[s*1.13,3.42,.5,0]])
  }
  p.box(granite,0,3.09,.67,.12,.4,.13)
}
