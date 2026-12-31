import {around,pi,shade,sides} from '../shapes.js'
import {wings} from '../beasts.js'
import {face} from './faces.js'
import {form,ink,joint,limb,mix,shoe,stance,strip,surface,sweep,fist} from './sculpt.js'

export const officers={Hototogisu:hototogisu,McKinley:mcKinley,Hakugan:hakugan}

function slacks(p,parts,c,hip,spread,r){
  for(const s of sides){
    const x=spread*s
    sweep(p,c,[[x,.12,0,.03],[x,.16,0,r*.91],[.95*x,.45,0,r*.79],
      [.86*x,hip*.53,.04,r*.78],[s*r*1.14,hip*.78,0,r],[s*r*.96,hip+.05,0,r]],20)
    shoe(p,parts,x,0,s,ink,'shoe',r*1.23/.175)
  }
}

function sleeve(p,parts,s,cloth,skin,start,elbow,hand,r,cuff=cloth){
  const a=joint(p,parts,'Shoulder',...start)
  a.ball(cloth,...start,r)
  sweep(a,cloth,[[...start,r],[...mix(start,elbow,.37),r*1.04],[...elbow,r*.82],
    [...mix(elbow,hand,.44),r*.88],[...mix(elbow,hand,.85),r*.7],[...hand,r*.48]],18)
  a.rod(cuff,mix(elbow,hand,.72),mix(elbow,hand,.87),r*.8,r*.77)
  const grip=fist(a,parts,hand,skin,r*5.45)
  if(s===1)grip.rotation.y=-.57
  return a
}

// A short rigid collar and two rows of fringe sit above the draped coat.
function coat(p,c,y,w,trim='gold'){
  form(p,c,[[.27,w*1.66,.47,0,-.52,1.14],[.42,w*1.65,.46,0,-.5,1.14],
    [1.73,w*1.35,.43,0,-.33,1.19],[y-.14,w*1.07,.33,0,-.08,1.04],
    [y,w*.8,.26,0,0,.81],[y+.1,.344,.298,0,-.045,.91],[y+.32,.53,.42,0,-.108,1.09]],{folds:12,ripple:.033})
  for(const s of sides){
    const x=s*w*.85
    p.drum(trim,x,y+.027,0,.153,.174,.059)
    p.drum('navy',x,y+.067,0,.123,.155,.029)
    around(12,(u,v)=>p.rod(trim,[x+.152*u,y+.015,.152*v],[x+.196*u,y-.151,.181*v],.018,.023))
  }
}

