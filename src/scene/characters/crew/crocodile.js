import {form,sweep,stance,shoe,trousers,ink,brass,mix,joint} from './sculpt.js'
import {face} from './faces.js'
import {sides,pi} from '../shapes.js'

const skin=0xc59880,coat=0x232327,fur=0xefdfb9,gold=0xf7c545
function portrait(q,smoking){
  face(q,'Zoro',skin,({pen,oval,fill,mouth})=>{
    for(const s of sides){
      const eye=(u,t)=>[s*(.057+.212*u),.009+.027*u+.032*t*Math.sin(pi*u)]
      fill('white',(u,t)=>eye(u,2*t-1),.01)
      oval(ink,s*.163,.021,.017,.026,.014)
      pen(ink,.009,[0,.3,.7,1].map(u=>eye(u,1)),.017)
      pen(ink,.014,[[s*.064,.077],[s*.153,.116],[s*.314,.132]])
      pen(0x71463c,.005,[[s*.103,-.026],[s*.237,-.006],[s*.291,.011]])
    }
    const scar=x=>[x,-.107+.168*x*x]
    pen(0x4b2824,.009,Array.from({length:19},(_,i)=>scar((i-9)*.038)),.011)
    for(let i=-6;i<=6;i++){
      const [x,y]=scar(i*.051)
      pen(ink,.005,[[x-.008,y-.022],[x+.007,y+.023]],.018)
    }
    const lip=(u,t)=>[u*.196,mouth+.034-.025*u*u+t*(1-u*u)]
    fill(ink,(u,t)=>lip(u*2-1,t*.089-.039),.01)
    fill('white',(u,t)=>lip(u*1.93-.965,t*.065-.027),.016)
    pen(0x845447,.004,[-.85,0,.85].map(u=>lip(u,.006)),.021)
  })
  q.ball(ink,0,.279,-.148,.433,.369,.412)
  for(const s of sides){
    q.ball(skin,s*.392,-.084,0,.072,.118,.074)
    q.ball(ink,s*.361,.162,-.069,.088,.248,.169)
    for(let i=0;i<5;i++){
      const x=s*(i+.48)*.075
      sweep(q,ink,[[x,.432-.791*x*x,.293-x*x,.054],[x,.536-.881*x*x,-.026,.092],[x*.944,.179,-.382,.098],[x*.854,-.251,-.406,.105],[x*1.359,-.411-.136*Math.sin(i),-.469,0]])
    }
  }
  q.ring(brass,-.416,-.227,.041,.067,.013)
  if(smoking){
    q.rod(0x644233,[-.131,-.268,.381],[-.799,-.247,.772],.046,.061)
    q.rod(0x968982,[-.799,-.247,.772],[-.848,-.245,.798],.062)
  }
}

