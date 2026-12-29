import {lokiHead} from './elbaf.js'
import {around,shade,sides} from './shapes.js'
import {species,clouds} from './beasts.js'
import {joint,form,sweep,sample,ink,surface} from './crew/sculpt.js'
import {face} from './crew/faces.js'
import {emit} from './effects.js'

// Shoulder radius, waist radius, hip height, neck rise, trousers and belt.
const builds={
  Kaido:[1.21,.69,1.58,.65,'navy','purple'],
  Yamato:[.74,.44,2.08,.67,'red','purple'],
  Marco:[.65,.43,1.94,.63,'blue','gold'],
  Kaku:[.84,.49,1.96,2.14,'black','white'],
  Jabra:[.89,.51,1.72,.64,'gray','red'],
  Dalton:[1.03,.62,1.63,.65,'ink','gold'],
  Pell:[.69,.46,1.99,.75,'white','purple'],
  Chaka:[.81,.49,1.88,.75,'cream','gold'],
  'Miss Merry Christmas':[.84,.86,1.01,.51,'brown','white'],
  'X Drake':[.93,.55,1.78,.78,'navy','orange'],
  Jack:[1.29,.82,1.55,.77,'black','gold'],
  King:[.85,.54,1.94,.83,'ink','gray'],
  Queen:[1.05,1.02,1.34,1.66,'ink','gold'],
  Ulti:[.67,.43,2.04,.61,'blue','pink'],
  'Page One':[.82,.48,1.77,.76,'black','red'],
  Sasaki:[1.08,.69,1.5,.67,'wine','black'],
  'Who’s-Who':[.92,.52,1.88,.64,'black','gold'],
  Loki:[1.11,.65,1.92,.77,'brown','gold'],
  Killingham:[.79,.47,2.06,1.09,'ink','gold']
}

function muzzle(p,c,k){
  const long=['wolf','rex','sail','dragon','kirin'].includes(k)
  const length=k==='sail'?1.16:long?.97:.76
  const w=k==='mole'?.23:k==='wolf'?.29:.38
  const jaw=['dragon','rex','sail','trike','dome'].includes(k)
  const lip=jaw?'cream':shade(c,1.13)
  sweep(p,lip,[[0,-.16,.19,w,.22],[0,-.21,length-.19,w*.89,.19],[0,-.18,length-.025,w*.61,.13],[0,-.17,length,0,0]])
  p.ball('wine',0,-.275,length-.227,w*.88,.073,.237)
  p.ball(lip,0,-.35,length-.29,w*.79,.105,.268)
  if(!jaw)p.ball(k==='mole'?'pink':ink,0,-.064,length-.054,.129,.079,.084)
  for(const s of sides){
    if(jaw)p.ball(ink,s*.129,-.095,length-.049,.043,.027,.02)
    if(jaw||k==='wolf'||k==='cat')for(let j=0;j<3;j++){
      const x=s*w*(.78-j*.13),z=length-.217+j*.076
      p.rod('white',[x,-.203,z],[x*1.04,k==='cat'&&j===0?-.903:-.397,z+.03],k==='cat'&&!j?.091:.051,0)
    }
  }
}