function hototogisu(base,parts){
  const hip=1.84,[legs,p]=stance(base,parts,hip,1,1)
  const cloth=0xf48b39,hair=0xffe379,skin=0xffc7a0
  slacks(legs,parts,0x353048,hip,.235,.127)
  coat(p,'white',2.93,.577,0xf6d977)
  p.drum(skin,0,2.994,0,.097,.124,.345)
  const shirt=[[1.71,.318,.24],[1.84,.341,.25],[2.12,.241,.205],[2.35,.229,.19],
    [2.62,.324,.296],[2.79,.335,.245],[2.89,.297,.178],[2.992,.121,.113]]
  form(p,cloth,shirt)
  for(const [i,[y,w,d]] of shirt.slice(1,-1).entries())around(13,(x,z,j)=>{
    if(z>.9&&y>2.65)return
    const a=2*pi*(j+i%2*.5)/13
    p.ball(0xffdfd8,w*Math.sin(a),y,d*Math.cos(a),.029,.041,.013).rotation.y=a
  })
  for(const s of sides){
    sleeve(p,parts,s,cloth,skin,[s*.3,2.77,0],[s*.449,2.31,.026],[s*.435,1.87,.154],.101,'navy')
    strip(p,skin,[[s*.113,2.96,.102],[s*.132,2.82,.245],[0,2.59,.316]],
      [[0,2.98,.119],[0,2.82,.265],[0,2.59,.317]])
    strip(p,cloth,[[s*.102,3,.064],[s*.147,2.88,.201],[s*.221,2.75,.243]],
      [[s*.072,2.907,.199],[s*.107,2.805,.257],[s*.128,2.794,.251]])
    p.line('navy',.017,[s*.15,2.803,.238],[s*.084,2.685,.303],[0,2.587,.319])
  }
  p.ball('navy',0,2.553,.322,.053,.064,.035)
  strip(p,'navy',[[0,2.54,.337],[-.046,2.25,.25],[-.063,1.96,.259],[0,1.897,.271]],
    [[.019,2.54,.337],[.049,2.25,.25],[.064,1.96,.259],[0,1.897,.271]])
  // She carries her katana slung at her hip on Swallow Island.
  strip(p,0x874631,[[-.286,2.789,.165],[-.136,2.539,.286],[.158,2.157,.179],[.312,1.91,.094]],
    [[-.206,2.84,.211],[-.066,2.592,.312],[.223,2.232,.105],[.366,1.97,.043]])
  const guard=[.315,1.985,.128],tip=[.48,.693,-.829]
  p.rod('brown',guard,tip,.046,.032)
  p.rod('gold',mix(guard,tip,.966),tip,.036)
  p.rod('gold',guard,mix(guard,tip,.022),.106)
  p.rod('tan',guard,mix(guard,tip,-.248),.037)
  for(let i=1;i<=7;i++)p.rod('brown',mix(guard,tip,-i*.033),mix(guard,tip,.01-i*.033),.039)
  const head=p.group('Portrait',0,3.319,.029),q=parts(head)
  head.scale.setScalar(.646)
  face(q,'Robin',skin,({pen,oval,fill,mouth})=>{
    for(const s of sides){
      const lid=(u,t)=>[s*(.071+.236*u),-.046+.046*(u-.5)+Math.sin(pi*u)*t]
      fill('white',(u,t)=>lid(u,.103*t-.048))
      oval(ink,s*.177,-.047,.039,.049,.012)
      oval(0x754044,s*.177,-.055,.028,.034,.014)
      oval('white',s*.165,-.027,.011,.014,.017)
      pen(ink,.013,[0,.25,.5,.75,1].map(u=>lid(u,.055)),.017)
      pen('brown',.009,[[s*.069,.042],[s*.217,.105],[s*.288,.086]])
    }
    pen('wine',.008,[[-.098,mouth-.012],[0,mouth+.013],[.1,mouth-.012]])
  })
  q.ball(hair,0,.024,-.124,.427,.466,.316)
  for(const s of sides){
    sweep(q,hair,[[s*.264,.305,0,.112],[s*.385,.03,.096,.119],[s*.426,-.228,.044,.126],[s*.396,-.38,.054,.096],[s*.276,-.423,.109,0]])
    q.ball('rose',s*.355,-.241,.207,.034)
    for(let i=0;i<3;i++)sweep(q,hair,[[s*.13,.367,.2,.092],[s*(.094+i*.092),.197,.312-i*.039,.094],
      [s*(.121+i*.11),.078-i*.038,.406-i*.053,0]])
  }
  form(q,'white',[[.191,.507,.505],[.34,.476,.46],[.576,.429,.437],[.609,.367,.382],[.614,0,0]])
  // The wide, soft brim drops down at the sides, leaving the eyes clear.
  surface(q,'white',64,8,(u,t)=>{
    const a=u*pi*2,x=Math.sin(a),z=Math.cos(a)
    return [x*(.454+t*.377),.243-t*(.353-.272*z*z),z*(.445+t*.211)]
  })
  q.ball(0x40b8a9,0,.41,.437,.322,.137,.036)
  const letters=[[[0,0],[0,1],[.5,.4],[1,1],[1,0]],[[0,0],[.5,1],[1,0],[.83,.34],[.17,.34]],
    [[0,0],[0,1],[1,1],[1,.55],[0,.55],[1,0]],[[.5,0],[.5,1]],[[0,0],[0,1],[1,0],[1,1]],[[1,0],[0,0],[0,1],[1,1]]]
  for(const [i,points] of letters.entries()){
    const x=(i-3)*.094
    for(let j=1;j<points.length;j++){
      const pt=([u,v])=>[x+u*.068,.339+.131*v,.475-.244*x*x-.011*v]
      q.rod('navy',pt(points[j-1]),pt(points[j]),.011)
    }
  }
  q.box('navy',.217,.4,.466,.059,.022,.018)
}

