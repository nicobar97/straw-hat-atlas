import {hand} from './crew/voyagers.js'
import {emit} from './effects.js'
import {workshop,sides,shade} from './shapes.js'
import {joint,sweep,ink,form,strip,surface} from './crew/sculpt.js'

function dragon(p,pink,young){
  const c=pink?0xfa849f:0x3385bb
  const spine=young?[[1.31,.739,-.64,0],[.008,.315,-.62,.159],[-1.171,.644,-.29,.274],[-.743,1.376,-.122,.284],[.666,1.588,.137,.296],[.976,2.351,.026,.287],[.073,2.963,.33,.32]]:[[1.99,.306,-.36,0],[1.019,.447,-.65,.247],[-1.42,.421,.041,.404],
    [-1.884,1.203,.107,.464],[-.636,1.91,.261,.491],[1.49,2.411,-.231,.519],
    [1.731,3.575,-.314,.498],[.441,4.241,-.32,.491],[-.288,4.377,.243,.427]]
  sweep(p,c,spine,34)
  sweep(p,'cream',spine.map(([x,y,z,r])=>[x,y-.163,z+r*.692,r*.516]),22)
  for(let i=1;i<spine.length-1;i++){
    const [x,y,z,r]=spine[i]
    p.rod('gold',[x,y,z],[x-.192,y+r+.36,z-.061],.164,0)
  }
  for(const s of sides){
    for(const [x,y,z] of young?[[.586,1.57,.14],[.57,2.621,.027]]:[[.727,2.403,.062],[.56,4.075,-.04]]){
      const end=[x+s*.928,y-.694,z+.571]
      sweep(p,c,[[x,y,z,.216],[x+s*.722,y-.231,z+.171,.153],[...end,.088]])
      for(let j=-1;j<=1;j++)p.rod('cream',end,[end[0]+j*.163,end[1]-.183,end[2]+.198],.067,0)
    }
  }
  const h=workshop(p.miniature)(p.group('Head',...(young?[0,3.126,.534]:[-.368,4.495,.507])))
  if(young)h.parent.scale.setScalar(1.16)
  if(!pink){
    for(let j=0;j<7;j++){
      const t=j/6
      sweep(h,ink,[[(t-.5)*.546,-.491,.775,.109],[(t-.5)*.608,-.917,.718,.095],[(t-.5)*.737,-1.469+Math.abs(t-.5)*.671,.532,0]])
    }
    for(const s of sides){
      sweep(h,'cream',[[s*.543,.134,.139,.174],[s*1.14,.287,.041,.108],[s*1.441,.927,-.081,0]])
      sweep(h,ink,[[s*.119,-.237,1.203,.049],[s*.669,-.38,1.243,.056],[s*1.279,-.143,1.115,0]])
    }
  }
  h.ball(c,0,0,0,.667,.59,.664)
  h.ball(c,0,-.157,.64,.501,.319,.634)
  h.ball('wine',0,-.382,.738,.514,.133,.478)
  h.ball('cream',0,-.536,.657,.49,.136,.559)
  for(const s of sides){
    h.ball(young?'white':'gold',s*.381,.069,.51,.154,young?.168:.119,.087)
    if(!young)sweep(h,pink?'cream':ink,[[s*.144,.069,.671,.023],[s*.419,.211,.545,.109],[s*.706,.41,.209,0]])
    h.ball(ink,s*.379,.073,.592,.027,.077,.022)
    h.ball(ink,s*.192,-.133,1.227,.061,.043,.028)
    if(!young)sweep(h,'cream',[[s*.391,.312,0,.157],[s*.734,.591,-.074,.146],[s*.896,1.137,-.334,0]])
    if(!young)for(let i=0;i<6;i++)sweep(h,pink?'cream':ink,[[s*.456,.292-i*.139,0,.193],[s*.761,.44-i*.165,-.161,.179],[s*1.152,.531-i*.218,-.393,0]])
    if(young)h.line('cream',.019,[s*.217,-.159,1.21],[s*.749,-.207,1.21],[s*.911,.122,.977])
    else h.line('gold',.033,[s*.311,-.159,1.12],[s*.899,-.096,1.266],[s*1.474,.416,.877],[s*1.846,.247,.46])
    if(!young)for(let i=0;i<4;i++)h.rod('white',[s*(.113+i*.105),-.298,1.196-i*.066],[s*(.113+i*.105),-.477,1.19-i*.066],.054,0)
  }
}

