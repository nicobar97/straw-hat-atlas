import {around,shade,sides} from './shapes.js'
import {joint,sweep,surface,sample} from './crew/sculpt.js'
import {emit} from './effects.js'

function eyes(q,x,y,z,r){
  for(const s of sides){
    q.ball('white',s*x,y,z,r*1.22,r,r*.599)
    q.ball('ink',s*x,y,z+r*.471,r*.567,r*.836,r*.21)
    q.ball('white',s*x-.014,y+r*.353,z+r*.671,r*.199)
  }
}
export function equine(p,parts,c,name,skeleton=false){
  const high=name==='Shelly',pale=name==='Stronger',mane=pale?'silver':skeleton?'ink':shade(c,.598)
  const h=high?2.45:skeleton?1.87:1.55
  if(skeleton){
    sweep(p,c,[[0,h,-1.152,.174],[0,h+.191,-.385,.145],[0,h+.216,.626,.168],[0,h,.982,.179]])
    for(const s of sides){
      p.ball(c,s*.198,h,-.849,.241,.331,.312)
      p.ball(c,s*.169,h,.772,.255,.338,.303)
      for(let j=0;j<7;j++){
        const z=.582-j*.176,r=.465-j*.014
        sweep(p,c,[[0,h+.199,z,.069],[s*r,h-.059,z-.073,.058],[s*r*.77,h-.449,z-.157,.048],[0,h-.607,z-.217,.044]])
      }
    }
  }else{
    sweep(p,c,[[0,h,-1.224,0],[0,h,-.869,.462,.512],[0,h-.082,-.303,.501,.537],[0,h,.571,.493,.568],[0,h+.051,.993,.334],[0,h,1.116,0]],28)
    for(const s of sides)p.ball(c,s*.208,h-.032,-.764,.316,.569,.508)
  }
  for(const s of sides)for(const j of sides){
    const x=s*.284,z=j*.791,step=s*j*.149
    const a=[x,h,z],b=[x*1.13,h*.561,z+step-.152],e=[x*1.19,.175,z+step]
    if(skeleton){
      p.rod(c,a,b,.09,.067)
      p.rod(c,b,e,.055,.073)
      p.ball(c,...b,.103)
    }else sweep(p,c,[[...a,.235],[x,h*.807,z+.013,.212],[...b,.121],[x*1.146,h*.369,z+step-.079,.078],[...e,.092]])
    p.drum('ink',e[0],.09,e[2]+.025,.113,.139,.18,1.35)
  }
  const neck=[[0,h,.676,skeleton?.122:.429],[0,h+.466,.989,skeleton?.104:.278],[0,h+1.018,1.182,skeleton?.097:.212]]
  sweep(p,c,neck,24)
  for(let i=0;i<9;i++){
    const [,y,z,r]=sample(neck,.26+i*.091)
    if(skeleton)p.ball(c,0,y,z,.129,.072,.149)
    sweep(p,mane,[[0,y,z-r*.53,.123],[.073,y+.096,z-r-.113,.114],[.14,y-.116,z-r-.28,0]])
  }
  sweep(p,mane,[[0,h+.184,-.962,.121],[.167,h-.13,-1.328,.157],[.331,h*.449,-1.568,.179],[.53,.279,-1.424,0]])
  const q=parts(p.group('Head',0,h+1.04,1.303))
  q.ball(c,0,0,0,.343,.412,.424)
  sweep(q,c,[[0,.081,.103,.313],[0,-.146,.464,.243],[0,-.343,.723,.207],[0,-.403,.836,.111]])
  q.ball(skeleton?c:shade(c,.81),0,-.371,.712,.253,.194,.233)
  q.line('ink',.014,[-.193,-.433,.818],[0,-.492,.904],[.193,-.433,.818])
  for(const s of sides){
    q.ball('ink',s*.131,-.352,.905,.043,.033,.019)
    q.ball('ink',s*.256,.035,.281,.092,skeleton?.141:.08,.061)
    q.ball(skeleton?'red':'white',s*.268,.047,.337,skeleton?.039:.022)
    if(!skeleton)q.rod(c,[s*.146,.261,-.084],[s*.228,.673,-.17],.104,.006)
  }
  if(pale){
    q.drum('black',0,.483,-.012,.349,.294,.443)
    q.drum('black',0,.319,0,.471,.481,.059)
    q.drum('wine',0,.385,0,.317,.312,.083)
  }
}

