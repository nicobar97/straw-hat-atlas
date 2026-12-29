import {boot,trimTorso} from './outfits.js'
import {pi,around,sides,shade} from '../shapes.js'
import {joint,stance,form,sweep,limb,fist,shoe,strip,mix,ink,fair,brass} from './sculpt.js'
import {portrait} from './portrait.js'

export function hand(p,parts,at,s,angle,c=fair){
  const g=p.group('Hand',...at),q=parts(g)
  g.rotation.z=angle
  q.ball(c,0,-.071,0,.087,.116,.058)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.043,l=.291-.026*Math.abs(1-i)
    sweep(q,c,[[x,-.116,0,.025],[x*1.126,-.214,.017,.023],[x*1.3,-l,.041,.016],[x*1.32,-l-.009,.048,.002]],9)
  }
  q.rod(c,[-s*.06,-.032,0],[-s*.127,-.159,.051],.04,.02)
  q.ball(c,-s*.127,-.159,.051,.02)
  return g
}

function arms(body,parts,nami,look,dark){
  for(const s of sides){
    const high=!dark&&s===(nami?1:-1)
    const a=[s*.414,5.336,0],b=high?[s*1.01,5.012,.077]:nami?[-.803,4.59,-.163]:[s*.631,4.501,.111]
    const end=high?[s*.446,6.167,.167]:nami?[-.46,4.036,.143]:[s*.597,3.682,.177]
    const p=high?joint(body,parts,'Raised arm',...a):body
    const long=look&&['cold','tech','kimono','zip','cowboy'].some(look.has)
    const sleeve=long||look?.has('tee')||look?.has('covered')
    p.ball(look?(sleeve?look.top:fair):nami?fair:0x26366c,...a,.163,.157,.157)
    p.ball(fair,...b,.106)
    sweep(p,fair,[[...a,.14],[...mix(a,b,.334),.132],[...mix(a,b,.766),.102],[...b,.097],
      [...mix(b,end,.209),.107],[...mix(b,end,.87),.065],[...end,.061]],22)
    if(sleeve){
      limb(p,look.top,a,b,[[0,.165],[.16,.172],[.44,.152],[long?1:.56,long?.152:.147]])
      if(long)limb(p,look.top,b,end,[[-.064,.148],[.53,.137],[.783,look.has('kimono')?.229:.112]])
      if(look.has('covered'))limb(p,'white',a,b,[[.465,.155],[.62,.159]])
    }
    if(look?.has('cuffs'))limb(p,'silver',b,end,[[.78,.104],[.962,.101]])
    if(high){
      hand(p,parts,end,s,pi+.418*s)
      if(nami){
        for(const t of [.784,.814,.861,.895])limb(p,'gold',b,end,[[t,.093],[t+.026,.091]])
        const r=mix(b,end,.825)
        p.ball('gold',r[0],r[1],r[2]+.051,.095)
        p.ball('ice',r[0],r[1],r[2]+.098,.088)
        p.rod('red',[r[0]-.041,r[1]-.041,r[2]+.177],[r[0]+.04,r[1]+.04,r[2]+.177],.009)
        if(sleeve)continue
        // Pinwheel and tangerine on the left shoulder.
        const blue=0x163376
        p.line(blue,.015,[.441,5.435,.119],[.471,5.349,.148],[.546,5.277,.164],[.597,5.183,.158],[.671,5.19,.151])
        p.ring(blue,.496,5.348,.15,.058,.013)
        p.line(blue,.013,[.578,5.288,.156],[.584,5.353,.14],[.622,5.34,.101])
      }
    }else hand(p,parts,end,s,nami?.133:-.096)
    if(!nami&&!look){
      limb(p,0x26366c,a,b,[[-.079,.099],[.063,.163],[.22,.171],[.367,.157],[.453,.168],[.486,.123]])
      limb(p,0x465794,a,b,[[.414,.174],[.438,.176]])
    }
  }
}

