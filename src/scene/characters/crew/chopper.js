import {boot,headwear,mantle} from './outfits.js'
import {pi,sides} from '../shapes.js'
import {form,sweep,strip,ink} from './sculpt.js'

const fur=0xedb776,hoof=0x49332b,pink=0xe84666,aqua=0x21a8d1

// The Elbaf helmet has four upright tines on each side and a swept
// rear brim. Build a single shell instead of stacking it on the blue hat.
function elbafHelmet(h){
  const steel=0x94aabd,trim=0x435375
  form(h,steel,[[.146,1.203,1.094],[.336,1.073,.966],[.731,.949,.881],[1.193,.652,.592],[1.409,.291,.27],[1.459,0,0]],
    {distort:([x,y,z])=>[x,y+Math.max(0,z-.316)*Math.max(0,.61-y)*.826,z]})
  for(const s of sides){
    const seam=[]
    for(let i=0;i<15;i++){
      const a=i*pi/14,z=Math.cos(a)*1.094
      seam.push([s*Math.sin(a)*1.203,.146+Math.max(0,z-.316)*.383,z])
    }
    h.line(trim,.034,...seam)
    h.ball(trim,s*.954,.829,0,.235,.259,.252)
    for(let i=0;i<4;i++){
      const z=(i-1.5)*.176,flare=(i-1.5)*.222
      const top=[s*(1.652+flare),2.119-.039*i,z*1.17]
      sweep(h,'cream',[[s*.914,.819,z*.316,.12],[s*(1.351+.43*flare),.818,z,.133],[s*(1.529+.81*flare),1.105,z,.13],[...top,.111]])
      h.ball('cream',...top,.111)
      h.ball('gold',top[0],top[1]+.101,top[2],.043)
    }
    h.box('brown',s*.751,-.039,.594,.086,.564,.098)
    h.box('gold',s*.751,-.204,.655,.131,.129,.039)
    for(let i=0;i<4;i++){
      const a=.483+i*.22
      h.ball(trim,s*.944*Math.sin(a),.738,.881*Math.cos(a),.041)
    }
  }
  const ridge=[[0,.452,1.078],[0,.824,.879],[0,1.196,.621],[0,1.436,.283],[0,1.458,0],[0,1.181,-.629],[0,.732,-.89],[0,.148,-1.093]]
  h.line(trim,.088,...ridge)
  for(const point of ridge.slice(1,-1))h.ball('gold',...point,.112)
}

function hatAndAntlers(head,key,look){
  if(look?.has('north'))return elbafHelmet(head)
  const green=look?.has('hat')||look?.has('ninja')
  const classic=look?.early||key==='arm'||key==='jump'
  if(look?.has('patient')){
    for(let i=0;i<4;i++)head.drum(i%2?'cream':'white',0,.232+.094*i,0,.842-.061*i,.849-.062*i,.112,.909).rotation.z=.081
  }else if(classic){
    head.drum(pink,0,.76,0,.81,.76,1.04)
    head.ball(pink,0,.27,0,1.02,.105,1.02)
  }else{
    // A soft blue helmet fits over the old pink top hat.
    head.ball(green?look.top:aqua,0,.547,-.161,1.048,.834,.94)
    head.drum(green?look.top:pink,0,.431,0,.831,.879,.319)
    head.ball(green?look.top:pink,0,.257,.388,.856,.086,.687)
    head.ball(0xfb7592,0,.712,.746,.526,.499,.154).rotation.x=-.255
  }
  for(const s of sides){
    if(!look?.has('patient')){
      const stroke=head.box('white',0,look?.has('desert')?.923:.729,classic?.795:.926,.667,.128,.037)
      stroke.rotation.set(classic?0:-.14,0,s*pi/4)
    }
    if(!classic){
      head.ball(green?look.top:aqua,s*.812,-.063,-.174,.222,.561,.402).rotation.z=-s*.326
      for(let j=0;j<3;j++){
        const a=.815+.242*j
        head.ball('white',s*Math.sin(a)*1.031,.574,Math.cos(a)*.936-.133,.062,.071,.071)
      }
    }
    if(key==='heavy')continue
    if(key==='horn'||key==='monster'||key==='walk'){
      rack(head,s,key,look?.early)
      continue
    }
    const bark=0x99572d
    sweep(head,bark,[[s*.806,.388,0,.102],[s*1.126,.428,.03,.127],[s*1.368,.688,.022,.132],[s*1.413,.967,0,.09],[s*1.388,1.049,0,.001]])
    for(let i=0;i<2;i++){
      const x=1.179+i*.134,y=.456+i*.179
      sweep(head,bark,[[s*x,y,.021,.104],[s*(x+.31),y+.061,.026,.083],[s*(x+.401),y+.216,.04,.055],[s*(x+.398),y+.261,.038,.002]])
    }
    if(s===1)head.rod('silver',[.99,.396,.014],[1.079,.407,.013],.141,.142)
  }
}

