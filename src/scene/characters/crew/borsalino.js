import {form,sweep,surface,sample,stance,shoe,joint,ink} from './sculpt.js'
import {emperorPortrait} from './emperors.js'
import {sides,pi,shade} from '../shapes.js'

const mustard=0xb57b1e,lemon=0xffe682,white=0xf5f2ee,green=0x24493e,skin=0xc99069

function striped(p,rows,n){
  const sections=rows.map(([y,w,d,x=0,gap=0])=>[y,w,d,x,gap])
  const point=(u,t)=>{
    const [y,w,d,x=0,gap=0]=sample(sections,t),a=gap+(2*pi-2*gap)*u
    return [x+w*Math.sin(a),y,d*Math.cos(a)]
  }
  for(let i=0;i<n;i++){
    const bands=[[0,.15,lemon],[.15,.202,mustard],[.202,.27,lemon],[.27,1,mustard]]
    for(const [a,b,color] of bands)surface(p,color,3,(rows.length-1)*5,(u,t)=>point((i+a+u*(b-a))/n,t),true)
  }
}

export function admiralBorsalino(parent,d){
  const [legs,p]=stance(parent,d.parts,3.8,1.141,1)
  for(const s of sides){
    const leg=s<0?legs:joint(legs,d.parts,'Kicking hip',.232,3.79,0)
    const x=s*.671
    shoe(leg,d.parts,x,0,s,white,'shoe',1.398)
    striped(leg,[[.269,.261,.257,x],[.383,.276,.261,x],[.531,.24,.254,x],[1.952,.187,.209,s*.506],[3.377,.276,.296,s*.312],[3.881,.269,.291,s*.225]],9)
    leg.line(mustard,.012,[x-.189,.382,.181],[x,.329,.261],[x+.209,.437,.146])
  }
  form(p,green,[[4.669,.349,.32],[5.263,.552,.395],[5.581,.398,.289],[5.697,.247,.213]])
  p.drum(skin,0,5.723,0,.219,.263,.408)
  p.ball('purple',0,5.476,.361,.079,.087,.054)
  sweep(p,'purple',[[0,5.486,.37,.036],[0,5.066,.429,.106,.028],[0,4.809,.397,.012,.014]])
  striped(p,[[3.616,.529,.438],[3.901,.59,.403],[4.237,.517,.362],[4.778,.612,.423,0,.022],[5.318,.741,.429,0,.431],[5.598,.388,.312,0,.699]],17)
  for(const s of sides){
    p.line(lemon,.044,[s*.287,5.571,.25],[s*.371,5.307,.393],[s*.273,5.297,.433],[s*.395,5.169,.351],[-s*.052,4.714,.432])
    for(const y of [3.986,4.679])p.ball(0x653a1b,s*.258,y,.367,.043)
    const arm=joint(p,d.parts,'Shoulder',s*.626,5.354,0)
    const elbow=[s*1.193,4.287,.014],wrist=[s*.596,3.86,.309]
    sweep(arm,mustard,[[s*.589,5.373,0,.191],[...elbow,.151],[...wrist,.126]])
    for(let i=-1;i<=1;i++)arm.line(lemon,.017,[s*.645+i*.052,5.352,.166],[s*1.181+i*.049,4.277,.154],[s*.601+i*.031,3.86,.439])
    arm.rod(green,wrist,[s*.552,3.809,.309],.129,.118)
    arm.ball(skin,s*.527,3.793,.307,.077,.089,.092)
    p.line(mustard,.029,[s*.612,3.943,.304],[s*.431,3.663,.364])
  }
  form(p,white,[[.493,1.547,.867,0,-.247,1.053],[1.24,1.528,.883,0,-.221,1.061],[3.975,1.373,.714,0,-.09,.901],[5.279,.994,.533,0,0,.72],[5.62,.676,.389,0,0,.621],[5.918,.539,.36,0,0,.706]],{folds:11,ripple:.017})
  for(const s of sides){
    sweep(p,white,[[s*.793,5.413,.087,.206],[s*1.042,4.987,.046,.197],[s*1.38,4.321,.013,.182],[s*1.537,3.299,.094,.184]])
    p.drum(lemon,s*1.532,3.311,.092,.216,.224,.299)
    p.ball(lemon,s*.878,5.459,.08,.314,.117,.331)
    for(let i=0;i<18;i++){
      const a=i*pi/9,x=s*.876+.278*Math.sin(a),z=.081+.293*Math.cos(a)
      p.rod(lemon,[x,5.444,z],[x+s*.094,5.154,z],.05,.048)
    }
  }
  for(const s of sides){
    for(let i=0;i<5;i++){
      const y=1.162+i*.709
      const t=(y-1.24)/(3.975-1.24),a=1.061-.16*t
      p.ball('gold',s*(1.528-.155*t)*Math.sin(a),y,-.221+.131*t+(.883-.169*t)*Math.cos(a),.045)
    }
  }
  const h=p.group('Head',0,6.071,.041),q=d.parts(h)
  h.scale.set(.369,.416,.396)
  h.rotation.z=-.064
  emperorPortrait(q,{...d,skin,hair:ink,marks({pen}){
    for(let i=0;i<4;i++)pen(shade(skin,.56),.005,[[-.19,.143+i*.043],[0,.124+i*.043],[.19,.143+i*.043]])
    for(const s of sides)for(let i=0;i<14;i++){
      const x=.023+i*.019,y=-.439+x*x*1.6
      pen(ink,.004,[[s*x,y],[s*(x+.009),y+.033]])
    }
  }})
  q.ball(ink,0,.759,.044,.447,.225,.412)
  q.ball(ink,0,.337,-.203,.701,.588,.583)
  for(let i=0;i<24;i++){
    const a=pi*i/12
    q.ball(ink,.586*Math.cos(a),.517+.146*Math.sin(a),.498*Math.sin(a),.138)
    q.ball(ink,.376*Math.cos(a),.754,.344*Math.sin(a),.141)
  }
  for(const s of sides){
    q.ring(0xb17e4b,s*.269,-.051,.746,.196,.016).scale.y=.771
    q.ball(0xb76031,s*.269,-.051,.744,.191,.144,.034)
    q.line(0x855640,.013,[s*.447,-.04,.746],[s*.639,.016,.099])
    for(let i=0;i<5;i++)q.ball(ink,s*.611,.441-i*.122,.043,.144-i*.012)
  }
  q.rod(0x91552e,[-.082,-.034,.746],[.082,-.034,.746],.019)
}