function jeans(p,parts){
  const denim=0x325882
  for(const s of sides){
    const x=s*.252-.075
    sweep(p,denim,[[s*.239,3.852,0,.219],[s*.243,3.574,0,.248],[s*.214,3.046,.043,.218],[s*.16,2.13,.098,.139],
      [s*.195,1.612,.036,.164],[x,.778,0,.157],[x,.291,0,.228],[x,.247,0,.23],[x,.244,0,.024]],28)
    p.line(0x224266,.009,[s*.471,3.745,.048],[s*.418,3.133,.118],[s*.295,2.118,.152],[s*.319,1.566,.11],[x+s*.146,.778,.057],[x+s*.194,.329,.09])
    shoe(p,parts,x,0,s,0x8c4621,'heel',.882)
  }
  form(p,denim,[[3.394,.167,.172],[3.531,.396,.281],[3.715,.472,.307],[3.918,.441,.28],[3.959,.404,.275]])
  for(const s of sides)p.line(0x203b5a,.009,[s*.171,3.921,.268],[s*.242,3.801,.277],[s*.421,3.731,.151])
  p.drum('brown',0,3.921,0,.449,.469,.082,.66)
  around(10,(x,z)=>p.box(denim,x*.463,3.921,z*.307,.044,.127,.038).rotation.y=Math.atan2(x,z))
  p.box('gold',0,3.927,.304,.119,.078,.033)
  for(let j=0;j<2;j++)p.ring('gold',-.479,3.694-j*.184,.121,.094,.015).rotation.y=-.693
}

function sarong(p,parts){
  for(const s of sides){
    const x=s*.174-.041
    p.rod(fair,[x,.138,.016],[x,1.536,0],.083,.129)
    shoe(p,parts,x,0,s,0xb6204d,'heel',.846)
  }
  const silk=0xe66b68
  form(p,silk,[[.68,.489,.384],[1.121,.471,.346],[2.192,.388,.312],[3.294,.461,.325],[3.662,.517,.347],[3.941,.427,.28]],{
    folds:14,ripple:.029,distort:([x,y,z],a,t)=>[x-.083*(1-t),y+.147*Math.sin(a+.275),z]
  })
  for(let j=0;j<3;j++){
    const y=1.177+j*.722,x=-.246+j*.159
    p.line(0x436748,.023,[x-.221,y-.259,.327],[x,y,.387],[x+.217,y+.392,.312])
    around(6,(a,b)=>p.ball(0xffdb94,x+a*.127,y+b*.127,.368,.057,.127,.028).rotation.z=-Math.atan2(a,b))
    p.ball('red',x,y,.399,.051)
    for(const s of sides)p.ball(0x6a873f,x+.161*s,y+.273*s,.331,.056,.203,.033).rotation.z=-s*.767
  }
  around(38,(x,z)=>p.rod(silk,[x*.482-.078,.723+x*.128,z*.379],[x*.5-.071,.519+x*.128,z*.391],.019,.005))
  p.ball(silk,-.445,3.868,.188,.17,.148,.166)
  for(const s of sides)strip(p,silk,[[-.466,3.891,.227],[-.666,3.561,.216],[-.706+s*.138,3.197,.186]],[[-.438,3.871,.337],[-.523,3.653,.251],[-.548+s*.138,3.232,.177]])
}