export function crocodile(parent,parts,look){
  const prison=look?.id==='prison',desert=look?.id==='alabasta'
  const [legs,p]=stance(parent,parts,3.8,.967,1.103)
  const stripe=i=>i%2?ink:'white',shirt=desert?0xeca742:0x372f33
  if(prison){
    for(const s of sides){
      shoe(legs,parts,s*.511,0,s,ink)
      const row=t=>[s*(.511-.293*t),.236+t*3.59,0,.203+.071*t]
      for(let i=0;i<12;i++)sweep(legs,stripe(i),[row(i/12),row((i+1)/12)])
    }
  }else trousers(legs,parts,desert?0x513a32:0x625e55,{spread:.511})
  p.ball(prison?ink:desert?0x513a32:0x625e55,0,3.679,0,.412,.227,.259)
  const row=i=>[3.781+i*.262,.509+.243*Math.sin(i*.296)**2,.342+.042*Math.sin(i*.295)]
  for(let i=0;i<7;i++)form(p,prison?stripe(i):shirt,[row(i),row(i+1)])
  p.drum(skin,0,5.731,0,.181,.212,.517)
  if(!prison){
    form(p,coat,[[.349,1.521,.744,0,-.441,1.28],[3.768,1.214,.671,0,-.291,1.239],[5.396,.987,.512,0,-.026,.927],[5.718,.502,.394,0,0,.601]],{folds:11,ripple:.033})
    for(const s of sides){
      sweep(p,coat,[[s*.792,5.461,-.073,.251],[s*1.121,4.637,-.331,.261],[s*1.443,3.117,-.344,.253]])
      p.drum(0x47474a,s*1.443,3.117,-.344,.268,.268,.082)
    }
    for(let i=0;i<=34;i++){
      const a=.718+i*(2*pi-1.436)/34,x=.936*Math.sin(a),z=.502*Math.cos(a),y=5.644-.671*Math.max(0,Math.cos(a))**2
      p.ball(fur,x,y,z,.192,.204,.149)
      sweep(p,fur,[[x,y,z,.159],[x*1.074,y-.134,z*1.112,.14],[x*1.17,y-.347-.173*Math.sin(i*3),z*1.239,0]])
    }
    for(let i=0;i<5;i++)p.ball(brass,0,3.989+i*.198,.353+i*.009,.031)
    const tie=desert?0x7d5233:0x9ebd61
    for(const s of sides){
      sweep(p,coat,[[s*.569,5.417,-.042,.202],[s*.419,5.614,.092,.173],[s*.341,5.726,.029,.109]])
      if(desert&&s===1)for(let j=0;j<5;j++){
        const y=4.023+j*.199
        p.line(0x874732,.012,[s*.447,y,.286],[s*.236,y+.14,.37],[0,y+.281,.394])
        p.line(0x874732,.012,[-s*.447,y,.286],[-s*.236,y+.14,.37],[0,y+.281,.394])
      }
    }
    p.drum(tie,0,5.545,0,.391,.369,.254)
    for(let i=-2;i<=2;i++)sweep(p,tie,[[i*.084,5.61,.337,.067],[i*.103,5.272,.406,.078],[i*.028,4.933+.044*Math.abs(i),.425,.016]])
    p.drum(ink,0,3.832,0,.541,.537,.168,.732)
    p.box('silver',0,3.822,.411,.254,.166,.043)
    p.box(ink,0,3.823,.437,.166,.092,.019)
  }
  for(const s of sides){
    const arm=joint(p,parts,'Shoulder',s*.617,5.369,0)
    const start=[s*.611,5.371,0],elbow=s<0&&!prison?[-1.171,4.784,.458]:[s*.961,4.592,.107]
    const end=s<0&&!prison?[-.521,5.887,.611]:[s*.826,3.751,.381]
    for(const [a,b] of [[start,elbow],[elbow,end]]){
      for(let i=0;i<3;i++)arm.rod(prison?stripe(i+(a===start?0:3)):desert?'orange':shirt,mix(a,b,i/3),mix(a,b,(i+1)/3),.212-i*.022,.192-i*.022)
    }
    arm.ball(prison?'white':desert?'orange':shirt,...elbow,.202)
    const hand=parts(arm.group('Hand',...end))
    if(s<0){
      hand.ball(skin,0,0,0,.142,.135,.099)
      if(!prison)for(let i=0;i<4;i++){
        const x=-.09+i*.052,z=.103-i*.031
        hand.line(skin,.028,[x,.077,.016],[x,.073,z+.059],[x,.008,z+.087],[x,-.039,z+.067])
      }
      else for(let j=0;j<4;j++)hand.rod(skin,[-.089+j*.053,.081,.017],[-.064+j*.053,.037,.139],.032)
      hand.ball(skin,.109,-.041,.083,.061,.092,.061)
    }else{
      hand.drum(gold,0,-.017,0,.241,.287,.482)
      for(const y of [-.199,.015,.176])hand.drum(ink,0,y,0,.281-y*.102,.277-y*.102,.049)
      sweep(hand,gold,[[0,-.187,0,.114],[.067,-.447,.134,.093],[.186,-.756,.237,.081],[.008,-.941,.284,.064],[-.171,-.769,.287,0]])
    }
  }
  const h=p.group('Head',0,6.167,.052)
  h.scale.set(1.038,1.158,1.092)
  portrait(parts(h),!prison)
}
