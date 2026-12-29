import {emit} from '../effects.js'
import {Vector3} from 'three'
import {pi,sides} from '../shapes.js'
import {form,sweep,surface,ink,mix,sample} from './sculpt.js'

const fur=0xeaa03c,ivory=0xffe6bb,spot=0x39212a,smoke=0x23182e

// Flatten each broken rosette onto its ellipsoid instead of adding bumps.
function pelt(p,x,y,z,w,h,d,rows=4){
  p.ball(fur,x,y,z,w,h,d)
  const n=Math.max(6,Math.round(2*rows*w/h))
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
    const seed=i*7+j*11
    const a=2*pi*(i+.48*(j%2)+.113*Math.sin(seed))/n
    const b=((j+.5)/rows-.5)*2.34+.076*Math.sin(seed*3)
    const r=Math.min(w*pi/n,h/rows)*(.48+.19*Math.cos(seed*4))
    surface(p,spot,11,2,(u,v)=>{
      const t=seed+u*(seed%3?5.23:2*pi),k=r*(1+.11*Math.cos(3*t))*(1-v*(seed%3?.53:1))
      const lat=b+k*Math.cos(t)/h,lon=a+k*Math.sin(t)/(w*Math.cos(b))
      return [x+(w+.008)*Math.cos(lat)*Math.sin(lon),y+(h+.008)*Math.sin(lat),z+(d+.008)*Math.cos(lat)*Math.cos(lon)]
    },true)
  }
}

function leopardHead(q,animal,awake){
  q.ball(fur,0,.048,0,.543,.541,.492)
  q.ball(ivory,0,-.331,.214,.365,.202,.356)
  q.ball(ink,0,-.301,.473,.322,.111,.134)
  for(const s of sides){
    q.ball(spot,s*.405,.405,-.063,.177,.196,.109).rotation.z=-s*.51
    q.ball(fur,s*.407,.398,-.022,.146,.159,.094)
    q.ball(0xaa5c40,s*.419,.412,.043,.09,.102,.037)
    q.ball(fur,s*.322,-.073,.219,.219,.207,.19)
    q.ball(ink,s*.218,.051,.435,.169,.089,.057).rotation.z=s*.31
    q.ball('white',s*.218,.047,.448,.149,.071,.056).rotation.z=s*.31
    q.ball(awake?0xcc1338:ink,s*.184,.047,.502,.031,.062,.015)
    q.line(ink,.031,[s*.077,.089,.509],[s*.227,.163,.47],[s*.393,.21,.328])
    q.line(spot,.014,[s*.33,.039,.434],[s*.36,-.016,.393],[s*.425,-.09,.375])
    q.rod('white',[s*.218,-.244,.571],[s*.198,-.393,.588],.049,0)
    q.ball(ivory,s*.138,-.191,.482,.207,.142,.162)
    for(let i=0;i<3;i++){
      q.ball(spot,s*(.156+i*.046),-.199+.029*(i%2),.641-i*.006,.012)
      q.line(spot,.006,[s*.209,-.172-i*.033,.607],[s*.39,-.17-i*.042,.57],[s*.58,-.12-i*.066,.484])
    }
    for(let i=0;i<4;i++){
      const x=.067+i*.081,y=.338-.033*i
      q.ball(spot,s*x,y,.49*Math.sqrt(1-(x/.54)**2-((y-.05)/.54)**2),.031,.049,.021)
    }
    if(!animal)for(let i=0;i<5;i++){
      const x=s*(.084+i*.083)
      sweep(q,ink,[[x,.34,-.188,.104],[x*1.14,.466,-.304,.136],[x*1.27,.152,-.516,.121],
        [x*1.34,-.413,-.525,.134],[x*1.58,-.87+.081*i,-.41,0]])
    }
  }
  q.ball(ink,0,-.114,.621,.127,.072,.062)
  q.rod(ink,[0,-.123,.658],[0,-.217,.656],.085,.009,3)
  if(!animal)sweep(q,ink,[[0,-.442,.424,.094],[0,-.556,.369,.084],[0,-.798,.285,0]])
}

function tail(parent,parts,y,animal){
  const z=animal?-1.26:-.261
  const p=parts(parent.group('Leopard tail',0,y,z))
  const path=[[0,0,0,.114],[.18,-.32,-.513,.107],[.784,-.734,-.79,.093],
    [1.587,-.584,-.63,.088],[1.994,.026,-.5,.082],[1.94,.476,-.55,.076],[1.72,.58,-.58,.061]]
  sweep(p,fur,path)
  for(let i=1;i<path.length-1;i++){
    const [x,h,d,r]=path[i]
    p.ball(spot,x,h,d,r*1.09)
  }
  p.ball(ink,1.72,.58,-.58,.076)
}

function paw(p,x,z,r){
  p.ball(fur,x,r*.78,z,r,r*.75,r*1.24)
  for(let j=-1;j<=1;j++){
    const u=x+j*r*.55
    p.ball(ivory,u,r*.46,z+r*.86,r*.411,r*.46,r*.636)
    p.rod(ink,[u,r*.4,z+r*1.37],[u,r*.1,z+r*1.72],r*.14,0)
  }
}