function lowerOutfit(p,parts,look){
  const {top,bottom,trim,has}=look
  const long=has('long')||has('bridal')
  const hem=long?.55:has('skirt')||has('dress')?2.996:has('shorts')?3.11:.36
  const cuts={east:.599,log:.671,sky:.863,lobby:.743,zou:.839,tea:.762}
  const wide=cuts[look.id]??(has('bridal')?1.42:has('dancer')?.922:long?.713:.609)
  for(const s of sides){
    const x=s*.222-.048
    const leg=hem<.5||has('zip')?bottom:fair
    sweep(p,leg,[[s*.239,3.737,0,.224],[s*.221,3.42,0,.236],[s*.198,2.156,.067,.137],[x,1.475,0,.155],[x,.191,0,.093]])
    if(has('shorts'))p.drum(bottom,s*.224,3.422,0,.262,.245,.615,1.187)
    if(has('tech'))boot(p,x,0,top,.89)
    else shoe(p,parts,x,0,s,has('bridal')?'white':ink,'heel',.849)
  }
  const skirt=long||has('skirt')||has('dress')
  const y=skirt?hem:3.376,w=skirt?wide:.426,d=skirt?wide*.742:.27
  form(p,bottom,[[y,w,d],[y+.123,w*.99,d*.986],[3.658,.504,.349],[3.961,.445,.314]],{folds:18,ripple:skirt?.034:.009})
  if(skirt)form(p,trim,[[y,w*1.011,d*1.013],[y+.093,w*1.007,d*1.008]],{folds:18,ripple:.034})
  p.drum(trim,0,3.937,0,.452,.47,.115,.712)
  if(look.id==='log')for(let j=0;j<4;j++){
    const a=j*Math.PI/2
    p.ball(trim,.249+.074*Math.sin(a),3.782+.074*Math.cos(a),.313,.044,.091,.029).rotation.z=.39-a
  }
  if(look.id==='tea'||look.id==='lobby')for(const s of sides)p.ball(top,s*.126,3.951,.331,.164,.081,.069).rotation.z=s*.49
  if(has('kimono'))for(let i=0;i<3;i++)p.ball(trim,.451,3.848-i*.16,.186,.136,.18,.126)
}

function blouse(p,look){
  const {top,trim,has}=look
  if(!has('dancer')){
    form(p,top,[[3.85,.472,.341],[4.19,.326,.247],[4.427,.294,.22],[4.778,.38,.286],
      [5.016,.428,.439,0,.062],[5.234,.454,.324,0,.035],[5.414,.442,.222],[5.553,.162,.137]])
  }else{
    for(const s of sides){
      p.ball(top,s*.193,5.013,.199,.202,.207,.218)
      p.line(trim,.023,[s*.204,5.035,.371],[s*.253,5.239,.196],[s*.142,5.53,.108])
    }
    p.drum(top,0,4.87,0,.369,.329,.123,.825)
  }
  if(has('jewels')||has('bridal')||has('dancer'))for(let i=-6;i<=6;i++){
    const t=i/6
    p.ball(trim,.271*t,5.283+.173*t*t,.348-.169*t*t,.037)
  }
  trimTorso(p,look,.454,.439)
}

