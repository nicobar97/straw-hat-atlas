import {Vector3} from 'three'
import {boot,trimTorso} from './outfits.js'
import {fourthGear} from './fourth.js'
import {shoulder,gearBody,gearArm,vapor,flameHair} from './gears.js'
import {pi,sides,shade,around} from '../shapes.js'
import {stance,form,sweep,limb,fist,shoe,sash,trousers,strip,mix,ink,skin,tan,brass} from './sculpt.js'
import {portrait} from './portrait.js'

function strawHat(g,parts){
  const hat=parts(g).group('Straw hat',0,.282,0)
  hat.rotation.z=-.109
  hat.rotation.x=-.083
  const p=parts(hat),straw=0xe7ac51
  form(p,straw,[[-.024,.001],[-.016,.631],[.011,.854],[.047,.929],[.068,.92],[.049,.835],[.034,.519],[.18,.499],[.293,.438],[.381,.286],[.402,.001]])
  form(p,0xb51d26,[[.048,.522],[.096,.519],[.161,.51],[.176,.506]])
  for(let i=0;i<8;i++){
    const r=.531+i*.049
    p.ring(shade(straw,.74),0,.031+.024*(i/8)**2,0,r,.005,true)
    p.ring(shade(straw,.68),0,-.015+.043*(i/8)**3,0,r,.004,true)
  }
  around(84,(x,z,i)=>{
    const y=.198+.018*Math.sin(i*9)
    p.rod(shade(straw,.603),[x*.497,y,z*.497],[x*.471+.016*z,y+.052,z*.471-.016*x],.004)
    p.rod(shade(straw,.758),[x*.765,.043,z*.765],[x*.91,.06,z*.91],.004)
  })
}

export function chest(p,c,w,scar){
  form(p,c,[[3.64,.329,.216],[4.042,.351,.239],[4.449,.36,.226],[4.838,.446,.264],[5.212,w,.309],[5.454,w,.287],[5.577,.357,.22],[5.75,.181,.158],[6.291,.158,.14]])
  const pen=shade(c,.416)
  for(const s of sides){
    p.line(pen,.007,[s*.021,5.079,.311],[s*.188,5.035,.304],[s*.428,5.095,.226])
    p.line(pen,.009,[s*.011,5.427,.303],[s*.119,5.469,.294],[s*.293,5.512,.23])
    for(let i=0;i<3;i++){
      const y=4.293+i*.216,z=.218+i*.016
      p.line(shade(c,.591),.006,[s*.027,y,z+.02],[s*.138,y-.02,z+.014],[s*.243,y+.023,z-.026])
    }
  }
  if(scar==='X')for(const s of sides){
    sweep(p,0xb85239,[[s*.358,5.471,.22,.006],[s*.244,5.311,.296,.045],[0,5.027,.325,.061],[-s*.16,4.812,.263,.043],[-s*.295,4.572,.212,.004]])
    for(let i=0;i<6;i++)p.rod(0x9c422f,[s*(.237-.082*i),5.24-.097*i,.332-i*.012],[s*(.164-.082*i),5.309-.097*i,.336-i*.012],.006)
  }
  if(scar==='slash'){
    const a=[-.317,5.507,.251],b=[.336,4.799,.242]
    p.line(0x834035,.019,a,[-.14,5.314,.317],[.08,5.106,.324],b)
    for(let j=0;j<12;j++){
      const [x,y]=mix(a,b,j/12),z=.259+.079*Math.sin(j/12*pi)
      p.rod(pen,[x-.034,y-.027,z],[x+.035,y+.031,z],.007)
    }
  }
}

