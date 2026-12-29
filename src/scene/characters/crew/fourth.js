import {emit,hakiSparks} from '../effects.js'
import {shoulder as armPivot} from './gears.js'
import {pi,sides,around,shade} from '../shapes.js'
import {form,sweep,skin,ink,mix,limb,sash,surface,sample} from './sculpt.js'
import {portrait} from './portrait.js'

const armor=0x211326,red=0x97142d,shine=0xffbeb9,scar=0xb44f40
const plum=0x4b1024,cream=0xfff7ed
const build={
  g4:{hip:1.86,neck:4.614,width:1.566,head:1.143,lean:.218},
  tankman:{hip:1.431,neck:5.914,width:2.544,head:1.006,lean:-.093},
  snakeman:{hip:2.244,neck:4.632,width:.879,head:1.072,lean:.241}
}

function legs(p,key,hip,look){
  const tank=key==='tankman',snake=key==='snakeman'
  const pants=look?.bottom??(tank?0x96252a:snake?0xb72a33:0x295ab0)
  form(p,pants,[[hip-.435,.073,.076],[hip-.29,.617,.433],[hip,.74,.487],[hip+.212,.541,.338]],{folds:11,ripple:.039})
  for(const s of sides){
    const thigh=[s*.294,hip-.043,0]
    const knee=tank?[s*1.352,.932,.201]:snake?[s*1.184,s<0?1.922:1.46,s<0?1.032:-.254]:[s*1.136,1.163,.595]
    const ankle=tank?[s*.578,.233,.025]:snake?[s*.898,.201,s<0?.556:-1.109]:[s*.496,.218,-.211]
    limb(p,pants,thigh,knee,[[0,.356],[.251,.441],[.601,.377],[.802,.393],[.977,.287]])
    for(let i=0;i<3;i++){
      const a=mix(thigh,knee,.237+i*.175)
      p.line(shade(pants),.013,[a[0]-s*.169,a[1]+.027,a[2]+.369],[a[0],a[1]-.061,a[2]+.412],[a[0]+s*.116,a[1]-.08,a[2]+.329])
    }
    const cuff=mix(thigh,knee,.937)
    limb(p,cream,thigh,knee,[[.824,.374],[.923,.388],[1.031,.312],[1.069,.104]])
    around(18,(x,z,i)=>p.ball(cream,cuff[0]+x*.244,cuff[1]+s*x*.171,cuff[2]+z*.314,.096,.112,.099))
    const calf=mix(knee,ankle,.47)
    calf[0]+=s*(tank?.161:.265)
    sweep(p,armor,[[...knee,tank?.216:.253],[...mix(knee,calf,.41),tank?.263:.305],[...calf,tank?.193:.228],[...ankle,.094]])
    p.line(red,.029,[knee[0]+s*.119,knee[1]-.065,knee[2]+.167],[calf[0]+s*.106,calf[1],calf[2]+.131],[ankle[0],ankle[1],ankle[2]+.079])
    p.ball(armor,ankle[0],.133,ankle[2]+.077,.129,.124,.234).rotation.y=s*.347
    p.ball('tan',ankle[0],.054,ankle[2]+.079,.138,.049,.248).rotation.y=s*.347
  }
}