export function voyager(parent,parts,name,look,gear){
  let [p,upper]=stance(parent,parts,3.925,0.762,1.129)
  const nami=name==='Nami',navy=0x23356b,teal=0x119786
  if(gear==='gigante'){
    upper.parent.position.y=-3.36
    for(let i=0;i<18;i++){
      const a=i*pi/9
      const petal=p.ball(i%2?0xf9acc6:0xffd5df,.484*Math.sin(a),.343,.484*Math.cos(a),.181,.312,.423)
      petal.rotation.set(-.42,a,0,'YXZ')
    }
    const original=parent.group('Robin at ground level',1.21,0,1.34)
    original.scale.setScalar(.173)
    voyager(parts(original),parts,name,look,'base')
  }else if(look)lowerOutfit(p,parts,look)
  else if(nami)jeans(p,parts)
  else sarong(p,parts)
  p=upper
  form(p,fair,[[3.745,.368,.246],[3.934,.414,.261],[4.227,.282,.206],[4.415,.247,.184],[4.757,.317,.211],
    [5.033,.365,.216],[5.29,.414,.201],[5.422,.42,.18],[5.516,.192,.137],[5.592,.118,.115],[5.967,.113,.113]])
  if(look)blouse(p,look)
  else{
  p.ball(0xb3624b,0,4.211,.209,.017,.026,.008)
  if(!nami){
    form(p,navy,[[4.344,.298,.226,0,0,.019],[4.532,.285,.212,0,0,.013],[4.809,.358,.258,0,0,.061],
      [5.027,.399,.319,0,0,.184],[5.297,.448,.275,0,0,.42],[5.447,.436,.191,0,0,.485],[5.511,.215,.184,0,0,.461],[5.686,.259,.246,0,0,.71]])
    for(let i=0;i<14;i++)p.box('silver',0,4.367+.037*i,.222+i*.0028,.032,.014,.028)
    p.box('silver',0,4.417,.231,.055,.103,.024)
  }
  for(const s of sides){
    const x=s*.193
    p.ball(nami?teal:navy,x,5.013,.199,.202,.207,.218)
    if(nami){
      p.line(teal,.018,[x,5.051,.27],[s*.228,5.318,.211],[s*.184,5.526,.116],[s*.134,5.578,-.051])
      for(const y of [-.091,.028,.137]){
        const r=Math.sqrt(1-(y/.207)**2)
        p.drum('white',x,5.013+y,.199,.208*r-y*.125,.208*r+y*.125,.042,1.083)
      }
      for(let j=-2;j<=2;j++)p.ball('white',x+j*.054,5.097,.403-.014*j*j,.012)
    }else{
      p.line('silver',.012,[s*.019,4.857,.282],[s*.052,5.021,.357],[s*.144,5.277,.269],[s*.161,5.484,.162],[s*.184,5.664,.178])
      if(s===1)around(7,(x,y)=>p.ball(0x8292bf,.297+.065*x,5.19+.066*y,.349,.017,.042,.016).rotation.z=-Math.atan2(x,y))
    }
  }
  if(nami){
    p.drum(teal,0,4.886,0,.348,.337,.064,.781)
    p.ball('gold',0,4.949,.304,.048)
  }
  }
  arms(p,parts,nami,look,gear==='demonio')
  const face=portrait(p,parts,name,fair,[0,6.028,.051],nami?.967:.938,gear,look)
  face.rotation.z=nami?-.121:.14
}

