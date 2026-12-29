import {boot,headwear,mantle} from './outfits.js'
import {around,sides} from '../shapes.js'
import {joint,brass,form,ink,limb,sample,shoe,strip,sweep,fist} from './sculpt.js'

const red=0xba1b25,cyan=0x5dd8ec,steel=0x8596ad,flesh=0xf5b481

// Fit the designation to the curve of each shoulder plate.
function shoulder(p,parts,s){
  const g=p.group('BF-37',s*1.94,5.26,0),q=parts(g)
  g.rotation.z=s*.37
  q.ball(red,0,0,0,.958)
  q.drum(ink,0,-.12,0,.971,.926,.285)
  q.drum('sun',0,-.12,0,.976,.946,.208)
  const letters=[
    [[0,0],[0,2],[.86,2],[1,1.56],[.74,1],[0,1],[.85,1],[1,.44],[.8,0],[0,0]],
    [[0,0],[0,2],[1,2]],[[0,1],[.86,1]],
    [[0,1],[1,1]],
    [[0,2],[1,2],[.65,1],[1,.51],[.81,0],[0,0]],[[0,2],[1,2],[.21,0]]
  ]
  for(const [i,path] of letters.entries()){
    const points=path.map(([x,y])=>{
      const a=([0,1,1,2,3,4][i]-2)*.166+(x-.5)*.094,r=.964+y*.013
      return [Math.sin(a)*r,-.197+y*.075,Math.cos(a)*r]
    })
    points.slice(1).forEach((pt,j)=>q.rod(ink,points[j],pt,.018))
  }
}

function battleArm(p,parts,s){
  shoulder(p,parts,s)
  const elbow=[s*2.35,4.14,.02]
  limb(p,steel,[s*2.03,5,0],elbow,[[0,.44],[.77,.409],[1,.33]])
  p.ball(ink,...elbow,.445)
  const g=p.group('Battle arm',...elbow),q=parts(g)
  g.rotation.order='ZXY'
  g.rotation.z=s*.245
  g.rotation.x=s<0?-2.13:-.51
  q.drum(steel,0,-.14,0,.48,.56,.27)
  form(q,cyan,[[-1.85,0,0],[-1.85,.54,.52],[-1.74,.65,.6],[-.37,.68,.62],[-.255,.61,.58],[-.24,0,0]],{
    distort:([x,y,z],a)=>[x*(1+.36*Math.cos(a)**2),y,z*(1+.36*Math.sin(a)**2)]
  })
  for(const y of [-.35,-1.73])q.ring(0x298ba6,0,y,0,.625,.034,true)
  const emblem=q.group('Star',0,-1.02,.632)
  parts(emblem).star(0x113569,0,0,0,.565)
  for(const j of sides){
    q.box(steel,j*.65,-1.39,0,.054,.4,.32)
    q.box(ink,j*.684,-1.39,0,.025,.31,.217)
    q.ball('silver',j*.675,-.57,0,.046,.118,.118)
  }
  q.drum(ink,0,-1.876,0,.445,.445,.19)
  q.ball(red,0,-2.16,0,.47,.407,.409)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.21
    for(const [y,z] of [[-2.127,.277],[-2.38,.22],[-2.46,.005]]){
      q.ball(0xe63c47,x,y,z,.117,.158,.155)
    }
  }
  q.ball(red,-s*.34,-2.11,.286,.168,.323,.162).rotation.z=s*.64
}

