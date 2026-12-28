import {modelId} from '../data/places.js'
import {falls} from './tide.js'
import {ridge} from './ridge.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const pi=Math.PI, tau=2*pi, V=T.Vector3
const chalk=0xfff1cc,tile=0xcc4632,ink=0x20344c,sea=0x32d4e5,gold=0xffba39,wood=0x985230,
  grass=0x88bf44,leaf=0x259454,stone=0xaf8667,blue=0x2875b3,pink=0xff96c2,snow=0xf5fbff
export {modelId}
const basic=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide})
const glass=new T.MeshPhysicalMaterial({color:0x9aecff,transparent:true,opacity:.2,roughness:.18,depthWrite:false,clearcoat:1})
// Miniatures share construction tools, but have their own coastlines and landmarks.
// The overview drops fine trim. Both versions use the same local waterline and Y-up frame.
export function buildModel(place,detail=false){
  const id=modelId(place.id), group=new T.Group(),parts=[]
  group.name=place.name
  let seed=(id+28)*3931
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const pick=a=>a[Math.floor(rand()*a.length)]
  const levels=detail?22:9
  function add(geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    if(geo.index)geo=geo.toNonIndexed()
    geo.deleteAttribute('uv')
    if(rx||ry||rz)geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')))
    geo.translate(x,y,z)
    const col=new T.Color(c),data=new Float32Array(geo.attributes.position.count*3)
    for(let i=0;i<data.length;i+=3)col.toArray(data,i)
    geo.setAttribute('color',new T.BufferAttribute(data,3))
    parts.push(geo)
  }
  // Separate moving parts before merging the static scenery.
  function pivot(start,x,y,z,kind,rate,material=basic){
    const geometry=mergeGeometries(parts.splice(start))
    geometry.translate(-x,-y,-z)
    const m=new T.Mesh(geometry,material)
    m.position.set(x,y,z);m.castShadow=m.receiveShadow=true
    m.userData.motion={kind,rate,x,y,z}
    group.add(m)
    return m
  }
  const box=(x,y,z,w,h,d,c,ry=0,rz=0,rx=0)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz)
  const ball=(x,y,z,w,h,d,c,rz=0,ry=0)=>add(new T.SphereGeometry(1,levels,detail?14:6).scale(w,h,d),c,x,y,z,0,ry,rz)
  const drum=(x,y,z,r,h,c,top=r,n=levels,rot=0)=>add(new T.CylinderGeometry(top,r,h,n),c,x,y+h/2,z,0,rot)
  const rim=(x,y,z,r,t,c,vertical=false)=>add(new T.TorusGeometry(r,t,detail?8:4,detail?48:18),c,x,y,z,vertical?0:pi/2)
  function bend(points,r,c){
    const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new V(x,y,z)))
    add(new T.TubeGeometry(path,points.length*(detail?4:2),r,detail?10:5,false),c)
  }
  function bubble(x,y,z,r){
    const m=new T.Mesh(new T.SphereGeometry(r,36,22),glass)
    m.position.set(x,y,z);group.add(m)
    ball(x-r*.5,y+r*.54,z+r*.67,r*.15,.039*r,.025*r,snow,.73)
  }
  function circle(n,r,fn,offset=0){
    for(let i=0;i<n;i++){const a=i*tau/n+offset;fn(Math.sin(a)*r,Math.cos(a)*r,a,i)}
  }
  // Keep the same waterline in the overview, close-up and bathymetry map.
  const coasts=group.userData.coasts=[]
  function isle(x=0,z=0,r=1,y=.17,c=grass,cliff=stone,beach=0xf9d58f){
    const n=detail?96:48, seedPhase=rand()*tau
    const phase=coasts.length?id+coasts.length*2.4:seedPhase
    const radius=a=>r*(1+.06*Math.sin(3*a+phase)+.055*Math.cos(5*a-phase)+.024*Math.sin(12*a))
    const tidal=id!==62&&id!==27
    if(tidal)coasts.push({x,z,radii:Array.from({length:96},(_,i)=>radius(i*tau/96)*1.045)})
    // The lower beach continues below the troughs. Narrow headlands alternate
    // with broad sand flats, with a damp band fading up to the dry sand.
    const sand=new T.Color(id===62?cliff:beach)
    const wet=tidal?sand.clone().lerp(new T.Color(0x689889),.56):sand
    const profile=[
      [1.12,-.068,wet],[1.045,0,wet],[.986,.029,sand],[.934,.064,sand],
      [.89,y-.033,cliff],[.87,y,c],[.61,y+.004,c],[0,y+.004,c]
    ]
    let previous
    for(const [k,[w,e,color]] of profile.entries()){
      const ring=[]
      circle(n,1,(u,v,a)=>{
        const inset=(k===2||k===3) ? .035*Math.sin(4*a+phase) : 0
        const d=radius(a)*(w+inset)
        ring.push([x+u*d,e,z+v*d*.92])
      })
      if(previous){
        const data=[]
        for(let j=0;j<n;j++){
          const l=(j+1)%n
          data.push(...previous[j],...previous[l],...ring[j])
          if(w)data.push(...ring[j],...previous[l],...ring[l])
        }
        const geo=new T.BufferGeometry()
        geo.setAttribute('position',new T.Float32BufferAttribute(data,3));geo.computeVertexNormals()
        add(geo,color)
        if(k===2||k===4){
          const colors=geo.attributes.color
          const foot=k===2?wet:sand.clone().lerp(new T.Color(cliff),.36)
          for(let j=0;j<colors.count;j+=6){
            for(const i of [j,j+1,j+4])colors.setXYZ(i,foot.r,foot.g,foot.b)
          }
        }
      }
      previous=ring
    }
    if(detail)circle(45,1,(u,v,a,i)=>{
      const s=(.012+rand()*.035)*Math.sqrt(r)
      const d=radius(a)*(1.005+(.5-Math.sin(i*3.71))*.052)
      ball(x+u*d,-.002,z+v*d*.92,s,s*.48,s*.82,i%3?cliff:chalk)
    })
  }
  function tree(x,z,s=1,y=.17,c=leaf,pine=false){
    drum(x,y,z,.026*s,.19*s,wood,.018*s,6)
    if(pine){
      for(let i=0;i<3;i++)drum(x,y+(.08+.071*i)*s,z,(.118-i*.02)*s,.2*s,i===2?snow:c,0)
    }else{
      ball(x,y+.22*s,z,.119*s,.15*s,.125*s,c)
      if(detail)for(let i=-1;i<=1;i+=2)ball(x+i*.078*s,y+.18*s,z+.018*s,.077*s,.099*s,.093*s,c)
    }
  }
  function woods(n,rad,y=.17,c=leaf,pine=false,off=0){
    circle(n,rad,(x,z,a,i)=>{
      const k=.87+.17*rand()
      tree(x*k,z*k,.48+rand()*.57,y,new T.Color(c).multiplyScalar(.7+rand()*.55),pine)
    },off)
  }
  function house(x,z,s=1,y=.17,roof=tile,c=chalk,a=0){
    const d=.14*s,w=.17*s,h=.16*s
    box(x,y+h/2,z,w,h,d,c,a)
    drum(x,y+h,z,w*.88,h*.62,roof,.008*s,4,a+pi/4)
    if(!detail)return
    const front=(u,v,e,b,k,color)=>box(x+s*(u*Math.cos(a)+e*Math.sin(a)),y+v*s,z+s*(e*Math.cos(a)-u*Math.sin(a)),b*s,k*s,.008*s,color,a)
    front(0,.044,.071,.04,.088,wood)
    for(const i of [-1,1]){
      front(i*.052,.104,.071,.03,.044,ink)
      front(i*.052,.081,.074,.04,.007,roof)
      front(i*.05,.091,-.071,.03,.047,ink)
    }
    box(x,y+h,z,w*1.11,.013*s,d*1.22,wood,a)
    box(x+.045*s,y+.22*s,z-.02*s,.024*s,.092*s,.029*s,c)
    for(const i of [-1,1]){
      front(i*.052,.104,.077,.004,.044,chalk)
      front(i*.052,.104,.077,.03,.004,chalk)
      front(i*.078,.079,.073,.008,.156,wood)
    }
    front(0,.021,.076,.056,.011,stone)
    front(0,.096,.076,.065,.01,wood)
    front(.011,.05,.077,.006,.007,gold)
    front(0,.136,.075,.159,.008,wood)
    box(x,y+.005*s,z,.182*s,.013*s,.154*s,stone,a)
  }
  function town(n,rad,y=.17,roof=tile,c=chalk,s=1,off=0){
    circle(n,rad,(x,z,a,i)=>house(x,z,s*(.76+rand()*.46),y,i%3?roof:new T.Color(roof).multiplyScalar(.73),c,a),off)
  }
  function tower(x,z,y,h,r,roof=tile,c=chalk){
    drum(x,y,z,r*1.1,h,c,r)
    drum(x,y+h-.035,z,r*1.2,.045,gold)
    drum(x,y+h,z,r*1.39,r*1.79,roof,.003)
    if(detail){
      for(let j=0;j<Math.ceil(h/.23);j++)circle(8,r*1.03,(u,v,a)=>box(x+u,y+h-.09-j*.19,z+v,.033,.075,.016,ink,a))
      ball(x,y+h+1.79*r,z,.024,.024,.024,gold)
    }
  }
  function castle(x,z,y,s=1,roof=blue,c=chalk){
    box(x,y+.22*s,z,.67*s,.44*s,.5*s,c)
    for(const i of [-1,1])for(const j of [-1,1])tower(x+.3*s*i,z+.23*s*j,y,.52*s,.1*s,roof,c)
    tower(x,z,y+.41*s,.44*s,.18*s,roof,c)
    box(x,y+.11*s,z+.253*s,.14*s,.22*s,.02*s,wood)
    if(detail)for(let i=-3;i<=3;i++)box(x+i*.068*s,y+.345*s,z+.253*s,.029*s,.092*s,.015*s,ink)
  }
  function pagoda(x,z,y,s,floors,c=chalk,roof=ink){
    for(let i=0;i<floors;i++){
      const a=y+i*s*.19,w=(.67-.067*i)*s
      box(x,a+.09*s,z,.77*w,.18*s,.77*w,c)
      drum(x,a+.154*s,z,.87*w,.123*s,roof,.31*w,4,pi/4)
      if(detail)for(const d of [-1,1]){
        for(let l=-2;l<=2;l++)box(x+l*.128*w,a+.085*s,z+d*w*.389,.068*w,.09*s,.01*s,ink)
        for(const e of [-1,1])box(x+d*.36*w,a+.08*s,z+e*.36*w,.04*s,.16*s,.04*s,tile)
        box(x,a+.025*s,z+d*.408*w,w*.84,.03*s,.036*s,tile)
      }
    }
    drum(x,y+(floors*.19+.036)*s,z,.035*s,.19*s,gold,.002)
  }
  function dock(x,z,y=.12,s=1){
    box(x,y,z,.21*s,.04,.64*s,wood)
    for(const i of [-1,1])for(const j of [-1,0,1])drum(x+i*.098*s,-.06,z+j*.268*s,.019*s,y+.12,0x603927)
    if(detail)for(let i=-7;i<=7;i++)box(x,y+.022,z+i*.042*s,.224*s,.009,.038*s,0xd19355)
  }
  function mill(x,z,y,s){
    drum(x,y,z,.125*s,.43*s,chalk,.079*s)
    drum(x,y+.43*s,z,.139*s,.154*s,id===0?0x518372:tile,.002)
    if(id===0){
      gallery(x,y+.138*s,z,.159*s,.056*s,ink)
      beam([x,y+.37*s,z],[x,y+.37*s,z+.194*s],.021*s,wood)
    }
    const hub=id===0?.194:.133
    const m=y+.37*s,start=parts.length
    for(let i=0;i<4;i++){
      const a=i*pi/2+.5
      box(x+Math.cos(a)*.166*s,m+Math.sin(a)*.166*s,z+hub*s,.305*s,.032*s,.027*s,wood,0,a)
      box(x+Math.cos(a)*.213*s,m+Math.sin(a)*.213*s,z+(hub-.008)*s,.194*s,.064*s,.012*s,chalk,0,a)
      if(detail)for(let j=0;j<4;j++)box(x+Math.cos(a)*(.125+.06*j)*s,m+Math.sin(a)*(.125+.06*j)*s,z+(hub+.013)*s,.008*s,.07*s,.014*s,wood,0,a)
    }
    pivot(start,x,m,z+hub*s,'mill',.64/s**.5)
    ball(x,m,z+(hub+.031)*s,.044*s,.044*s,.036*s,gold)
    box(x,y+.069*s,z+.117*s,.07*s,.14*s,.015*s,wood)
    if(detail){
      for(const h of [.02,.2,.409])rim(x,y+h*s,z,(.125-.098*h)*s,.007*s,wood)
      circle(7,.097*s,(u,v,a)=>box(x+u,y+.289*s,z+v,.026*s,.053*s,.012*s,ink,a))
      ball(x,y+.587*s,z,.018*s,.018*s,.018*s,gold)
      box(x+.024*s,y+.071*s,z+.128*s,.008*s,.011*s,.007*s,gold)
    }
  }
  function canopy(y,s,c,trunk=wood){
    drum(0,y,0,.217*s,.88*s,trunk,.13*s)
    circle(9,.52*s,(x,z,a,i)=>{
      bend([[x*.77,y,z*.77],[0,y+.31*s,0],[x*.45,y+.82*s,z*.45],[x,y+1.06*s,z]],.068*s,trunk)
      ball(x,y+(.97+.15*(i%2))*s,z,.412*s,.326*s,.41*s,new T.Color(c).multiplyScalar(.71+rand()*.5))
    })
    ball(0,y+1.25*s,0,.641*s,.38*s,.612*s,c)
  }
  function ship(x,z,s,black=false){
    const start=parts.length
    ball(x,.14*s,z,.31*s,.16*s,.64*s,black?ink:wood)
    drum(x,.18*s,z,.022*s,.83*s,wood)
    box(x,.66*s,z,.55*s,.48*s,.04*s,black?0x372b49:chalk)
    box(x,.92*s,z,.66*s,.025*s,.025*s,wood)
    box(x+.092*s,1.02*s,z,.206*s,.105*s,.02*s,tile)
    const hull=pivot(start,x,.055*s,z,'boat',s)
    hull.position.y-=.056*s
    hull.userData.motion.y=hull.position.y
  }
  // A beam between arbitrary anchors keeps braces and railings attached on slopes.
  function beam(a,b,r,color){
    const from=new V(...a),to=new V(...b),dir=to.clone().sub(from)
    const geo=new T.CylinderGeometry(r,r,dir.length(),detail?8:5)
    geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),dir.normalize()))
    add(geo,color,...from.lerp(to,.5).toArray())
  }
  function gable(x,y,z,w,h,d,color,roof){
    const shape=new T.Shape()
    shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,h);shape.closePath()
    add(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),color,x,y,z-d/2)
    for(const i of [-1,1])box(x+i*w/4,y+h/2,z,Math.hypot(w/2,h)*1.14,.018,d+.042,roof,0,-i*Math.atan2(h,w/2))
  }
  function windows(x,y,z,r,n,w,h,c=ink,offset=0){
    if(detail)circle(n,r,(u,v,a)=>box(x+u,y,z+v,w,h,.012,c,a),offset)
  }
  function flag(x,y,z,h,c){
    drum(x,y,z,.009,h,wood,.007,6)
    box(x+h*.26,y+h*.81,z,h*.52,h*.31,.012,c)
    if(detail)ball(x,y+h,z,.015,.015,.015,gold)
  }
  function gallery(x,y,z,r,h,c=wood){
    drum(x,y,z,r,.018,c)
    if(!detail)return
    rim(x,y+h,z,r,.006,c)
    circle(16,r,(u,v)=>drum(x+u,y,z+v,.005,h,c,.005,5))
  }
  function arch(x,y,z,w,h,d,c){
    const r=w/2,leg=h-r
    for(const i of [-1,1])box(x+i*(r-d/2),y+leg/2,z,d,leg,d,c)
    add(new T.TorusGeometry(r-d/2,d/2,detail?8:4,detail?24:10,pi),c,x,y+leg,z)
  }
  const cliff=0xb54730
  switch(id){

    case 0:
      isle();ball(-.13,.14,-.27,.64,.27,.54,grass)
      mill(-.12,-.26,.396,1.42);mill(-.54,-.27,.30,.87);mill(.38,-.24,.27,.83)
      house(-.54,.34,.94,.17,blue);house(-.315,.286,.89,.17,tile)
      house(.328,.385,.88,.17,blue);house(.52,.336,.86,.17,tile)
      // Party’s Bar faces the quay, leaving the western lane open to the mills.
      box(.078,.292,.343,.265,.238,.186,0xffdbac)
      gable(.078,.411,.343,.265,.079,.186,chalk,wood)
      box(.078,.302,.459,.301,.032,.078,0xd95428)
      box(.078,.231,.441,.067,.117,.012,wood)
      if(detail){
        arch(.078,.175,.449,.076,.12,.011,ink)
        rim(.078,.437,.438,.015,.004,blue,true)
        for(const i of [-1,1]){
          box(.078+i*.12,.288,.44,.011,.233,.011,wood)
          for(const y of [.242,.363]){
            const x=.078+i*.082
            box(x,y,.44,.048,.056,.009,ink)
            for(const k of [-1,1])box(x+.011*k,y,.446,.016,.045,.005,0x78b5c6)
          }
          box(.078+i*.046,.31,.501,.099,.037,.01,snow,0,-i*.25)
          box(.078+i*.085,.196,.464,.06,.03,.033,wood)
          ball(.078+i*.085,.218,.464,.034,.018,.02,leaf)
        }
      }
      tree(-.68,.17,1.29);tree(.66,.09,1.32);dock(0,.931,.166,.937)
      if(detail){
        // A stepped footpath meets the quay and branches between the houses.
        for(let i=0;i<17;i++){
          const x=(i-8)*.064
          ball(x,.175,.526+.075*Math.sin(x*4.12),.065,.007,.048,0xe9bb72)
        }
        for(let i=0;i<6;i++)ball(0,.176,.51+i*.047,.056,.006,.048,0xe9bb72)
        for(let j=0;j<12;j++){
          const z=.475-.045*j,x=-.121-.033*Math.sin(j*pi/11)
          const y=.14+.27*Math.sqrt(Math.max(0,1-((z+.27)/.54)**2))
          box(x,Math.max(.181,y),z,.089,.019,.05,0xdcae69)
        }
        for(const i of [-1,1]){
          for(let k=0;k<6;k++){
            const x=i*(.146+k*.063)
            box(x,.218,.648,.012,.09,.014,wood)
            if(k<5)for(const y of [.205,.239])box(x+i*.031,y,.648,.066,.01,.01,0xd08c4b)
          }
          for(let j=0;j<7;j++){
            const x=i*(.36+rand()*.31),z=-.47+rand()*.53
            tree(x,z,.44+rand()*.41,.18,0x469139)
          }
        }
        for(let i=0;i<80;i++){
          const x=(rand()-.5)*1.44,z=rand()*.52+.058
          if((Math.abs(x)<.57&&z>.25)||Math.abs(x+.12)<.083||Math.hypot(x,z)>.78)continue
          const y=Math.max(.174,.14+.27*Math.sqrt(Math.max(0,1-((z+.27)/.54)**2-((x+.13)/.64)**2)))
          drum(x,y,z,.009,.012+rand()*.029,pick([0x4a9232,0xd3dd4b,0x67a932]),0,4)
          if(i%3===0)ball(x,y+.029,z,.009,.007,.01,i%2?snow:gold)
        }
        for(let j=0;j<3;j++){
          const x=.176+j*.069
          box(x,.211,.58,.063,.071,.061,wood)
          for(const y of [.186,.235])box(x,y,.58,.068,.007,.068,0xdb9847)
        }
        ship(-.36,1.002,.357)
      }
      break
    case 1:
      isle(0,0,1,.17,0x88af69)
      for(let j=0;j<3;j++){
        const r=.8-j*.15,y=.17+j*.15
        drum(0,y,-.04,r,.15,0xc6c7a2,r-.034,18)
        drum(0,y+.142,-.04,r-.027,.014,0x97b675)
        circle(16-j*3,r-.094,(x,z,a,i)=>{
          if(i%5!==0)house(x,z-.04,.53,y+.152,i%3?0x9ca99e:tile,chalk,a)
        },j*.18)
      }
      for(const [x,z,h] of [[-.129,-.134,.51],[.157,.034,.351]]){
        drum(x,.62,z,.181,h,0x7fbad9,.156)
        gallery(x,.61+h,z,.17,.036,blue)
        for(let j=0;j<3;j++)windows(x,.682+j*.092,z,.179-j*.006,10,.03,.044)
        if(detail)for(let i=0;i<3;i++){
          const points=Array.from({length:14},(_,j)=>{
            const a=i*tau/3+j*.24,r=.186-j*.0018
            return [x+r*Math.sin(a),.62+h*j/13,z+r*Math.cos(a)]
          })
          bend(points,.014,blue)
        }
      }
      flag(-.13,1.135,-.14,.197,snow)
      circle(17,.794,(x,z,a,i)=>{if(i%4)tree(x,z,.51,.168,0x47825e)})
      break
    case 2:
      isle(0,0,1,.17,0xb6bb9f)
      box(0,.177,0,1.49,.018,.176,0xd1c4ad)
      box(.045,.176,0,.148,.016,1.45,0xd1c4ad)
      for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++){
        if(!i||!j||i*i+j*j>10||(j===-1&&i===-1))continue
        const x=i*.194,z=j*.247,h=.12+.036*((i+3*j+12)%3)
        const roof=[0xb77783,0x648676,0xb94929,0x825c8a,0xd28a4f][(i+j*3+10)%5]
        box(x,.18+h/2,z,.165,h,.194,chalk)
        gable(x,.18+h,z,.165,.062,.194,wood,roof)
        if(detail)for(const k of [-1,1]){
          box(x+k*.043,.18+h*.53,z+Math.sign(j)*.098,.041,.069,.009,ink)
          box(x+k*.072,.18+h/2,z+Math.sign(j)*.099,.009,h,.009,wood)
        }
      }
      tower(-.203,-.244,.17,.518,.101,0x884a6c)
      ball(-.203,.602,-.145,.061,.061,.014,snow)
      box(-.203,.617,-.128,.008,.038,.009,ink)
      box(-.186,.602,-.128,.036,.009,.009,ink)
      tree(.041,.122,.74);tree(-.071,-.492,.57)
      break
    case 3:
      isle();woods(16,.67);drum(0,.17,0,.46,.49,0x927759,.33,9)
      for(let i=-1;i<=1;i++){box(.176*i,.739,0,.144,.139,.108,wood);box(i*.176,.753,0,.15,.034,.116,gold)}
      ball(0,.265,.47,.12,.12,.16,pink);ball(.09,.399,.53,.069,.069,.082,chalk);
      // Only the cliff lip and forest are visible in the departure view.
      circle(14,.366,(x,z,a,i)=>{
        const h=.366+.06*Math.sin(i*3.2)
        drum(x,.174,z,.109,h, i%2?0xd4a37b:0xc38d6b,.073,6,a)
        if(detail)ball(x,.174+h,z,.076,.019,.071,grass)
      })
      drum(0,.65,0,.34,.024,grass)
      for(let i=-3;i<=3;i++)tree(i*.104,-.209+.01*i,.73+.22*Math.cos(i),.653,i%2?leaf:0x568f39)
      if(detail)for(let i=-1;i<=1;i++)for(const j of [-1,1])box(i*.176+j*.048,.745,.001,.012,.141,.116,ink)
      break
    case 4:
      isle()
      ball(-.06,.166,-.246,.681,.318,.556,0xa7c761)
      box(-.064,.552,-.278,.657,.212,.31,snow)
      gable(-.064,.657,-.278,.673,.118,.322,chalk,0x53698d)
      for(const i of [-1,1]){
        const x=-.064+i*.283
        box(x,.564,-.245,.164,.244,.248,chalk)
        drum(x,.686,-.245,.173,.124,ink,.028,4,pi/4)
        if(detail)for(const y of [.527,.612])for(const k of [-1,1])box(x+k*.039,y,-.119,.038,.051,.011,blue)
        house(i*.46,.368,.87,.17,0xb0834d)
        tree(i*.659,.145,.97);tree(i*.564,-.465,1.23)
      }
      arch(-.062,.45,-.099,.146,.168,.026,stone)
      box(-.062,.516,-.116,.104,.143,.025,ink)
      for(let i=0;i<15;i++){
        const z=-.08+i*.058,x=-.064+.11*Math.sin(i*.429)
        const y=.166+.318*Math.sqrt(Math.max(0,1-((z+.246)/.556)**2-((x+.06)/.681)**2))
        const top=Math.max(.185,y+.013)
        box(x,(top+.165)/2,z,.115,top-.165,.081,0xe2c089)
      }
      arch(.04,.18,.351,.157,.16,.022,chalk)
      if(detail)for(let j=-3;j<=3;j++)box(.04+j*.018,.233,.35,.006,.104,.01,ink)
      dock(0,.898,.16,.82)
      break
    case 5:
      ball(0,.117,0,.947,.217,.527,0xae4731)
      ball(0,.263,0,.914,.063,.537,wood)
      for(let i=0;i<3;i++){
        const y=.284+i*.176,r=.559-i*.036
        drum(0,y,0,r,.176,0x6ab79e)
        gallery(0,y+.009,0,r+.04,.07,0x572e28)
        windows(0,y+.104,0,r,16,.077,.089,ink)
      }
      box(0,.861,0,.664,.142,.591,0x85c9b0)
      gable(0,.928,0,.692,.153,.618,0x85c9b0,0xdb6738)
      for(const i of [-1,1]){
        const x=i*.684
        drum(x,.23,0,.025,1.05,wood,.018,8)
        flag(x,1.254,0,.167,tile)
        for(const y of [.898,1.178]){
          box(x,y,0,.48,.016,.018,wood)
          for(let j=-3;j<=3;j++)box(x+j*.058,y-.061,.008,.06,.114-.013*Math.abs(j),.024,j%2?chalk:gold)
        }
        if(detail)for(const j of [-1,1])beam([x,1.245,0],[x*.87,.275,j*.38],.006,ink)
      }
      ball(-.865,.244,0,.197,.256,.334,chalk)
      for(const i of [-1,1]){
        ball(-.877,.348,i*.272,.048,.048,.04,ink)
        ball(.89,.368+i*.12,0,.194,.082,.065,0xe9a939,i*.683)
      }
      ball(-1.039,.213,0,.065,.132,.247,gold)
      ball(-1.081,.213,0,.035,.086,.211,ink)
      arch(0,.286,.56,.14,.164,.024,gold)
      break
    case 6:
      isle(0,0,1,.17,0xb5a481)
      pagoda(0,-.207,.229,1.2,5,0xffd264,0x963c32)
      box(0,.23,-.202,.968,.142,.849,0x91aacc)
      box(0,.181,.513,.393,.028,.822,sea)
      for(const i of [-1,1]){
        box(i*.494,.298,.487,.46,.263,.093,0x9a4935)
        drum(i*.318,.175,.479,.073,.329,0xa95834,.063,8)
        tree(i*.67,-.143,1.443)
        if(detail)for(let j=0;j<5;j++)box(i*.503,.204+j*.049,.531,.431,.009,.013,0xd58c64)
      }
      for(let i=-2;i<=2;i++)arch(i*.173,.249,.29,.175,.22,.022,0xd3e4ed)
      arch(0,.175,.394,.39,.306,.054,ink)
      if(detail)for(let j=-5;j<=5;j++)box(j*.028,.275,.393,.008,.182,.014,ink)
      flag(0,1.355,-.207,.183,ink)
      for(const i of [-1,1])box(i*.202,.161,.638,.028,.084,.626,stone)
      bend([[0,.18,.879],[0,.144,.976],[0,-.021,1.035]],.065,sea)
      break
    case 7:
      isle();town(16,.708);town(10,.426,.17,0xc86a41)
      tower(0,-.12,.17,.71,.123,0x409586)
      for(const i of [-1,1])box(i*.13,.43,.324,.033,.54,.049,wood)
      box(0,.51,.324,.39,.045,.24,wood);box(0,.691,.324,.39,.056,.055,wood);
      box(0,.177,.301,.576,.018,.497,0xcebfac)
      for(const i of [-1,1]){
        box(i*.372,.383,.078,.164,.416,.25,0x95b2bf)
        gable(i*.372,.589,.078,.176,.059,.261,chalk,0x45768b)
        if(detail)for(let j=0;j<3;j++)for(const k of [-1,1])
          box(i*.372+k*.04,.265+j*.121,.207,.04,.063,.012,ink)
        beam([i*.137,.186,.33],[-i*.137,.501,.33],.016,wood)
        box(i*.131,.625,.323,.012,.155,.013,ink)
      }
      if(detail)for(let j=0;j<8;j++)box(-.209,.208+j*.04,.513-j*.023,.113,.021,.04,wood)
      break
    case 8:
      // The local view of the five channels uses the same cross-section as the world ridge.
      {
        const pass=ridge('local',0,detail)
        pass.castShadow=pass.receiveShadow=true
        group.add(pass)
        return group
      }
    case 9:
      isle(-.15,-.1,.76,.17,grass,0x8c8169)
      for(let i=0;i<6;i++)drum(-.2,.17+i*.125,0,.159-.011*i,.125,i%2?tile:snow,.148-.011*i)
      drum(-.2,.918,0,.166,.043,ink);drum(-.2,.96,0,.103,.119,gold)
      drum(-.2,1.079,0,.161,.108,tile,.007)
      house(.13,-.04,1.26);ball(.56,.02,.51,.24,.19,.44,ink);
      gallery(-.2,.916,0,.177,.083,ink)
      windows(-.2,.486,0,.136,5,.029,.064)
      circle(8,.103,(x,z)=>drum(x-.2,.951,z,.008,.134,ink,.008,6))
      for(let j=0;j<7;j++){
        const x=-.62+.116*j
        drum(x,.019,-.382,.149,.22+.087*Math.cos(j*2.35),0xc87669,.086,7)
      }
      if(detail)for(let i=0;i<5;i++)box(.003+i*.045,.179,.124,.038,.014,.059,stone)
      break
    case 10:
      isle(0,0,1,.17,0xecc58e)
      for(const i of [-1,1]){
        const x=i*.416,h=i<0?.837:.681
        add(new T.SphereGeometry(1,levels,detail?14:7,0,tau,0,pi*.506).scale(.348,h,.396),0x84a667,x,.17,-.17)
        for(let j=0;j<3;j++){
          const u=x+i*(.289-.062*j),y=.37+h*.267*j
          ball(u,y,-.133,.121,.137,.134,0x76985b)
          ball(u+i*.06,y+.128,-.133,.059,.067,.059,0x789354)
        }
        if(detail)circle(12,1,(u,v)=>{
          const path=Array.from({length:9},(_,j)=>{
            const a=j*pi/16
            return [x+u*.349*Math.cos(a),.18+h*Math.sin(a),-.17+v*.397*Math.cos(a)]
          })
          bend(path,.009,0x52734c)
          for(const j of [2,4,6]){
            const [px,y,pz]=path[j]
            beam([px,y,pz],[px+.029*u,y+.048,pz+.029*v],.006,ink)
          }
        })
        for(let j=0;j<6;j++)house(i*(.177+j*.082),.317+.114*(j%2),.59,.17,wood,0xffdb9f)
      }
      box(0,.176,.02,.159,.02,1.58,sea)
      bend([[0,.172,.745],[0,.141,.854],[0,-.041,1.003]],.071,sea)
      break
    case 11:
      isle();woods(17,.718)
      for(const i of [-1,1]){
        drum(.299*i,.17,-.246,.38,.69,stone,.145);drum(.299*i,.86,-.246,.151,.033,tile,.119)
        for(let j=0;j<4;j++){
          ball(i*.298,.96,-.246,.09,.09,.121,0xd3dadb)
          pivot(parts.length-1,i*.298,.96,-.246,'smoke',j*.25)
        }
      }
      ball(0,.38,.312,.289,.144,.134,0x759c45)
      bend([[-.17,.399,.32],[-.28,.679,.32],[-.43,.731,.32]],.054,0x719f45)
      ball(-.458,.731,.32,.096,.063,.071,grass)
      for(const i of [-1,1])drum(i*.129,.17,.34,.046,.179,leaf);
      // The paired jungle ridges have deep hollows between pale stone ribs.
      for(const i of [-1,1]){
        ball(.356*i,.544,-.125,.285,.379,.457,0x345731)
        for(let j=0;j<5;j++){
          const z=-.49+j*.165
          bend([[i*.677,.172,z],[i*.594,.582,z],[i*.401,.818,z],[i*.177,.641,z]],.039,0xe4ddbb)
          ball(i*.371,.762,z,.226,.139,.148,j%2?0x69ac36:0x509632)
        }
      }
      if(detail)circle(22,.787,(x,z,a,j)=>ball(x,.174,z,.094,.069,.089,j%2?grass:leaf))
      break
    case 12:
      isle(0,0,1,.17,snow,0xa7cfe0);woods(13,.71,.17,0x315d62,true)
      for(let i=-2;i<=2;i++){
        const h=1-Math.abs(i)*.235
        drum(i*.299,.17,Math.abs(i)*.118-.21,.157,h,0x6485a9,.131,11)
        drum(i*.299,h+.111,Math.abs(i)*.118-.21,.163,.087,snow,.139)
      }
      castle(0,-.21,1.18,.49,pink,snow);
      for(let i=-2;i<=2;i++){
        const z=Math.abs(i)*.118-.21,h=1-Math.abs(i)*.235
        drum(i*.299,.172,z,.269,.291,0xd4e7f2,.142,9)
        if(detail)circle(10,.137,(x,v,a,j)=>{
          const l=.03+(j%4)*.027
          drum(i*.299+x,h+.15-l,z+v,.005,l,snow,.024,6)
        })
      }
      gable(0,1.386,-.05,.158,.099,.103,snow,0x6786a8)
      for(let i=-1;i<=1;i++)house(.241*i,.426+.06*i,.692,.174,0x89b6ce,0x98a0bd)
      if(detail)for(let j=0;j<4;j++)box(0,1.237+j*.033,-.049,.101,.01,.02,0x86b9d1)
      break
    case 13:
      isle(0,0,1,.17,0xf6c66e,0xd38951)
      drum(0,.17,-.053,.717,.238,0xbb7449,.708,36)
      drum(0,.401,-.053,.717,.026,0xffd698,.717,36)
      if(detail)circle(64,.689,(x,z,a,j)=>drum(x,.161,z-.053,.043,.228+.018*Math.sin(j),0xcc8854,.027,6))
      for(let j=0;j<3;j++)circle(12+j*6,.321+.148*j,(x,z,a,i)=>{
        if(i%((12+j*6)/6)===0||Math.hypot(x,z+.229)<.234)return
        const h=.053+.025*(i%3)
        box(x,.427+h/2,z-.053,.117,h,.118,i%2?chalk:0xe9b781,a)
        if(detail)ball(x,.427+h,z-.053,.05,.04,.05,i%3?0xffecd4:blue)
      })
      drum(0,.418,-.222,.226,.229,chalk)
      ball(0,.651,-.222,.237,.191,.237,gold)
      circle(6,.25,(x,z)=>{drum(x,.421,z-.222,.047,.259,chalk);ball(x,.691,z-.222,.054,.084,.054,blue)})
      box(0,.287,.695,.112,.031,.391,chalk,0,0,.711)
      tower(.115,.269,.426,.29,.068,0x40947e)
      ball(.115,.664,.337,.044,.044,.008,snow)
      if(detail)box(.115,.678,.346,.007,.035,.01,ink)
      break
    case 14:
      // The post-split bay is open to the south between two toothed shores.
      for(const i of [-1,1]){
        isle(i*.526,-.068,.417,.17)
        isle(i*.509,.414,.269,.159)
        isle(i*.269,-.529,.332,.17)
        ball(i*.535,.19,-.144,.251,.254,.298,0x559d44)
        for(let j=0;j<5;j++)tree(i*(.636+.061*Math.cos(j)),j*.154-.301,.733,.169)
        for(let j=0;j<3;j++)house(i*(.331+.123*j),.264+.102*(j%2),.681,.17,tile)
        dock(i*.451,.664,.148,.623)
      }
      ship(.013,.263,.589)
      if(detail)for(const i of [-1,1])flag(i*.411,.168,.553,.2,tile)
      break
    case 15:case 61:
      circle(14,.672,(x,z,a,i)=>ball(x,.128+rand()*.21,z,.387,.212,.363,i%2?snow:0xd9eeff))
      drum(0,.18,0,.74,.15,snow)
      if(id===15){
        bend([[0,.32,0],[.263,.655,0],[-.115,1,0],[0,1.51,0]],.081,leaf)
        for(const i of [-1,1])box(i*.284,.66,.29,.076,.647,.085,stone)
        box(0,1,.29,.74,.08,.113,gold)
        drum(0,.507,.29,.213,.448,gold,.097)
        rim(0,.521,.29,.211,.028,gold)
        arch(0,.254,.695,.474,.242,.051,0xffdca2)
        for(const i of [-1,1]){
          ball(i*.464,.423,-.012,.302,.111,.402,snow)
          for(let j=0;j<3;j++){
            const x=i*(.421+j*.053),z=.217-j*.209
            drum(x,.49,z,.087,.159,snow)
            ball(x,.647,z,.091,.092,.091,j===0?gold:pink)
            windows(x,.575,z,.087,6,.026,.057,0x697fbf)
          }
          bend([[0,.351,-.201],[i*.429,.523,-.414],[i*.57,.884,-.478],[i*.389,.964,-.479]],.047,snow)
        }
      }else{
        for(const [x,z,y,r] of [[0,0,.367,.718],[.119,-.164,.632,.489],[-.094,-.323,.917,.304]]){
          drum(x,y-.273,z,r*.714,.271,snow,r)
          ball(x,y,z,r,.061,r,0x92d867)
          circle(9,r*.897,(u,v,a,k)=>ball(x+u,y-.048,z+v,.151,.114,.135,k%2?snow:0xd9eeff))
        }
        mill(-.425,.311,.394,.813);mill(.402,-.067,.665,.61);mill(-.073,-.33,.956,.587)
        tower(.04,.129,.666,.218,.069,blue)
        for(const [x,y,z] of [[.476,.382,.347],[-.304,.653,-.104],[.211,.946,-.267]]){
          drum(x,y,z,.009,.247,ink)
          ball(x,y+.28,z,.079,.12,.081,0x83cee9)
          if(detail)for(let k=0;k<3;k++)ball(x,y+.28,z,.084,.123,.012,snow,0,k*pi/3)
        }
        bubble(.014,.014,.028,.271)
      }break
    case 16:
      // Sandbars skim the low-tide ring, leaving the central lagoon open.
      circle(10,.804,(x,z,a,i)=>{
        const h=.29+i*.038
        isle(x,z,.205,.083)
        drum(x,.083,z,.017,h,wood)
        ball(x,h+.083,z,.055,.139,.058,leaf)
        const b=a+tau/20
        ball(.767*Math.sin(b),-.008,.767*Math.cos(b),.166,.036,.047,0xeac683,0,b)
        if(detail)for(let k=0;k<3;k++)ball(x+.062*Math.cos(k*2),.083,z+.061*Math.sin(k*2),.041,.033,.045,0x79a641)
      })
      break
    case 17:
      isle(0,0,1,.17,chalk,stone)
      for(let i=0;i<3;i++){
        const y=.17+i*.213,r=.78-i*.206
        drum(0,y,0,r,.212,0xf0cd91);drum(0,y+.195,0,r+.018,.031,chalk)
        town(21-i*5,r-.075,y+.212,i===1?0xe17932:tile,chalk,.64)
      }
      drum(0,.789,0,.23,.287,blue,.145)
      drum(0,1.074,0,.374,.066,sea,.392)
      for(let j=0;j<3;j++){
        const w=.78-j*.206,h=.17+j*.213
        rim(0,h+.053,0,w,.017,0x966b4a)
        rim(0,h+.167,0,w,.019,chalk)
        if(detail)circle(30-j*7,w,(x,z,a)=>box(x,h+.11,z,.039,.096,.008,0x755847,a))
      }
      rim(0,1.126,0,.387,.019,snow)
      circle(8,.923,(x,z,a)=>{
        const run=[[0,1.326,0],[x*.331,1.186,z*.331],[x*.422,1.134,z*.422],[x*.531,.86,z*.531],[x*.682,.692,z*.682],[x*.882,.47,z*.882],[x,.065,z]]
        const start=parts.length
        bend(run,.033,sea)
        if(detail){
          for(const j of [-1,1]){
            bend(run.map(([u,v,w])=>[u+j*.031*Math.cos(a),v,w-j*.031*Math.sin(a)]),.009,0xc0faff)
          }
          for(let j=0;j<5;j++)ball(x+(rand()-.5)*.092,.029+rand()*.026,z+(rand()-.5)*.089,.041,.045,.04,snow)
        }
        pivot(start,0,0,0,'water',1,falls)
      })
      if(detail){
        ball(0,1.319,0,.046,.16,.047,sea)
        for(let i=0;i<22;i++)ball((rand()-.5)*.202,1.33+rand()*.193,(rand()-.5)*.193,.009,.021,.009,snow)
        ship(.63,.966,.414);dock(-.181,.906,.133,.73)
      }
      // Lower canal mouths alternate with the fountain's runoff.
      circle(8,.786,(x,z,a)=>{
        box(x,.262,z,.126,.158,.024,ink,a)
        box(x*1.11,.183,z*1.11,.104,.018,.213,sea,a)
        for(const i of [-1,1])box(x+i*.067*Math.cos(a),.265,z-i*.067*Math.sin(a),.023,.188,.052,chalk,a)
        if(detail)box(x,.35,z,.151,.02,.055,chalk,a)
      },pi/8)
      for(const i of [-1,1]){
        const x=i*.554
        drum(x,.177,.594,.024,.424,wood)
        beam([x,.59,.594],[x+i*.178,.612,.655],.016,wood)
        if(detail){
          beam([x,.428,.594],[x+i*.153,.611,.646],.009,ink)
          beam([x+i*.16,.611,.648],[x+i*.16,.331,.648],.005,ink)
        }
      }
      break
    case 18:
      // A narrow span bridges the sea gap between the gate and the court.
      isle(0,-.077,.577,.233,0x96a861,0x634d48,0x745946)
      town(14,.421,.235,0xb66858,chalk,.683)
      castle(0,-.113,.234,.751,0x409579)
      for(const i of [-1,1]){
        box(0,.202,i*.74,.167,.051,.77,chalk)
        box(0,.106,i*.989,.327,.246,.285,0x8c9ca1)
        if(detail)for(const k of [-1,1])box(k*.078,.242,i*.713,.014,.047,.693,stone)
      }
      box(0,.213,-1.031,.636,.041,.19,0x8c9ca1)
      arch(0,.227,-1.031,.574,.619,.11,0x758989)
      for(const i of [-1,1])tower(i*.123,1.016,.226,.237,.065,0x3d9254)
      rim(0,.008,0,.853,.026,0x90eeff)
      if(detail)circle(54,.841,(x,z,a,j)=>ball(x,.014,z,.038,.018+(j%3)*.008,.039,snow))
      break
    case 24:
      isle(0,-.356,.622,.172,chalk,0x798692)
      pagoda(0,-.373,.18,1.051,4,chalk,ink)
      for(const i of [-1,1]){
        for(let j=0;j<6;j++){
          const a=j*.228-.103,x=i*(.72*Math.cos(a)),z=.091+.712*Math.sin(a)
          drum(x,-.045,z,.165,.247,0x83929a,.156,9)
          drum(x,.195,z,.164,.027,chalk)
          if(j%2===0)tower(x,z,.221,.106,.066,ink)
          if(detail)windows(x,.105,z,.153,9,.044,.052)
        }
        drum(i*.624,.01,-.36,.222,.692,0x9c8179,.048,8)
        flag(i*.624,.694,-.36,.189,snow)
        for(let j=0;j<3;j++)house(i*(.178+j*.132),.012,.669,.17,blue)
      }
      box(0,.373,.027,.598,.246,.077,snow)
      arch(0,.169,.073,.202,.232,.039,ink)
      if(detail)for(let j=-4;j<=4;j++)box(j*.059,.429,.073,.033,.044,.015,ink)
      break
    case 20:
      ball(0,.068,0,1,.168,.873,0x43223f);castle(0,-.111,.176,1.28,0x262241,0x8d779c)
      for(const i of [-1,1]){ship(.699*i,0,.8,true);tower(i*.252,-.33,.43,.836,.109,ink,0x766491)}
      box(0,.32,.66,.52,.41,.144,0x413750);
      rim(0,.124,0,1.013,.071,0x928265)
      circle(36,1.007,(x,z,a,i)=>{
        if(i<2||i>34)return
        box(x,.104,z,.183,.291,.092,0x84745a,a)
        if(detail)box(x,.268,z,.09,.05,.083,stone,a)
      })
      for(const i of [-1,1]){
        drum(.531*i,.071,-.533,.036,1.767,wood)
        beam([.531*i,1.793,-.533],[.837*i,.247,.557],.009,ink)
        box(i*.664,1.484,-.542,.255,.46,.033,0x93878a)
      }
      box(0,1.553,-.533,1.069,.542,.039,0x252135)
      ball(0,1.607,-.505,.139,.107,.026,0xbca99c)
      for(const i of [-1,1]){
        ball(i*.046,1.62,-.478,.028,.03,.008,ink)
        box(i*.239,1.6,-.502,.26,.061,.012,0xbca99c,0,i*.352)
      }
      arch(0,.018,1.01,.471,.273,.069,0x842849)
      break
    case 21:
      circle(6,.56,(x,z,a,i)=>{
        const h=.68+.334*Math.sin(i*1.55)
        isle(x,z,.385,.116);drum(x,.119,z,.104,h,wood,.053)
        circle(4,.192,(u,v)=>bend([[x+u,.083,z+v],[x+u*.58,.327,z+v*.58],[x,.41,z]],.03,wood))
        ball(x,h+.172,z,.33,.255,.318,leaf)
        bubble(x+.168,h+.344,z,.132)
      });rim(.2,.52,.711,.256,.022,gold,true);
      // Sabaody Park's wheel stands on the near pair of roots.
      for(const i of [-1,1])beam([.2,.52,.71],[.2+i*.143,.113,.639],.021,wood)
      circle(12,.255,(x,y,a,j)=>{
        beam([.2,.52,.711],[x+.2,y+.52,.711],.006,blue)
        box(.2+x,.488+y,.719,.063,.064,.053,j%2?pink:0x62ccdd)
        if(detail)box(.2+x,.514+y,.749,.05,.018,.006,chalk)
      })
      ball(.2,.52,.733,.052,.052,.023,gold)
      if(detail)circle(9,.694,(x,z,a,i)=>bubble(x,.419+(i%4)*.196,z,.046+i*.004))
      break
    case 22:
      isle();woods(16,.71);ball(0,.441,-.28,.477,.514,.264,0x739055)
      for(const i of [-1,1]){
        bend([[i*.45,.185,-.17],[i*.369,.66,.09],[i*.18,.97,.107],[i*.467,1.113,-.012]],.074,stone)
        ball(i*.467,1.113,-.012,.12,.092,.096,stone)
      }
      pagoda(0,.339,.17,.82,3);
      for(const i of [-1,1]){
        for(let j=0;j<4;j++){
          const x=i*(.266+j*.115),h=.731-j*.093
          drum(x,.164,-.286,.147,h,0xc58263,.055,7)
          ball(x,h+.166,-.286,.079,.062,.088,leaf)
        }
        ball(i*.48,1.094,.036,.067,.041,.09,0x736158)
        for(const k of [-1,1])ball(i*.47+k*.057,1.132,.059,.014,.014,.014,ink)
        if(detail)for(let j=0;j<5;j++)house(i*(.267+j*.041),.08+j*.096,.519,.181,0x762c30)
      }
      drum(.478,.17,-.021,.17,.088,chalk)
      rim(.478,.265,-.021,.153,.022,tile)
      break
    case 23:
      // Water-level gatehouse dominates the exposed prison. Lower tiers are submerged.
      drum(0,-.123,0,.757,.313,0x788898)
      for(let j=0;j<3;j++){
        const y=.18+.173*j,r=.589-.137*j
        drum(0,y,0,r,.183,0x71879a)
        rim(0,y+.167,0,r,.022,ink)
        windows(0,y+.086,0,r,18,.047,.089)
      }
      circle(16,.73,(x,z,a,i)=>{
        if(i===0)return
        drum(x,.014,z,.077,.321,0x91a1ac,.062,8)
        drum(x,.328,z,.095,.131,0x335668,.005,8)
      })
      tower(0,0,.686,.227,.157,0x385771,0x8e9ba8)
      box(0,.213,.728,.461,.433,.192,0x80939e)
      box(0,.155,.827,.259,.297,.017,ink)
      arch(0,.006,.852,.332,.336,.046,stone)
      if(detail)for(let i=-4;i<=4;i++)box(.027*i,.144,.852,.011,.274,.012,0xaab3be)
      flag(0,1.158,0,.163,blue)
      break
    case 25:
      isle();woods(17,.713, .17,0x185d44);woods(11,.416)
      drum(0,.17,0,.366,.891,stone,.086)
      for(const i of [-1,1])ball(i*.313,.35,-.229,.171,.35,.226,0x64785b)
      circle(8,.551,(x,z,a,i)=>{
        const h=.326+.123*Math.cos(3*a)
        drum(x,.174,z,.222,h,0x685e48,.192,8)
        drum(x,h+.153,z,.212,.061,i%2?0x53813a:0x6da042,.19,9)
        if(detail)circle(5,.124,(u,v)=>tree(x+u,z+v,.38,h+.191,leaf))
      })
      ball(0,1.042,0,.291,.117,.283,0x387652)
      for(const i of [-1,1])bend([[0,.452,0],[i*.168,.763,.032],[i*.171,1.021,.012]],.047,0xeee0c4)
      break
    case 27:
      isle(0,0,.901,.11,0xf0b989,0x5da2ab)
      circle(15,.631,(x,z,a,i)=>{
        const h=.2+rand()*.5,c=pick([pink,tile,0xb875ec,0xffae51])
        bend([[x,.113,z],[x+.053,h*.703,z],[x,h,z]],.032,c)
        ball(x,h,z,.089,.147,.079,c)
      })
      castle(0,0,.11,.958,0x11afae,0xffc7ce);bubble(0,.419,0,1.095);
      // Stacked scalloped coral terraces beneath the protective bubble.
      circle(7,.416,(x,z,a,j)=>{
        const h=.231+.127*Math.sin(j*2.7)
        drum(x,.105,z,.069,h,0x63b5b6,.126)
        for(let k=0;k<2;k++){
          ball(x,h+.061+k*.063,z,.137,.037,.123,k?pink:0x90d8bd)
          if(detail)windows(x,h+.027+k*.063,z,.108,8,.021,.033,blue)
        }
        if(detail)bubble(x,h+.209,z,.041)
      })
      break
    case 28:
      // Keep the central lake visible from both coasts.
      for(const i of [-1,1]){
        const frost=i===1
        isle(i*.489,0,.486,.118,frost?snow:0x5e3a41)
        for(let j=0;j<7;j++){
          const a=j*pi/6,x=i*(.388+.306*Math.sin(a)),z=.334*Math.cos(a)
          const h=.285+.264*Math.sin(a)+.21*Math.sin(j*3.48)**2
          drum(x,.113,z,.158,h,frost?0xbeedfc:0x994535,frost?.004:.062,7)
          if(!frost){
            drum(x,.11+h,z,.061,.018,0xff9631,.053)
            if(detail)beam([x,.11+h,z],[x+.142,.116,z],.009,0xff8e26)
          }
        }
        drum(i*.439,.119,0,.222,.967,frost?0x61ceef:0x753a39,frost?.003:.104)
        if(!frost)ball(-.439,1.08,0,.11,.041,.117,0xff9827)
      }
      drum(0,-.061,0,.345,.188,0x45657a,.296,28)
      drum(0,.126,0,.285,.009,0x2698b9,.284,28)
      rim(0,.129,0,.288,.012,0x84cccc)
      for(const i of [-1,1])box(-.477+i*.096,.227,.391,.023,.228,.029,ink)
      box(-.477,.315,.391,.242,.062,.025,tile)
      if(detail)for(let j=-3;j<=3;j++)box(-.477+j*.029,.314,.407,.014,.056,.007,ink,0,-.43)
      break
    case 29:
      isle();town(16,.702)
      drum(.168,.17,-.166,.218,.863,stone,.284,12);drum(.168,1.033,-.166,.321,.046,grass)
      castle(.168,-.166,1.081,.541,tile)
      circle(17,.29,(x,z,a)=>box(x-.19,.348,z+.249,.091,.336,.052,chalk,a))
      rim(-.19,.529,.249,.29,.042,0xd59e55);
      for(const y of [.302,.432]){
        rim(-.19,y,.249,.296,.019,0xc58a5a)
        if(detail)circle(17,.289,(x,z,a)=>box(x-.19,y-.058,z+.249,.058,.081,.013,0x764942,a))
      }
      drum(-.361,.17,-.354,.178,.362,0x92755e,.208,9)
      ball(-.361,.524,-.354,.212,.064,.209,0xf2cc27)
      if(detail)circle(25,.159,(x,z,a,j)=>ball(x-.361,.573,z-.354,.023,.019,.021,j%3?gold:snow))
      for(let j=0;j<4;j++)house(.392+j*.061,.292-j*.134,.643,.172,j%2?0x52a89b:tile)
      break
    case 30:
      for(const i of [-1,1])for(const j of [-1,1])drum(i*.266,-.12,j*.338,.116,.889,0x737f92,.156)
      ball(0,.709,0,.478,.407,.726,0x808c97)
      ball(0,.707,.609,.349,.321,.286,0x87929b)
      for(const i of [-1,1]){
        ball(i*.345,.711,.62,.207,.295,.073,0x71818e)
        ball(i*.162,.725,.862,.031,.041,.028,ink)
        bend([[i*.159,.559,.781],[i*.224,.304,1.031],[i*.3,.421,1.173]],.034,chalk)
      }
      bend([[0,.6,.81],[0,.299,1],[0,.047,.94]],.093,0x738399)
      pivot(parts.length-1,0,.60,.81,'trunk',1)
      ball(0,1.039,0,.599,.185,.62,grass);woods(12,.43,1.13)
      tower(0,0,1.185,.318,.142,gold);
      rim(0,1.125,0,.511,.047,0xab9a73)
      circle(5,.381,(x,z,a,j)=>{
        const h=.174+j*.013
        drum(x,1.094,z,.084,h,0xc59c5e,.093,7)
        drum(x,1.089+h,z,.105,.039,0xb7bd67)
        if(detail)windows(x,1.048+h,z,.088,7,.025,.037,wood)
      })
      if(detail){
        circle(13,.253,(x,z,a,i)=>house(x,z,.366,1.193,i%2?tile:gold,chalk,a))
        for(const i of [-1,1])for(const j of [-1,1])for(let k=0;k<3;k++)
          rim(i*.266,.161+k*.043,j*.338,.129,.006,0x64737e)
      }
      break
    case 31:
      isle(0,0,.98,.17,0xf5abcb)
      for(let j=0;j<4;j++){
        const w=.686-j*.141,y=.17+j*.249
        drum(0,y,0,w,.247,j%2?pink:0xffe6d3);rim(0,y+.207,0,w,.045,snow)
        circle(13-j*2,w*.872,(x,z,a,i)=>ball(x,y+.28,z,.056,.075,.056,i%2?tile:0xff6a86))
      }
      tower(0,0,1.14,.186,.112,tile,pink)
      for(const i of [-1,1]){
        for(let j=0;j<10;j++)drum(.77*i,.17+.081*j,0,.044,.081,j%2?snow:tile)
        bend([[.77*i,.98,0],[.796*i,1.11,0],[.918*i,1.076,0],[.93*i,.99,0]],.045,snow)
      }
      for(let j=0;j<4;j++){
        const w=.686-j*.141,y=.17+j*.249
        circle(18-j*2,w,(x,z,a,k)=>{
          if(detail)ball(x,y+.182,z,.049,k%3?.062:.104,.047,snow)
        })
        windows(0,y+.073,0,w,18-j*2,.031,.056,0xa53456)
      }
      for(const i of [-1,1]){
        drum(.486*i,.168,.527,.156,.284,0xffb3bc)
        ball(.486*i,.458,.527,.165,.062,.157,snow)
        ball(.486*i,.545,.527,.055,.064,.053,tile)
      }
      flag(0,1.491,0,.228,0xa32242)
      break
    case 32:
      isle();woods(14,.72,.17,pink)
      drum(0,.17,-.121,.568,.405,stone,.398)
      rim(0,.578,-.121,.365,.039,grass)
      pagoda(0,-.121,.582,1.06,5,tile,0x184861)
      for(const i of [-1,1]){house(i*.411,.313,.816,.17,ink);bend([[.163*i,.59,.22],[.166*i,.346,.37],[.192*i,.204,.48],[.168*i,.021,.954]],.044,sea);pivot(parts.length-1,0,0,0,'water',1,falls)}
      circle(14,.767,(x,z,a,i)=>{
        if(i<2||i>12)return
        const h=.211+.138*Math.sin(3*a)**2
        drum(x,.098,z,.178,h,0x756963,.097,8)
        ball(x,h+.103,z,.107,.041,.09,i%2?leaf:grass)
        if(detail)for(const k of [-1,1])drum(x+.072*k,.117,z,.074,h*.766,0x91857a,.043,6)
      })
      for(const i of [-1,1]){
        box(.114*i,.287,.614,.025,.236,.026,tile)
        box(.114*i,.423,.614,.091,.022,.042,ink,0,i*.214)
      }
      box(0,.347,.614,.281,.026,.027,tile)
      box(0,.409,.614,.328,.032,.039,ink)
      break
    case 33:
      isle()
      circle(9,.59,(x,z,a,i)=>{
        const h=.147+.097*(i%3)
        drum(x,.171,z,.084,h,0x67bcc1)
        ball(x,h+.164,z,.132,.093,.132,i%2?snow:0x79cbda)
        rim(x,h+.129,z,.126,.012,i%2?pink:blue)
        if(detail)windows(x,h+.102,z,.083,8,.024,.044,ink)
      })
      ball(0,.217,0,.311,.226,.307,0xba7eb2)
      // Keep daylight between the lower city and the laboratory cloud.
      ball(0,.843,0,.812,.189,.798,snow)
      circle(14,.686,(x,z,a,i)=>ball(x,.841+.027*Math.sin(i),z,.231,.159,.229,snow))
      rim(0,.841,0,.888,.028,blue)
      ball(0,1.29,0,.49,.478,.479,0xff9bbc)
      rim(0,1.32,0,.486,.032,ink)
      box(0,1.298,.448,.609,.147,.105,ink)
      if(detail)for(let i=-3;i<=3;i++)for(const j of [-1,1])
        drum(.081*i,1.276+j*.081,.502,j>0?.003:.051,.064,pink,j>0?.051:.003,4)
      drum(.192,1.669,0,.017,.217,ink)
      ball(.192,1.884,0,.054,.054,.054,tile)
      break
    case 34:
      isle();canopy(.17,1.01,0x208356)
      for(const i of [-1,1]){house(i*.421,.442,1.21,.17,wood);tower(i*.671,.148,.17,.452,.117,wood)}
      circle(7,.47,(x,z,a,i)=>ball(x,1.143,z,.326,.219,.31,i%2?grass:leaf),.2);
      drum(0,.782,0,.558,.162,stone,.83,19)
      drum(0,.937,0,.839,.051,grass)
      for(const i of [-1,1]){
        gable(i*.421,.372,.442,.233,.139,.221,wood,0x77412e)
        for(const k of [-1,1])beam([i*.421,.508,.564],[i*.421+k*.057,.606,.564],.011,gold)
        const channel=parts.length
        bend([[i*.76,.977,.14],[i*.822,.876,.175],[i*.861,.433,.196],[i*.935,.004,.293]],.029,sea)
        pivot(channel,0,0,0,'water',1,falls)
        if(detail)for(let j=0;j<4;j++)tree(i*.683,j*.116-.192,.49,.973,leaf,true)
      }
      break
    case 35:
      isle();canopy(.17,.883,0x70ae36)
      drum(0,.17,0,.28,.59,wood,.215)
      circle(12,.246,(x,z,a)=>box(x,.492,z,.071,.133,.035,gold,a));town(6,.71,.17,wood);
      // Intact Ohara. Smaller islands rise just offshore of the library tree.
      for(const i of [-1,1]){
        isle(i*.899,-.437,.164,.149,0x68a552)
        tree(i*.899,-.437,.617,.145)
        for(let j=0;j<4;j++)house(i*(.24+j*.084),.373+.12*(j%2),.497,.174,0xb25736)
      }
      gallery(0,.353,0,.313,.068,0x684831)
      arch(0,.17,.277,.135,.18,.019,chalk)
      if(detail)for(let j=0;j<7;j++)box(0,.176,.354+j*.068,.089,.009,.071,0xecc78d)
      break
    case 36:
      for(const i of [-1,1]){
        ball(i*.507,.149,0,.382,.39,.39,0xd0985d)
        ball(i*.507,.146,.551,.185,.199,.239,0x91ac77)
        for(const j of [-1,1]){
          drum(i*.507+j*.067,.242,.674,.017,.209,leaf);ball(i*.507+j*.067,.456,.674,.039,.037,.036,ink)
        }
      }
      box(0,.466,0,1.641,.125,.88,ink);castle(0,0,.531,1.32,ink,snow);
      for(const i of [-1,1]){
        const x=i*.507
        tower(x,.204,.529,.288,.084,ink,snow)
        flag(x,.953,.204,.196,ink)
        for(const k of [-1,1]){
          const u=x+k*.156
          rim(u,.329,.357,.066,.013,gold,true)
          ball(u,.331,.35,.059,.059,.021,ink)
        }
        if(detail)for(let j=0;j<9;j++)box(x+(j-4)*.078,.55,.429,.04,.067,.041,snow)
      }
      arch(0,.531,.368,.168,.218,.033,stone)
      flag(0,1.874,0,.341,ink)
      break
    case 37:
      isle(0,0,1,.17,snow,0xd9e4f0)
      for(const i of [-1,1])for(let j=0;j<4;j++){
        const x=i*(.33+.068*j),z=-.38+j*.232,y=.391+.034*(j%3)
        box(x,(.17+y)/2,z,.177,y-.17,.18,snow)
        gable(x,y,z,.182,.148,.194,snow,0x909cd6)
        if(detail)for(const h of [.236,.333])for(let k=-1;k<=1;k++){
          box(x+k*.053,h,z+.095,.034,.052,.011,0x6199b8)
          box(x+k*.053,h-.025,z+.101,.043,.01,.018,stone)
        }
      }
      tower(0,-.415,.17,.548,.161,0x8486ad,snow)
      drum(0,.176,.24,.167,.038,0xb8c5ed)
      drum(0,.212,.24,.145,.013,sea)
      drum(0,.221,.24,.029,.161,snow)
      ball(0,.382,.24,.097,.023,.091,blue)
      tree(.298,.546,.746);tree(-.278,.577,.669)
      break
    case 38:
      isle()
      ball(-.167,.151,-.212,.571,.27,.546,0x9aca61)
      castle(-.16,-.219,.367,.947,0xcd3873,0xffb3bc)
      flag(-.161,1.331,-.219,.272,tile)
      for(let j=-4;j<=4;j++)house(j*.129,.387+.082*(j%2),.591,.172,j%2?pink:tile)
      for(const i of [-1,1])for(let j=0;j<5;j++)tree(i*.591,-.514+j*.154,.657,.166,0x5d9141,true)
      dock(.166,.864);ship(-.541,.816,.64)
      break
    case 39:
      isle(0,0,1,.17,0x8c785a);circle(9,.492,(x,z,a,i)=>{
        box(x,.363,z,.24,.371,.244,i%2?wood:0x797979,a)
        drum(x,.541,z,.055,.239+rand()*.566,ink)
      });rim(0,.341,0,.321,.054,0x873822,true);dock(0,.841);
      for(const i of [-1,1]){
        const x=.317*i
        arch(x,.028,.756,.399,.291,.071,0x855446)
        for(const k of [-1,1])box(x+k*.116,.764,-.186,.026,1.171,.028,0x784138)
        box(x,1.343,-.193,.333,.123,.16,0x888684)
        if(detail)for(let k=0;k<4;k++){
          box(x,1.163-k*.147,-.157,.247,.016,.018,wood,0,k%2?.547:-.547)
          house(x+.114*(k-2),.601,.471,.173,0x7d6464,0xb3a99a)
        }
      }
      box(0,.323,.761,1.091,.066,.14,0xa27d69)
      if(detail)circle(45,.61,(x,z,a,j)=>box(x,.223,z,.149,.062,.105,j%2?0x93786d:0x727978,a,a*.5))
      break
    case 40:
      isle(0,0,.944,.17,snow)
      ball(-.136,.16,-.107,.604,.461,.59,0xbcc9da)
      ball(.336,.149,-.166,.401,.296,.456,snow)
      for(let j=0;j<3;j++){
        const r=.566-.13*j,y=.195+.112*j
        circle(10,r,(x,z,a,k)=>ball(x-.101,y,z-.084,.183,.092,.183,k%2?snow:0xd9e3f1))
      }
      box(-.115,.683,-.129,.364,.194,.217,0x8e665c)
      gable(-.115,.779,-.129,.376,.115,.226,wood,snow)
      for(let i=-1;i<=1;i++)box(-.116+i*.102,.699,-.016,.053,.092,.014,0xff9832)
      for(const i of [-1,1]){
        for(let j=0;j<4;j++)tree(i*.599,-.352+j*.231,.763,.169,0x294a57,true)
        house(i*.287,.496,.756,.172,snow,stone)
      }
      if(detail)for(let j=-2;j<=2;j++)drum(-.121+j*.041,.838,-.147,.048,.168+.073*Math.cos(j*2.7),j%2?gold:tile,0,6)
      break
    case 41:
      isle(0,0,.915,.159,0x347457,0x585965)
      drum(0,.155,0,.291,.584,0x645f61,.521,12)
      for(let j=-5;j<=5;j++){
        const y=.677+.017*j*j+.018*j
        beam([j*.064,.259,0],[j*.181,y,0],.139,0x655f60)
        ball(j*.181,y,0,.184,.131,.32,0x367450)
        if(detail)for(let k=-1;k<=1;k++)tree(j*.181,y*.024+k*.146,.417,y+.072,0x235943)
      }
      house(-.308,.415,.68);house(.215,.47,.621)
      break
    case 42:
      // A vignette of the missed rendezvous, without implying a hospital
      // or placing the fruit itself on the island.
      isle();woods(10,.681,.17,leaf,false,pi/10)
      dock(.013,.941,.16,.89)
      box(0,.202,0,.692,.062,.524,wood)
      for(const i of [-1,1]){
        box(i*.284,.408,-.145,.044,.405,.044,wood)
        box(i*.104,.483,-.129,.209,.242,.023,0xa33f3f,0,-i*.58)
      }
      box(0,.612,-.143,.686,.043,.044,wood)
      box(0,.271,.128,.267,.082,.135,0x674937)
      box(0,.358,.062,.27,.143,.024,wood,0,0,-.182)
      if(detail){
        for(const i of [-1,1])box(i*.093,.274,.129,.014,.089,.141,gold)
        beam([-.224,.243,-.115],[.224,.571,-.115],.017,ink)
        for(let j=0;j<6;j++)box(0,.181,.329+.059*j,.156,.019,.053,stone)
      }
      break
    case 43:
      isle();town(15,.66,.17,0x5872af);castle(0,-.107,.17,1.093,0x4863a2);dock(0,.816);
      // The delegation ship supplies the colors. The capital is illustrative.
      ball(.427,.076,.843,.205,.168,.381,wood)
      box(.427,.212,.797,.336,.085,.528,0x285588)
      drum(.427,.216,.801,.016,.817,wood)
      for(let j=0;j<2;j++){
        const w=.429-.114*j
        box(.427,.487+j*.286,.814,w,.246,.035,snow)
        beam([.427-w*.54,.61+j*.286,.814],[.427+w*.54,.61+j*.286,.814],.011,wood)
      }
      ball(.427,.273,1.152,.073,.118,.073,gold)
      if(detail)for(const i of [-1,1]){
        beam([.427,.957,.801],[.427+i*.163,.243,.97],.005,ink)
        for(let j=0;j<4;j++)ball(.427+i*.168,.163,.631+.089*j,.014,.014,.014,gold)
      }
      break
    case 44:
      isle()
      pagoda(.186,-.177,.172,1.08,7,tile,0x243b59)
      for(const i of [-1,1]){
        const x=-.611,z=.296*i
        drum(x,.151,z,.194,.56+i*.145,0xa59987,.079,8)
        tree(x,z,.648,.704+i*.145,leaf)
      }
      pagoda(.454,.442,.17,.465,2)
      for(let j=0;j<13;j++){
        const t=j/12,x=-.611+t*.795,y=.82-.208*t-.132*Math.sin(pi*t),z=.296-.279*t
        const slope=Math.atan2(-.208-.132*pi*Math.cos(pi*t),.843)
        box(x,y,z,.074/Math.cos(slope),.021,.118,wood,.337,slope)
        for(const i of [-1,1]){
          box(x,y+.087,z+i*.056,.074/Math.cos(slope),.013,.012,tile,.337,slope)
          if(detail||j%3===0)box(x,y+.042,z+i*.056,.011,.094,.011,tile)
        }
      }
      break
    case 45:
      // Toroa is known through its musicians. Treat the organ as an emblem.
      isle(0,0,1,.17,0xbad077);town(11,.668,.17,0x683e76)
      drum(0,.163,0,.477,.079,wood)
      for(let i=-3;i<=3;i++){
        const x=i*.106,h=.346+.569*Math.cos(i*.44)
        drum(x,.236,-.083,.048,h,gold)
        drum(x,.215+h,-.083,.057,.032,0xf6d173)
        drum(x,.247+h,-.083,.038,.004,wood)
        if(detail)box(x,.331,-.034,.044,.032,.011,ink)
      }
      box(0,.297,.167,.682,.122,.167,0x562b40)
      for(let j=0;j<15;j++){
        const x=(j-7)*.043
        box(x,.365,.171,.041,.016,.138,chalk)
        if(detail&&![2,6].includes(j%7))box(x+.021,.379,.144,.016,.017,.089,ink)
      }
      for(const i of [-1,1])bend([[i*.317,.305,.134],[i*.424,.674,.097],[i*.155,.833,.052],[0,1.132,.012]],.025,0x6a3444)
      break
    case 46:
      isle(0,0,1,.17,0xb5a076,0xa25932)
      for(const i of [-1,1]){
        // Inward faces stay nearly vertical while the outer slopes fall away.
        const color=i<0?0xd2833e:0x965138
        for(let j=0;j<5;j++){
          const x=i*(.141+.119*j),h=1.521/(1+.38*j*j)
          drum(x,.17,-.109,.145,h,color,j===0?.077:.036,7)
          if(detail)for(const k of [-1,1])
            drum(x,.17,-.101+k*.118,.084,h*(.546+.059*j),k<0?stone:0xc46c31,.018,6)
        }
        for(let j=0;j<5;j++)house(i*(.091+.121*j),.371+.087*Math.sin(j),.613,.172,j%2?ink:tile)
        tree(i*.547,.154,.71)
      }
      break
    case 47:
      isle()
      ball(.06,.172,-.314,.619,.292,.372,0x91b85d)
      for(let i=-3;i<=3;i++)house(i*.151,.156+.069*Math.sin(i),.671,.17,i%2?0xd88837:tile,snow)
      drum(-.361,.17,.468,.108,.547,snow,.069)
      gallery(-.361,.704,.468,.095,.051,ink)
      drum(-.361,.718,.468,.053,.092,gold)
      drum(-.361,.809,.468,.085,.081,tile,.009)
      windows(-.361,.53,.468,.081,5,.021,.043)
      for(const i of [-1,1])tree(i*.592,-.09,.886,.17)
      dock(.086,.851);ship(.564,.786,.699,true)
      break
    case 48:
      isle(0,0,.797,.16,0x66823e)
      town(6,.504,.16,wood,chalk,.668)
      bend([[0,.174,0],[.051,.586,.015],[-.043,.938,0],[.051,1.356,.009],[0,1.735,0]],.112,0x695a4a)
      circle(7,.389,(x,z)=>beam([x,.137,z],[0,.49,0],.061,0x605341))
      for(let j=0;j<5;j++){
        const y=.523+j*.301,r=.466-.041*j,x=.051*Math.cos(j*pi)
        drum(x,y,0,r*.731,.088,0x70624a,r,12)
        ball(x,y+.089,0,r,.051,r*.889,0x8a9b5b)
        if(detail)circle(12,r*.88,(u,v,a,k)=>ball(x+u,y+.098,v,.059,k%2?.051:.029,.049,0xb2b773))
      }
      for(let i=0;i<3;i++)rim(.051,1.85+i*.023,0,.194+.018*i,.021,wood)
      for(const i of [-1,1])ball(.051+i*.071,1.925,0,.067,.109,.066,chalk)
      break
    case 49:
      isle(0,0,1,.17,0xe6e1ca)
      castle(-.132,-.361,.17,.571,0x99713b,snow)
      for(let j=-3;j<=3;j++)house(j*.156,-.077+.041*Math.cos(j),.641,.17,0xa1744c)
      house(-.329,.366,1.089,.17,tile)
      house(-.137,.428,.692,.17,tile)
      house(.329,.316,1.417,.17,blue,snow)
      tower(.207,.413,.17,.396,.063,blue)
      box(.207,.72,.413,.017,.156,.016,wood)
      box(.207,.749,.413,.079,.014,.017,wood)
      for(let i=-4;i<=4;i++)tree(i*.102,.613-.031*Math.abs(i),.632,.17,0x316643,true)
      if(detail)for(let j=0;j<11;j++)box(.19+j*.008,.176,.02+j*.023,.081,.014,.03,0xc0ad85)
      break
    case 50:
      isle(0,0,1,.17,0x9b903c);town(9,.492,.17,wood,stone,.83)
      tower(0,0,.17,.65,.14,ink,stone)
      // The report concerns a victory. This breached enclosure is illustrative.
      circle(22,.722,(x,z,a,j)=>{
        if(j===0||j===1||j===21)return
        const h=.186+rand()*.133
        box(x,.17+h/2,z,.214,h,.071,stone,a)
        if(detail)for(const k of [-1,1])box(x+k*.066*Math.cos(a),.189+h,z-k*.066*Math.sin(a),.054,.046,.078,stone,a)
      })
      for(const i of [-1,1]){
        drum(.274*i,.169,.644,.081,.412,0x92745f)
        flag(.274*i,.576,.644,.318,0xb32339)
        if(detail)for(let j=0;j<5;j++)box(i*(.117+.083*Math.sin(j)),.191,.517+j*.053,.065,.037,.06,stone,j)
      }
      flag(0,1.049,0,.371,0xb32339)
      break
    case 51:
      isle();woods(12,.726);pagoda(0,-.287,.17,.892,2)
      // A boxing practice ring represents the island's martial tradition.
      box(0,.226,.312,.595,.115,.475,wood)
      box(0,.289,.312,.589,.025,.469,chalk)
      for(const i of [-1,1]){
        for(const j of [-1,1])drum(i*.281,.275,.312+j*.219,.018,.219,i<0?tile:blue)
        for(const h of [.349,.408,.466]){
          box(0,h,.312+i*.219,.569,.011,.011,h===.408?snow:tile)
          box(i*.281,h,.312,.011,.011,.441,h===.408?snow:tile)
        }
        if(detail){
          ball(.093*i,.369,.291,.069,.068,.084,0x8a1b39)
          ball(.042*i,.363,.338,.039,.037,.046,0x8a1b39)
          box(.093*i,.338,.211,.098,.064,.045,chalk)
        }
      }
      break
    case 52:
      isle(0,0,.867,.17,0xcbc37d)
      castle(0,-.306,.17,.815,0x2d8879)
      dock(-.355,.771,.138,.77)
      // St. Briss interpreted as an explorer before the wreck.
      const vesselStart=parts.length
      ball(.336,.084,.713,.232,.193,.512,0x703d34)
      for(let j=0;j<3;j++){
        box(.336,.164+j*.087,.623,.393,.092,.524-j*.092,wood)
        box(.336,.202+j*.087,.623,.415,.018,.552-j*.092,0xd4a15b)
        if(detail)for(let k=-2;k<=2;k++)for(const i of [-1,1])box(.336+i*.197,.164+j*.087,.62+k*(.097-.017*j),.014,.042,.044,ink)
      }
      for(const z of [.479,.853]){
        drum(.336,.166,z,.015,.817,wood)
        for(let j=0;j<2;j++){
          const w=.498-.092*j,y=.536+.237*j
          ball(.336,y,z,w*.53,.151,.059,chalk)
          box(.336,y+.114,z,w,.016,.024,wood)
          if(detail)for(const i of [-1,1])beam([.336+i*w/2,y+.114,z],[.336+i*.17,.227,z-.116],.005,ink)
        }
      }
      bend([[.336,.106,1.023],[.336,.284,1.125],[.336,.414,1.228]],.066,0x8d6743)
      ball(.336,.419,1.238,.091,.086,.092,0xbd8848)
      ball(.336,.411,1.301,.071,.04,.046,ink)
      for(const part of parts.slice(vesselStart))part.translate(.231,0,.088)
      break
    case 53:
      isle(0,0,1,.17,0xacc773)
      // The dojo faces a paved walk between two smaller tiled halls.
      for(const [x,z,w,d,h] of [[-.063,-.243,.647,.384,.235],[.453,-.086,.227,.486,.181],[-.424,.194,.296,.298,.165]]){
        box(x,.17+h/2,z,w,h,d,chalk)
        gable(x,.17+h,z,w+.044,.144,d+.043,wood,ink)
        for(const i of [-1,1]){
          box(x,.18+h,z+i*d/2,w,.026,.023,wood)
          for(let j=-2;j<=2;j++)box(x+j*w*.236,.17+h/2,z+i*d/2,.017,h,.025,wood)
          if(detail)box(x,.26,z+i*d/2,w,.013,.024,wood)
        }
      }
      for(let j=0;j<7;j++)box(-.064,.178,.009+j*.093,.169,.012,.084,0xaaa590)
      for(const i of [-1,1]){
        box(-.061+i*.319,.224,.399,.431,.11,.041,chalk)
        box(-.061+i*.319,.287,.399,.445,.023,.066,ink)
        box(-.061+i*.109,.256,.399,.024,.18,.036,wood)
        tree(.637*i,-.277,.971,.17,pink)
        tree(.447*i,-.544,.754,.17,leaf)
        for(let j=0;j<3;j++)box(i*.284,.178,.463+.061*j,.239,.014,.052,j%2?0xa47649:0x769842)
      }
      box(-.061,.355,.399,.309,.039,.127,ink)
      break
    case 54:
      // Eight open stone vaults. Spring the arches from piers below the swell.
      for(let j=-4;j<=4;j++){
        const x=j*.293
        box(x,.166,0,.082,.518,.346,0x898c95)
        box(x,.027,0,.119,.149,.397,0x747c8a)
        if(j<4){
          const vault=new T.Shape()
          vault.moveTo(-.119,.41);vault.lineTo(-.119,.22)
          vault.absarc(0,.22,.119,pi,0,true)
          vault.lineTo(.119,.41)
          add(new T.ExtrudeGeometry(vault,{depth:.322,bevelEnabled:false,curveSegments:detail?12:5}),0x90959e,x+.1465,0,-.161)
        }
        for(const i of [-1,1]){
          box(x,.473,i*.174,.079,.161,.064,0x8c949e)
          box(x,.562,i*.174,.088,.022,.071,snow)
          if(j<4)arch(x+.1465,-.029,i*.158,.291,.42,.041,0xc0beb8)
          if(detail)for(let k=0;k<4;k++)box(x,.139+k*.085,i*.174,.089,.009,.023,0xb7bdc8)
        }
      }
      box(0,.419,0,2.426,.096,.36,0x98989b)
      box(0,.471,0,2.427,.024,.36,snow)
      for(const i of [-1,1]){
        box(0,.506,i*.164,2.418,.06,.048,0xabb3bc)
        box(0,.537,i*.164,2.418,.015,.05,snow)
        if(detail)box(0,.485,i*.061,2.41,.006,.029,0xb9c9da)
      }
      box(-.887,.638,.047,.046,.319,.047,ink)
      box(-.78,.793,.047,.354,.032,.039,ink)
      beam([-.887,.61,.047],[-.703,.791,.047],.012,wood)
      if(detail)beam([-.623,.781,.047],[-.623,.601,.047],.005,ink)
      break
    case 55:
      isle(0,0,1,.192,0x55884c,0x74746b,0xb4ac88)
      for(const [x,z,r,h] of [[.027,-.326,.473,.676],[.386,-.187,.372,.482],[-.337,-.267,.343,.412],[.062,.035,.444,.417]]){
        add(new T.SphereGeometry(1,levels,detail?14:7,0,tau,0,pi*.506).scale(r,h,r*.816),0x307e50,x,.191,z)
      }
      castle(-.511,.114,.19,.456,0x506178,0xc1b399)
      mill(.465,.32,.19,.616)
      for(let i=0;i<5;i++)house(-.206+i*.117,.552-.027*Math.cos(i),.508,.19,i%2?tile:ink)
      for(let j=0;j<11;j++){
        const x=(j-5)*.114
        tree(x,-.11,.616,.628-.758*x*x,j%2?leaf:0x236849)
        if(detail)tree(x,.337,.52,.196,j%2?0x317347:leaf)
      }
      dock(-.069,.807,.168,.653)
      break
    case 56:
      isle(0,0,1,.17,0x526555,0x50495e)
      castle(0,-.153,.17,.989,0x33244e,0x75667d)
      box(0,.457,.191,.443,.57,.327,0x63536a)
      gable(0,.735,.191,.447,.261,.337,0x827084,ink)
      for(const i of [-1,1]){
        tower(.247*i,.128,.169,.838,.067,ink,0x534660)
        beam([0,.772,.376],[i*.168,.506,.376],.018,stone)
        box(.166*i,.342,.376,.032,.335,.043,stone)
        for(let j=0;j<4;j++)tree(i*(.452+.084*Math.sin(j)),.243-j*.224,.734,.17,0x1d3940,true)
        bend([[i*.593,.171,-.101],[i*.733,.479,-.17],[i*.757,.911,-.263],[i*.53,.997,-.289],[i*.583,.884,-.291]],.047,0x29233e)
        if(detail)for(let k=0;k<6;k++)box(i*(.217+.054*k),.192,.498+.037*Math.sin(k),.082,.047,.119,0x736b78,k)
      }
      box(0,.356,.361,.289,.368,.019,0x332442)
      gable(0,.539,.364,.268,.185,.021,0x382844,stone)
      if(detail)for(let j=-2;j<=2;j++)box(j*.047,.391,.377,.018,.438-.045*Math.abs(j),.014,gold)
      break
    case 57:
      // Broad, ribbed leaves curl up from beneath the water to pointed tips.
      circle(8,1,(u,v,a,j)=>{
        const lift=.64+.13*Math.sin(j*2.7),n=detail?16:8
        const rings=[[.118,.069,.151,.117],[.482,.107,.253,.194],[.79,.179,.221,.142],[.986,lift*.573,.136,.092],[1.079,lift,0,0]]
        let last
        for(const [k,[d,y,w,h]] of rings.entries()){
          const ring=[],data=[]
          circle(n,1,(s,t)=>ring.push([s*w,y+t*h,d]))
          if(last){
            for(let i=0;i<n;i++){
              const l=(i+1)%n
              data.push(...last[i],...last[l],...ring[i],...ring[i],...last[l],...ring[l])
            }
            const geo=new T.BufferGeometry()
            geo.setAttribute('position',new T.Float32BufferAttribute(data,3))
            geo.computeVertexNormals()
            add(geo,[0,0x378787,j%2?0x65b748:0x429855,0xb7bd50,0xe67c49][k],0,0,0,0,a)
          }
          last=ring
        }
        if(detail)bend(rings.slice(1).map(([d,y,w,h])=>[d*u,y+h,d*v]),.011,0xe9d566)
        ball(u*.469,.307,v*.469,.112,.104,.112,j%2?leaf:0x267260)
      })
      ball(0,.162,0,.339,.099,.339,0x622932)
      circle(14,.259,(x,z)=>drum(x,.225,z,.039,.127,chalk,0))
      break
    case 58:
      // Frozen summit before the explosion, with the crossed spars still intact.
      isle(0,0,1,.158,0xd7e9f4,0x8db0d3,0xc0e2f4)
      drum(0,.149,-.093,.622,.806,0xa9c8e6,.102,9)
      circle(11,.531,(x,z,a,j)=>{
        const h=.172+.229*(1+Math.cos(j*2.75))*.5
        drum(x,.139,z,.261,h,0x88afcf,.048,7)
        drum(x,.139+h*.47,z,.171,h*.736,snow,0,7)
        if(detail)ball(x*1.268,.181,z*1.268,.146,.072,.149,0xe9f7fe)
      })
      drum(0,.765,-.093,.19,.427,0x99bad7,.066,7)
      circle(7,.389,(x,z,a,j)=>{
        const h=.663+.089*Math.sin(j*2.7)
        beam([x,.223,z-.093],[x*.246,h,z*.246-.093],.082,j%2?0xc1dbef:0x9ab8da)
      })
      for(const i of [-1,1]){
        beam([-.418,.887-i*.211,-.113],[.418,.887+i*.211,-.113],.035,0x7091af)
        for(const j of [-1,1])ball(.416*i,1.097+.031*j,-.115,.046,.048,.045,snow)
      }
      ball(0,1.263,-.092,.153,.177,.153,0xccedff)
      if(detail)for(const i of [-1,1])ball(i*.057,1.274,.042,.032,.039,.019,0x6994b6)
      break
    case 59:
      isle(0,0,1,.149,0xf5a4c3,0xe385a2,0xffd7df)
      for(const i of [-1,1]){
        drum(.179*i,.138,0,.198,.617,0xf3bdad,.31,9)
        ball(.286*i,.937,0,.454,.497,.534,0xcd396b,-i*.411)
        ball(.286*i,1.365,0,.147,.089,.147,0xffacb7)
        if(detail)for(let k=0;k<4;k++){
          const a=k*.401
          circle(13,.432*Math.cos(a),(x,z,b,j)=>{
            ball(.286*i+x,.924+.444*Math.sin(a),z*1.18,.107,.095,.102,[0xc4386b,0xe94e7b,0xff8299,0xffa5a9][k])
          },k*.384)
        }
      }
      circle(9,.632,(x,z,a,k)=>{
        const h=.172+.069*(k%3)
        drum(x,.146,z,.073,h,0xffd1ba,.161,8)
        ball(x,h+.173,z,.21,.128,.196,k%2?0xe34a74:0xfa7593)
        if(detail)circle(5,.128,(u,v)=>ball(x+u,h+.226,z+v,.082,.068,.084,pink))
      })
      break
    case 60:
      isle(0,0,.99,.168,0x645e6a,0x514550,0xb7a58d)
      add(new T.SphereGeometry(1,levels,detail?14:7,0,tau,0,pi*.51).scale(.646,.605,.431),0x41455b,0,.169,-.291)
      for(let j=-3;j<=3;j++){
        const x=j*.157,y=.752-.899*x*x
        tree(x,-.314,.636,y-.03,0x192f3d)
        if(j%2){
          box(x,y-.064,-.127,.136,.152,.116,0x5c5364)
          house(x,-.127,.786,y+.008,ink,0x987a62)
        }
      }
      // A stilt shrine amid the collapsed stonework of Harahettania.
      for(const i of [-1,1]){
        for(const z of [.154,.403])box(.185*i,.263,z,.029,.198,.029,wood)
        box(.556*i,.339,.288,.171,.403,.173,0x434254,0,-.331*i)
        for(let j=0;j<4;j++)box(i*(.284+.116*j),.199,.57-.049*j,.123,.119,.182,0x77718a,j,.529*j)
        bend([[0,.587,.252],[i*.19,.539,.252],[i*.346,.582,.252],[i*.323,.639,.252]],.021,ink)
      }
      box(0,.419,.277,.448,.191,.326,0x9e5537)
      box(0,.312,.277,.501,.034,.369,wood)
      drum(0,.513,.277,.438,.116,0x443146,.11,4,pi/4)
      box(0,.401,.443,.085,.149,.023,ink)
      if(detail)for(let k=-2;k<=2;k++)if(k)box(k*.082,.436,.445,.051,.056,.014,0xffb05b)
      break
    case 62:
      isle(0,0,1,.379,grass,cliff)
      // Pangaea Castle: stepped wings, deep window bays and a tall central spire.
      for(let j=-2;j<=2;j++){
        const x=j*.233,z=-.127+.068*Math.abs(j),h=[.919,.621,.751][Math.abs(j)]
        box(x,.377+h/2,z,.254,h,.423,snow)
        drum(x,.377+h,z,.271,.176,0x428da1,.038,4,pi/4)
        for(const i of [-1,1]){
          const column=x+i*.101
          drum(column,.376,z+.201,.034,h+.045,chalk)
          drum(column,.409+h,z+.201,.048,.126,0x387585,.003,6)
          if(detail)for(let k=1;k<=4;k++)rim(column,.386+k*h/4,z+.201,.034,.006,gold)
          for(let k=1;k<=3;k++){
            const y=.386+k*.166
            box(x,y,z+i*.216,.262,.024,.044,0xc4bda9)
            if(detail)for(let u=-1;u<=1;u++)box(x+u*.057,y+.076,z+i*.217,.026,.103,.015,0x457786)
          }
        }
      }
      tower(0,-.127,1.301,.363,.063,0x387585,chalk)
      box(0,.391,.465,.26,.022,.733,0xf6e6db)
      arch(0,.394,.508,.323,.334,.061,0xc9a972)
      for(const i of [-1,1]){
        tower(i*.174,.511,.379,.297,.047,0x428da1,chalk)
        for(let j=0;j<3;j++)house(i*(.283+.126*j),.427,.588,.381,0x73a5bd,snow)
        if(detail)for(let k=1;k<5;k++)box(i*.029*k,.476,.509,.009,.166,.012,ink)
      }
      break
    case 63:
      isle(0,0,1,.177,0x89724a,0x675a4b)
      // Carve the sockets directly into the rock and shade their inner walls.
      {
        const rock=new T.SphereGeometry(1,detail?80:36,detail?48:24).scale(.578,.507,.505)
        const pos=rock.attributes.position
        const socket=(x,y)=>Math.min(Math.hypot((Math.abs(x)-.219)/.138,(y+.012)/.128),
          Math.hypot(x/.043,(y+.185)/.064))
        for(let i=0;i<pos.count;i++){
          const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
          if(z>0)pos.setZ(i,z-.168*(1-T.MathUtils.smoothstep(socket(x,y),.653,1.08)))
        }
        rock.computeVertexNormals()
        add(rock.toNonIndexed(),0xffe6aa,0,.849,-.094)
        const {position,color}=parts.at(-1).attributes
        const tone=new T.Color(),shadow=new T.Color(ink)
        for(let i=0;i<color.count;i++){
          const x=position.getX(i),y=position.getY(i)-.849,z=position.getZ(i)+.094
          const d=z>0?T.MathUtils.smoothstep(socket(x,y),.782,1.025):1
          tone.set(y>.287?0xcf9d37:0xffe6aa).lerp(shadow,1-d)
          color.setXYZ(i,tone.r,tone.g,tone.b)
        }
      }
      drum(0,.177,-.117,.414,.498,0xe5bd73,.396,10)
      for(let j=-3;j<=3;j++)box(.083*j,.481,.232-.009*j*j,.076,.279,.119,0xf7cd7a)
      for(const i of [-1,1]){
        tree(i*.547,-.246,1.031,.176)
        tree(i*.499,.297,.752,.176)
      }
      for(let j=0;j<2;j++)circle(17,.563+j*.137,(x,z,a,k)=>{
        if(z>.526&&Math.abs(x)<.16)return
        const h=.173+(1-j)*.098
        if(!j)box(x,.218,z,.111,.101,.112,stone,a)
        house(x,z,.617+.139*Math.sin(k*2),h,k%3===0?tile:ink,k%2?stone:chalk,a)
      },j*.185)
      dock(-.033,.823,.146,.688);ship(.654,.692,.511,true)
      break
    case 64:
      // The route chart establishes a destination only. Use a Log Pose emblem.
      isle();woods(12,.741)
      drum(0,.169,0,.341,.273,stone,.236)
      drum(0,.439,0,.448,.081,wood,.469)
      rim(0,.518,0,.459,.018,gold)
      circle(3,.236,(x,z,a,j)=>{
        const y=.689,dir=[.448,1.124,2.844][j]
        drum(x,.506,z,.152,.079,gold,.128)
        rim(x,.579,z,.126,.014,ink)
        for(const i of [-1,1]){
          const needle=new T.CylinderGeometry(0,.044,.154,5)
          needle.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),
            new V(Math.sin(dir),.41,Math.cos(dir)).normalize().multiplyScalar(i)))
          add(needle,i===1?0xab2345:snow,x+i*.071*Math.sin(dir),y+i*.029,z+i*.071*Math.cos(dir))
        }
        ball(x,y,z,.034,.036,.034,gold)
        bubble(x,y,z,.189)
      },pi)
      town(6,.526,.17,0xa87041)
      break
    case 65:
      isle(0,0,1,.141,0x788750,0x827a60,0xb7b092)
      // The cliff stacks have broad ledges and narrower, undercut necks.
      for(const [x,z,r,h] of [[-.476,-.092,.217,.978],[-.182,.232,.199,.647],[.072,-.308,.264,1.081],[.446,-.115,.192,.832],[.287,.257,.142,.456]]){
        const shade=x<0?0x857867:0x938878
        const rock=new T.CylinderGeometry(r,r,h,detail?23:11,10)
        const pos=rock.attributes.position
        for(let i=0;i<pos.count;i++){
          const u=pos.getX(i),v=pos.getZ(i),t=.5+pos.getY(i)/h
          const a=Math.atan2(u,v)+x*9
          const w=1-.216*Math.sin(pi*t)+.132*Math.sin(a*3+t*4)+.097*Math.cos(a*7-t)-.19*t**9
          pos.setXYZ(i,u*w+.067*t*Math.sin(13*z),pos.getY(i)+.126*u+.021*t*Math.cos(a*4),v*w)
        }
        rock.computeVertexNormals()
        add(rock,shade,x,.129+h/2,z)
        ball(x+.067*Math.sin(13*z),.139+h,z,r*.728,.064,r*.711,0x858853)
        for(let j=0;j<3;j++){
          const a=j*2.08+x
          ball(x+.063*Math.sin(13*z)+r*.637*Math.cos(a),.128+h*.864,z+r*.627*Math.sin(a),r*.486,.087,r*.428,0xb4a893)
        }
        if(detail)circle(8,r*.716,(u,v,a,k)=>{
          const length=h*(.277+.119*(k%4))
          drum(x+u,.131,z+v,r*.372,length,0x736658,.01,6)
          ball(x+u*.823+.055*Math.sin(13*z),.151+h,z+v*.823,.045,.039,.049,k%2?0xa9a287:0x647847)
        })
      }
      for(let j=-4;j<=4;j++){
        const x=j*.139,z=.567-.159*Math.abs(x)
        ball(x,.184,z,.123,.119,.133,j%2?0x898372:0xa09580)
        tree(x,z,.41,.275,0x426644)
      }
      ship(.627,.691,.637,true)
      break
    default:throw Error('Missing 3D model for '+place.name)
  }
  const combined=mergeGeometries(parts)
  combined.computeBoundingBox()
  const mesh=new T.Mesh(combined,basic)
  mesh.castShadow=mesh.receiveShadow=true
  group.add(mesh)
  return group
}
