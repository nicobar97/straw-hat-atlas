import {emit} from '../effects.js'
import {shoulder as armPivot} from './gears.js'
import {pi,sides,around,shade} from '../shapes.js'
import {form,sweep,skin,ink,mix,limb,sash,surface,sample} from './sculpt.js'
import {portrait} from './portrait.js'

const armor=0x211326,red=0x97142d,shine=0xffbeb9,scar=0xb44f40
const plum=0x4b1024,cream=0xfff7ed
const build={
  g4:{hip:2.01,neck:4.664,width:1.482,head:1.006,lean:.114},
  tankman:{hip:1.431,neck:5.914,width:2.544,head:.826,lean:-.093},
  snakeman:{hip:2.86,neck:5.154,width:.852,head:1.047,lean:.064}
}

function legs(p,key,hip,look){
  const tank=key==='tankman',snake=key==='snakeman'
  const pants=look?.bottom??(tank?0x96252a:snake?0xb72a33:0x295ab0)
  form(p,pants,[[hip-.435,.073,.076],[hip-.29,.617,.433],[hip,.74,.487],[hip+.212,.541,.338]],{folds:11,ripple:.039})
  for(const s of sides){
    const thigh=[s*.294,hip-.043,0]
    const knee=tank?[s*1.352,.932,.201]:snake?[s*1.103,1.719,-s*.372]:[s*1.046,1.187,.279]
    const ankle=tank?[s*.578,.233,.025]:snake?[s*1.417,.201,-s*.62]:[s*.832,.218,-.223]
    limb(p,pants,thigh,knee,[[0,.356],[.251,.441],[.601,.377],[.802,.393],[.977,.287]])
    for(let i=0;i<3;i++){
      const a=mix(thigh,knee,.237+i*.175)
      p.line(shade(pants),.013,[a[0]-s*.169,a[1]+.027,a[2]+.369],[a[0],a[1]-.061,a[2]+.412],[a[0]+s*.116,a[1]-.08,a[2]+.329])
    }
    const cuff=mix(thigh,knee,.937)
    limb(p,cream,thigh,knee,[[.824,.374],[.923,.388],[1.031,.312],[1.069,.104]])
    around(18,(x,z,i)=>p.ball(cream,cuff[0]+x*.244,cuff[1]+s*x*.171,cuff[2]+z*.314,.096,.112,.099))
    const calf=mix(knee,ankle,.47)
    calf[0]+=s*.161
    sweep(p,armor,[[...knee,.216],[...mix(knee,calf,.41),.263],[...calf,.193],[...ankle,.094]])
    p.line(red,.029,[knee[0]+s*.119,knee[1]-.065,knee[2]+.167],[calf[0]+s*.106,calf[1],calf[2]+.131],[ankle[0],ankle[1],ankle[2]+.079])
    p.ball(armor,ankle[0],.133,ankle[2]+.077,.129,.124,.234).rotation.y=s*.347
    p.ball('tan',ankle[0],.054,ankle[2]+.079,.138,.049,.248).rotation.y=s*.347
  }
}