// All edits are confined to a fresh figure and its private workshop.
export function transform(root,name,key,look){
  const parts=workshop(),p=parts(root)
  if(key==='dragon'||key==='young'){
    dragon(p,name!=='Kaido',key==='young')
    return root
  }
  const head=root.getObjectByName('Head')??root.getObjectByName('Reindeer')
  const upper=root.getObjectByName('Upper body')
  if(key==='sulong'){
    const q=parts(head)
    const lion=['Sicilian','Pekoms'].includes(name),cat=name==='Nekomamushi'
    const dog=name==='Wanda'||name==='Inuarashi',rabbit=name==='Carrot'
    const length=rabbit?3.96:cat?2.36:name==='Wanda'?3.09:1.93
    const width=lion?1.69:cat?1.53:rabbit?1.14:1.27
    for(const s of sides){
      const tilt=-s*(dog?.32:.23)
      q.ball(ink,s*.252,-.06,.661,.153,.083,.05).rotation.z=tilt
      q.ball('red',s*.252,-.06,.686,.114,.064,.043).rotation.z=tilt
      q.ball(ink,s*.252,-.06,.73,.021,.047,.012)
      sweep(q,'white',[[s*.069,.013,.674,.031],[s*.298,.109,.671,.078],[s*.651,.289,.443,0]])
      if(cat||lion){
        q.rod('white',[s*.394,.342,0],[s*.634,.964,.067],.248,.021)
        q.rod('rose',[s*.413,.421,.122],[s*.594,.823,.157],.131,0)
        for(let i=0;i<4;i++)q.line(ink,.009,[s*.22,-.244,.782],[s*.593,-.233+i*.046,.812],[s*.994,-.317+i*.092,.893])
      }
      if(dog){
        sweep(q,'white',[[s*.473,.251,.046,.183],[s*.716,.679,.019,.182],[s*.783,1.271,-.149,0]])
        q.rod('rose',[s*.61,.464,.206],[s*.77,1.102,.017],.109,0)
      }
      for(let i=0;i<12;i++){
        const t=i/11,angle=t*1.52
        const flare=width*Math.cos(angle)
        const y=lion?.91-2.39*t:rabbit?-.61-length*t:-length*t
        sweep(q,i%3?'white':0xd9e8fc,[[s*.316,.468,-.142,.268],[s*.724*Math.cos(angle),.693-.48*t,-.401,.261],
          [s*flare*.88,.245+y*.45,-.612-t*.226,.22],[s*flare,y,-.893-t*.546,0]])
        if(lion||cat) sweep(q,'white',[[s*.426,.344-i*.046,.126,.118],[s*.719,.478-i*.092,.167,.145],[s*(1.243-.024*i),.914-i*.216,.111,0]])
      }
      if(!rabbit)for(let j=0;j<4;j++)sweep(q,'white',[[s*.174,-.393,.416,.105],[s*(.237+j*.067),-.619,.502,.087],[s*(.227+j*.133),-.991+.092*j,.476,0]])
    }
    for(const hand of root.getObjectsByProperty('name','Hand')){
      const f=parts(hand)
      for(const s of sides)emit(f,'bolt',s*.141,-.048,.183,.182,.489,'sky','ice')
    }
    root.scale.y=1.154
  }else if(key==='gigante'||key==='demonio'){
    const q=parts(upper),dark=key==='demonio'
    if(dark)demonio(root,q)
    else{
      root.scale.setScalar(1.86)
      giantScene(p,parts)
    }
    for(const s of sides){
      for(let i=0;i<5;i++){
        const a=dark?i*.466-.918:i*.427-.579,x=s*(.708+(dark?1.548:1.946)*Math.cos(a)),y=5.171+1.876*Math.sin(a)
        const c=dark?0x762e49:0xffd0ad
        const arm=joint(q,parts,'Fleur arm',s*.349,5.251,-.093)
        sweep(arm,c,[[s*.349,5.251,-.093,.138],[x*(i%2?.593:.67),(5.1+y)/2,i%2?-.54:-.309,dark?.129:.183],[x,y,-.367,dark?.079:.112]])
        const palm=hand(arm,parts,[x,y,-.367],s,s*(Math.PI/2+a),c)
        palm.scale.setScalar(dark?1.27:1.55)
      }
    }
  }else if(key==='giant'){
    root.scale.setScalar(2.44)
    giantScene(p,parts)
  }
  return root
}