function mcKinley(base,parts){
  const hip=1.69,[legs,p]=stance(base,parts,hip,1,1)
  const blue=0x8bc4e7,skin=0xb57f68,shirt=0x9b7cbf
  for(const s of sides){
    const x=s*.29
    shoe(legs,parts,x,0,s,ink,'shoe',1.04)
    legs.drum(ink,x,.461,0,.131,.147,.513)
    legs.drum('black',x,.715,0,.164,.149,.106)
    sweep(legs,blue,[[x,.722,0,.122],[x,.905,0,.138],[x,1.173,0,.185],
      [x,1.438,0,.273],[s*.21,1.672,0,.219],[s*.21,1.77,0,.165]],24)
    for(const [u,y,z] of [[.031,1.422,.258],[-.045,1.111,.149],[.097,1.54,-.208]]){
      for(const j of [-1,0,1])legs.ball('white',x+s*u+j*.062,y+(j?0:.027),z,.065,j?.036:.061,.019)
    }
    const a=joint(p,parts,'Shoulder',s*.463,2.658,0)
    const start=[s*.463,2.658,0],elbow=[s*.704,2.183,-.034],end=[s*.684,1.668,.231]
    a.ball(shirt,...start,.201)
    limb(a,shirt,start,elbow,[[0,.203],[.29,.242],[.66,.221],[.676,.15]])
    sweep(a,skin,[[...mix(start,elbow,.53),.172],[...elbow,.141],[...mix(elbow,end,.32),.153],[...end,.092]])
    fist(a,parts,end,skin,.895)
  }
  form(p,shirt,[[1.624,.348,.254],[1.89,.353,.229],[2.312,.493,.287],[2.617,.593,.338],
    [2.767,.542,.29],[2.846,.286,.249]])
  p.drum('brown',0,1.799,0,.381,.385,.121,.742)
  p.box('gold',0,1.805,.282,.159,.119,.022)
  p.drum(skin,0,2.952,0,.186,.282,.369)
  p.drum('white',0,2.821,0,.304,.35,.077,.872)
  coat(p,0xbadfe4,2.864,.709,0xffeba1)
  const pair=p.group('Shoulder wings',0,2.612,-.258)
  pair.scale.set(.403,.434,.453)
  wings(parts(pair),'white')
  const head=p.group('Portrait',0,3.338,.027),q=parts(head)
  head.scale.set(.8,.886,.779)
  face(q,'Zoro',skin,({pen,oval,fill,mouth})=>{
    for(const s of sides){
      const lid=(u,t)=>[s*(.047+.259*u),-.032+.067*(u-.5)+Math.sin(pi*u)*t]
      fill('white',(u,t)=>lid(u,.062*t-.033))
      oval(ink,s*.166,-.035,.014,.025,.014)
      pen(ink,.009,[0,.24,.55,.84,1].map(u=>lid(u,.03)))
      pen(ink,.013,[[s*.036,-.018],[s*.206,.071],[s*.322,.08]])
      pen('brown',.005,[[s*.021,-.207],[s*.094,-.184],[s*.123,-.209]])
      q.ball(skin,s*.392,-.14,0,.057,.101,.054)
    }
    pen(ink,.008,[[-.215,mouth-.016],[0,mouth],[.215,mouth-.016]])
    pen('brown',.004,[[-.137,mouth-.038],[0,mouth-.046],[.133,mouth-.041]])
    pen('brown',.007,[[.114,-.115],[.25,-.174],[.35,-.223]])
    for(let i=0;i<5;i++){
      const x=.151+i*.041,y=-.131-i*.019
      pen('brown',.005,[[x-.009,y-.028],[x+.009,y+.023]])
    }
  })
  q.ball(ink,0,.062,-.148,.399,.345,.258)
  const hat=q.group('White Beret',0,.211,0),b=parts(hat)
  hat.rotation.z=.415
  form(b,'white',[[-.095,.423,.458],[.039,.458,.486],[.119,.533,.514,.059],
    [.311,.501,.483,.072],[.46,.274,.279,.1],[.493,0,0,.086]])
  b.drum('silver',0,-.085,0,.432,.427,.019,1.084)
  const badge=parts(b.group('WB',0,0,.034))
  badge.line(ink,.011,[-.149,.028,.436],[-.112,-.057,.438],[-.078,.009,.451],[-.046,-.057,.451],[-.028,.028,.463])
  badge.box(ink,.012,-.009,.459,.021,.109,.024)
  for(const y of [.018,-.033])badge.line(ink,.011,[.01,y+.023,.46],[.081,y,.453],[.01,y-.027,.46])
}