function smallBody(p,look){
  const north=look?.has('north')
  const shorts=north?'cream':look?.bottom??'orange'
  const shirt=north?fur:look?.has('classic')||look?.has('rage')?fur:look?.top??'white'
  if(!north&&!look?.has('patient'))p.ball('blue',0,1.021,-.389,.526,.548,.316)
  form(p,shirt,[[.606,.434,.316],[.859,.457,.339],[1.179,.369,.306],[1.514,.308,.227],[1.687,.22,.21]])
  if(!look)for(let i=-5;i<=5;i++){
    const a=i*.557
    const edge=t=>[[Math.sin(t)*.436,.616,Math.cos(t)*.326],[Math.sin(t)*.464,.863,Math.cos(t)*.354],[Math.sin(t)*.38,1.193,Math.cos(t)*.313],[Math.sin(t)*.311,1.551,Math.cos(t)*.238]]
    strip(p,'yellow',edge(a-.13),edge(a+.13))
  }
  if(!look?.early)p.drum(look?.trim??'white',0,.719,0,.465,.454,.085,.782)
  if(look){
    if(north){
      const clasp=p.group('Cape clasp',0,1.484,0)
      const cape=form(p,0x78a747,[[-1.35,1.08,.762,0,-.418,1.55],[-.76,.898,.661,0,-.284,1.41],
        [-.322,.603,.492,0,-.141,1.221],[0,.43,.364,0,0,.853]],{folds:12,ripple:.059})
      clasp.add(cape)
      p.drum('olive',0,1.431,0,.541,.492,.183,.898)
      for(let i=0;i<12;i++){
        const a=i*pi/6
        p.line('blue',.018,[.457*Math.sin(a),.682,.354*Math.cos(a)],[.481*Math.sin(a),.516,.358*Math.cos(a)],[.39*Math.sin(a),.367,.302*Math.cos(a)])
      }
      p.drum('brown',0,.737,0,.472,.473,.101,.79)
      p.box('gold',0,.737,.382,.181,.137,.037)
    }else mantle(p,look,1.43,.461,.354,1.125)
    if(look.has('doctor')){
      p.box('white',0,1.041,.333,.352,.383,.059)
      p.box('red',0,1.041,.376,.242,.067,.042)
      p.box('red',0,1.041,.376,.067,.242,.042)
    }
    if(look.has('ninja'))p.drum('purple',0,1.411,0,.49,.468,.206,.84)
  }
  p.ball(shorts,0,.532,0,.475,.265,.353)
  for(const s of sides){
    const foot=[s*.294,.086,s*.114]
    p.rod(fur,foot,[s*.234,.433,0],.09,.126)
    if(look?.has('tech'))boot(p,foot[0],foot[2],look.top,.628)
    p.ball(shorts,s*.234,.423,0,.231,.193,.292)
    const end=s===-1?[-.835,1.613,.508]:[.633,.753,.13]
    p.rod(fur,[s*.269,1.321,.013],end,.097,.113)
    if(!north)p.line('blue',.031,[s*.309,1.446,-.218],[s*.263,1.302,.234],[s*.365,.904,.206],[s*.478,.93,-.083])
    for(const j of sides){
      p.ball(hoof,foot[0]+j*.063,foot[1],foot[2],.062,.096,.137)
      p.ball(hoof,end[0]+j*.064,end[1],end[2]+.057,.069,.084,.144).rotation.y=j*.302
    }
  }
}