// Fit chest details to the same horizontal rings used for the torso.
function torso(p,key,{hip,neck,width:w},look){
  const tank=key==='tankman',snake=key==='snakeman'
  const d=tank?2.176:snake?.468:1.218
  const rows=tank?[[1.212,.343,.383],[1.447,1.184,1.091],[2.242,2.214,1.916],[3.47,w,d],
    [4.739,2.231,1.907],[5.434,1.606,1.281],[5.864,.856,.619],[6.061,.188,.19]]:
    !snake?[[hip-.18,.491,.347],[hip+.163,.931,.711],[hip+.54,1.373,1.033],
      [hip+1.191,w,1.238],[neck-.934,w,1.154],[neck-.507,1.422,.994],[neck-.194,1.073,.711],[neck+.091,.261,.191]]:
    [[hip-.193,.478,.344],[hip+.173,.611,.373],[hip+.581,w*.681,d*.767],
      [neck-.979,w*.967,d],[neck-.493,w,d*.943],[neck-.184,w*.828,d*.688],[neck+.091,.261,.191]]
  form(p,skin,rows,{segments:96})
  const profile=Array.from({length:1025},(_,i)=>sample(rows,i/1024))
  function ring(y){
    let a=0,b=profile.length-1
    while(b-a>1){
      const mid=(a+b)>>1
      if(profile[mid][0]<y)a=mid
      else b=mid
    }
    const t=(y-profile[a][0])/(profile[b][0]-profile[a][0])
    return profile[a].map((v,i)=>v+(profile[b][i]-v)*t)
  }
  function front(x,y,off=.021){
    const [,w,d]=ring(y)
    return [x,y,d*Math.sqrt(Math.max(.001,1-(x/w)**2))+off]
  }
  if(look?.has('tech')){
    form(p,look.top,rows.map(([y,w,d])=>[y,w+.086,d+.084]))
    for(const s of sides){
      const edge=rows.slice(1).map(([y,w,d])=>[s*w*.49,y,(d+.118)*.899])
      p.line('white',.036,...edge)
      p.ball('white',s*w*.687,neck-.613,(d+.063)*.756,.178,.183,.094)
    }
    p.drum(look.top,0,neck,0,.451,.474,.357)
    p.drum('white',0,neck+.151,0,.461,.454,.047)
    return
  }
  if(!tank){
    // Project the curved shoulder markings onto the changing torso radius.
    for(const s of sides){
      for(const [color,off,delta] of [[red,.023,-.023],[armor,.037,.021]]){
        surface(p,color,96,23,(u,t)=>{
          const a=(snake?.913:.41)+u*1.889
          const tips=Math.max(0,Math.sin(10*pi*u+.53))**2
          const low=neck-.52-(snake?.319:.682)*Math.sin(pi*u)-.261*tips+delta
          const y=low+t*(neck-.131-low)
          const [,r,z]=ring(y)
          const angle=s*(a+.094*Math.sin(t*5+u*7))
          return [(r+off)*Math.sin(angle),y,(z+off)*Math.cos(angle)]
        },true)
      }
    }
  }
  if(tank){
    // Scalloped flame tips around the equator of the inflated stomach.
    surface(p,armor,240,54,(u,t)=>{
      const a=u*2*pi
      const top=3.68+.134*Math.cos(a*4)+(.449+.192*Math.sin(5*a))*Math.max(0,Math.sin(17*a+.72*Math.sin(a*7)))**2
      const y=1.228+(top-1.228)*t
      const [,r,z]=ring(y)
      return [Math.sin(a+.081*Math.sin(12*t))*r*1.008,y,Math.cos(a+.081*Math.sin(12*t))*z*1.008]
    })
    for(const s of sides){
      const path=[]
      for(let j=0;j<=16;j++){
        const a=.227+j*.069,y=1.824+.912*(j/16)**2
        const [,r,z]=ring(y)
        path.push([s*r*1.018*Math.sin(a),y,z*1.018*Math.cos(a),.073*Math.sin(pi*j/16)])
      }
      sweep(p,red,path)
    }
    p.ball(shine,-1.384,3.346,1.85,.158,.24,.046).rotation.y=-.48
  }
  const pecY=neck-(tank?.643:.636)
  for(const s of sides){
    const x=s*w*(tank?.237:.423),r=w*(tank?.242:.461)
    const z=front(x,pecY,-.023)[2]
    const ry=snake?.249:.343,rz=snake?.136:.238
    p.ball(skin,x,pecY,z,r,ry,rz).rotation.z=s*.094
    if(!tank){
      // A tapering ribbon in pec-local coordinates. Project both edges onto
      // the rotated muscle and the ribs where the marking meets the shoulder.
      const coil=[
        [1.046,.134,.218],[.813,.446,.173],[.483,.735,.138],
        [.123,.707,.119],[-.092,.369,.103],[-.047,-.034,.093],
        [.203,-.223,.083],[.462,-.108,.073],[.539,.181,.065],
        [.422,.406,.054],[.246,.396,.041],[.184,.224,.029],[.281,.138,0]
      ]
      const cos=Math.cos(.094),sin=Math.sin(.094)
      for(const [color,lift,edge] of [[red,.012,1.24],[armor,.019,1]]){
        surface(p,color,8,96,(u,t)=>{
          const [a,b,width]=sample(coil,t)
          const prev=sample(coil,Math.max(0,t-.002)),next=sample(coil,Math.min(1,t+.002))
          const dx=(next[0]-prev[0])*r,dy=(next[1]-prev[1])*ry
          const offset=(2*u-1)*width*edge*ry/Math.hypot(dx,dy)
          const vx=a*r-dy*offset,vy=b*ry+dx*offset
          const px=x+s*(vx*cos-vy*sin),py=pecY+vx*sin+vy*cos
          const muscle=z+rz*Math.sqrt(Math.max(0,1-(vx/r)**2-(vy/ry)**2))
          return [px,py,Math.max(front(px,py,0)[2],muscle)+lift]
        },true)
      }
    }
    const collar=[]
    for(let i=0;i<=12;i++){
      const t=i/12
      const x=s*(.096+t*w*.463),h=pecY+.194+.068*Math.sin(pi*t)
      collar.push([x,h,z+.139,.017*Math.sin(pi*t)])
    }
    sweep(p,0xb76649,collar)
    const seam=[]
    for(let j=0;j<=14;j++){
      const t=j/14
      seam.push([s*(Math.abs(x)+r*(t*1.74-.871)),pecY-(snake?.239:.328)+.137*(2*t-1)**2+s*x*.027*t,z+.057,.019*Math.sin(pi*t)])
    }
    sweep(p,0x964a34,seam)
    for(let j=0;j<3;j++){
      const h=pecY-.504-j*(tank?.218:.202),size=snake?.167:.227
      const pt=front(s*size,h,-.052)
      p.ball(skin,...pt,size,.133,.107)
      p.line(0xb8674b,.014,front(s*.033,h-.088,.073),front(s*size,h-.12,.073),front(s*size*1.74,h-.087,.049))
    }
    const cut=[]
    for(let j=0;j<=26;j++){
      const t=j/26,h=pecY+.004-t*.889,x=s*(.518-1.036*t)
      const point=front(x,h,.075)
      point[2]+=Math.max(0,.176*(1-t*2.7))
      cut.push([...point,.062*Math.sin(pi*t)**.526])
    }
    sweep(p,scar,cut)
    for(let i=3;i<24;i+=4){
      const [x,y,z]=cut[i]
      p.rod(0x753827,[x-s*.061,y-.051,z+.03],[x+s*.061,y+.051,z+.036],.009)
    }
  }
  p.drum(skin,0,neck,0,.207,.324,.564)
  if(tank){
    p.ball(skin,0,5.818,.339,.994,.214,.589)
    p.ball(skin,0,5.973,.168,.635,.143,.476)
  }else if(snake)sash(p,0xf5bd26,hip+.197,.749,.546,-1)
  else{
    // Match the sash to the expanding belly instead of a cylindrical waist.
    const wrap=t=>{
      const y=hip+.025+t*.269
      const [,rx,rz]=ring(y)
      return [y,rx+.034,rz+.033]
    }
    form(p,0xf5bd26,Array.from({length:11},(_,i)=>wrap(i/10)))
    for(let i=1;i<=3;i++)form(p,0xc88b16,[i/4,i/4+.048].map(t=>{
      const [y,x,z]=wrap(t)
      return [y,x+.009,z+.009]
    }))
    p.ball(0xf5bd26,.816,hip+.123,.444,.157,.146,.167)
    for(const j of sides)sweep(p,0xf5bd26,[[.821,hip+.134,.443,.122,.054],[1.098,hip-.101,.333,.127,.053],[1.416,hip-.453,.093,.141,.04],[1.504+j*.177,hip-.774+j*.227,-.163,.086,.029]])
  }
}