export function jacket(p,c,zoro=false){
  const w=zoro?.714:.599
  form(p,c,[[3.733,.481,.329,0,0,.849],[3.954,.447,.331,0,0,.749],[4.32,.427,.291,0,0,.837],
    [4.739,w*.814,.311,0,0,.728],[5.111,w,.361,0,0,.712],[5.442,w,.343,0,0,.622],
    [5.566,.465,.277,0,0,.658],[5.719,.219,.206,0,0,.867]],{folds:11,ripple:.033})
  for(const s of sides){
    const seam=[[s*.353,3.737,.223],[s*.316,4.344,.224],[s*.328,4.771,.241],[s*w*.658,5.131,.276],[s*w*.597,5.461,.283],[s*.175,5.712,.136]]
    p.line(shade(c),.019,...seam)
    if(s===-1)for(const [x,y,z] of seam.slice(1,5))p.ball(brass,x-.031,y,z,.037,.04,.031)
    if(zoro)strip(p,shade(c,.75),seam.slice(2),[[s*.415,4.801,.238],[s*.587,5.217,.233],[s*.474,5.548,.286],[s*.207,5.831,.161]])
  }
}

export function luffy(parent,parts,gear='base',look){
  if(['g4','snakeman','tankman'].includes(gear))return fourthGear(parent,parts,gear,strawHat,look)
  const giant=gear==='giant'
  const fifth=gear==='g5'||giant
  const crouch=gear==='g2',third=gear==='g3',night=gear==='nightmare'
  const skin=crouch?0xf78e81:night?0x73aecb:0xffbd8f
  const ratio=giant?.824:crouch?.433:third?.651:night?.643:.765
  let [p,upper]=stance(parent,parts,3.89,ratio,1.116)
  const has=tag=>look?.has(tag)
  const vest=has('vest')||has('boxing')||has('cuffs')
  const red=fifth?0xfafaff:look?.top??0xc71929,blue=fifth?0xf1f1fc:look?.bottom??(night?0x36457b:0x3363bc)
  for(const s of sides){
    const skip=fifth&&!giant&&s<0
    const x=s*(giant?(s>0?.896:1.168):fifth?(skip?1.213:.321):crouch?1.269:third?1.146:.834)
    const z=giant?s*.853:skip?-.57:crouch?s*.792:third?s*.873:fifth?s*.222:0
    const knee=giant?(s>0?[.902,2.067,1.174]:[-.682,2.089,-.379]):skip?[-1.147,2.973,.948]:crouch?[s*1.013,s>0?3.527:1.482,z+.814]:third?[s*.843,s>0?2.36:1.946,z+.353]:[s*.642,2.117,z+.067]
    const ankle=[x,skip?1.864:.201,z]
    const leg=skin
    if(giant)limb(p,leg,ankle,knee,[[0,.127],[.186,.119],[.496,.158],[.707,.201],[.915,.164],[1.08,.175]])
    else limb(p,leg,ankle,knee,[[0,.106],[.207,.096],[.534,.134],[.731,.167],[.896,.145],[1.097,.157]])
    const foot=giant&&has('tech')?null:shoe(p,parts,x,z,s,leg,'sandal',giant?1.245:1)
    if(giant&&s<0&&foot)foot.rotation.y=-.615

    if(has('tech')||has('north')){
      const shoeMount=p.group('Boot',x,skip?1.647:0,z)
      if(skip)shoeMount.rotation.x=.964
      boot(parts(shoeMount),0,0,has('north')?'brown':'red',1.336)
    }
    if(has('pocket')){
      const [px,py,pz]=mix([s*.186,3.934,0],knee,.542)
      p.box(shade(blue,1.35),px+s*.271,py,pz,.138,.371,.342)
    }
    if(skip){
      foot.position.y=1.647
      foot.rotation.x=.964
    }
    if(crouch)foot.scale.y=1.57
    const hip=[s*.186,3.934,0]
    limb(p,blue,hip,knee,[[0,.268],[.146,.318],[.446,.299],[.853,.296],[.945,.332],[1,.293]])
    limb(p,'white',hip,knee,[[.856,.333],[.906,.365],[.989,.347],[1,.13]])
    const cuff=p.group('Shorts cuff',...mix(hip,knee,.951))
    const trim=parts(cuff)
    cuff.rotation.z=Math.atan2(knee[0]-hip[0],hip[1]-knee[1])
    cuff.rotation.x=-Math.atan2(knee[2],Math.hypot(hip[0]-knee[0],hip[1]-knee[1]))
    around(18,(x,z,i)=>{
      trim.ball(i%2?'white':0xe1e5ec,x*.335,0,z*.335,.061,.084,.061)
    })
    for(let i=0;i<3;i++)p.line(shade(blue),.009,[s*.053,3.67-i*.087,.26],[s*.318,3.558-i*.11,.307],[s*.445,3.525-i*.114,.267])
  }
  form(p,blue,[[3.448,.01],[3.507,.278,.263],[3.694,.467,.329],[3.864,.468,.321],[3.906,.223,.201]])
  p=upper
  if(night)gearBody(p,skin)
  else{
    chest(p,skin,.519,look?.early?null:'X')
    if(!has('boxing')&&!has('cuffs')){
      if(look&&!vest&&!has('cape')&&!fifth){
        form(p,red,[[3.71,.499,.36],[4.51,.435,.291],[5.16,.571,.355],[5.46,.578,.342],[5.68,.22,.186]])
      }else jacket(p,red)
      if(look)trimTorso(p,look)
    }
  }
  const styling=giant?'g5':gear
  const face=portrait(p,parts,'Luffy',skin,[0,night?6.31:6.127,crouch?.155:.037],night?1.128:1.062,styling,look)
  face.rotation.y=giant?-.052:crouch?.295:third?-.876:0
  face.rotation.x=third?-.171:giant?.069:fifth?-.147:0
  face.rotation.z=giant?-.089:fifth?-.171:gear==='base'?-.051:0
  if(has('beasts')||has('armor')||has('boxing')||has('gladiator')||has('north')||has('bandage')||has('desert')){
    const back=p.group('Hat cord',0,4.994,-.57)
    back.rotation.x=-pi/2
    strawHat(back,parts)
    if(has('boxing')){
      const q=parts(face)
      q.ball(ink,0,.62,-.13,.895,.776,.78)
      around(19,(x,z)=>q.ball(ink,x*.763,.57,z*.592-.141,.173))
      p.star(0x346284,0,5.206,.318,.174)
    }
  }else if(gear==='base'||crouch||gear==='g3')strawHat(face,parts)
  else{
    const back=night?.631:.339
    const hat=p.group('Back strap',0,5.069,-back+.125)
    hat.rotation.x=-pi/2
    hat.scale.setScalar(.874)
    strawHat(hat,parts)
    for(const s of sides)p.line('brown',.024,[s*.426,5.38,-back-.122],[s*.327,5.692,-back*.472],[s*.207,5.728,.053],[0,5.601,.277])
    flameHair(parts(face),styling)
  }
  if(!look?.early)sash(p,fifth?0x9b59ce:night?0xffd75a:look?.trim??0xffc526,3.941,night?.767:.532,night?.549:.372)
  if(giant){
    for(const s of sides){
      strip(p,red,[[s*.213,5.699,.164],[s*.361,5.503,.263],[s*.404,5.184,.292]],
        [[s*.284,5.747,.13],[s*.481,5.558,.229],[s*.404,5.184,.294]])
    }
    const torso=face.parent
    torso.rotation.x=.187
    torso.position.y+=3.89*(1-Math.cos(.187))
    torso.position.z-=3.89*Math.sin(.187)
  }
  if(crouch){
    // Pivot the torso about the hips while keeping both soles grounded.
    const torso=face.parent
    torso.rotation.x=.737
    torso.position.y+=3.89*(1-Math.cos(.737))
    torso.position.z-=3.89*Math.sin(.737)
    face.rotation.x=-.681
  }
  if(gear!=='base'){
    for(const s of sides)gearArm(p,parts,gear,s,skin,red,vest)
    if(gear!=='g3'&&!night)vapor(p,styling)
    return
  }
  for(const s of sides){
    const a=[s*.508,5.36,0],b=s<0?[-1.126,5.729,.121]:[.969,4.544,.042]
    const end=s<0?[-.71,6.446,.348]:[.537,4.039,.327]
    p=shoulder(upper,parts,s,a)
    if(has('boxing')){
      p.ball('red',...end,.294,.327,.293)
      limb(p,'white',b,end,[[.59,.189],[.831,.188]])
    }
    if(has('band')||has('cuffs'))limb(p,has('band')?ink:'silver',b,end,[[.674,.155],[.861,.143]])
    if(vest)limb(p,skin,a,b,[[-.13,.17],[0,.202],[.33,.151],[1.12,.141]])
    else sweep(p,red,[[s*.363,5.441,0,.178],[...a,.244],[...mix(a,b,.65),.176],[...b,.184],[...mix(b,end,.231),.197],[...mix(b,end,.369),.177]],24)
    if(!vest)limb(p,shade(red,1.171),b,end,[[.253,.187],[.319,.219],[.418,.207],[.441,.127]])
    limb(p,skin,b,end,[[vest?0:.392,.137],[.613,.131],[.871,.087],[1,.098]])
    if(has('boxing'))continue
    if(s===1)fist(p,parts,end,skin,1,-.619)
    else{
      p.ball(skin,...end,.116,.122,.115)
      for(let j=0;j<4;j++){
        const x=-.82+j*.049
        sweep(p,skin,[[x,6.461,.377,.036],[x+.012,6.553,.428,.03],[x+.089,6.619+.007*j,.435,.024],[x+.108,6.625,.4,.009]])
      }
      p.rod(skin,[-.682,6.439,.42],[-.584,6.514,.476],.051,.032)
    }
  }
}