function rack(h,s,key,early){
  const shovel=key==='horn',r=.17,bark=0x844321
  if(shovel&&!early){
    // Wide, forward-curving mandibles with inward-facing digging teeth.
    sweep(h,bark,[[s*.73,.41,0,.24],[s*1.35,.49,.25,.31],[s*1.98,.83,.62,.34],[s*2.18,1.35,1.04,.27],[s*2.07,1.87,1.45,.17],[s*1.68,2.29,1.79,0]])
    for(const [x,y,z] of [[1.52,.59,.38],[1.99,.91,.72],[2.16,1.4,1.09]]){
      sweep(h,bark,[[s*x,y,z,.205],[s*(x-.19),y+.24,z+.23,.148],[s*(x-.52),y+.41,z+.36,0]])
    }
    if(s===1)h.rod('silver',[1,.47,.12],[1.16,.5,.18],.308)
    return
  }
  if(shovel){
    sweep(h,bark,[[s*.73,.41,0,.19],[s*1.52,.47,.03,.23],[s*2.52,.69,.15,.207],[s*3.23,1.18,.27,.15],[s*3.47,1.86,.42,0]])
    for(let i=0;i<4;i++){
      const x=1.38+.48*i,y=.46+.048*i*i
      sweep(h,bark,[[s*x,y,.105,.148],[s*(x+.138),y+.54,.171,.129],[s*(x-.06),y+1.12,.32,0]])
    }
    if(s===1)h.rod('silver',[1,.43,0],[1.16,.45,.02],.24)
    return
  }
  sweep(h,bark,[[s*.73,.41,0,r],[s*1.41,.59,.18,r],[s*2,.99,.38,r],[s*2.35,1.71,.46,r*.65],[s*2.24,2.24,.63,0]])
  for(let i=0;i<4;i++){
    const x=1.25+i*.28,y=.55+.09*i*i
    sweep(h,bark,[[s*x,y,.24,r*.85],[s*(x-.05),y+.38,.43,r*.59],[s*(x-.29),y+.74,.65,0]])
  }
  if(s===1)h.rod('silver',[1,.47,.07],[1.16,.52,.11],r*1.1)
}

function face(h,key,c){
  const baby=key==='baby',beast=key==='walk'||key==='monster',heavy=key==='heavy'
  const happy=key==='base'||key==='guard',kung=key==='kungfu'
  h.ball(c,0,0,0,.842,.765,.753)
  h.ball(c,0,-.196,.024,.816,.637,.702)
  const reach=beast?1.27:heavy?.95:.758
  if(beast||heavy)h.ball(c,0,-.38,.61,heavy?.56:.4,.405,reach-.59)
  for(const s of sides){
    h.ball(c,s*.872,.041,.279,.367,.112,.156).rotation.z=s*.372
    h.ball(0xc78252,s*.935,.047,.367,.249,.069,.081).rotation.z=s*.374
    const x=s*.357
    if(baby||kung){
      h.line(ink,.022,[s*.21,-.087,.736],[x,-.06,.699],[s*.48,baby?-.105:-.008,.627])
      if(baby)for(let i=0;i<2;i++)h.line(hoof,.01,[s*.27,-.16-i*.055,.711-i*.015],[x,-.18-i*.055,.676-i*.015],[s*.46,-.156-i*.055,.624-i*.015])
    }else{
      const r=happy?.147:.104
      h.ball(ink,x,-.041,.682,r+.014,r+.014,.054).rotation.y=s*.42
      h.ball('white',x,-.041,.692,r,r,.053).rotation.y=s*.42
      h.ball(ink,x,-.041,.714,r*.75,r*.75,.047).rotation.y=s*.42
      h.ball('white',x-.028,.002,.758,.018)
      if(!happy)h.line(hoof,.034,[s*.18,.006,.76],[x,.104,.704],[s*.522,.134,.598])
    }
    if(happy)for(let i=0;i<3;i++)h.rod(0xe58462,[s*(.355+i*.053),-.271,.634-.03*i],[s*(.382+i*.053),-.211,.637-.031*i],.009)
  }
  h.ball(0x0864c5,0,-.168,reach,.119,.078,.092)
  h.ball('ice',-.031,-.147,reach+.083,.026,.008,.009)
  if(happy){
    h.ball(0x642732,0,-.443,.628,.153,.182,.072).rotation.x=.48
    h.ball(0xff7c84,0,-.51,.676,.112,.091,.032).rotation.x=.48
  }else if(beast||heavy){
    const lip=[]
    for(let i=-5;i<=5;i++){
      const x=i*.056,y=-.436-.033*(i/5)**2
      const z=.61+(reach-.59)*Math.sqrt(1-(x/(heavy?.56:.4))**2-((y+.38)/.405)**2)
      lip.push([x,y,z+.006])
    }
    h.line(ink,.017,...lip)
  }else{
    h.line(ink,.015,[-.14,-.38,.693],[0,baby?-.318:-.365,.714],[.14,-.38,.693])
  }
}