export function raptor(p,parts,c,k){
  const long=k==='sail',dome=k==='dome',h=dome?1.13:1.582
  const neck=long?1.894:dome?1.051:1.592
  const spine=[[0,h*.556,-3.833,0],[0,h*.59,-2.671,.193],[0,h*.841,-1.634,.364],[0,h,-.641,.672],[0,h,.14,.716],[0,h+.191,.751,.482],[0,h+.607,neck,.317]]
  sweep(p,c,spine,28)
  sweep(p,'cream',spine.slice(2).map(([x,y,z,r])=>[x,y-r*.762,z,r*.323]),24)
  if(long)for(let j=0;j<19;j++){
    const t=.247+j*.035,[x,y,z,r]=sample(spine,t)
    p.rod(j%2?'wine':'rose',[x,y+r*.68,z],[x,y+r*2.519,z-.251],.19,.081)
  }
  for(const s of sides){
    const z=s*.236
    sweep(p,c,[[s*.404,h,-.263,.421],[s*.562,h*.69,z+.167,.349],[s*.58,h*.369,z-.228,.173],[s*.596,.157,z,.13]])
    p.ball(c,s*.596,.158,z+.145,.268,.158,.347)
    for(let i=-1;i<=1;i++)sweep(p,'cream',[[s*.596+i*.148,.143,z+.273,.088],[s*.596+i*.169,.118,z+.462,.072],[s*.596+i*.197,.026,z+.621,0]])
    sweep(p,c,[[s*.361,h+.091,.713,.159],[s*.529,h-.274,.789,.115],[s*.594,h-.178,1.114,.089]])
    for(const j of sides)p.rod('cream',[s*.594+j*.038,h-.178,1.114],[s*.599+j*.077,h-.264,1.304],.044,0)
  }
  const q=parts(p.group('Head',0,h+.659,neck))
  const len=long?1.38:dome?.617:1.011
  q.ball(c,0,0,0,.48,.437,.561)
  if(dome){
    q.ball('ice',0,.284,-.11,.536,.591,.558)
    for(const s of sides)q.rod('cream',[s*.351,.21,-.066],[s*.697,.731,-.317],.148,0)
  }
  sweep(q,c,[[0,.074,.11,.419],[0,.033,len*.658,.309],[0,-.01,len,.206],[0,-.081,len+.116,0]])
  q.ball('wine',0,-.191,len*.582,.324,.124,len*.563)
  q.ball('cream',0,-.291,len*.551,.328,.132,len*.548)
  for(const s of sides){
    q.ball('yellow',s*.361,.123,.278,.113,.097,.097)
    q.ball('ink',s*.405,.117,.341,.036,.079,.031)
    q.rod(shade(c),[s*.209,.147,.471],[s*.448,.236,.13],.066,.03)
    q.ball('ink',s*.139,.054,len+.028,.034)
    for(let i=0;i<7;i++){
      const x=s*(.334-i*.026),z=len*(.398+i*.093)
      q.rod('white',[x,-.087,z],[x,-.217-(i%2)*.049,z+.024],.046,0)
    }
  }
}

export function avian(p,parts,name,c){
  const phoenix=name==='Marco',monster=name==='Marcus Mars',small=name==='Pierre'
  if(phoenix)c=0x22bddd
  const h=monster?1.71:small?.89:1.223
  const y=h+(monster?1.163:small?.522:.681)
  sweep(p,c,[[0,h-.27,-1.084,0],[0,h,-.495,.417],[0,h,.097,.534],[0,h+.227,.486,.397],[0,y,.789,monster?.163:.231]])
  const g=p.group('Head',0,y,.85),q=parts(g)
  g.scale.setScalar(small?.844:monster?1.28:1)
  if(phoenix){
    for(const s of sides){
      q.line('gold',.036,[s*.093,.156,.396],[s*.282,.149,.297],[s*.423,.309,-.055])
      for(let j=0;j<7;j++){
        const t=j/6
        sweep(p,j%2?'sky':'gold',[[s*.239,h+.091,-.442,.104],[s*(.55+t*.447),h-.148,-1,.082],[s*(1+t*.94),h+.114,-1.647,.051],[s*(1+t*1.396),h+.544+t*.616,-2.16,0]])
      }
    }
    for(let i=0;i<8;i++)emit(p,'fire',.251*Math.sin(i),h-.24,.446*Math.cos(i),.425,.921,'sky','gold')
  }
  q.ball(c,0,0,0,.369,.403,.411)
  q.ball('cream',0,-.108,.239,.295,.212,.242)
  eyes(q,.185,.032,.361,.081)
  sweep(q,'gold',[[0,-.029,.302,.179],[0,-.062,.61,.138],[0,-.134,monster?.984:.774,.071],[0,-.292,monster?1:.777,0]])
  for(const s of sides){
    if(!small)q.rod('ink',[s*.066,.097,.423],[s*.311,.167,.279],.041,.014)
    if(monster)q.rod('cream',[s*.274,.157,0],[s*.781,.877,-.523],.174,0)
    if(name==='Pell')q.line('purple',.029,[s*.216,-.013,.406],[s*.224,-.141,.406],[s*.259,-.245,.264])
    sweep(p,'gold',[[s*.207,h,.053,.133],[s*.285,h*.533,-.121,.074],[s*.267,.154,.143,.071]])
    for(let j=-1;j<=1;j++)sweep(p,'gold',[[s*.267,.151,.117,.069],[s*.267+j*.131,.089,.377,.053],[s*.267+j*.192,.016,.403,0]])
    const span=small?1.737:monster?3.836:phoenix?3.467:2.814
    const wing=joint(p,parts,'Flight feathers',s*.282,h,-.14)
    for(let i=0;i<15;i++){
      const t=i/14,x=.282+t*span*.503
      const end=[s*(.776+span*t),h-.577+t*(monster?3.364:phoenix?3.56:2.276)+.32*Math.sin(Math.PI*t),-1.11+.469*t-.25*t*t]
      sweep(wing,i%2?c:shade(c,.824),[[s*x,h+t*.894,-.141,.171],[s*(x+.236),h-.054+t*1.075,-.552,.214],[...end,0]])
      wing.ball(c,s*x,h+t*.894,-.092,.236,.184,.236)
      if(phoenix){
        const root=[s*x,h+t*.894,-.141]
        sweep(wing,i%3?0x46ecff:'gold',[[...root,.089],[s*(x+.513),h+.124+t*1.43,-.587,.081],[...end,0]])
        emit(wing,'fire',...end,.32,.938,'sky','gold')
      }
    }
  }
  for(let i=-3;i<=3;i++){
    sweep(p,phoenix&&i%2?'gold':c,[[0,h,-.374,.134],[i*.168,h-.333,-1.201,.117],[i*(phoenix?.517:.237),h-.557+(i*i*.052),phoenix?-3.249:-1.85,0]])
    if(phoenix)q.rod('blond',[.061*i,.309,0],[i*.151,.904-.043*i*i,-.277],.086,0)
  }
}