function frankyHead(p,parts,look){
  const portrait=p.group('Portrait',0,5.926,.388)
  portrait.scale.setScalar(1.134)
  const q=parts(portrait)
  form(q,flesh,[[-.679,0,0,0,.233],[-.623,.191,.23,0,.135],[-.44,.252,.293,0,.084],
    [-.15,.301,.32],[.125,.285,.323],[.302,.237,.256],[.388,0,0]])
  form(q,cyan,[[.104,.297,.326],[.253,.285,.305],[.376,.153,.18],[.4,0,0]])
  for(const s of sides){
    q.ball(flesh,s*.293,-.018,0,.063,.12,.099)
    sweep(q,ink,[[s*.32,.103,.096,.021],[s*.226,.088,.238,.024],[s*.02,.042,.333,.015]])
    strip(q,ink,[[s*.012,.061,.346],[s*.153,.102,.315],[s*.286,.114,.198]],
      [[s*.022,.051,.348],[s*.155,-.031,.32],[s*.286,.109,.201]])
    q.line('white',.007,[s*.108,.065,.336],[s*.19,.074,.294])
    sweep(q,steel,[[s*.271,.029,.147,.044],[s*.28,-.189,.173,.041],[s*.197,-.524,.285,.02]])
    q.ball('silver',s*.265,-.156,.22,.022)
    sweep(q,0x714037,[[s*.122,-.55,.34,.002],[s*.067,-.603,.377,.049],[0,-.728,.33,.001]])
  }
  if(look?.has('pomp')){
    for(let i=-4;i<=4;i++){
      const x=i*.061
      sweep(q,cyan,[[x*.42,.068,-.239,.069],[x,.31,-.063,.093],[x,.46,.324,.127],[x,.509,.579,.117],[x,.428,.713,.029]])
    }
  }else if(look)headwear(q,look)
  q.rod(steel,[0,.056,.321],[0,-.12,.456],.052,.107,4)
  // The upper and lower teeth follow the open jaw.
  q.ball(ink,0,-.339,.37,.199,.209,.061)
  q.ball(0x932941,0,-.342,.385,.169,.18,.057)
  q.ball(0xee7075,0,-.432,.421,.124,.062,.032)
  for(const s of sides){
    const y=s===1?-.204:-.49
    q.line('white',.034,[-.132,y-s*.031,.409],[0,y,.434],[.132,y-s*.031,.409])
  }
}

function originalArm(p,parts,s,shirt){
  const elbow=[s*1.791,4.049,.021],wrist=[s*1.973,2.526,.573]
  p.ball(shirt,s*1.386,5.067,0,.465,.556,.543)
  limb(p,flesh,[s*1.426,5.136,0],elbow,[[0,.315],[.496,.329],[1,.233]])
  limb(p,flesh,elbow,wrist,[[-.081,.206],[.072,.446],[.431,.523],[.88,.425],[1,.232]])
  for(const t of [.126,.782])limb(p,ink,elbow,wrist,[[t,.493],[t+.014,.493]])
  const star=p.group('Forearm star',s*1.875,3.376,.761)
  star.rotation.x=-.342
  parts(star).star(0x1b4890,0,0,0,.376)
  fist(p,parts,wrist,flesh,2.056,s*.171)
}