function foot(p,x,y,z,r){
  for(const j of sides)p.ball(hoof,x+j*r*.46,y,z,r*.52,r,r*1.27).rotation.y=j*.13
}

function walk(p,c){
  p.ball(c,0,1.6,0,.55,.64,1.31)
  sweep(p,c,[[0,1.47,.65,.45],[0,2,.97,.45],[0,2.73,1.18,.27]])
  p.ball('cream',0,1.82,-1.23,.16,.18,.27)
  for(const s of sides)for(const d of sides){
    const x=s*.344,z=d*.852+s*.127
    sweep(p,c,[[x,1.82,z,.169],[x,1.36,z,.215],[x,.74,z-.12,.093],[x,.133,z,.076]])
    foot(p,x,.118,z,.118)
  }
}

// Vertical bands of tapered locks wrap around the entire coat.
function fringe(p,c,y,w,d,length,n){
  for(let i=0;i<n;i++){
    const a=2*pi*i/n,x=Math.sin(a),z=Math.cos(a)
    p.rod(c,[w*x,y,d*z],[(w+.17)*x,y-length*(1+.15*Math.sin(i*4)),(d+.17)*z],w*3.9/n,0)
  }
}

function guard(p){
  p.ball(fur,0,2,0,2,2,2)
  for(let j=-4;j<=4;j++){
    const a=j*.293,r=1.86*Math.cos(a),n=Math.round(31*r/2)
    for(let i=0;i<n;i++){
      const b=(i+j*.5)*2*pi/n
      const tuft=.32+.054*Math.sin(i*37+j*4)
      const y=2+1.78*Math.sin(a)+.09*Math.sin(13*i+j)
      p.ball(fur,r*Math.sin(b),y,r*Math.cos(b),tuft,tuft*1.35,tuft).rotation.z=.39*Math.sin(i+j)
    }
  }
}

function fighter(p,key,c,look){
  const giant=key==='monster',kung=key==='kungfu',jump=key==='jump',arm=key==='arm',horn=key==='horn',heavy=key==='heavy'
  const hip=giant?3.2:jump?3.04:kung?.66:horn?1.56:1.55
  const y=hip+(giant?3.4:kung?1.22:horn?1.65:heavy?1.94:1.32)
  const w=giant?1.67:kung?1.09:heavy?1.02:jump?.41:horn?.78:.62
  const waist=kung?.81:w*.71
  if(kung)p.ball(c,0,1.24,0,1.17,1.06,1)
  else if(horn&&!look?.early){
    const shirt=[[hip,.44,.33],[hip+.53,.48,.38],[y,w,.49],[y+.2,.32,.29]]
    form(p,'white',shirt)
    for(let i=0;i<12;i++){
      const edge=a=>shirt.map(([v,w,d])=>[(w+.024)*Math.sin(a),v,(d+.024)*Math.cos(a)])
      strip(p,'yellow',edge(i*pi/6-.13),edge(i*pi/6+.13))
    }
  }else form(p,c,[[hip-.14,waist*.85,w*.45],[hip+.36,waist,w*.56],[(hip+y)/2,w*.84,w*.6],[y,w,w*.64],[y+.29,w*.58,w*.43],[y+.39,.21,.23]])
  if(giant||heavy){
    if(giant)fringe(p,0x844321,y+.16,w*1.06,w*.64,2.63,36)
    fringe(p,c,y,w*.91,w*.56,giant?2.12:.65,26)
    fringe(p,c,y+.26,w*.64,w*.38,giant?.99:.52,21)
  }
  if(giant){
    for(const s of sides){
      for(let j=0;j<7;j++){
        const x=s*(1.38+j*.137)
        sweep(p,c,[[x,y-.22,.19,.23],[x+s*.21,y-.85,.41,.19],[x+s*.49,y-1.6-.42*Math.sin(j),.49,0]])
      }
    }
  }
  const shorts=look?.bottom??(arm||jump?pink:'orange')
  p.ball(shorts,0,hip,0,waist*1.11,.38,kung?.84:w*.62)
  for(const s of sides){
    const x=s*(kung?.84:w*.64),leg=giant?.39:heavy?.255:jump?.166:.149
    const toe=leg*.83
    sweep(p,c,[[x*.64,hip,0,leg],[x*.85,hip*.76,0,leg*1.27],[x,hip*.46,.18,leg*.8],[x,hip*.28,.04,leg],[x,toe,.03,leg*.63]])
    p.ball(shorts,x*.69,hip-.104,0,leg*1.48,.29,leg*1.52)
    foot(p,x,toe,.074,toe)
    const r=horn?.213:arm?.51:giant?.54:heavy?.349:kung?.225:.129
    const elbow=[s*(w+(giant?.67:arm?.75:.39)),y-(giant?1.8:arm?.29:.48),.17]
    const end=kung?[s*1.36,y+s*.42,.83]:[s*(w+(giant?.91:arm?.79:.58)),y-(giant?4.37:arm?1.15:heavy?1.38:.86),arm?.97:.49]
    const forearm=elbow.map((v,i)=>v+.43*(end[i]-v))
    sweep(p,c,[[s*w*.61,y-.1,0,r*.78],[s*w,y-.04,0,r*1.09],
      [...elbow,r*.79],[...forearm,r],[...end,r*.59]])
    if(arm||giant||heavy)p.ball(c,s*w,y,0,r*1.08,r*1.12,r*1.15)
    if(heavy||(horn&&look?.early)){
      p.ball(c,...end,.253,.265,.26)
      for(let j=-1;j<=1;j++)p.ball(c,end[0]+j*.123,end[1]-.08,end[2]+.156,.09,.157,.111)
    }else foot(p,...end,r*.78)
  }
  return y
}