export function knuckles(p,parts,at,r,s,angle,blue=false){
  const shell=blue?0x081536:armor,edge=blue?0x2269e3:red
  const glint=blue?0xadf4ff:shine,fold=blue?0x102452:plum
  const g=p.group('Clenched fist',...at),q=parts(g)
  g.scale.setScalar(r)
  g.rotation.z=angle
  g.rotation.y=s*.264
  q.ball(shell,0,0,-.071,.856,.813,.761)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.406,y=.282-.056*(i-1.4)**2
    q.ball(edge,x,y-.016,.341,.251,.517,.377)
    q.ball(shell,x,y,.414,.237,.492,.373)
    q.ball(blue?0x295ab4:0x80213b,x-.023,y+.207,.739,.156,.118,.049)
    q.ball(glint,x-.051,y+.227,.786,.093,.047,.015)
    q.ball(fold,x,y-.436,.456,.208,.172,.252)
  }
  sweep(q,shell,[[-s*.591,-.104,.032,.277],[-s*.743,-.38,.341,.244],[-s*.422,-.579,.611,.217],[s*.158,-.531,.673,.163],[s*.226,-.477,.641,.084]])
  q.line(edge,.04,[-s*.789,-.253,.498],[-s*.621,-.531,.738],[-s*.307,-.591,.817],[s*.137,-.514,.824])
}