export function franky(p,parts,key,look){
  const fabric=look?.top??red
  form(p,flesh,[[2.18,.43,.42],[2.67,.67,.462],[3.46,.883,.596],[4.53,1.355,.72],
    [5.21,1.468,.715],[5.58,.953,.621],[5.835,.33,.378],[5.86,0,0]])
  form(p,look?.bottom??red,[[2.057,0,0],[2.159,.418,.426],[2.493,.71,.51],[2.622,.707,.511],[2.64,.643,.45]])
  const shirt=[[2.824,1.31,.76,0,-.09,.75],[3.53,1.27,.785,0,-.089,.779],
    [4.34,1.482,.833,0,0,.722],[5.26,1.57,.82,0,0,.722],[5.61,1.116,.722,0,0,.733],[5.825,.491,.51,0,0,.904]]
  form(p,fabric,shirt,{folds:12,ripple:.033,segments:84})
  function print(a,t){
    const [y,w,d,,z]=sample(shirt,t)
    const f=1+.033*Math.cos(12*a+t*1.35)
    return [Math.sin(a)*(w*f+.02),y,z+Math.cos(a)*(d*f+.02)]
  }
  for(const s of sides){
    const knee=[s*.858,1.252,.132],ankle=[s*.795,.225,.037]
    limb(p,flesh,[s*.423,2.411,0],knee,[[0,.308],[.31,.327],[.8,.244],[1,.181]])
    if(!look?.early){
    limb(p,steel,[s*.669,1.766,.082],knee,[[0,.268],[.82,.216],[1,.19]])
    p.ball(red,...knee,.216)
    p.ball(cyan,knee[0],knee[1],.275,.153,.153,.083)
    p.ring('silver',knee[0],knee[1],.312,.137,.03)
    }
    limb(p,flesh,knee,ankle,[[0,.129],[.32,.19],[.87,.112],[1,.118]])
    if(!look?.early){
    p.rod(steel,[s*.972,1.17,.136],[s*.859,.226,.103],.089,.071)
    p.drum(steel,ankle[0],.299,.042,.165,.161,.132)
    }
    if(look?.has('tech'))boot(p,ankle[0],0,fabric,1.58)
    shoe(p,parts,ankle[0],0,s,flesh,'bare',.978)
    if(!look?.has('shirt')&&!look?.has('hat')&&!look?.has('tech'))p.ball(flesh,s*.589,4.636,.493,.703,.482,.321).rotation.z=s*.13
    for(let i=0;i<3;i++)p.ball(flesh,s*(.259-i*.02),4.017-i*.46,.558-i*.065,.288-i*.019,.263,.173)
    if(!look||look.early)for(const angle of [1.035,1.63,2.38,2.941])for(let i=0;i<4;i++){
      const t=.017+i*.184,a=s*angle
      p.line('brown',.024,print(a,t),print(a-.04,t+.059),print(a,t+.099))
      for(const j of [-2,-1,0,1,2]){
        sweep(p,0x349761,[[...print(a,t+.092),.017],[...print(a+j*.068,t+.131),.046],[...print(a+j*.103,t+.124-.019*Math.abs(j)),.001]],7)
      }
    }
    const a=[s*.7,2.803,.18],b=[s*.831,4.532,.797],d=[s*.495,5.51,.596]
    p.line(0x894637,.014,a,b,d)
    for(let i=1;i<17;i++){
      const [x,y,z]=sample([a,b,d],i/17)
      p.rod(0x894637,[x-.051,y+.017,z],[x+.051,y-.017,z],.009)
    }
    strip(p,fabric,[[s*.401,5.76,.41],[s*.94,5.496,.694],[s*1.052,4.525,.65]],
      [[s*.519,5.74,.406],[s*1.38,5.225,.667],[s*1.057,4.525,.655]])
    if(look?.early){
      originalArm(joint(p,parts,'Iron arm',s*1.38,5.1,0),parts,s,fabric)
      if(look.id==='water')p.star(look.trim,s*.923,5.12,.748,.153)
      if(look.id==='grove')p.line(look.trim,.037,[s*.609,5.612,.581],[s*.975,5.212,.739],[s*1.049,4.596,.674])
      if(look.id==='bark')around(5,(a,b)=>p.ball('white',s*.963+.082*a,5.144+.082*b,.749,.041,.086,.029).rotation.z=-Math.atan2(a,b))
      continue
    }
    p.rod(steel,[s*1.107,5.067,0],[s*1.512,5.135,0],.821,.832)
    for(let k=0;k<5;k++)p.ball('silver',s*1.182,4.56+k*.244,.81-.042*(k-2)**2,.067)
    battleArm(p,parts,s)
  }
  if(look?.has('tech')||look?.has('shirt')||look?.has('hat')){
    form(p,fabric,[[2.624,1.156,.737],[3.572,1.081,.72],[4.641,1.441,.883],[5.141,1.414,.834],[5.653,.712,.642]])
    if(look.has('tech')){
      p.drum(ink,0,2.814,0,1.18,1.19,.244,.658)
      p.star(brass,0,2.814,.814,.281)
    }else if(look.has('hat')){
      for(const s of sides)strip(p,'white',[[s*.589,5.514,.593],[0,4.524,.913]],[[0,5.384,.789],[0,4.524,.916]])
      p.rod(ink,[0,5.212,.89],[0,4.131,.857],.096,.059)
    }else{
      p.star(look.trim,0,4.342,.894,.365)
      if(look.id==='corrida')p.ring(look.trim,0,4.342,.894,.413,.041)
      if(look.id==='zou')form(p,look.trim,[[2.724,1.162,.752],[2.914,1.153,.764]])
    }
  }
  if(look?.has('towel'))for(const s of sides)sweep(p,'yellow',[[s*.389,5.496,.136,.11],[s*.677,5.357,.692,.146],[s*.782,4.564,.877,.136],[s*.671,3.971,.774,.194]])
  if(look?.has('armor')){
    form(p,'red',[[1.293,.421,.047,0,.594],[2.671,.562,.073,0,.56]])
    for(let i=0;i<3;i++)p.ring(brass,0,2.62+.092*i,0,1.234,.076,true).scale.y=.656
  }
  if(look?.has('kimono')){
    form(p,fabric,[[.651,1.314,.972],[2.942,1.417,.927],[3.544,1.31,.865]],{folds:18,ripple:.039})
    p.drum('white',0,3.341,0,1.412,1.412,.454,.692)
  }
  if(look)mantle(p,look,5.362,1.551,.886,4.424)
  frankyHead(p,parts,look)
}