export function chopper(p,parts,key,look){
  const c=key==='monster'?0x98562d:key==='walk'?0xbd7841:fur
  const head=p.group('Reindeer',0,2.369,.037)
  const h=parts(head)
  face(h,key,c)
  hatAndAntlers(h,key,look)
  if(look){
    const mount=h.group('Hat decoration')
    mount.scale.setScalar(1.95)
    if(look.has('desert'))mount.scale.y=1.28
    const q=parts(mount)
    if(look.has('hat')){
      h.drum(look.top,0,.269,0,1.126,1.173,.1)
    }else if(look.has('ninja')){
      for(const s of sides)h.rod(look.top,[.487,.375,-.833],[1.485,.184+s*.303,-1.316],.154,.013)
    }else if(look.has('rage')&&key==='base'){
      h.ball('yellow',-.796,-.691,.633,.128)
      h.ball('white',-.842,-.635,.742,.025)
    }else if(look.has('mask')){
      for(const s of sides){
        h.ball('green',s*.368,-.064,.691,.378,.251,.129)
        h.ball(ink,s*.368,-.046,.808,.192,.141,.041)
        h.rod('green',[s*.637,.016,.663],[s*.861,.212,.357],.107,.018)
      }
    }else if(look.has('rage')){
      for(const s of sides)h.line(hoof,.042,[s*.173,.027,.743],[s*.542,.14,.622])
    }else if(!look.has('north'))headwear(q,look)
    if(look.has('armor'))for(const s of sides){
      for(let j=0;j<3;j++)h.box('red',s*.984,.251-.197*j,0,.24,.221,1.104)
    }
  }
  if(key==='base'||key==='baby'){
    smallBody(p,look)
    if(key==='baby'){
      head.scale.setScalar(1.59)
      head.position.y+=.216
      head.parent.scale.setScalar(.43)
    }
  }else if(key==='walk'){
    walk(p,c)
    head.position.set(0,2.79,1.32)
    head.scale.setScalar(.49)
  }else if(key==='guard'){
    guard(p)
    head.position.set(0,2.77,1.87)
    head.scale.setScalar(.85)
  }else{
    const y=fighter(p,key,c,look)
    const size={heavy:.59,monster:.866,jump:.54,arm:.59,horn:.795,kungfu:.76}[key]
    head.scale.setScalar(size)
    head.position.set(0,y+size*.74,key==='horn'?.49:size*.39)
  }
}