function arm(p,parts,s,key,start,elbow,end,r){
  p=armPivot(p,parts,s,start)
  const snake=key==='snakeman',tank=key==='tankman'
  const shoulder=mix(start,elbow,.197)
  const thick=tank?.289:snake?.325:.696
  if(tank)sweep(p,skin,[[...start,thick*.734],[...shoulder,thick*1.068],[...mix(start,elbow,.563),thick*.916],[...elbow,thick*.714]])
  const mid=mix(elbow,end,.533)
  mid[0]+=s*(snake?.173:.113)
  if(!tank){
    // Overlap two muscle bellies at the elbow without pinching the wrist.
    const cap=snake?.349:.741
    p.ball(armor,...shoulder,cap,cap*.958,cap)
    const bicep=mix(shoulder,elbow,.55)
    sweep(p,armor,[[...shoulder,cap*.87],[...bicep,cap*1.036],[...elbow,cap*.689],[...mix(elbow,mid,.39),cap*.792]],36)
    const radius=snake?.432:.685
    sweep(p,armor,[[...mix(bicep,elbow,.84),cap*.673],[...elbow,cap*.794],[...mix(elbow,mid,.548),radius],[...mid,radius*1.051],[...mix(mid,end,.728),r*.558],[...end,r*.536]],40)
    for(const [center,size] of [[shoulder,cap],[mid,radius]]){
      const [x,y,z]=center
      sweep(p,red,[[x+s*size*.86,y-size*.19,z+size*.399,0],[x+s*size*.58,y+size*.053,z+size*.827,size*.058],[x+s*size*.237,y+size*.311,z+size*.909,0]])
    }
    knuckles(p,parts,end,r,s,s<0?-.104:.411)
    return
  }
  sweep(p,armor,[[...mix(start,elbow,.188),thick*1.084],[...mix(start,elbow,.749),thick*.942],
    [...elbow,thick*.861],[...mid,r*.792],[...mix(mid,end,.719),r*.599],[...end,r*.632]],32)
  for(let j=0;j<3;j++){
    const x=start[0]+s*(.047+j*.149),y=start[1]+.171-j*.145
    sweep(p,j===1?red:armor,[[x+s*.262,y-.09,start[2]+thick*.774,.112],[x,y,start[2]+thick*.887,.076],[x-s*.124,y+.101,start[2]+thick*.711,0]])
  }
  sweep(p,red,[[elbow[0],elbow[1],elbow[2],.013],[mid[0]+s*r*.611,mid[1],mid[2]+r*.458,.062],
    [end[0]+s*r*.282,end[1],end[2]+r*.263,0]])
  knuckles(p,parts,end,r,s,s*.537)
}