export function usopp(parent,parts,key,look){
  let [p,upper]=stance(parent,parts,4.275,0.78,1.112)
  const c=0xd38c5d,yellow=look?.bottom??0xe8b642,leather=0x953e26
  for(const s of sides){
    const x=s*.608
    if(look?.has('tech'))boot(p,x,0,look.top,1.31)
    else shoe(p,parts,x,0,s,0x674023)
    p.drum(0x724629,x,.39,0,.163,.139,.387)
    p.rod(c,[x,.59,0],[s*.528,1.16,0],.117,.137)
    sweep(p,yellow,[[s*.236,3.862,0,.29],[s*.287,3.344,0,.341],[s*.458,2.551,.048,.353],[s*.583,1.714,0,.381],
      [s*.565,1.173,0,.316],[s*.562,1.064,0,.189],[s*.56,1.031,0,.141]],24)
    p.drum('brown',s*.554,1.054,0,.191,.16,.111)
  }
  form(p,yellow,[[3.18,.27,.198],[3.513,.603,.373],[3.96,.513,.344],[4.353,.447,.321]])
  p=upper
  const slingshot=joint(upper,parts,'Raised arm',-.487,5.337,0)
  const round=look?.has('round')
  if(round){
    form(p,c,[[3.671,.532,.377],[3.921,.876,.671],[4.358,1.026,.837],[4.886,.939,.724],[5.304,.724,.511],[5.521,.47,.343],[5.657,.171,.149],[6.02,.148,.142]])
    form(p,yellow,[[3.557,.606,.401],[3.861,.889,.69],[4.061,.984,.781]])
    for(const s of sides)p.line(leather,.069,[s*.554,4.026,.636],[s*.598,4.426,.698],[s*.58,4.963,.56],[s*.459,5.444,.316],[s*.421,5.547,0],[s*.569,4.933,-.581],[s*.541,4.02,-.642])
  }else if(look){
    if(look.has('bib')){
      p.box(yellow,0,4.526,.308,.707,.721,.086)
      p.box(shade(yellow),0,4.551,.36,.404,.252,.029)
      for(const s of sides)p.ball(brass,s*.314,4.813,.37,.051)
    }else form(p,look.top,[[4.11,.519,.358],[4.566,.436,.282],[5.216,.561,.364],[5.419,.549,.349],[5.575,.233,.195]])
    trimTorso(p,look)
  }
  if(!round)form(p,c,[[4.19,.359,.244],[4.542,.375,.235],[5.081,.524,.308],[5.364,.534,.303],[5.506,.337,.221],[5.62,.159,.147],[6.02,.148,.142]])
  for(const s of sides){
    const a=[s*.487,5.337,0],b=s<0?[-.883,5.013,0]:[.84,4.512,.062],end=s<0?[-.847,5.977,.273]:[.503,4.093,.393]
    const p=s<0?slingshot:upper
    if(round){
      const elbow=[s*1.173,b[1],b[2]]
      end[0]=s*1.14
      sweep(p,c,[[s*.474,5.311,0,.298],[s*.826,5.228,0,.289],[...elbow,.218],[...mix(elbow,end,.413),.239],[...end,.134]])
      fist(p,parts,end,c,1.29)
      continue
    }
    sweep(p,c,[[s*.322,5.367,0,.15],[...a,.208],[...mix(a,b,.438),.18],[...b,.123],[...mix(b,end,.318),.15],[...end,.091]],20)
    fist(p,parts,end,c)
    if(s===1)for(let i=0;i<5;i++)limb(p,i%2?'white':'blue',b,end,[[.281+i*.126,.149],[.407+i*.126,.147]])
    upper.line(leather,.051,[s*.328,4.217,.271],[s*.378,4.891,.239],[s*.412,5.313,.217],[s*.363,5.501,0],[s*.329,5.27,-.271],[s*.321,4.256,-.214])
    if(look)continue
    upper.ring('gold',s*.136,5.18,.335,.122,.025).scale.y=.683
    upper.ball('red',s*.136,5.18,.341,.11,.08,.028)
    for(let j=0;j<3;j++)upper.line(shade(c,.57),.009,[s*.011,4.549+.183*j,.263+j*.023],[s*.164,4.523+.183*j,.249+j*.022],[s*.262,4.557+.183*j,.212+j*.017])
  }
  if(!round){
    around(32,(x,z,i)=>p.ball('cream',x*.468,4.281+.011*Math.sin(i*12),z*.336,.076))
    p.box(leather,0,3.988,.357,.33,.559,.062)
    for(const s of sides)for(let i=0;i<4;i++)p.ball('gold',s*.119,3.815+i*.128,.398,.024)
    p.line('cream',.063,[-.376,5.492,.091],[-.273,5.147,.376],[.255,4.81,.361],[.617,4.132,.216])
    p.ball(leather,.634,3.82,.169,.279,.394,.219)
    p.box('gold',.634,3.931,.381,.111,.125,.027)
  }
  const face=portrait(p,parts,'Usopp',c,[0,6.034,.036],1.006,key,look)
  const hat=parts(face)
  if(look?.early&&!look.has('mask')){
    hat.ball(0x88713e,0,.308,-.032,.489,.351,.479)
    hat.drum(0x676132,0,.167,0,.503,.488,.156)
    for(const s of sides)hat.rod(0x88713e,[.287,.237,-.327],[.65,.134+s*.14,-.691],.096,.013)
  }else if(!look||look.has('cold'))form(hat,'cream',[[.114,.643,.572],[.171,.694,.614],[.236,.491,.462],[.514,.447,.399],[.682,.319,.261],[.734,.001,.001]],{
    folds:9,ripple:.048,distort:([x,y,z],a,t)=>[x,y+(1-t)*.086*Math.cos(3*a),z]
  })
  const fork=parts(slingshot.group('Slingshot',round?-.293:0,0,0))
  for(const s of sides){
    if(!look?.early)hat.ball('gold',s*.453,-.058,0,.083,.162,.151)
    const end=[-.963+s*.251,6.764,.422]
    fork.line(0x2d5536,.058,[-.813,5.621,.226],[-.872,6.341,.335],end)
    fork.rod(ink,end,[-.942,6.614,-.211],.013)
    fork.ball(brass,...end,.068)
  }
}