const blue=0x8bc4f3,linen=0xd5e1cf,orange=0xe88026
function fishHead(p,parts,look){
  const q=parts(p.group('Portrait',0,5.447,.179))
  if(look){
    const mount=q.group('Headwear',0,.169,0)
    mount.scale.setScalar(1.621)
    headwear(parts(mount),look)
  }
  if(look?.has('young')){
    for(let i=-4;i<=4;i++)sweep(q,ink,[[i*.094,.396,-.229,.229],[i*.12,.934,-.172,.191],[i*.136,1.132-.03*i*i,-.832,.011]])
  }else{
  q.ball(ink,0,.487,-.184,.539,.584,.448)
  q.drum('gold',0,.932,-.211,.209,.204,.12)
  around(10,(x,z)=>q.ball(ink,.132*x,1.103,.133*z-.211,.129,.232,.129))
  }
  form(q,blue,[[-.979,0,0],[-.918,.698,.673],[-.57,.984,.817],[-.241,.958,.804],[.146,.773,.686],[.592,.605,.593],[.774,.376,.409],[.808,0,0]])
  for(const s of sides){
    for(let i=0;i<6;i++)q.ball(ink,s*(.399+i*.117),.521-i*.143,-.208,.225,.245,.391)
    q.rod(blue,[s*.798,-.04,.052],[s*1.16,.172,.028],.192,.002)
    q.ball('white',s*.306,.18,.653,.155,.069,.049).rotation.z=s*.211
    q.ball(ink,s*.281,.179,.704,.037,.053,.019)
    sweep(q,ink,[[s*.122,.253,.697,.006],[s*.232,.224,.695,.032],[s*.425,.275,.606,.036],[s*.55,.299,.497,.003]])
    q.line(0x376797,.011,[s*.139,.117,.702],[s*.303,.083,.696],[s*.421,.119,.639])
    sweep(q,0xffe6b3,[[s*.179,.39,.632,.005],[s*.334,.488,.559,.062],[s*.56,.473,.353,.081],
      [s*.614,.269,.405,.071],[s*.733,.198,.442,.065],[s*.795,.269,.372,.059],[s*.735,.31,.361,.007]])
    sweep(q,0xffe6b3,[[s*.522,.454,.346,.031],[s*.704,.026,.477,.051],[s*.79,-.063,.493,.05],[s*.868,.04,.356,.025]])
    sweep(q,'white',[[s*.464,-.328,.703,.117],[s*.498,-.102,.745,.075],[s*.476,.038,.738,.003]])
    q.line(ink,.022,[s*.083,.105,.694],[s*.154,.175,.674],[s*.172,.251,.657])
  }
  q.ball(blue,0,.032,.738,.199,.158,.146)
  for(const s of sides)q.ball(0x37536e,s*.103,-.026,.849,.049,.019,.018).rotation.z=s*.65
  q.line(ink,.024,[-.653,-.315,.608],[-.352,-.143,.778],[0,-.076,.814],[.352,-.143,.778],[.653,-.315,.608])
  for(let i=-3;i<=3;i++)q.ball(ink,.052*i,-.583-.013*Math.abs(i),.817-i*i*.002,.056,.117-.015*Math.abs(i),.051)
  q.line(0x864432,.014,[.374,.393,.592],[.27,.155,.706],[.173,.021,.744])
}