function skull(p,c,k,name){
  const bird=k==='bird'||k==='pterosaur'
  const hair=name==='Yamato'?'white':name==='Loki'||k==='cat'?'pink':k==='dome'?'sky':k==='trike'?'teal':ink
  p.ball(c,0,0,0,.535,.531,.512)
  if(bird){
    const len=k==='bird'?.96:1.55
    sweep(p,'gold',[[0,-.09,.29,.232],[0,-.114,len-.172,.115],[0,-.248,len,0]])
    if(k==='pterosaur')p.rod(c,[0,.236,0],[0,.733,-1.34],.291,0)
  }else if(k==='giraffe'){
    p.box('sand',0,-.174,.476,.708,.37,.571)
    p.box(c,0,-.03,.825,.199,.136,.547)
    p.box(ink,0,-.239,.765,.482,.029,.018)
    p.drum(ink,0,.456,0,.429,.534,.223)
    p.ball(ink,0,.384,.413,.493,.05,.324)
  }else if(k==='mammoth'){
    sweep(p,c,[[0,-.092,.32,.256],[0,-.438,.746,.222],[0,-1.27,1.116,.17],[.416,-1.533,1.298,.147],[.591,-1.318,1.337,.128]])
    p.ball(shade(c),.591,-1.318,1.337,.127,.067,.128)
  }else if(k!=='dome')muzzle(p,c,k)
  if(k==='mole')for(let j=-3;j<=3;j++)p.ball('auburn',j*.124,.394-j*j*.016,-.11,.217)
  if(k==='ox'||k==='wolf'||k==='cat')for(const s of sides)for(let j=0;j<4;j++){
    sweep(p,c,[[s*.358,.178-j*.096,0,.169],[s*.502,.09-j*.101,.029,.135],[s*(.74-.049*j),.18-j*.198,-.085,0]])
  }
  if(name==='Queen'||name==='Jack'||name==='Jabra'){
    for(let i=0;i<11;i++)p.ball(name==='Jabra'?ink:'blond',.083*Math.sin(i*3.1+1.5),.561-i*.163,-.222-Math.min(i*.136,.548),.149)
  }
  if(name==='X Drake')for(let i=0;i<7;i++)p.rod('auburn',[0,.433,.237-i*.1],[0,.753-i*.033,.178-i*.124],.121,0)
  if(name==='Queen'){
    p.rod('brown',[-.204,-.241,.74],[-.749,-.172,1.094],.067)
    p.ball('orange',-.749,-.172,1.094,.062)
  }
  if(name==='Chaka')p.drum('gold',0,-.413,0,.461,.439,.076)
  if(k==='dome'||k==='trike')p.ball(k==='dome'?'ice':c,0,.369,-.182,k==='dome'?.589:.958,.721,.321)
  if(k==='trike')p.rod('cream',[0,-.036,.671],[0,.296,1.074],.134,0)
  if(k==='dome'){
    p.ball('rose',0,-.196,.578,.416,.239,.226)
    for(let i=-2;i<=2;i++)p.ball('white',i*.123,-.168,.8-.011*i*i,.042)
  }
  if(k==='sail')p.ball(ink,0,.391,-.011,.568,.267,.563)
  if(k==='cat')p.ball('red',0,.139,.129,.561,.39,.45)
  if(k==='dragon'||k==='wolf'||k==='dome'||k==='cat'||k==='trike'){
    for(let i=-5;i<=5;i++){
      const x=i*.101
      sweep(p,hair,[[x*.63,.32,-.157,.19],[x,.021,-.411,.204],[x*1.29,-.561,-.583,.156],[x*1.58,-1.09+.13*Math.cos(i*3),-.735,0]])
    }
  }
  for(const s of sides){
    const z=k==='cat'?.514:.434
    p.ball('white',s*.247,.092,z,.15,.091,.058).rotation.z=s*.235
    p.ball(ink,s*.226,.091,z+.048,.044,.069,.023)
    p.rod(ink,[s*.102,.148,z+.065],[s*.427,.272,z-.114],.046,.026)
    if(['Queen','Miss Merry Christmas','Jabra'].includes(name)){
      p.ball(ink,s*.237,.103,.501,.179,.129,.043)
      p.rod('silver',[0,.119,.527],[s*.1,.119,.527],.019)
    }
    if(['cat','wolf','ox','kirin','giraffe'].includes(k)){
      const tip=k==='wolf'?.946:.557
      p.rod(c,[s*.331,.277,0],[s*.649,tip,-.106],.199,.021)
      p.ball('rose',s*.437,.396,.076,.079,.118,.049).rotation.z=-s*.69
    }
    if(k==='giraffe'){
      p.rod('brown',[s*.143,-.115,.755],[s*.175,-.124,.762],.03)
      p.box('brown',s*.412,.021,.291,.083,.176,.109).rotation.y=s*.77
      p.rod(c,[s*.252,.5,0],[s*.287,.759,0],.07)
      p.ball('brown',s*.287,.759,0,.099)
    }
    if(k==='mammoth'){
      p.ball(c,s*.676,.03,-.138,.476,.612,.17)
      sweep(p,'cream',[[s*.239,-.261,.31,.162],[s*.499,-.641,.976,.126],[s*.869,-.498,1.361,.093],[s*.912,.215,1.552,0]])
    }
    if(k==='trike')p.rod('cream',[s*.352,.27,.25],[s*.61,.934,1.047],.162,0)
    if(k==='dragon'||k==='ox'||k==='kirin'||k==='dome'||name==='Yamato'){
      const r=k==='dragon'?1.37:k==='ox'?1:.647
      sweep(p,name==='Yamato'?'red':'cream',[[s*.29,.291,0,.156],[s*r*.77,.528,0,.119],[s*r,1.104,-.245,0]])
    }
    if(name==='Kaido')sweep(p,ink,[[0,-.102,.947,.043],[s*.562,-.29,1,.049],[s*1.12,-.141,.895,0]])
    if(name==='Pell')p.line('purple',.029,[s*.29,.061,.445],[s*.372,-.117,.369],[s*.341,-.302,.269])
  }
}