// Fit chest details to the same horizontal rings used for the torso.
function torso(p,key,{hip,neck,width:w},look){
  const tank=key==='tankman',snake=key==='snakeman'
  const d=tank?2.176:snake?.495:1.003
  const rows=tank?[[1.212,.343,.383],[1.447,1.184,1.091],[2.242,2.214,1.916],[3.47,w,d],
    [4.739,2.231,1.907],[5.434,1.606,1.281],[5.864,.856,.619],[6.061,.188,.19]]:
    [[hip-.193,.478,.344],[hip+.173,.611,.373],[hip+.581,w*.789,d*.847],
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
          const a=.597+u*1.889
          const tips=Math.max(0,Math.sin(10*pi*u+.53))**2
          const low=neck-.52-.413*Math.sin(pi*u)-.206*tips+delta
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
      const top=3.724+.158*Math.cos(a*4)+.359*Math.max(0,Math.sin(27*a+.72*Math.sin(a*7)))**3
      const y=1.228+(top-1.228)*t
      const [,r,z]=ring(y)
      return [Math.sin(a+.039*Math.sin(16*t))*r*1.008,y,Math.cos(a+.039*Math.sin(16*t))*z*1.008]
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
    p.ball(skin,x,pecY,z,r,snake?.249:.343,snake?.136:.238).rotation.z=s*.094
    if(!tank){
      // Follow the outer pec instead of drawing a flat decal across the ribs.
      for(const [color,radius] of [[red,.069],[armor,.055]]){
        const trail=[]
        for(let i=0;i<=31;i++){
          const t=i/31,a=4.78*t
          const u=.47+.404*(1-t)*Math.cos(a),v=.29+.634*(1-t)*Math.sin(a)
          const dz=(snake?.136:.238)*Math.sqrt(Math.max(0,1-u*u-v*v))
          trail.push([x+s*r*u,pecY+(snake?.249:.343)*v+r*u*.094,z+dz+(color===armor?.029:.011),radius*(1-t**3)])
        }
        sweep(p,color,trail)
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
    p.ball(skin,0,5.999,.201,.679,.152,.518)
  }else sash(p,0xf5bd26,hip+.197,.749,.546,snake?-1:1)
}

function knuckles(p,parts,at,r,s,angle){
  const g=p.group('Clenched fist',...at),q=parts(g)
  g.scale.setScalar(r)
  g.rotation.z=angle
  g.rotation.y=s*.264
  q.ball(armor,0,0,-.071,.856,.813,.761)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.406,y=.282-.056*(i-1.4)**2
    q.ball(red,x,y-.016,.341,.251,.517,.377)
    q.ball(armor,x,y,.414,.237,.492,.373)
    q.ball(0x80213b,x-.023,y+.207,.739,.156,.118,.049)
    q.ball(shine,x-.051,y+.227,.786,.093,.047,.015)
    q.ball(plum,x,y-.436,.456,.208,.172,.252)
  }
  sweep(q,armor,[[-s*.591,-.104,.032,.277],[-s*.743,-.38,.341,.244],[-s*.422,-.579,.611,.217],[s*.158,-.531,.673,.163],[s*.226,-.477,.641,.084]])
  q.line(red,.04,[-s*.789,-.253,.498],[-s*.621,-.531,.738],[-s*.307,-.591,.817],[s*.137,-.514,.824])
}

function arm(p,parts,s,key,start,elbow,end,r){
  p=armPivot(p,parts,s,start)
  const snake=key==='snakeman',tank=key==='tankman'
  const shoulder=mix(start,elbow,.197)
  const thick=tank?.289:snake?.268:.498
  sweep(p,skin,[[...start,thick*.734],[...shoulder,thick*1.068],[...mix(start,elbow,.563),thick*.916],[...elbow,thick*.714]])
  const mid=mix(elbow,end,.533)
  mid[0]+=s*(snake?.173:.113)
  const color=snake?0x301321:armor
  sweep(p,color,[[...mix(start,elbow,snake?.659:.188),thick*1.084],[...mix(start,elbow,.749),thick*.942],
    [...elbow,thick*.861],[...mid,r*.792],[...mix(mid,end,.719),r*.599],[...end,r*.632]],32)
  if(!snake){
    for(let j=0;j<3;j++){
      const x=start[0]+s*(.047+j*.149),y=start[1]+.171-j*.145
      sweep(p,j===1?red:armor,[[x+s*.262,y-.09,start[2]+thick*.774,.112],[x,y,start[2]+thick*.887,.076],[x-s*.124,y+.101,start[2]+thick*.711,0]])
    }
  }
  sweep(p,red,[[elbow[0],elbow[1],elbow[2],.013],[mid[0]+s*r*.611,mid[1],mid[2]+r*.458,.062],
    [end[0]+s*r*.282,end[1],end[2]+r*.263,0]])
  knuckles(p,parts,end,r,s,s*(snake?.973:.537))
}

function boundman(p,parts){
  arm(p,parts,-1,'g4',[-1.077,4.241,0],[-1.943,3.464,.487],[-1.536,4.021,1.992],.961)
  arm(p,parts,1,'g4',[1.077,4.241,0],[1.992,3.768,-.175],[2.024,4.951,.619],.793)
}
function tankman(p,parts){
  for(const s of sides)arm(p,parts,s,'tankman',[s*1.483,5.128,.195],[s*2.108,4.731,.483],[s*2.081,5.582,1.199],.548)
}
function snakeman(p,parts){
  arm(p,parts,-1,'snakeman',[-.574,4.729,.028],[-1.517,4.207,.471],[-2.228,4.643,1.981],.667)
  arm(p,parts,1,'snakeman',[.588,4.698,0],[1.23,3.912,-.033],[1.076,4.793,.576],.423)
  for(const s of sides){
    sweep(p,0x241d2c,[[s*.239,5.134,-.126,.187],[s*.759,4.907,-.166,.269],[s*.883,4.378,-.332,.184],[s*1.082,3.714,-.511,0]])
    for(let i=0;i<4;i++)p.ball('gold',s*(.49+i*.066),5.026-i*.113,.153,.037)
  }
}

function mane(q,key){
  const snake=key==='snakeman',tank=key==='tankman'
  around(21,(x,z,i)=>{
    const h=(snake?.765:tank?.517:.638)+.194*Math.sin(i*7.339)-.187*Math.abs(x)
    const w=snake?.628:tank?.557:.566
    sweep(q,i%3?ink:0x231e2b,[[x*.31,.136,z*.183,.123],[x*.389,.367,z*.352,.148],
      [x*w*.796,h*.697,z*.449-.113,.122],[x*w+.061*Math.cos(i),h*.889,z*.46-.329,.059],
      [x*w*1.14+.165*Math.cos(i*8),h,z*.488-.324,0]])
    if(snake&&z<.42){
      sweep(q,i%2?ink:0x201c2b,[[x*.331,.267,z*.393,.144],[x*.516,.169,z*.458-.086,.139],[x*.621,-.066,z*.528-.146,.088],[x*.772,-.156+.139*Math.sin(i*4),z*.614-.234,0]])
      sweep(q,ink,[[x*.349,.273,z*.263,.171],[x*.477,-.119,z*.429-.089,.136],
        [x*.568,-.339,z*.513-.171,.099],[x*.699,-.529+.117*Math.sin(i*8),z*.616-.241,0]])
    }
  })
}
function steam(p,key,w,y){
  for(const s of sides){
    const tank=key==='tankman',snake=key==='snakeman'
    const radius=tank?2.59:snake?1.513:2.141
    const base=y-(tank?1.983:snake?1.439:1.074)
    const pts=[[s*.119,y-.116,-w*.599,.112],[s*.734,y+.326,-w*.537,.127],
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

export function fourthGear(parent,parts,key,strawHat,look){
  const spec=build[key],{hip,neck,width,head,lean}=spec
  legs(parts(parent.group('Fourth Gear legs')),key,hip,look)
  const g=parent.group('Upper body',0,hip,0)
  g.rotation.x=lean
  g.rotation.y=key==='snakeman'?-.243:key==='g4'?.169:0
  const p=parts(parts(g).group('Torso',0,-hip,0))
  torso(p,key,spec,look)
  if(look?.has('cape'))form(p,ink,[[hip-.6,width*1.93,1.34,0,-1.23,1.56],[neck-.76,width*1.23,1.34,0,-.441,1.43],[neck,width*.72,.681,0,-.229,1.22]],{folds:12,ripple:.06})
  const face=portrait(p,parts,'Luffy',skin,[0,neck+.513,key==='tankman'?.417:.171],head,key)
  face.rotation.x=-lean+.063
  face.rotation.y=key==='snakeman'?-.232:-g.rotation.y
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
  pose(p,parts)
  steam(p,key,width,neck)
}