// Place bamboo leaves and lapels directly on the flared robe.
function kimono(p,look){
  const orange=look?.bottom??0xe88026
  const robe=[[.949,1.439,1.153,0,0,0],[1.861,1.544,1.287,0,0,0],[2.769,1.722,1.414,0,0,0],
    [3.58,1.705,1.366,0,0,.263],[4.471,1.517,1.09,0,0,.59],[5.256,1.198,.791,0,0,.939]]
  const folds=21,ripple=.014
  form(p,look?.top??linen,robe,{folds,ripple,segments:112})
  function cloth(a,t,lift=.016){
    const [y,w,d]=sample(robe,t)
    const f=1+ripple*Math.cos(folds*a+t*1.35)
    return [Math.sin(a)*(w*f+lift),y,Math.cos(a)*(d*f+lift)]
  }
  const borders={ford:[.023],fish:[.024,.052],cake:[.035,.068,.103],raid:[.033,.099]}[look?.id]
  if(borders)for(const t of borders){
    const edge=v=>Array.from({length:101},(_,j)=>cloth(j*Math.PI/50,v,.028))
    strip(p,look.trim,edge(t),edge(t+.013))
  }
  for(const [a,t] of [[-.8,.058],[.128,.104],[.85,.181],[-1.16,.292],[-.462,.282],[.369,.314],
    [-1.22,.557],[-.655,.639],[.661,.568],[1.19,.704],[-1.122,.793],[-.312,.513],[1.33,.059]]){
    if(look?.has('plain'))break
    if(look?.has('diamond')){
      const top=cloth(a,t+.093,.064),bottom=cloth(a,t-.012,.064)
      strip(p,look.trim,[top,cloth(a-.121,t+.043,.064),bottom],[top,cloth(a+.121,t+.043,.064),bottom])
      continue
    }
    if(look?.has('stripes')){
      p.line(look.trim,.049,cloth(a,t),cloth(a+.017,t+.084),cloth(a,t+.149))
      continue
    }
    for(let i=-2;i<=2;i++){
      const h=.168-.033*Math.abs(i)
      const path=[[a,t],[a+.058*i,t+h*.492],[a+.087*i,t+h]]
      const edge=sign=>path.map(([angle,v],j)=>cloth(angle+(j===1?.034*sign:0),v))
      strip(p,ink,edge(-1),edge(1))
    }
    p.rod(ink,cloth(a,t-.026),cloth(a,t+.019),.017)
  }
  for(const s of sides){
    const lapel=offset=>Array.from({length:31},(_,i)=>{
      const t=.4+.6*i/30
      return cloth(s*sample(robe,t)[5]+offset,t,.035)
    })
    strip(p,orange,lapel(-.067),lapel(.067))
    p.line(0x6a4836,.013,...lapel(s*.07))
  }
  const hem=offset=>[.001,.117,.26,.4].map(t=>cloth(-.469+offset,t,.033))
  strip(p,orange,hem(-.061),hem(.061))
  form(p,orange,[[2.668,1.707,1.416],[2.719,1.777,1.482],[2.928,1.786,1.463],[2.984,1.692,1.402]])
  p.ring(ink,0,2.788,0,1.784,.017,true).scale.y=.834
  p.ball(orange,0,2.795,1.513,.172,.132,.122)
  for(const s of sides){
    sweep(p,orange,[[0,2.811,1.505,.071],[s*.335,2.651,1.561,.079],[s*.241,2.388,1.603,.087],[s*.048,2.698,1.548,.061]])
    sweep(p,orange,[[s*.041,2.768,1.576,.068],[s*.079,2.386,1.625,.078],[s*.19,2.061,1.608,.081]])
    for(let i=-2;i<=2;i++)p.rod(orange,[s*.19,2.067,1.608],[s*.218+i*.04,1.929,1.59],.024,.012)
  }
}