function flight(p,c,s,r,bat,phoenix){
  const wrist=[s*(r+1.23),.728,-.33]
  sweep(p,c,[[s*r*.69,0,0,.248],[s*(r+.542),.257,-.189,.198],[...wrist,.143],[s*(r+2.55),1.099,-.492,0]])
  for(let j=0;j<14;j++){
    const t=j/13,x=r*.74+t*1.713,y=t*.87
    const end=[s*(x+.47+1.18*t),y-1.68+1.47*t*t,-.61]
    sweep(p,bat?shade(c,1.58):j%2?c:shade(c,.84),[[s*x,y,-.25*t,.16],[s*x*.59+end[0]*.41,y*.59+end[1]*.41,-.347,.263],[...end,0]])
    if(phoenix){
      sweep(p,j%3?0x53ebfd:'gold',[[s*x,y,.056,.075],[s*x*.59+end[0]*.41,y*.59+end[1]*.41,-.093,.079],[...end,0]])
      emit(p,'fire',...end,.299,.881,'sky','gold')
    }
    if(!bat)p.ball(c,s*(x+.19),y-.196,-.094,.152,.381,.097).rotation.z=s*.863
  }
}

function hindLeg(p,s,c,k,w,h,pants){
  const hoof=['giraffe','kirin','ox'].includes(k)
  const bird=k==='bird'||k==='pterosaur'
  const x=s*(w+.15),leg=bird?'gold':c
  const foot=hoof?ink:leg
  sweep(p,pants,[[s*w*.49,0,0,w*.51],[s*w*.62,-.31,.028,w*.55],[x,-h*.51,.187,w*.419],[x,-h*.61,.127,w*.386]])
  sweep(p,leg,[[x,-h*.54,.167,w*.36],[x,-h*.76,-.119,w*.303],[x,.13-h,0,w*.259]])
  p.ball(foot,x,.165-h,.086,w*.38,.163,.281)
  const count=hoof?2:3
  for(let i=0;i<count;i++){
    const j=i-(count-1)/2
    p.ball(foot,x+j*.145,.111-h,.247,.098,.111,.193)
    if(!hoof)p.rod(bird?ink:'cream',[x+j*.145,.116-h,.348],[x+j*.195,.032-h,bird?.619:.515],.063,0)
  }
}

function forelimb(p,s,c,k,name,r){
  const hoof=['giraffe','kirin','ox'].includes(k)
  const metal=name==='Queen'&&s>0
  const color=metal?'gray':c
  const guard=name==='Kaido'||name==='Yamato'
  const reach=guard?0:k==='mole'?.27:k==='wolf'?.21:k==='giraffe'?.08:s<0?.145:.04
  const a=r*(k==='ox'||k==='trike'?.38:.34),b=r+.322
  const hand=[s*(b+.139+reach),-1.228+reach*1.6,.529+reach]
  p.ball(c,s*r*.884,0,0,a*1.29,a*1.24,a*1.15)
  sweep(p,color,[[s*r*.89,0,0,a],[s*(r+.21),-.232,.025,a*1.09],[s*b,-.69,.094,a*.79],[s*(b+.118),-.915,.263,a*1.08],[...hand,a*.649]])
  if(k==='giraffe'){
    // Wrap patches around the deltoid rather than using raised dots.
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4
      surface(p,'brown',14,3,(u,v)=>{
        const t=u*Math.PI*2,lat=.32+.32*Math.sin(t)*v+.188*Math.sin(i*3)
        const lon=angle+.314*Math.cos(t)*v
        return [s*r*.884+a*1.314*Math.sin(lon)*Math.cos(lat),a*1.27*Math.sin(lat),a*1.19*Math.cos(lon)*Math.cos(lat)]
      })
    }
  }
  const palm=hoof?ink:color
  const [u,v,z]=hand
  p.ball(palm,u,v,z,a*.943,a*.871,a*.772)
  if(hoof){
    for(const j of sides)p.ball(ink,u+j*a*.468,v-a*.474,z+.081,a*.456,a*.592,a*.65)
  }else{
    for(let i=-1.5;i<=1.5;i++){
      const dx=i*a*.41
      p.ball(palm,u+dx,v-a*.471,z+a*.424,a*.252,a*.621,a*.346)
      sweep(p,metal?'silver':'cream',[[u+dx,v-a*.68,z+a*.59,.059],[u+dx,v-a,z+a*.779,.041],[u+dx,v-a*(k==='mole'?2.17:1.28),z+a*.55,0]])
    }
    p.ball(palm,u-s*a*.741,v,z+a*.49,a*.379,a*.592,a*.326).rotation.z=-s*.55
  }
}