function hakugan(base,parts){
  const hip=1.61,[legs,p]=stance(base,parts,hip,1,1)
  const white=0xeeeae0,hem=0x736f6f
  slacks(legs,parts,white,hip,.261,.181)
  form(p,white,[[1.53,.323,.251],[1.69,.351,.255],[1.86,.321,.251],[2.327,.394,.296],
    [2.57,.428,.284],[2.677,.368,.227],[2.701,.209,.191]],{folds:11,ripple:.012})
  for(const s of sides){
    sleeve(p,parts,s,white,'sand',[s*.395,2.524,0],[s*.561,2.122,.05],[s*.498,1.835,.436],.149,'silver')
  }
  p.line(hem,.009,[0,1.55,.252],[0,1.917,.261],[0,2.286,.303],[0,2.581,.285],[0,2.713,.194])
  p.drum(white,0,2.746,0,.286,.251,.235,.935)
  p.ring(hem,0,2.86,0,.283,.012,true).scale.y=.935
  p.box(white,.049,2.757,.257,.16,.154,.033)
  p.ball(hem,.018,2.759,.284,.021)
  const patch=p.group('Heart Pirates badge',.19,2.369,.259),e=parts(patch)
  patch.rotation.y=.383
  e.ball('yellow',0,0,0,.108,.108,.026)
  e.ring(ink,0,0,.016,.105,.014)
  for(const s of sides)e.ball(ink,s*.039,.023,.024,.016)
  e.line(ink,.01,[-.076,-.016,.031],[0,-.061,.032],[.076,-.016,.031])
  around(4,(x,y)=>e.rod(ink,[x*.098,y*.098,.013],[x*.143,y*.143,.013],.016))
  const head=p.group('Head',0,3.151,.027),q=parts(head)
  const hair=0x8b4b22
  q.ball(hair,0,.05,-.068,.343,.412,.303)
  for(let i=-5;i<=5;i++){
    const a=i*.341,x=Math.sin(a),y=Math.cos(a)
    sweep(q,i%3?hair:0xa4622b,[[x*.204,y*.245,0,.098],[x*.338,y*.375,-.058,.114],
      [x*.472+.09,y*.513+.107+.035*Math.cos(i*5),-.11,0]])
  }
  // Project the cutouts onto a single tapered shell. There is no face behind it.
  function mask(u,v,offset=0){
    const r=Math.sqrt(Math.max(0,1-v*v)),w=.299*r*(1+.313*v)
    return [w*Math.sin(u),v*.434,.08+.248*r*Math.cos(u)+offset]
  }
  surface(q,'white',60,48,(u,v)=>mask(2*pi*u,2*v-1))
  for(const s of sides)surface(q,ink,26,6,(u,v)=>mask(s*(.087+.668*u),
    -.112+.303*u*u+Math.sin(pi*u)*(.213*v-.112),.006),true)
  surface(q,ink,38,7,(u,v)=>{
    const x=u*2-1
    return mask(.742*x,-.637+.327*x*x+.137*v*(1-x*x),.006)
  },true)
}