export function jinbe(p,parts,key,look){
  if(!look||look.has('cape'))form(p,look?.id==='ford'?'red':look?.id==='fish'?ink:look?.bottom??0x1d1b2a,[[.519,2.419,1.531,0,-.237,1.556],[1.493,2.378,1.51,0,-.191,1.519],
    [3.249,2.15,1.369,0,-.145,1.291],[4.892,1.738,1.144,0,-.095,1.061],[5.328,1.205,.86,0,0,.833],[5.46,.392,.491,0,0,.719]],
    {folds:18,ripple:.039,distort:([x,y,z],a,t)=>[x,y+.175*Math.cos(9*a)*(1-t),z]})
  form(p,blue,[[2.749,1.36,1.221],[3.528,1.524,1.316],[4.329,1.38,1.112],[5.069,1.206,.798],[5.521,.701,.597],[5.677,0,0]])
  const stamp=parts(p.group('Sun Pirates',0,3.816,1.27))
  stamp.ball(0xa61e34,0,0,0,.248,.251,.066).rotation.x=-.24
  around(10,(x,y)=>stamp.rod(0xa61e34,[x*.209,y*.209,.029-y*.054],[x*.36,y*.36,.026-y*.103],.061,.012))
  const modern=look?.has('tech')||look?.has('north')
  if(look?.has('beasts'))mantle(p,look,4.824,1.623,1.132,3.911)
  if(modern){
    form(p,look.top,[[2.36,1.746,1.49],[3.164,1.738,1.456],[4.151,1.54,1.261,0,0,.331],[4.777,1.456,1.078,0,0,.611],[5.266,1.133,.819,0,0,.716]])
    if(look.has('tech')){
      for(const s of sides)for(let i=0;i<5;i++){
        const a=s*(i%2?.918:.459),y=2.734+i*.337
        const mount=p.group('Hibiscus',(1.802-.068*i)*Math.sin(a),y,(1.519-.061*i)*Math.cos(a))
        mount.rotation.y=a
        const q=parts(mount)
        around(6,(x,z)=>q.ball('white',x*.115,z*.115,0,.064,.125,.043).rotation.z=-Math.atan2(x,z))
        q.ball('yellow',0,0,.046,.066)
      }
    }else{
      p.drum(ink,0,2.603,0,1.794,1.799,.373,.862)
      p.box(brass,0,2.592,1.574,.511,.417,.114)
      for(let j=0;j<2;j++)around(32,(x,z)=>p.ball('sand',x*1.791,2.412+j*.393,z*1.533,.134))
    }
  }else kimono(p,look)
  for(const s of sides){
    const x=s*.893
    limb(p,blue,[x,.286,0],[s*.798,1.546,0],[[0,.182],[.323,.216],[.689,.336],[1,.422]])
    if(modern){
      p.drum(look.bottom,x,1.827,0,.873,.636,1.954,1.279)
      boot(p,x,0,look.has('tech')?'black':'brown',2.067)
    }else{
    const g=p.group('Geta',x,0,0),q=parts(g)
    g.rotation.y=s*.221
    for(const z of [-.132,.334])q.box('brown',0,.102,z,.561,.188,.107)
    q.box('tan',0,.21,.115,.619,.111,.959)
    q.ball(blue,0,.361,.179,.269,.133,.361)
    for(let i=-2;i<=2;i++)q.ball(blue,i*.091,.317,.529-s*.026*i,.061,.071,.091)
    for(const j of sides)q.line(ink,.034,[0,.358,.528],[j*.116,.486,.326],[j*.29,.266,.076])
    }
    const shoulder=[s*1.189,4.563,0],wrist=[s*1.918,2.619,.333]
    const arm=joint(p,parts,'Karate arm',...shoulder)
    limb(arm,blue,shoulder,wrist,[[0,.346],[.7,.342],[.981,.198],[1,.182]])
    if(look?.has('cuffs'))limb(arm,'silver',shoulder,wrist,[[.801,.381],[.975,.299]])
    limb(arm,look?.top??linen,shoulder,wrist,[[0,.345],[.251,.481],[.637,.534],[.723,.539],[.746,.461],[.717,.022]])
    if(!modern)for(let i=-2;i<=2;i++)sweep(arm,ink,[[s*1.677,3.478,.689,.011],[s*(1.654+.093*i),3.798,.637,.043],[s*(1.527+.153*i),4.119-.128*Math.abs(i),.533,.001]])
    fist(arm,parts,wrist,blue,1.454,s*.18)
  }
  fishHead(p,parts,look)
}