function katana(p,parts,at,angle,c,drawn,bite=false){
  const g=p.group('Katana',...at),q=parts(g)
  g.rotation.order='ZYX'
  g.rotation.z=angle
  g.rotation.x=drawn?.672:.59
  q.drum(bite?'white':'brown',0,.418,0,.071,.071,.822)
  for(let i=0;i<13;i++){
    q.drum(bite?0xccc6b8:c,0,.059+i*.057,0,.079,.079,bite?.014:.038).rotation.z=i%2?.28:-.28
  }
  for(const y of [.022,.81,-.141])q.drum(brass,0,y,0,.082,.084,.063)
  q.drum('gold',0,0,0,.209,.204,.059)
  q.drum('brown',0,.034,0,.179,.179,.015)
  around(9,(x,z)=>q.ball('gold',x*.151,.049,z*.151,.028))
  if(drawn){
    strip(q,0x35384b,[[.087,0,0],[.112,-1.384,0],[.292,-3.117,0]],[[-.077,0,0],[-.019,-1.384,0],[.292,-3.117,0]])
    q.line('silver',.018,[-.077,0,0],[-.019,-1.384,0],[.292,-3.117,0])
  }else{
    sweep(q,c,[[0,0,0,.091],[.027,-1.45,0,.088],[.172,-2.841,0,.077],[.177,-2.907,0,.003]])
    for(let j=0;j<5;j++)q.drum(brass,0,-.184-j*.051,0,.094,.094,.016)
    q.ball('gold',.17,-2.844,0,.083,.087,.081)
  }
  return g
}