function boundman(p,parts){
  arm(p,parts,-1,'g4',[-1.098,4.059,0],[-2.117,3.271,.544],[-1.976,4.149,1.967],1.019)
  arm(p,parts,1,'g4',[1.098,4.059,0],[2.246,3.523,-.472],[2.14,5.136,.433],.917)
}
function tankman(p,parts){
  for(const s of sides)arm(p,parts,s,'tankman',[s*1.483,5.128,.195],[s*2.108,4.731,.483],[s*2.081,5.582,1.199],.548)
}
function snakeman(p,parts){
  arm(p,parts,-1,'snakeman',[-.631,4.21,.028],[-1.269,3.815,.864],[-1.623,4.03,2.284],.741)
  arm(p,parts,1,'snakeman',[.627,4.189,0],[1.439,3.849,-.282],[1.523,5.253,.321],.535)
  for(const s of sides){
    sweep(p,0x241d2c,[[s*.239,4.609,-.126,.187],[s*.759,4.387,-.166,.269],[s*.883,3.856,-.332,.184],[s*1.082,3.19,-.511,0]])
    for(let i=0;i<4;i++)p.ball('gold',s*(.49+i*.066),4.506-i*.113,.153,.037)
  }
}

function mane(q,key){
  const snake=key==='snakeman',tank=key==='tankman'
  if(!tank){
    // Broad S-shaped clumps rise from the forehead, with a short nape.
    for(let i=0;i<17;i++){
      const a=i*2*pi/17,x=Math.sin(a),z=Math.cos(a)
      const h=(snake?1.125:.816)+.149*Math.sin(7.4*i)-.266*Math.abs(x)
      const drift=.128*Math.cos(i*3.771)
      const w=snake?.723:.596
      sweep(q,i%3?ink:0x252031,[[x*.281,.124,z*.26,.142],[x*.414,.333,z*.361,.162],
        [x*w*.779+drift*.34,h*.649,z*.439-.117,.153],
        [x*w*.918+drift,h*.847,z*.421-.21,.096],
        [x*w+drift*.861,h*.972,z*.359-.26,.048],
        [x*w*1.109+drift*.186,h+.087,z*.338-.322,0]])
      if(z<.44)sweep(q,ink,[[x*.314,.289,z*.321,.138],[x*.453,.014,z*.422-.063,.122],
        [x*.524,-.109,z*.496-.126,.076],[x*.649,-.192+.097*Math.sin(i*8),z*.592-.199,0]])
    }
    return
  }
  around(21,(x,z,i)=>{
    const h=(.517)+.194*Math.sin(i*7.339)-.187*Math.abs(x)
    const w=.557
    sweep(q,i%3?ink:0x231e2b,[[x*.31,.136,z*.183,.123],[x*.389,.367,z*.352,.148],
      [x*w*.796,h*.697,z*.449-.113,.122],[x*w+.061*Math.cos(i),h*.889,z*.46-.329,.059],
      [x*w*1.14+.165*Math.cos(i*8),h,z*.488-.324,0]])
  })
}
function steam(p,key,w,y){
  for(const s of sides){
    const tank=key==='tankman',snake=key==='snakeman'
    const radius=2.59
    const base=y-(tank?1.983:snake?1.439:1.074)
    const outer=snake?2.176:2.923
    const pts=!tank?[
      [0,y+.391,-1.013,.142],[s*.626,y+.948,-1.136,.193],
      [s*1.092,y+1.314,-.849,.156],[s*1.474,y+1.196,-.676,.214],
      [s*outer*.88,y+.569,-.819,.117],[s*outer,y+.201,-.524,.176],
      [s*(outer+.133),y-.604,.126,.112],[s*outer,base+.149,.642,.161],
      [s*(outer-.438),base+.006,.93,.133],[s*(outer-.733),base+.268,.972,.091],
      [s*(outer-.616),base+.461,.91,0]
    ]:[[s*.119,y-.116,-w*.599,.112],[s*.734,y+.326,-w*.537,.127],
      [s*radius*.724,y+.619,-.577,.091],[s*radius,y+.219,-.417,.156],
      [s*(radius+.337),y-.413,.056,.104],[s*(radius+.371),base+.143,.649,.118],
      [s*radius,base,.937,.079],[s*(radius-.139),base+.216,.972,.051],[s*radius,base+.323,.96,0]]
    for(let i=0;i<3;i++){
      const phase=i*.363
      const start=sample(pts,.237+i*.228)
      const curl=[]
      for(let j=0;j<=18;j++){
        const a=j*.342,r=.28*(1-j/21)
        curl.push([start[0]+s*(.199-r*Math.cos(a)),start[1]+r*Math.sin(a)+phase*.17,start[2]+j*.009,.069*(1-j/18)])
      }
      for(const [x,y,z,r] of curl)emit(p,'cloud',x,y,z,r*1.42,r*1.42,0xd3e0ee,0xf6fcff)
    }
    for(let i=0;i<72;i++){
      const t=i/72
      const [x,h,z,r]=sample(pts,t)
      emit(p,'cloud',x,h,z,r*1.57,r*1.55,0xc4d8ec,0xf9fcff)
    }
  }
}