export function pelt(p,c,x,y,z,w,h,d){
  p.ball(c,x,y,z,w,h,d)
  for(let j=-2;j<=2;j++)around(10,(_,__,i)=>{
    const a=(i+j*.47)*Math.PI/5
    surface(p,'brown',10,3,(u,v)=>{
      const t=u*2*Math.PI,b=.313*j+.119*v*Math.cos(t),l=a+.153*v*Math.sin(t)
      return [x+(w+.008)*Math.sin(l)*Math.cos(b),y+(h+.008)*Math.sin(b),z+(d+.008)*Math.cos(l)*Math.cos(b)]
    })
  })
}

// Lassoo's long receiver sits between the legs. Its rear bell and front
// collar follow the spine, with a matching handle and lock on each flank.
export function lassoo(p,parts){
  const fur=0xd6c284,metal=0xa49b68,edge=0xd2c98c,dark=0x62563a
  const y=.86
  p.rod(metal,[0,y,-1.19],[0,y,1.05],.408,.502)
  p.ball(fur,0,y,-1.22,.458,.464,.338)
  p.ball(fur,0,y,1.032,.47,.461,.433)
  for(const z of [-1.17,-.956,-.746,.864,1.02]){
    const r=z<0?.438:.501
    p.ring(edge,0,y,z,r,.057)
    p.ring(dark,0,y,z-.061,r-.008,.018)
  }
  p.line(fur,.052,[0,1.2,-1.327],[0,1.42,-1.395],[.044,1.46,-1.236])
  for(const s of sides){
    const x=s*.48
    p.line(edge,.053,[x,y,.533],[x,1.358,.39],[s*.337,1.708,.176],[s*.337,1.638,-.065],[x,y,-.418])
    p.rod(metal,[s*.29,y,.08],[s*.547,y,.08],.343)
    p.rod(edge,[s*.54,y,.08],[s*.596,y,.08],.296)
    for(const [dy,dz] of [[.078,.119],[.078,-.119],[-.093,0]])p.ball('ink',s*.595,y+dy,.08,.019,.062,.047)
    for(const j of sides){
      const hip=j>0?.947:-.947,foot=hip+s*j*.077+.053
      sweep(p,fur,[[s*.312,.782,hip,.117],[s*.344,.478,hip-j*.044,.085],[s*.354,.266,foot-.089,.068],[s*.355,.078,foot,.061]])
      p.ball(fur,s*.355,.079,foot+.048,.101,.079,.149)
      for(const i of [-1,0,1])p.ball(fur,s*.355+i*.056,.054,foot+.146,.041,.054,.072)
    }
  }
  const h=parts(p.group('Head',0,1.137,1.434))
  h.ball(fur,0,0,0,.446,.411,.492)
  h.ball(fur,0,.045,.434,.341,.282,.471)
  h.ball('wine',0,.177,.822,.14,.081,.104)
  h.ball('ink',0,-.179,.576,.294,.159,.246)
  for(let i=-3;i<=3;i++){
    const x=i*.076,z=.798-.011*i*i
    h.rod('cream',[x,-.08,z],[x,-.177,z+.004],.044,0,5)
  }
  sweep(h,'rose',[[0,-.215,.664,.129],[0,-.287,.863,.128],[0,-.432,.994,.109],[0,-.518,1.009,.045]])
  for(const s of sides){
    h.ball(shade(fur,.8),s*.422,-.161,-.011,.142,.394,.211).rotation.z=s*.189
    h.ball('white',s*.299,.209,.317,.087,.074,.071)
    h.ball('ink',s*.292,.21,.376,.044,.052,.031)
    h.rod(dark,[s*.193,.237,.41],[s*.369,.294,.259],.023,.014)
  }
}