function zoroTorso(p,green,look,robe){
  chest(p,tan,.619,look?.id==='east'?null:'slash')
  if(robe||look.has('open'))jacket(p,green,true)
  else form(p,green,[[3.89,.499,.364],[4.592,.448,.297],[5.157,.652,.365],[5.451,.666,.354],[5.641,.349,.221],[5.693,.211,.183]])
  if(look)trimTorso(p,look,.648,.371)
  form(p,0x597c34,[[4,.425,.324],[4.12,.484,.378],[4.555,.492,.372],[4.576,.404,.274]],{folds:28,ripple:.039})
}

export function zoro(parent,parts,key,look){
  let [p,upper]=stance(parent,parts,3.96,0.79,1.125)
  const green=look?.top??0x214b3a
  const robe=!look||look.has('robe')||look.has('kimono')
  const sleeve=look?.has('tank')?tan:green
  for(const s of sides){
    if(look?.has('tech'))boot(p,s*.768,0,green)
    shoe(p,parts,s*.768,0,s,ink)
    limb(p,ink,[s*.768,.19,0],[s*.5,2.21,0],[[0,.135],[.398,.139],[.477,.199],[.52,.184],[.57,.212],[1,.233]])
  }
  if(!robe){
    for(const s of sides)limb(p,ink,[s*.5,2.21,0],[s*.227,3.98,0],[[-.04,.245],[.59,.288],[1,.293]])
    form(p,ink,[[3.491,.361,.252],[3.761,.515,.344],[4.15,.473,.315]])
  }else{
  form(p,green,[[1.192,.993,.573],[1.29,.975,.569],[2.53,.723,.461],[3.46,.577,.396],[3.964,.475,.362],[4.325,.431,.329]],{folds:16,ripple:.056})
  p.line(shade(green),.018,[-.464,1.235,.519],[-.322,2.581,.43],[-.179,3.976,.348])
  for(let i=0;i<5;i++){
    const x=-.353+i*.036,y=1.891+i*.393,z=.494-.025*i
    p.line(brass,.027,[x-.071,y+.057,z],[x,y,z+.017],[x+.094,y+.009,z])
    p.ball(brass,x+.078,y+.012,z+.013,.044)
  }
  }
  p=upper
  if(key==='asura')return asura(p,parts,look,green,sleeve,robe)
  zoroTorso(p,green,look,robe)
  if(!look?.early)sash(p,look?.has('sash')?look.trim:0x872137,3.921,.579,.398)
  const shoulder=[-.595,5.353,0],elbow=[-1.171,5.057,0],hand=[-.796,6.014,.127]
  sweep(p,sleeve,[[...shoulder,.261],[...mix(shoulder,elbow,.614),.214],[...elbow,.206],[...mix(elbow,hand,.327),.205]],24)
  limb(p,tan,elbow,hand,[[.267,.154],[.436,.175],[.654,.146],[1,.093]])
  limb(p,sleeve,elbow,hand,[[.243,.211],[.321,.244],[.407,.229],[.418,.159]])
  katana(p,parts,[-.581,5.802,-.062],.886,ink,true)
  fist(p,parts,hand,tan,1.08,-.816)
  sweep(p,sleeve,[[.489,5.395,0,.217],[.658,5.318,0,.235],[.791,4.691,0,.176],[.766,4.528,0,.226],[.757,4.402,0,.201]])
  p.drum(ink,.729,5.048,0,.237,.235,.176)
  for(const j of sides)p.rod(ink,[.869,5.042,0],[1.228,5.016+.123*j,0],.111,.006)
  p.rod(tan,[.757,4.465,0],[.531,3.679,.255],.156,.091)
  fist(p,parts,[.535,3.569,.283],tan)
  katana(p,parts,[-.463,3.938,.338],.654,'white')
  katana(p,parts,[-.527,3.82,.383],1.012,look?.id==='raid'?0x723e9f:0x351e2b)
  portrait(p,parts,'Zoro',tan,[0,6.139,.021],1,key,look)
}