// Each afterimage takes a different route out of the same shoulder.
function mambaArm(p,parts,start,s,i){
  const lanes=[
    [[1.14,3.72,.16],[1.68,2.77,.46],[3.32,2.66,.98],[1.96,1.68,1.48],[3.08,1.44,2.18],[2.54,2.04,2.88],[2.55,2.15,3.78]],
    [[1.22,4.01,.08],[2.16,3.62,.47],[3.54,4.61,1.08],[1.84,4.31,1.63],[2.93,3.37,2.26],[3.08,3.96,3.16],[3.21,3.91,4.26]],
    [[1.08,4.46,.04],[1.56,5.25,.32],[3.33,6.49,.82],[1.52,6.31,1.36],[3.15,5.32,2.04],[2.26,5.47,2.74],[2.21,5.69,3.55]]
  ]
  const widths=[.272,.165,.142,.139,.166,.246,.382]
  const knots=[[...start,.296],...lanes[i].map(([x,y,z],j)=>
    [s*x,y+s*(i===1?-.22:.17)*j/6,z+s*.055*j,widths[j]])]
  // Straight runs with a small rounded joint at each change of direction.
  for(let j=1;j<knots.length;j++){
    const [x,y,z,r]=knots[j-1],next=knots[j]
    p.rod(armor,[x,y,z],next.slice(0,3),r,next[3],24)
    p.ball(armor,x,y,z,r)
  }
  const end=knots.at(-1).slice(0,3)
  const wrist=mix(knots.at(-2),end,.38)
  limb(p,red,wrist,end,[[0,.302],[.13,.321],[.24,.316]])
  knuckles(p,parts,end,i===1?.71:.638,s,s*(.32+(i-1)*.39))
}