// A small two-sail vessel between the feet establishes scale.
export function giantScene(p,parts){
  const vessel=p.group('Scale reference',-.298,.101,1.948),ship=parts(vessel)
  vessel.rotation.y=-.241
  const wood=0x844025,gold=0xf7b840
  ship.ball(0x3498b7,0,-.071,0,.579,.03,.257)
  for(const s of sides)ship.ball('ice',s*.319,-.054,0,.138,.027,.154)
  form(ship,wood,[[-.072,.226,.059],[0,.352,.112],[.098,.431,.137],[.114,.406,.115],[.109,.002,.001]])
  ship.ball(gold,0,.08,0,.431,.024,.138)
  for(let j=-2;j<=2;j++)ship.ball(ink,j*.108,.02,.113-.005*j*j,.021)
  for(const s of sides){
    const x=s*.163,h=s<0?.669:.501
    ship.rod(wood,[x,.096,0],[x,h,0],.014)
    ship.rod(wood,[x-.174,h-.112,0],[x+.174,h-.112,0],.011)
    const edge=k=>[[x+k*.147,h-.112,0],[x+k*.124,h*.635,.085],[x+k*.141,.166,0]]
    strip(ship,'cream',edge(-1),edge(1))
    strip(ship,'red',[[x,h,0],[x+.097,h-.008,.014],[x+.186,h+.014,0]],
      [[x,h-.077,0],[x+.097,h-.087,.014],[x+.186,h-.052,0]])
  }
  for(const s of sides)for(let i=0;i<15;i++){
    const a=i*.251,r=.161+.063*Math.sin(i*2.39)
    emit(p,'cloud',s*(.12+i*.114),.183+.154*Math.sin(a),-1.47-.219*Math.cos(a),r*1.51,r*.81,0xaecae3,0xf6fcff)
  }
}


// Each figure owns a material cache. Remap each material once, including
// the legs, face shading and the pattern on the Onigashima kimono.
function demonio(root,p){
  const palette=new Map([
    [0xffd0ad,0x762e49],[0xb59379,0x3e1931],[0x0c7785,0xff293a],
    [0xfffdf9,0xffb2a1],[0xfff9ef,0xffdfcc],[0xb1eeff,0xff635a],
    [0x171420,0x150d23],[0x171421,0x100b1b],[0x71352c,0x240d21],
    [0x26366c,0x37132c],[0x60262a,0x340b1e],[0x23356b,0x37132c],[0x242439,0x261126]
  ])
  const seen=new Set()
  root.traverse(o=>{
    if(!o.isMesh||seen.has(o.material))return
    seen.add(o.material)
    const color=o.material.color,hex=color.getHex()
    if(palette.has(hex))color.setHex(palette.get(hex))
    else if(color.getHSL({}).l>.17)color.setHex(color.r>color.g?0x591931:0x321630)
  })
  const head=workshop()(root.getObjectByName('Portrait'))
  for(const s of sides){
    sweep(head,0x52132e,[[s*.258,.347,.089,.147],[s*.477,.593,.042,.113],[s*.559,.823,-.096,.067],[s*.502,1.091,-.17,0]])
    head.rod(0x762e49,[s*.349,-.091,.056],[s*.666,.124,-.082],.105,0)
    const shoulder=[s*.227,5.262,-.143],peak=[s*1.347,6.467,-.591]
    const edge=[[2.57,6.706],[2.256,5.637],[1.95,4.914],[1.424,4.378],[.733,4.151]]
    sweep(p,ink,[[...shoulder,.166],[...peak,.111],[s*2.08,6.728,-.664,.067],[s*2.57,6.706,-.592,0]])
    for(let i=0;i<edge.length-1;i++){
      const [x,y]=edge[i],[xx,yy]=edge[i+1]
      surface(p,0x401430,12,10,(u,v)=>{
        const arc=.21*Math.sin(Math.PI*u)
        return [s*(1.347+(x+(xx-x)*u-arc-1.347)*v),6.467+(y+(yy-y)*u+arc-6.467)*v,-.591-.12*Math.sin(Math.PI*v)]
      },true)
      p.rod(ink,peak,[s*xx,yy,-.591],.066,.018)
    }
    strip(p,0x401430,[shoulder,peak],[[s*.733,4.151,-.591],[s*.733,4.151,-.591]])
  }
}
