import {form,sweep,surface,ink} from './sculpt.js'
import {face} from './faces.js'
import {sides,shade,pi} from '../shapes.js'

const red=0xb21b28,blue=0x485998,aqua=0x54aae4,gold=0xd49b42,skin=0xe3aa8b
function stripedHat(p){
  const edge=(x,t)=>{
    const y=.287-.308*x*x
    return [x*1.534,y+(.946*Math.exp(-6*x*x)+.254)*t,.629-.492*x*x-.147*t]
  }
  p.ball(red,0,.604,-.064,.697,.732,.529)
  for(const s of sides)sweep(p,red,[[s*.127,.659,.025,.366],[s*.683,.377,.081,.215],[s*1.456,.117,.091,.114]])
  for(let i=0;i<19;i++)surface(p,i%2?'white':red,4,9,(u,t)=>edge((i+u)*2/19-1,t),true)
  for(const t of [0,1])p.line(gold,.039,...Array.from({length:41},(_,i)=>edge(i/20-1,t)))
  for(const s of sides){
    p.rod('white',[-.372,.881+s*.223,.631],[.372,.881-s*.223,.631],.032)
    for(const j of sides)p.ball('white',s*.373,.881+j*.226,.63,.054)
  }
  p.ball('white',0,.907,.653,.253,.251,.049)
  p.box('white',0,.681,.651,.296,.169,.041)
  for(const s of sides)p.ball(ink,s*.096,.922,.698,.066,.074,.019)
  p.ball(red,0,.829,.722,.063)
  for(let i=-1;i<=1;i++)p.box(ink,i*.071,.66,.681,.009,.116,.017)
}

export function emperorBuggy(p,{parts}){
  form(p,red,[[.171,2.104,1.019],[1.281,2.267,1.104],[2.671,2.237,1.135],[3.859,2.501,1.195],[4.685,2.972,1.138],[5.511,1.218,.734],[5.89,.478,.456]],{folds:18,ripple:.034,segments:96,distort:([x,y,z],a,t)=>[x,y+.412*(1-t)**4*Math.cos(a)**2+.118*z*Math.cos(t*10),z]})
  for(const s of sides){
    p.drum(ink,s*1.725,.256,0,.112,.129,.428)
    p.ball(0x63282a,s*1.725,.121,.133,.216,.121,.34)
    p.box(gold,s*1.725,.204,.328,.229,.116,.06)
    sweep(p,red,[[s*1.168,4.664,0,.953],[s*2.345,4.583,0,.621],[s*3.13,5.324,0,.129],[s*3.323,5.467,0,.057]])
    const hand=parts(p.group('Hand',s*3.339,5.495,0))
    hand.ball('white',0,0,0,.107,.099,.063)
    for(let i=0;i<5;i++){
      const a=i*.557
      hand.rod('white',[0,0,0],[s*.202*Math.cos(a),.221*Math.sin(a),.041],.022,.014)
    }
    for(let i=0;i<11;i++){
      const t=i/10,x=s*(.587-.382*t),y=5.822-2.116*t,z=.583+.677*Math.sin(t*1.541)
      sweep(p,i%2?blue:shade(blue,.89),[[x*.584,y,z,.134],[x,y+.072,z+.027,.177-.115*t],[x*(2.03-.84*t),y+.288,z-.068,0]])
    }
    sweep(p,aqua,[[s*.298,6.374,.483,.149],[s*.879,6.344,.357,.134],[s*1.52,6.123,.186,.214]])
    for(let i=0;i<17;i++){
      const x=s*(1.492+.136*Math.sin(i*.283)),y=6.063-i*.189,z=.168+1.251*Math.min(i/10,1)
      for(let j=0;j<4;j++){
        const a=i*2.39+j*pi/2
        p.ball(j%3?aqua:shade(aqua,.847),x+.169*Math.cos(a),y+.108*Math.sin(a),z+.146*Math.sin(a),.234+.036*Math.cos(i*j))
      }
    }
  }
  form(p,0xf5aac0,[[4.867,.274,.184,0,1.127],[5.259,.199,.128,0,.948],[5.586,.32,.201,0,.737]],{folds:9,ripple:.094})
  p.drum(skin,0,5.735,.631,.243,.277,.449)
  const h=parts(p.group('Head',0,6.097,.603))
  h.parent.scale.setScalar(.873)
  face(h,'Zoro',skin,({pen,oval,fill})=>{
    for(const s of sides){
      oval(blue,s*.201,.029,.127,.106,.007)
      oval('white',s*.188,.022,.092,.057,.013)
      oval(ink,s*.177,.019,.023,.042,.016)
      pen(ink,.011,[[s*.064,.051],[s*.187,.098],[s*.317,.076]])
      for(let j=0;j<5;j++)pen(ink,.004,[[s*(.071+j*.037),-.398],[s*(.089+j*.037),-.365]])
    }
    const tooth=(u,t)=>{
      const x=2*u-1
      return [.308*x,-.228+.092*x*x+.102*t*(1-.58*x*x)]
    }
    fill(0x912733,(u,t)=>tooth(u,2*t-1),.012)
    fill('white',(u,t)=>tooth(.027+.946*u,1.47*t-.739),.016)
    pen(ink,.007,[0,.25,.5,.75,1].map(u=>tooth(u,0)),.023)
    for(let i=1;i<8;i++)pen(ink,.005,[tooth(i/8,-.729),tooth(i/8,.73)],.021)
  })
  for(const s of sides){
    h.ball(aqua,s*.398,.086,0,.094,.181,.137)
    h.ball(skin,s*.392,-.072,.081,.048,.095,.044)
  }
  h.ball('red',0,-.093,.486,.109)
  stripedHat(h)
}