function attack(parent,parts,key,move){
  const p=parent
  const snake=key==='snakeman'
  for(const s of sides){
    const start=[s*(snake?.63:1.098),4.09,0]
    if(move==='kingkong'){
      arm(p,parts,s,key,start,[s*2.15,3.717,.345],s<0?[-3.57,5.01,2.833]:[2.144,4.522,1.252],s<0?2.72:.799)
      continue
    }
    const volley=move==='blackmamba'||move==='kongorgan'
    if(!volley&&s>0){
      arm(p,parts,s,key,start,[1.61,3.53,-.216],[1.543,4.801,.465],.581)
      continue
    }
    for(let i=0;i<(volley?3:1);i++){
      const y=volley?4.06+(i-1)*1.624+s*.151:4.513
      if(move==='kongorgan'){
        arm(p,parts,s,key,start,[s*2.035,y,.408],[s*(i===1?3.11:2.488),y,2.421],.852)
        continue
      }
      const limbParts=armPivot(parent,parts,s,start)
      if(move==='blackmamba'){
        mambaArm(limbParts,parts,start,s,i)
        continue
      }
      const cobra=move==='kingcobra',r=cobra?1.294:.864
      const end=[s*(cobra?2.83:2.044+i*.31),y,3.59]
      const path=[start,[s*1.432,3.79,.138],[s*2.832,y-.4,.535],
        [s*1.393,y+.254,1.336],[s*3.614,y+.476,2.014],end]
      if(cobra){
        const coils=[[...start,.351],[-1.63,3.49,.192,.28],[-3.34,3.14,.36,.19],
          [-4.16,4.34,.683,.173],[-3.14,5.23,1.21,.172],[-1.59,5.15,1.62,.177],
          [-1.813,6.39,1.99,.186],[-3.621,6.65,2.45,.232],[-4.312,5.57,2.85,.347],[...end,.658]]
        sweep(limbParts,armor,coils,28)
        sweep(limbParts,red,coils.map(([x,y,z,w])=>[x,y,z+w*.93,.039]))
      }else for(let j=1;j<path.length;j++){
        const a=path[j-1],b=path[j],w=.239
        limbParts.rod(armor,a,b,j===1?w*1.86:w,j===5?r*.58:w)
        limbParts.ball(armor,...a,j===1?w*1.86:w)
        limbParts.rod(red,[a[0],a[1]+w*.91,a[2]],[b[0],b[1]+w*.91,b[2]],.025)
      }
      knuckles(limbParts,parts,end,r,s,s*.371)
    }
  }
}

export function fourthGear(parent,parts,key,strawHat,look,move){
  const spec=build[key],{hip,neck,width,head,lean}=spec
  const lower=parent.group('Fourth Gear legs')
  if(move==='rhino'){
    lower.position.y=hip
    lower.rotation.x=-1.52
    const pose=parts(parts(lower).group('Leg pose',0,-hip,0))
    legs(pose,key,hip,look)
    for(const s of sides)hakiSparks(pose,[s*.496,.133,-.134],.3,8)
  }else legs(parts(lower),key,hip,look)
  const g=parent.group('Upper body',0,hip,0)
  g.rotation.x=lean
  g.rotation.y=key==='snakeman'?.195:key==='g4'?.169:0
  const p=parts(parts(g).group('Torso',0,-hip,0))
  torso(p,key,spec,look)
  if(look?.has('cape'))form(p,ink,[[hip-.6,width*1.93,1.34,0,-1.23,1.56],[neck-.76,width*1.23,1.34,0,-.441,1.43],[neck,width*.72,.681,0,-.229,1.22]],{folds:12,ripple:.06})
  const face=portrait(p,parts,'Luffy',skin,[0,neck+(key==='tankman'?.666:.513),key==='tankman'?.443:.171],head,key)
  face.rotation.x=-lean+.063
  face.rotation.y=-g.rotation.y
  mane(parts(face),key)
  if(look?.has('tech'))for(const s of sides){
    parts(face).ball(ink,s*.487,-.087,0,.156,.198,.177)
    parts(face).ball('white',s*.543,-.087,0,.121,.149,.137)
  }
  const hat=p.group('Hat cord',0,neck-.806,key==='tankman'?-1.588:-width*.54)
  hat.rotation.x=-pi/2+(key==='tankman'?.747:.296)
  hat.scale.setScalar(.823)
  strawHat(hat,parts)
  for(const s of sides)p.line('brown',.024,[s*.537,neck-.609,-width*.641],[s*.331,neck-.058,-.394],[s*.178,neck+.093,.074])
  const pose={g4:boundman,tankman,snakeman}[key]
  if(move&&move!=='rhino'){
    attack(p,parts,key,move)
    const volley=move==='blackmamba'||move==='kongorgan'
    p.parent.traverse(node=>{
      if(node.name==='Clenched fist'&&(volley||node.position.x<0))
        hakiSparks(parts(node.parent),node.position.toArray(),node.scale.x,volley?6:12)
    })
  }else pose(p,parts)
  const mist=move==='blackmamba'?parts(p.group('Trailing steam',0,0,-1.15)):p
  steam(mist,key,width,neck)
}
