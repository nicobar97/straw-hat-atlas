import {form,sweep,fist,joint,stance,ink,brass,mix} from './sculpt.js'
import {sides} from '../shapes.js'

const skin=0xe1aaa9,lip=0xc37d8a,sucker=0x9b4953,cream=0xf5c775,wine=0x763232
export function hatchan(parent,{parts,look}){
  const pirate=look?.id==='arlong'
  const stripe=i=>i%2?wine:cream
  const [legs,p]=stance(parent,parts,3.8,.85,1)
  for(const s of sides){
    const x=s*1.011
    legs.ball(ink,x,.086,.14,.394,.086,.542)
    legs.ball(skin,x,.22,.141,.373,.173,.516)
    legs.line(ink,.04,[x-.33,.193,.292],[x,.386,.212],[x+.33,.193,.292])
    sweep(legs,skin,[[x,.195,0,.194],[x,.747,0,.136],[s*.715,2.117,0,.194],[s*.49,3.1,0,.273]])
    legs.drum('white',x,.567,0,.194,.287,.263)
    legs.ring(brass,x,.711,0,.168,.044,true)
    const row=t=>[s*(.811-.451*t),1.85+2.01*t,0,.265+.116*t]
    for(let i=0;i<8;i++)sweep(legs,pirate?0x4b6884:stripe(i),[row(i/8),row((i+1)/8)])
  }
  p.ball(pirate?0x4b6884:wine,0,3.71,0,.698,.386,.411)
  const row=i=>[3.74+.189*i,.692+.55*Math.sin(i*.18),.45+.118*Math.sin(i*.24)]
  for(let i=0;i<10;i++)form(p,stripe(i),[row(i),row(i+1)])
  p.ball(wine,0,5.51,0,1.116,.294,.49)
  p.ring(0xe88739,0,5.61,0,.536,.174,true)
  for(const s of sides)for(let rank=0;rank<3;rank++){
    const start=[s*(1.053-rank*.122),5.316-rank*.59,0]
    const elbow=[s*(1.59-rank*.12),4.835-rank*.596,.339]
    const hand=pirate?[s*(1.869-rank*.157),5.766-rank*1.19,.652]:
      rank===0&&s<0?[-1.633,6.11,.534]:[s*(.251+rank*.166),5.156-rank*.583,.916]
    const arm=joint(p,parts,'Shoulder',...start)
    sweep(arm,skin,[[...start,.32],[...elbow,.261],[...mix(elbow,hand,.49),.269],[...hand,.156]])
    for(const t of [.18,.51,.79]){
      const [x,y,z]=mix(elbow,hand,t)
      arm.ball(skin,x,y,z+.214,.147,.147,.091)
      arm.ball(sucker,x,y,z+.289,.079,.079,.026)
    }
    const grip=fist(arm,parts,hand,skin,1.32,s*.29)
    if(rank)grip.name='Octopus hand'
    if(pirate){
      const blade=parts(grip)
      const sword=blade.group('Cutlass')
      const q=parts(sword)
      sword.rotation.z=-s*(.17+.987*rank)
      q.rod(ink,[0,-.294,0],[0,.269,0],.047)
      q.drum(brass,0,.267,0,.139,.139,.055)
      sweep(q,'silver',[[0,.289,0,.069,.023],[0,1.532,0,.074,.023],[s*.134,1.913,0,0]])
    }
  }
  const h=parts(p.group('Head',0,5.989,.296))
  h.ball(skin,0,0,0,.397,.618,.381)
  for(let j=-3;j<=3;j++){
    const a=j*.352
    sweep(h,'silver',[[0,.314,-.073,.152],[.524*Math.sin(a),.28+.491*Math.cos(a),-.103,.126],[1.235*Math.sin(a),.187+1.079*Math.cos(a),-.139,0]])
  }
  for(const s of sides){
    h.ball(skin,s*.392,-.051,0,.114,.178,.073)
    h.ball(ink,s*.137,.017,.361,.112,.129,.054)
    h.ball('white',s*.137,.017,.372,.099,.115,.056)
    h.ball(ink,s*.137,.019,.427,.026)
    h.line(ink,.016,[s*.049,.145,.372],[s*.186,.187,.33],[s*.264,.162,.277])
    for(let i=0;i<3;i++)h.line(wine,.012,[0,.352,.319],[s*.113,.296+.056*i,.319],[s*.179,.245+.091*i,.271])
  }
  h.ball(wine,0,.367,.308,.085,.124,.048)
  sweep(h,skin,[[0,-.112,.153,.227],[0,-.29,.408,.199],[0,-.514,.593,.392,.18]])
  h.ball(lip,0,-.547,.62,.404,.127,.21)
  h.line(wine,.014,[-.356,-.562,.706],[0,-.534,.829],[.356,-.562,.706])
}