export function sanji(parent,parts,key,look){
  let [p,upper]=stance(parent,parts,4.04,0.8,1.129)
  const suit=look?.top??0x14162d,shirt=look?.trim??0xdfac3e
  if(look?.has('tech'))for(const s of sides)boot(p,s*.331+.179,0,suit,1.09)
  trousers(p,parts,look?.bottom??suit,{hip:4.047,spread:.331,slim:true,lean:.179})
  p=upper
  form(p,suit,[[3.628,.443,.291],[3.752,.45,.318],[4.212,.344,.236],[4.501,.338,.227],[5.226,.518,.302],[5.493,.591,.275],[5.592,.403,.206],[5.654,.144,.144]],{folds:8,ripple:.014})
  p.drum(skin,0,5.791,0,.145,.186,.455,.97)
  for(const s of sides){
    const a=[s*.506,5.389,0],b=s===1?[.909,4.495,-.156]:[-.651,4.51,.028],e=[s*.398,4.104,.198]
    p.ball(suit,...a,.182,.161,.181)
    sweep(p,suit,[[...a,.182],[s*.585,5.191,.01,.154],[...b,.127],[...mix(b,e,.143),.158],[...mix(b,e,.827),.098]],24)
    limb(p,shirt,b,e,[[.808,.102],[.901,.097]])
    p.ball(skin,...e,.092,.146,.069).rotation.z=-s*.473
    p.line(shade(suit,2.4),.017,[s*.421,4.191,.176],[s*.271,3.949,.247])
    for(let j=0;j<3;j++)p.ball('gold',s*(.147+j*.011),4.102+j*.343,.245+.013*j,.045,.045,.019)
    strip(p,shirt,[[s*.138,5.821,.137],[s*.274,5.497,.341],[0,4.971,.327]],[[0,5.561,.322],[0,5.361,.354],[0,4.971,.327]])
    strip(p,shade(suit,1.64),[[s*.237,5.588,.254],[s*.367,5.307,.253],[s*.101,4.871,.312]],[[s*.168,5.481,.352],[s*.128,5.275,.336],[s*.101,4.871,.312]])
  }
  p.rod(ink,[0,5.491,.389],[0,5.013,.334],.063,.036)
  if(look)trimTorso(p,look,.562,.341)
  if(look?.has('wedding'))p.ball('red',.287,5.245,.34,.087)
  if(look?.has('kimono'))form(p,suit,[[.56,.674,.465],[3.43,.524,.356],[4.18,.462,.313]],{folds:18,ripple:.033})
  const face=portrait(p,parts,'Sanji',skin,[0,6.173,0],.974,key,look)
  face.rotation.z=.092
}