export function hybrid(root,parts,name,awake){
  const [base,k]=species[name]
  const [width,w,h,rise,pants,belt]=builds[name]
  const r=awake?width*.82:width
  const c=name==='Kaido'?0x518ec0:name==='Yamato'?0xd5e9f2:base
  const bird=k==='bird'||k==='pterosaur'
  const p=parts(parts(root).group('Hybrid body',0,h,0))
  const height=k==='mole'?1.06:awake?1.69:1.43
  const chest=parts(p.group('Shoulders',0,height,0))
  const d=w*.79
  const round=k==='mole'||name==='Queen'
  const coat=name==='Marco'?'skin':name==='Queen'||k==='pterosaur'?ink:k==='mole'?'orange':c
  const torso=[[-.19,0,0],[-.103,w,d],[.24,w*.974,d],[height*.5,round?w*1.13:r*.802,round?d*1.34:r*.513],
    [height-.17,r,r*.584],[height+.085,r*.912,r*.481],[height+.233,r*.47,r*.337],[height+.25,0,0]]
  form(p,coat,torso)
  if(!round&&!bird){
    // Follow the rib cage down to the belt, with relief along the chest and abdomen.
    const bib=['cat','wolf','dragon','rex','sail','trike'].includes(k)?'sand':shade(c,1.14)
    surface(p,bib,38,36,(u,v)=>{
      const [y,rx,rz]=sample(torso,.265+v*.464)
      const width=.534+.528*Math.exp(-((v-.738)**2)*23)
      const a=(u*2-1)*width
      const relief=Math.sin(Math.PI*u)*Math.sin(Math.PI*v)*Math.min(1,Math.abs(a)*11)
      const muscle=v>.52?.133*Math.sin((v-.52)*6.54):.061*Math.abs(Math.sin(v*18))
      return [rx*Math.sin(a),y,rz*Math.cos(a)+.008+relief*muscle]
    },true)
  }
  form(p,belt,[[-.12,w*1.02,d*1.03],[.015,w*1.064,d*1.071],[.163,w*1.012,d*1.041]])
  p.ball('gold',0,.01,d*1.065,.149,.139,.043)
  // Fit the belt edges and fasteners to the waist, including the rear view.
  for(const s of sides){
    form(p,shade(belt,.68),[[.019+s*.103,w*1.044,d*1.066],[.045+s*.103,w*1.046,d*1.068]])
    for(let j=1;j<=4;j++){
      const a=s*j*.672
      p.ball('gold',w*1.065*Math.sin(a),.018,d*1.075*Math.cos(a),.036)
    }
  }
  if(name==='Kaku'){
    const suit=awake?'white':ink
    surface(p,suit,48,32,(u,v)=>{
      const [y,x,z]=sample(torso,.277+v*.54)
      const opening=.034+.58*v**4,a=opening+u*(Math.PI*2-2*opening)
      return [Math.sin(a)*(x+.024),y,Math.cos(a)*(z+.089)]
    },true)
    sweep(chest,awake?ink:'white',[[0,.121,.314,.096],[0,-.183,.524,.048],[0,-.64,.484,.087],[0,-.753,.423,0]])
  }
  if(name==='Yamato')for(const s of sides){
    sweep(p,'purple',[[0,.07,-d,.101],[s*.73,.32,-.53,.118],[s*.896,.036,-.629,.119],[0,.041,-d,.084]])
  }
  if(name==='Queen')for(let j=0;j<4;j++){
    const stripe=Array.from({length:5},(_,i)=>{
      const [y,rx,rz]=sample(torso,.31+j*.091+i*.009)
      return [y,rx+.012,rz+.012]
    })
    form(p,'white',stripe)
  }
  for(const s of sides){
    const kick=name==='Kaku'&&!awake&&s>0
    hindLeg(kick?joint(p,parts,'Kicking hip',w*.49,0,0):p,s,c,k,w,h,pants)
    if(!bird)forelimb(joint(chest,parts,'Forelimb',s*r*.884,0,0),s,c,k,name,r)
    if(bird||name==='Loki'){
      const wing=parts(chest.group('Wing',0,0,name==='Loki'?-.28:0))
      flight(wing,c,s,r,k!=='bird',name==='Marco')
    }
    if(name==='Dalton'||name==='X Drake')chest.ball('navy',s*r,-.003,-.03,r*.426,.273,.462)
    if(name==='Jack'||name==='Kaido')for(let j=0;j<6;j++)chest.ball(name==='Jack'?'cream':ink,s*(r*.644+j*.11),.152+.063*Math.sin(j),-.164,.236)
    if(name==='Yamato')p.ball('purple',s*.477,.102,-.41,.349,.388,.186)
    if(name==='Marco')chest.ball('purple',s*.488,-.433,0,.184,.692,.355).rotation.z=s*.197
    if(k==='mole')chest.ball('white',s*.186,-.394,.747,.212,.123,.064).rotation.z=s*.384
  }
  if(name==='Yamato'||name==='Ulti'){
    form(p,name==='Yamato'?'red':'blue',[[-.594,.76,.53],[-.377,.65,.496],[-.021,.449,.364]],{folds:18,ripple:.057})
    if(name==='Ulti')for(const s of sides){
      chest.ball('rose',s*.131,.094,.386,.175,.094,.047).rotation.z=s*.373
      sweep(chest,'white',[[s*.21,.139,0,.129],[s*.681,.081,-.084,.176],[s*.858,-.339,-.342,.111],[s*.978,-1.826,-.689,0]])
    }
  }
  const neck=awake?rise*.64:rise
  const reach=round?.604:k==='giraffe'?.228:.326
  const path=[[0,0,0,r*.39],[0,neck*.4,reach*.21,r*.304],[0,neck*.771,reach*.721,r*.266],[0,neck,reach,.245]]
  sweep(chest,name==='Marco'?'skin':c,path,24)
  if(name==='Queen'){
    for(let j=0;j<9;j++){
      const a=sample(path,.15+j*.077),b=sample(path,.216+j*.077)
      chest.rod(j%2?'gray':'ink',a.slice(0,3),b.slice(0,3),a[3]+.042,b[3]+.042)
    }
  }
  if(k==='giraffe'){
    for(let j=0;j<8;j++){
      const [,y,z,a]=sample(path,.151+j*.098)
      around(5,(_,__,i)=>{
        const angle=i*2*Math.PI/5+j*.597
        surface(chest,'brown',18,4,(u,v)=>{
          const phi=2*Math.PI*u
          const t=.151+j*.098+.043*Math.sin(phi)*v
          const [,height,depth,radius]=sample(path,t)
          const lon=angle+.464*Math.cos(phi)*v*(1+.11*Math.cos(3*phi+i))
          return [Math.sin(lon)*(radius+.005),height,depth+Math.cos(lon)*(radius+.005)]
        })
      })
      chest.ball('brown',0,y,z-a,.073,.156,.08)
    }
    for(const s of sides){
      chest.line(awake?'white':'ink',.037,[s*.116,.204,.279],[s*.256,-.218,.453],[s*.446,-.109,.417])
      if(!awake){
        chest.rod('silver',[s*.472,-.743,-.356],[s*.861,.472,-.559],.042)
        chest.rod('brown',[s*.861,.472,-.559],[s*.927,.733,-.602],.045)
        chest.ball('gold',s*.861,.472,-.559,.091,.052,.11)
      }
    }
  }
  if(name==='Marco'){
    const q=parts(chest.group('Portrait',0,neck,reach))
    face(q,'Zoro','skin',({pen,oval,mouth})=>{
      for(const s of sides){
        oval('white',s*.171,-.039,.109,.039)
        oval(ink,s*.163,-.039,.028,.034,.012)
        pen(ink,.011,[[s*.063,-.021],[s*.159,.008],[s*.28,.016]])
        pen('brown',.014,[[s*.067,.056],[s*.162,.087],[s*.303,.083]])
        q.ring('silver',s*.166,-.044,.43,.137,.016)
      }
      pen(ink,.009,[[-.128,mouth],[0,mouth-.017],[.131,mouth+.014]])
    })
    q.rod('silver',[-.04,-.033,.434],[.04,-.033,.434],.013)
    q.ball('blond',0,.287,-.109,.408,.278,.394)
    for(let i=-3;i<=3;i++)sweep(q,'blond',[[i*.084,.319,-.014,.117],[i*.097,.59,.049,.089],[i*.113,.93-i*i*.033,-.169,0]])
    chest.line('blue',.027,[-.214,-.366,.378],[0,-.489,.364],[.214,-.366,.378])
    chest.rod('blue',[0,-.24,.381],[0,-.714,.351],.029)
  }else{
    const head=chest.group('Head',0,neck,reach)
    head.scale.setScalar(Math.max(.918,Math.min(1.279,r*1.17)))
    if(name==='Loki')lokiHead(parts(head))
    else skull(parts(head),c,k,name)
  }
  if(!bird&&k!=='mole'){
    const tail=[[0,.021,-d*.61,r*.29],[.21,-.217,-d-.688,r*.224],[.868,-.394,-d-1.181,r*.163],[1.592,-.171,-d-1.48,.087],[1.97,.543,-d-1.514,0]]
    sweep(p,c,tail)
    if(k==='sail'||k==='dragon')for(let j=0;j<10;j++){
      const [x,y,z,a]=sample(tail,j*.097)
      p.rod(k==='sail'?'rose':ink,[x,y,z],[x,y+a*2.9,z-.099],a*.71,0)
    }
  }
  if(k==='sail')for(let j=0;j<8;j++)p.rod('rose',[0,j*.212,-.207],[0,j*.218,-1.23+.026*(j-4)**2],.173,.049)
  if(name==='Kaido'||name==='Yamato'){
    const x=r+.461
    const end=[x+.931,.753,.23]
    chest.rod('brown',[x-.24,-1.738,.606],end,.062)
    chest.rod(ink,[x+.45,-.27,.385],end,.149,.22)
    chest.ball(ink,...end,.218)
    for(let j=0;j<5;j++)around(6,(a,b)=>{
      const y=-.168+j*.212,u=x+(y+1.228)*.47,z=.529-(y+1.228)*.151
      chest.rod('silver',[u+a*.13,y,z+b*.13],[u+a*.321,y-a*.112,z+b*.321],.061,0)
    })
  }
  if(awake&&name==='Kaku'){
    for(const s of sides){
      for(let i=0;i<6;i++){
        const t=i/5
        sweep(chest,ink,[[s*(.53+.42*t),.081,-.238,.167],[s*(.867+.356*t),.441+.51*t,-.268,.139],[s*(.781+.33*t),.713+.52*t,-.296,.096],[s*(1.015+.458*t),.824+.73*t,-.381,0]])
      }
      sweep(chest,ink,[[s*.622,.112,.151,.117],[s*.933,.318,.341,.104],[s*1.155,-.063,.323,.084],[s*.934,-.417,.383,0]])
    }
  }
  if(awake||name==='Yamato')clouds(parts(chest.group('Cloud mantle',0,.303,0)),awake?'ink':'white')
  if(name==='King'){
    emit(chest,'fire',0,.383,-.674,.812,2.18,'orange','gold')
    for(const s of sides){
      chest.line('silver',.028,[s*.568,.004,.364],[s*.258,-.369,.526],[0,-.939,.412])
      for(let j=0;j<4;j++)chest.rod('silver',[s*(.478+j*.112),.094,0],[s*(.546+j*.119),.438,0],.081,0)
    }
  }
}
