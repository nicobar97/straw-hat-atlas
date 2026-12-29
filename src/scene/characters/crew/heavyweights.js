import {around,sides} from '../shapes.js'
import {form,ink,limb,sample,shoe,strip,sweep,fist} from './sculpt.js'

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

function frankyHead(p,parts){
  const q=parts(p.group('Portrait',0,5.886,.345))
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
  q.rod(steel,[0,.056,.321],[0,-.12,.456],.052,.107,4)
  q.ball(ink,0,-.284,.372,.21,.168,.04)
  q.ball('white',0,-.265,.382,.19,.133,.04)
  q.line(ink,.009,[-.186,-.234,.384],[0,-.306,.424],[.186,-.234,.384])
}

export function franky(p,parts){
  form(p,flesh,[[2.18,.43,.42],[2.67,.67,.462],[3.46,.883,.596],[4.53,1.355,.72],
    [5.21,1.468,.715],[5.58,.953,.621],[5.835,.33,.378],[5.86,0,0]])
  form(p,red,[[2.057,0,0],[2.159,.418,.426],[2.493,.71,.51],[2.622,.707,.511],[2.64,.643,.45]])
  const shirt=[[2.824,1.31,.76,0,-.09,.75],[3.53,1.27,.785,0,-.089,.779],
    [4.34,1.482,.833,0,0,.722],[5.26,1.57,.82,0,0,.722],[5.61,1.116,.722,0,0,.733],[5.825,.491,.51,0,0,.904]]
  form(p,red,shirt,{folds:12,ripple:.033,segments:84})
  function print(a,t){
    const [y,w,d,,z]=sample(shirt,t)
    const f=1+.033*Math.cos(12*a+t*1.35)
    return [Math.sin(a)*(w*f+.02),y,z+Math.cos(a)*(d*f+.02)]
  }
  for(const s of sides){
    const knee=[s*.858,1.252,.132],ankle=[s*.795,.225,.037]
    limb(p,flesh,[s*.423,2.411,0],knee,[[0,.308],[.31,.327],[.8,.244],[1,.181]])
    limb(p,steel,[s*.669,1.766,.082],knee,[[0,.268],[.82,.216],[1,.19]])
    p.ball(red,...knee,.216)
    p.ball(cyan,knee[0],knee[1],.275,.153,.153,.083)
    p.ring('silver',knee[0],knee[1],.312,.137,.03)
    limb(p,flesh,knee,ankle,[[0,.129],[.32,.19],[.87,.112],[1,.118]])
    p.rod(steel,[s*.972,1.17,.136],[s*.859,.226,.103],.089,.071)
    p.drum(steel,ankle[0],.299,.042,.165,.161,.132)
    shoe(p,parts,ankle[0],0,s,flesh,'bare',.978)
    p.ball(flesh,s*.589,4.636,.493,.703,.482,.321).rotation.z=s*.13
    for(let i=0;i<3;i++)p.ball(flesh,s*(.259-i*.02),4.017-i*.46,.558-i*.065,.288-i*.019,.263,.173)
    for(const angle of [1.035,1.63,2.38,2.941])for(let i=0;i<4;i++){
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
    strip(p,red,[[s*.401,5.76,.41],[s*.94,5.496,.694],[s*1.052,4.525,.65]],
      [[s*.519,5.74,.406],[s*1.38,5.225,.667],[s*1.057,4.525,.655]])
    p.rod(steel,[s*1.107,5.067,0],[s*1.512,5.135,0],.821,.832)
    for(let k=0;k<5;k++)p.ball('silver',s*1.182,4.56+k*.244,.81-.042*(k-2)**2,.067)
    battleArm(p,parts,s)
  }
  frankyHead(p,parts)
}

const blue=0x8bc4f3,linen=0xd5e1cf,orange=0xe88026
function fishHead(p,parts){
  const q=parts(p.group('Portrait',0,5.447,.179))
  q.ball(ink,0,.487,-.184,.539,.584,.448)
  q.drum('gold',0,.932,-.211,.209,.204,.12)
  around(10,(x,z)=>q.ball(ink,.132*x,1.103,.133*z-.211,.129,.232,.129))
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
function kimono(p){
  const robe=[[.949,1.439,1.153,0,0,0],[1.861,1.544,1.287,0,0,0],[2.769,1.722,1.414,0,0,0],
    [3.58,1.705,1.366,0,0,.263],[4.471,1.517,1.09,0,0,.59],[5.256,1.198,.791,0,0,.939]]
  const folds=21,ripple=.014
  form(p,linen,robe,{folds,ripple,segments:112})
  function cloth(a,t,lift=.016){
    const [y,w,d]=sample(robe,t)
    const f=1+ripple*Math.cos(folds*a+t*1.35)
    return [Math.sin(a)*(w*f+lift),y,Math.cos(a)*(d*f+lift)]
  }
  for(const [a,t] of [[-.8,.058],[.128,.104],[.85,.181],[-1.16,.292],[-.462,.282],[.369,.314],
    [-1.22,.557],[-.655,.639],[.661,.568],[1.19,.704],[-1.122,.793],[-.312,.513],[1.33,.059]]){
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

export function jinbe(p,parts){
  form(p,0x1d1b2a,[[.519,2.419,1.531,0,-.237,1.556],[1.493,2.378,1.51,0,-.191,1.519],
    [3.249,2.15,1.369,0,-.145,1.291],[4.892,1.738,1.144,0,-.095,1.061],[5.328,1.205,.86,0,0,.833],[5.46,.392,.491,0,0,.719]],
    {folds:18,ripple:.039,distort:([x,y,z],a,t)=>[x,y+.175*Math.cos(9*a)*(1-t),z]})
  form(p,blue,[[2.749,1.36,1.221],[3.528,1.524,1.316],[4.329,1.38,1.112],[5.069,1.206,.798],[5.521,.701,.597],[5.677,0,0]])
  const stamp=parts(p.group('Sun Pirates',0,3.816,1.27))
  stamp.ball(0xa61e34,0,0,0,.248,.251,.066).rotation.x=-.24
  around(10,(x,y)=>stamp.rod(0xa61e34,[x*.209,y*.209,.029-y*.054],[x*.36,y*.36,.026-y*.103],.061,.012))
  kimono(p)
  for(const s of sides){
    const x=s*.893
    limb(p,blue,[x,.286,0],[s*.798,1.546,0],[[0,.182],[.323,.216],[.689,.336],[1,.422]])
    const g=p.group('Geta',x,0,0),q=parts(g)
    g.rotation.y=s*.221
    for(const z of [-.132,.334])q.box('brown',0,.102,z,.561,.188,.107)
    q.box('tan',0,.21,.115,.619,.111,.959)
    q.ball(blue,0,.361,.179,.269,.133,.361)
    for(let i=-2;i<=2;i++)q.ball(blue,i*.091,.317,.529-s*.026*i,.061,.071,.091)
    for(const j of sides)q.line(ink,.034,[0,.358,.528],[j*.116,.486,.326],[j*.29,.266,.076])
    const shoulder=[s*1.189,4.563,0],wrist=[s*1.918,2.619,.333]
    limb(p,blue,shoulder,wrist,[[0,.346],[.7,.342],[.981,.198],[1,.182]])
    limb(p,linen,shoulder,wrist,[[0,.345],[.251,.481],[.637,.534],[.723,.539],[.746,.461],[.717,.022]])
    for(let i=-2;i<=2;i++)sweep(p,ink,[[s*1.677,3.478,.689,.011],[s*(1.654+.093*i),3.798,.637,.043],[s*(1.527+.153*i),4.119-.128*Math.abs(i),.533,.001]])
    fist(p,parts,wrist,blue,1.454,s*.18)
  }
  fishHead(p,parts)
}
