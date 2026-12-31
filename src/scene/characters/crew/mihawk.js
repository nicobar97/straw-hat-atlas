import {form,sweep,fist,joint,stance,shoe,ink,brass,mix} from './sculpt.js'
import {face} from './faces.js'
import {sides,pi} from '../shapes.js'
import {chest} from './east-blue.js'

const skin=0xeeb693,burgundy=0x65132c,boot=0x302525
function portrait(q,farm){
  face(q,'Zoro',skin,({pen,oval,fill,mouth})=>{
    for(const s of sides){
      const eyelid=(u,v)=>[s*(.056+.231*u),-.053+.068*u+.043*Math.sin(pi*u)*v]
      fill('white',(u,t)=>eyelid(u,t*2-1),.01)
      for(const [color,r] of [[ink,.047],[0xffce48,.041],[ink,.028],[0xffcf4e,.022],[ink,.013]])oval(color,s*.162,-.022,r,r,.021-.174*r)
      pen(ink,.011,[0,.25,.5,.75,1].map(u=>eyelid(u,1)),.027)
      pen(ink,.016,[[s*.051,.023],[s*.153,.062],[s*.266,.141],[s*.342,.137]])
      pen(ink,.019,[[0,mouth+.051],[s*.113,mouth+.027],[s*.174,mouth-.021]])
      pen(ink,.033,[[0,-.469],[s*.139,-.421],[s*.236,-.343],[s*.313,-.239]])
      for(let j=0;j<4;j++)sweep(q,ink,[[s*.31,.264-j*.061,0,.093],[s*.414,.403-j*.093,-.126,.074],[s*.474,.444-j*.106,-.189,0]])
    }
    pen(ink,.009,[[-.128,mouth-.011],[0,mouth],[.128,mouth-.016]])
  })
  q.rod(ink,[0,-.417,.277],[0,-.678,.309],.061,0)
  q.ball(ink,0,.208,-.139,.44,.397,.391)
  const hat=farm?0xe4b660:ink
  form(q,hat,[[.287,.647,.603],[.318,.554,.508],[.693,.472,.453],[.754,.354,.342],[.766,0,0]])
  const brim=[[.273,.431,.408],[.282,1.224,1.037],[.317,1.229,1.041],[.329,.431,.408]]
  form(q,hat,brim,{distort:([x,y,z])=>[x,y-.142*x*x+.063*x,z]})
  q.drum(farm?0x923625:burgundy,0,.411,0,.546,.566,.122,.94)
  if(!farm)for(let i=0;i<12;i++){
    const t=i/11
    sweep(q,'cream',[[.348,.443,-.039,.042],[.454+.224*t,.717+.098*t,-.127,.074],[.517+.496*t,1.273-.456*t,-.251,0]])
  }
}

function yoru(p,parts){
  const blade=p.group('Yoru',0,5.432,-.696)
  blade.rotation.set(.154,0,2.956)
  for(const [x,y,z] of [[0,5.432,-.696],[-.486,3.019,-1.085]]){
    p.rod(boot,[x,y,z],[x*.74,y,-.248],.089)
  }
  const q=parts(blade)
  sweep(q,ink,[[0,0,0,.242,.062],[0,2.52,0,.207,.061],[.162,4.197,0,.147,.053],[.476,4.824,0,0]])
  q.line('silver',.018,[.228,.067,0],[.212,2.51,0],[.305,4.192,0],[.473,4.811,0])
  q.box(brass,0,0,0,3.124,.186,.169)
  q.rod('cream',[0,-1.354,0],[0,0,0],.089)
  for(let i=0;i<7;i++)q.ring(boot,0,-.269-i*.138,0,.09,.015,true)
  q.ball(brass,0,-1.351,0,.128)
  for(let j=-5;j<=5;j++){
    const x=j*.289
    q.box(0x935426,x,0,0,.126,.126,.189).rotation.z=.785
    for(const s of sides)q.ball(j%2?0x288e93:0x9d1835,x,0,s*.106,.051)
  }
}
export function mihawk(parent,parts,farm){
  const [legs,p]=stance(parent,parts,3.78,1,1.051)
  for(const s of sides){
    const x=s*.682
    shoe(legs,parts,x,0,s,boot,'shoe',1.193)
    sweep(legs,boot,[[x,.199,0,.177],[x,.763,0,.192],[x*.944,1.418,0,.256]])
    for(const y of [.467,1.199]){
      legs.drum(0x5a402a,x,y,0,.251,.248,.123)
      legs.box(brass,x,y,.245,.144,.139,.032)
      legs.box(boot,x,y,.267,.096,.083,.012)
    }
    sweep(legs,farm?'navy':0xc4bdcc,[[x,1.27,0,.215],[x,1.453,0,.333],[s*.569,1.899,.041,.262],[s*.437,2.768,.028,.29],[s*.243,3.541,0,.306],[s*.185,3.815,0,.24]])
  }
  chest(p,skin,.628)
  p.ball(farm?'navy':0xc4bdcc,0,3.655,0,.474,.235,.293)
  p.drum(boot,0,3.811,0,.508,.524,.203,.717)
  p.box(brass,0,3.809,.371,.262,.169,.054)
  p.box(boot,0,3.809,.406,.167,.089,.027)
  if(farm){
    form(p,'white',[[3.914,.514,.347],[4.54,.449,.321],[5.344,.678,.376],[5.623,.341,.289]])
    p.drum('wine',0,5.646,0,.368,.419,.247)
    sweep(p,'wine',[[.154,5.65,.367,.101],[.204,5.252,.391,.113],[.17,4.876,.362,0]])
  }else{
    form(p,ink,[[.29,1.672,.838,0,-.286,1.199],[3.77,.619,.457,0,-.048,.983],[4.462,.452,.303,0,0,.872],[5.371,.668,.389,0,0,.692],[5.635,.407,.295,0,0,.589],[5.946,.76,.411,0,-.131,.778]],{folds:12,ripple:.039})
    p.line(brass,.018,[-.264,5.576,.164],[0,5.097,.369],[.264,5.576,.164])
    p.box(brass,0,4.969,.387,.063,.361,.037)
    p.box(brass,0,5.023,.387,.243,.059,.046)
    yoru(p,parts)
  }
  for(const s of sides){
    const arm=joint(p,parts,'Shoulder',s*.562,5.378,0)
    const elbow=[s*.879,4.539,.106],hand=[s*.981,3.482,.245]
    sweep(arm,farm?'white':burgundy,[[s*.514,5.391,0,.208],[s*.746,5.239,0,.231],[...elbow,.149],[...mix(elbow,hand,.436),.183],[...mix(elbow,hand,.896),.132],[...hand,.091]])
    if(!farm)for(let j=0;j<6;j++){
      const t=j/5
      const x=s*(.748+.217*t),y=5.241-1.511*t,z=.209+.122*t
      arm.ring(0x9c3855,x,y,z,.089,.014)
      for(let i=0;i<5;i++)arm.ball(0x9c3855,x+.046*Math.sin(i*1.257),y+.046*Math.cos(i*1.257),z,.024)
    }
    fist(arm,parts,hand,skin,1.075,s*.128)
  }
  const h=p.group('Head',0,6.105,.043)
  h.rotation.y=.176
  portrait(parts(h),farm)
}