// All three apparitions pivot at the same belt. Build complete upper bodies
// before posing their arms so every shoulder stays on its own rib cage.
function asura(p,parts,look,green,sleeve,robe){
  const belt=3.96
  for(const side of [0,-1,1]){
    const pivot=p.group('Asura torso',side*.115,belt,side?-.072:.12)
    pivot.rotation.set(side?-.143:.253,side*1.56,-side*.282,'ZXY')
    const body=parts(pivot).group('Torso',0,-belt,0)
    const q=parts(body)
    zoroTorso(q,green,look,robe)
    const head=portrait(q,parts,'Zoro',tan,[0,6.139,.021],1,'asura',look)
    head.quaternion.copy(pivot.quaternion).invert()
    head.rotateY(side*1.36)
    head.rotateX(side?.04:.16)
    const mouth=parts(head)
    const dir=side||1
    const bite=mouth.group('Bite',0,-.322,.379)
    bite.rotation.z=side?-side*.41:.095
    bite.rotation.y=side?-side*.48:-.12
    const wado=katana(parts(bite),parts,[dir*.387,0,0],dir*pi/2,'white',true,true)
    wado.rotation.x=0
    bite.scale.set(1,.741,.741)
    const inverse=pivot.quaternion.clone().invert()
    const local=point=>new Vector3(...point).sub(pivot.position)
        .applyQuaternion(inverse).sub(body.position).toArray()
    // Use the common stance coordinates to keep the nine blades separated.
    for(const s of sides){
      const outer=side===-s
      const x=side||s
      const elbow=!side?s<0?[-.035,5.024,1.022]:[.67,4.647,.757]:outer?[x*1.156,4.68,.189]:[x*1.163,5.883,-.977]
      const hand=!side?s<0?[.758,5.437,1.263]:[-.163,4.11,1.043]:outer?[x*1.972,4.76,.427]:[x*1.787,x<0?6.019:6.514,-.719]
      const angle=!side?s<0?2.798:-1.67:outer?x*2.947:x*1.27
      const bent=local(elbow),grip=local(hand)
      const start=[s*.539,5.352,0]
      const arm=parts(q.group('Asura arm'))
      sweep(arm,sleeve,[[...start,.259],[...mix(start,bent,.417),.227],[...bent,.182],[...mix(bent,grip,.297),.203]])
      limb(arm,sleeve,bent,grip,[[.171,.207],[.255,.239],[.335,.221],[.36,.137]])
      limb(arm,tan,bent,grip,[[.279,.144],[.463,.168],[.721,.133],[1,.099]])
      const mount=arm.group('Sword grip',...grip)
      mount.quaternion.copy(inverse)
      mount.rotateY(x*(outer?-.39:side?.493:-.18))
      const held=parts(mount)
      const wrap=s<0?ink:look?.id==='raid'?0x723e9f:0x592136
      const blade=katana(held,parts,[.395*Math.sin(angle),-.395*Math.cos(angle),0],angle,wrap,true)
      blade.rotation.x=0
      fist(held,parts,[0,0,0],tan,1.103,angle)
    }
  }
  sash(p,look?.early?0x597c34:0x872137,3.951,.647,.446)
}
