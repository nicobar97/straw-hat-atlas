import {form,sweep,shoe,ink} from './sculpt.js'
import {face} from './faces.js'
import {sides,pi} from '../shapes.js'

const skin=0xf1c8b3,hair=0xdc6899,cap=0x519370,white=0xf9f6ec,coat=0xa55231,wine=0x732143,gold=0xe6b442

function portrait(h){
  face(h,'Nami',skin,({pen,oval,fill})=>{
    for(const s of sides){
      fill(white,(u,t)=>[s*(.047+.201*u),.043+.048*u+.044*Math.sin(pi*u)*(2*t-1)],.014)
      oval(0x392745,s*.127,.069,.042,.051,.023)
      oval(white,s*.119,.086,.011,.014,.028)
      pen(ink,.011,[[s*.048,.059],[s*.14,.118],[s*.235,.119],[s*.28,.158]],.029)
      pen(0x8c4152,.013,[[s*.024,.093],[s*.119,.174],[s*.241,.229]])
    }
    oval(gold,.181,-.026,.018,.018,.031)
    fill(0x913951,(u,t)=>[(u-.5)*.323,-.316+.029*u+.085*Math.sin(pi*u)*t],.011)
    fill(white,(u,t)=>[(u-.5)*.268,-.294+.024*u+.043*Math.sin(pi*u)*t],.018)
    pen(0xac393e,.009,[[.046,-.074],[.064,-.161],[.12,-.192]])
  })
  h.ball(hair,0,.094,-.174,.434,.472,.327)
  for(const s of sides){
    for(let i=0;i<5;i++){
      const x=s*(.092+.082*i)
      sweep(h,hair,[[x*.874,.189,-.147,.119],[x*1.12,-.493,-.309,.109],[x*1.328,-.959,-.447,.127],[x*1.18,-1.654+.04*i,-.368,0]])
    }
    sweep(h,hair,[[s*.231,.442,.222,.082],[s*.344,.08,.226,.069],[s*.403,-.346,.21,.091],[s*.327,-.698,.261,.067],[s*.382,-1.106,.344,0]])
  }
  form(h,cap,[[.222,.474,.423],[.389,.506,.46],[.613,.438,.413,-.111,-.085],[.686,.33,.287,-.166,-.122],[.73,0,0,-.17,-.124]])
  for(const y of [.243,.321])form(h,white,[[y,.512,.466],[y+.044,.518,.476]])
  sweep(h,cap,[[-.399,.422,.023,.127],[-.512,.166,.024,.096],[-.571,-.116,.061,.084],[-.742,-.279,.131,0]])
}

export function seatedBonney(p,parts){
  const upper=parts(p.group('Upper body'))
  upper.parent.userData.hip=.331
  const legs=parts(p.group('Legs'))
  legs.ball(wine,0,.371,0,.559,.371,.416)
  upper.ball(coat,0,1.093,-.206,.634,.857,.234)
  form(upper,white,[[.441,.507,.342],[.869,.406,.314],[1.376,.484,.351],[1.797,.546,.349],[1.991,.217,.156]])
  upper.drum(skin,0,2.033,0,.168,.184,.314)
  for(const s of sides){
    const x=s*.651+.241,y=1.462+s*.185,z=1.012-s*.19
    sweep(legs,wine,[[s*.239,.413,.041,.262],[s*.387+.102,.719,.482,.268],[x,y,z,.237],[x+.046,y-.102,z+.143,.214],[x+.101,.884,z+.342,.168]])
    for(let i=0;i<3;i++){
      const a=i*.921-.89
      const g=legs.group('Rosette',x+.222*Math.sin(a),y-.139+.096*i,z+.157+.179*Math.cos(a))
      g.rotation.y=a
      const q=parts(g)
      q.ball(gold,0,0,0,.107,.107,.049)
      q.ring(0xb07c29,0,0,.022,.069,.009)
      for(let j=0;j<10;j++)q.ball(gold,.118*Math.sin(j*pi/5),.118*Math.cos(j*pi/5),0,.037,.036,.022)
    }
    shoe(legs,parts,x+.148,z+.602,s,ink,'heel',1.148)
    sweep(legs,ink,[[x+.148,.199,z+.591,.132],[x+.125,.564,z+.473,.145],[x+.102,.924,z+.317,.191]])
    form(legs,white,[[.797,.231,.221,x+.118,z+.384],[.966,.191,.193,x+.096,z+.309]],{folds:11,ripple:.124})
    sweep(upper,coat,[[s*.518,.312,-.163,.226],[s*.541,1.234,-.201,.209],[s*.477,1.756,-.073,.226]])
    upper.line(0x523633,.039,[s*.352,1.877,.215],[s*.373,1.501,.264],[s*.308,.938,.216],[s*.426,.497,.221])
  }
  sweep(upper,coat,[[-.485,1.678,.019,.202],[-.731,1.041,.114,.231],[-.901,.202,.433,.218],[-.941,.147,.469,.128]])
  upper.ball(skin,-.942,.157,.462,.119,.122,.105)
  upper.ball(skin,-.966,.087,.502,.221,.087,.139)
  for(let i=0;i<4;i++)upper.ball(skin,-1.088+.076*i,.059,.632,.039,.045,.112)
  sweep(upper,coat,[[.476,1.711,.047,.208],[.986,2.12,-.136,.186],[1.134,2.45,-.293,.179],[.531,2.569,-.399,.153]])
  upper.ball(skin,.346,2.563,-.301,.193,.131,.126)
  const h=upper.group('Head',0,2.436,.032)
  h.rotation.y=.21
  h.scale.setScalar(.767)
  portrait(parts(h))
}