function leopard(p,parts){
  pelt(p,0,1.361,0,.567,.586,1.535,5)
  p.ball(ivory,0,1.119,0,.464,.387,1.176)
  sweep(p,fur,[[0,1.31,.91,.521],[0,1.62,1.293,.473],[0,1.781,1.56,.354]])
  const head=p.group('Head',0,1.795,1.736)
  head.rotation.y=-.259
  leopardHead(parts(head),true,false)
  for(const s of sides)for(const d of sides){
    const x=s*.371,z=d*1.008,foot=z+s*d*.248
    pelt(p,x,1.297,z,.287,.569,.367,4)
    sweep(p,fur,[[x,1.304,z,.216],[x,.862,z+.115,.18],[x,.502,foot-.089,.117],[x,.134,foot,.101]])
    paw(p,x,foot,.195)
  }
  tail(p,parts,1.512,true)
}

function mantle(p){
  for(const s of sides){
    const path=[[0,5.06,-.55,.137],[s*.929,5.909,-.465,.162],[s*1.679,5.63,-.247,.182],
      [s*1.871,5.041,.167,.112],[s*1.727,4.809,.433,.105],[s*1.475,4.914,.567,.087],[s*1.558,5.166,.578,0]]
    for(let j=0;j<58;j++){
      const [x,y,z,r]=sample(path,j/58)
      emit(p,'cloud',x,y,z,r*1.28,r*1.28,0x120f20,smoke)
    }
    for(let i=0;i<6;i++){
      const a=i*.347,x=.872+.901*Math.sin(a),y=5.07+.773*Math.cos(a)
      emit(p,'fire',s*(x+.043),y-.063,-.31,.203,.807,0x151121,0x372841)
    }
  }
}

function claws(p,hand,s){
  const [x,y,z]=hand
  p.ball(fur,x,y,z,.218,.268,.181)
  for(let j=-1.5;j<=1.5;j++){
    const u=x+j*.098,v=y-.276+.049*Math.abs(j)
    sweep(p,fur,[[u,y,z,.068],[u+j*.025,v,z+.086,.061],[u,v-.099,z+.174,.04]])
    p.rod(ink,[u,v-.098,z+.174],[u-s*.041,v-.177,z+.232],.043,0)
  }
  p.ball(ivory,x-s*.168,y-.061,z+.111,.084,.173,.089).rotation.z=-s*.46
}

export function lucci(p,parts,key){
  if(key==='beast')return leopard(p,parts)
  const awake=key==='awakened',pants=awake?'white':ink
  const w=awake?.894:1.168
  const torso=[[2.63,.449,.338],[3.26,.481,.346],[3.973,w*.781,.462],[4.656,w,.535],[4.98,w*.894,.461],[5.234,.324,.291]]
  form(p,fur,torso,{segments:72})
  for(let i=0;i<11;i++)for(let j=0;j<6;j++){
    const a=1.008+i*.425+.123*Math.sin(j*3.4+i)
    const b=.168+j*.133+.018*Math.sin(i*17+j)
    surface(p,spot,12,2,(u,v)=>{
      const t=u*5.45+i+j,k=(1-.52*v)*(.095+.017*Math.cos(3*t))
      const [y,r,d]=sample(torso,b+.41*k*Math.sin(t)),angle=a+k*Math.cos(t)/r
      return [(r+.009)*Math.sin(angle),y,(d+.009)*Math.cos(angle)]
    },true)
  }
  form(p,ivory,[[2.984,.283,.148,0,.205],[3.401,.361,.182,0,.238],[4.288,w*.661,.209,0,.318],[4.818,w*.709,.221,0,.339],[5.116,.273,.221,0,.131]])
  p.drum(fur,0,5.196,.099,.302,.39,.45)
  const head=p.group('Head',0,5.64,awake?.402:.183)
  head.rotation.y=awake?-.244:.13
  leopardHead(parts(head),false,awake)
  p.ball(pants,0,2.822,0,.574,.414,.416)
  p.drum(ink,0,3.073,0,.491,.529,.174,.777)
  p.box('gold',0,3.07,.403,.196,.139,.043)
  for(const s of sides){
    const knee=[s*(awake?.989:.644),1.558,awake?.382:.093],x=s*(awake?1.26:.756),z=s*.218
    sweep(p,pants,[[s*.239,2.893,0,.295],[s*.433,2.398,.009,.348],[...knee,.216],
      [s*(awake?1.127:.72),1.154,z,.241],[x,.455,z,.154],[x,.375,z,.185]],24)
    p.rod(fur,[x,.445,z],[x,.122,z],.13,.114)
    paw(p,x,z,.243)
    const arm=w+.132,elbow=[s*(arm+.358),3.833,.179]
    const end=awake&&s<0?[-1.794,4.224,1.226]:[s*(arm+.524),2.886,.571]
    const r=awake?.321:.422
    pelt(p,s*arm,4.752,0,r*1.092,r*1.141,r,4)
    sweep(p,fur,[[s*w*.755,4.781,0,r*.878],[s*arm,4.647,0,r],[...elbow,r*.564],
      [...mix(elbow,end,.381),r*.788],[...end,.147]],24)
    pelt(p,s*(arm+.214),4.243,.131,r*.84,r*1.191,r*.873,4)
    claws(p,end,s)
    p.ball(ivory,s*w*.415,4.569,.406,w*.459,.339,.222).rotation.z=s*.125
    for(let i=0;i<3;i++)p.ball(ivory,s*.189,4.111-i*.338,.395-.047*i,.202,.194,.151)
    const forearm=p.group('Spotted forearm',...mix(elbow,end,.413))
    forearm.quaternion.setFromUnitVectors(forearm.up,new Vector3(...end).sub(new Vector3(...elbow)).normalize())
    pelt(parts(forearm),0,0,0,r*.813,.437,r*.813,3)
  }
  tail(p,parts,2.91,false)
  if(awake)mantle(p)
}
