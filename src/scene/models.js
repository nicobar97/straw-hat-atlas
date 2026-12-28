import {surf,falls} from './tide.js'
import {ridge} from './ridge.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const pi=Math.PI, tau=2*pi, V=T.Vector3
const chalk=0xfff1cc,tile=0xcc4632,ink=0x20344c,sea=0x32d4e5,gold=0xffba39,wood=0x985230,
  grass=0x88bf44,leaf=0x259454,stone=0xaf8667,blue=0x2875b3,pink=0xff96c2,snow=0xf5fbff
export const modelId=id=>id===19?17:id===26?21:id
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
  // Loft a ring of coastal cliffs with sand, surf and a separate grassy cap.
  function isle(x=0,z=0,r=1,y=.17,c=grass,cliff=stone,beach=0xf9d58f){
    const n=detail?82:32, phase=rand()*6.28, rings=[]
    for(const [w,e] of [[1.14,-.024],[1.09,.008],[1.04,.012],[1,.048],[.94,.067],[.89,y-.033],[.87,y],[.61,y+.004],[0,y+.004]]){
      const pts=[]
      circle(n,w*r,(u,v,a)=>{
        const k=1+.06*Math.sin(3*a+phase)+.055*Math.cos(5*a-phase)+.024*Math.sin(12*a)
        pts.push([x+u*k,e,z+v*k*.92])
      })
      rings.push(pts)
    }
    const wash=[],uv=[]
    for(let j=0;j<=n;j++){
      const [a,,b]=rings[3][j%n]
      for(const q of [0,1]){
        wash.push(x+(a-x)*(.969+q*.272),.027-q*.004,z+(b-z)*(.969+q*.272))
        uv.push(q,j/n)
      }
    }
    const indices=[]
    for(let j=0;j<2*n;j+=2)indices.push(j,j+1,j+2,j+2,j+1,j+3)
    const foam=new T.BufferGeometry()
    foam.setAttribute('position',new T.Float32BufferAttribute(wash,3))
    foam.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    foam.setIndex(indices);if(id!==62&&id!==27)group.add(new T.Mesh(foam,surf))
    rings[2].forEach(q=>q[1]=-.045)
    const colors=[sea,0xb5fffb,id===62?cliff:beach,id===62?cliff:beach,cliff,c,c,c]
    for(let k=3;k<rings.length;k++){
      const data=[],a=rings[k-1],b=rings[k]
      for(let j=0;j<n;j++){
        const l=(j+1)%n
        data.push(...a[j],...a[l],...b[j])
        if(k<8)data.push(...b[j],...a[l],...b[l])
      }
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(data,3));geo.computeVertexNormals()
      add(geo,colors[k-1])
    }
    if(detail)circle(45,r*1.03,(u,v,a,i)=>{
      const s=.012+rand()*.035
      ball(x+u,.012,z+v*.93,s,s*.48,s*.82,i%3?cliff:chalk)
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
    for(const i of [-1,1])for(const j of [-1,0,1])drum(x+i*.098*s,0,z+j*.268*s,.019*s,y+.06,0x603927)
    if(detail)for(let i=-7;i<=7;i++)box(x,y+.022,z+i*.042*s,.224*s,.009,.038*s,0xd19355)
  }
  function mill(x,z,y,s){
    drum(x,y,z,.125*s,.43*s,chalk,.079*s)
    drum(x,y+.43*s,z,.139*s,.154*s,tile,.002)
    const m=y+.37*s,start=parts.length
    for(let i=0;i<4;i++){
      const a=i*pi/2+.5
      box(x+Math.cos(a)*.166*s,m+Math.sin(a)*.166*s,z+.133*s,.305*s,.032*s,.027*s,wood,0,a)
      box(x+Math.cos(a)*.213*s,m+Math.sin(a)*.213*s,z+.125*s,.194*s,.064*s,.012*s,chalk,0,a)
      if(detail)for(let j=0;j<4;j++)box(x+Math.cos(a)*(.125+.06*j)*s,m+Math.sin(a)*(.125+.06*j)*s,z+.146*s,.008*s,.07*s,.014*s,wood,0,a)
    }
    pivot(start,x,m,z+.133*s,'mill',.64/s**.5)
    ball(x,m,z+.164*s,.044*s,.044*s,.036*s,gold)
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
    pivot(start,x,.055*s,z,'boat',s)
  }
  const cliff=0xb54730
  switch(id){

    case 0:
      isle();ball(-.13,.14,-.27,.64,.27,.54,grass)
      mill(-.12,-.26,.396,1.42);mill(-.54,-.27,.30,.87);mill(.38,-.24,.27,.83)
      for(let i=-2;i<=2;i++)house(.241*i,.37+.09*Math.sin(i),1,.17,i%2?tile:blue)
      tree(-.68,.17,1.29);tree(.66,.09,1.32);dock(0,.931,.166,.937)
      if(detail){
        // A stepped footpath meets the quay and branches between the houses.
        for(let i=0;i<17;i++){
          const x=(i-8)*.064
          ball(x,.175,.526+.075*Math.sin(x*4.12),.065,.007,.048,0xe9bb72)
        }
        for(let i=0;i<6;i++)ball(0,.176,.51+i*.047,.056,.006,.048,0xe9bb72)
        for(let j=0;j<12;j++){
          const z=.362-.036*j,x=-.121
          const y=.14+.27*Math.sqrt(Math.max(0,1-((z+.27)/.54)**2))
          box(x,Math.max(.181,y),z,.09,.019,.042,0xd19a58)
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
      isle();town(14,.69,.17,blue);box(0,.4,-.08,.88,.49,.59,chalk)
      for(let j=0;j<3;j++)box(0,.32+j*.145,-.08,.9,.047,.61,blue)
      for(const i of [-1,1])tower(.41*i,.22,.17,.57,.105,blue)
      box(0,.765,-.08,.46,.25,.37,chalk);box(0,.904,-.08,.52,.06,.41,blue)
      drum(0,.93,0,.011,.31,ink);box(.111,1.17,0,.22,.132,.02,snow);break
    case 2:
      isle();town(15,.7,.17,0xe3721b);town(7,.38,.17,tile)
      tower(-.22,-.13,.17,.77,.142,tile)
      ball(-.22,.733,.008,.077,.077,.015,snow)
      box(-.22,.743,.023,.009,.061,.01,ink);box(-.196,.716,.023,.058,.009,.01,ink)
      circle(12,.21,(x,z,a,i)=>box(.25+x,.365,z,.11,.39,.025,i%2?tile:snow,a))
      drum(.25,.55,0,.28,.33,tile,.01);break
    case 3:
      isle();woods(16,.67);drum(0,.17,0,.46,.49,0x927759,.33,9)
      for(let i=-1;i<=1;i++){box(.176*i,.729,0,.144,.139,.108,wood);box(i*.176,.753,0,.15,.034,.116,gold)}
      ball(0,.265,.47,.12,.12,.16,pink);ball(.09,.399,.53,.069,.069,.082,chalk);break
    case 4:
      isle();woods(14,.71);drum(0,.17,-.16,.54,.27,stone,.48);drum(0,.44,-.16,.49,.049,grass)
      house(0,-.17,2.38,.49,ink);tower(.235,-.11,.48,.41,.091,ink)
      house(-.37,.35,1);house(.35,.34,.92);dock(0,.75);break
    case 5:
      ball(0,.157,0,.92,.19,.56,wood);ball(0,.268,0,.93,.083,.57,gold)
      for(let i=0;i<5;i++)drum(0,.29+i*.11,0,.497-i*.026,.109,i%2?tile:chalk)
      for(let i=0;i<3;i++)rim(0,.34+i*.215,0,.507-.048*i,.022,wood)
      circle(12,.443,(x,z,a)=>box(x,.537,z,.095,.082,.021,ink,a))
      drum(0,.84,0,.425,.17,tile,.192);drum(0,1.01,0,.014,.254,wood);box(.12,1.183,0,.24,.122,.01,tile)
      ball(-.714,.398,0,.292,.28,.36,0x379b82)
      for(const i of [-1,1]){
        ball(-.776,.49,i*.309,.083,.083,.041,chalk);ball(-.786,.49,i*.34,.043,.043,.023,ink)
        ball(.87,.341+i*.107,0,.252,.088,.071,leaf,i*.57)
      }
      ball(-.989,.369,0,.043,.126,.209,gold);ball(-1.014,.365,0,.032,.083,.157,ink);break
    case 6:
      isle();pagoda(0,-.22,.17,1.24,5,chalk,tile)
      for(const i of [-1,1]){box(i*.397,.27,.37,.45,.22,.112,chalk);tree(i*.624,-.22,1.52)}
      box(0,.438,.37,.65,.085,.14,tile);break
    case 7:
      isle();town(16,.708);town(10,.426,.17,0xc86a41)
      tower(0,-.12,.17,.71,.123,0x409586)
      for(const i of [-1,1])box(i*.13,.43,.324,.033,.54,.049,wood)
      box(0,.51,.324,.39,.045,.24,wood);box(0,.691,.324,.39,.056,.055,wood);break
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
      house(.13,-.04,1.26);ball(.56,.02,.51,.24,.19,.44,ink);break
    case 10:
      isle(0,0,1,.17,0xf1ba6d)
      for(let i=-1;i<=1;i++){
        const h=i===0?1.15:.73
        ball(i*.45,.174+h*.31,-.144,.24,h*.636,.263,0x749948)
        for(let j=0;j<7;j++)drum(i*.45+.17*Math.sin(j),.25+h*.57+.12*Math.cos(j),.011,.013,.124,ink)
      }
      town(8,.69,.17,wood,0xffdca1,.77);break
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
      for(const i of [-1,1])drum(i*.129,.17,.34,.046,.179,leaf);break
    case 12:
      isle(0,0,1,.17,snow,0xa7cfe0);woods(13,.71,.17,0x315d62,true)
      for(let i=-2;i<=2;i++){
        const h=1-Math.abs(i)*.235
        drum(i*.299,.17,Math.abs(i)*.118-.21,.157,h,0x6485a9,.131,11)
        drum(i*.299,h+.111,Math.abs(i)*.118-.21,.163,.087,snow,.139)
      }
      castle(0,-.21,1.18,.49,pink,snow);break
    case 13:
      isle(0,0,1,.17,0xf6c66e,0xd38951);town(17,.716,.17,0xdc8d42,0xffde9c,.79)
      drum(0,.17,0,.557,.137,0xe19556,.462)
      drum(0,.307,0,.33,.365,chalk)
      ball(0,.677,0,.339,.264,.337,gold)
      circle(6,.444,(x,z)=>{drum(x,.191,z,.083,.533,chalk);ball(x,.73,z,.093,.119,.093,blue);drum(x,.84,z,.023,.116,gold,.001)})
      bend([[.013,.185,.411],[.05,.185,.649],[.29,.125,.869],[.23,.02,1.01]],.044,sea);break
    case 14:
      isle();woods(11,.59);ball(.18,.32,-.22,.51,.452,.413,grass)
      for(let i=-2;i<=2;i++)house(i*.235,.333,1,.17,i%2?wood:tile)
      dock(-.28,.864);ship(.58,.866,.5);break
    case 15:case 61:
      circle(14,.672,(x,z,a,i)=>ball(x,.128+rand()*.21,z,.387,.212,.363,i%2?snow:0xd9eeff))
      drum(0,.18,0,.74,.15,snow)
      if(id===15){
        bend([[0,.32,0],[.263,.655,0],[-.115,1,0],[0,1.51,0]],.081,leaf)
        for(const i of [-1,1])box(i*.284,.66,.29,.076,.647,.085,stone)
        box(0,1,.29,.74,.08,.113,gold)
        drum(0,.507,.29,.213,.448,gold,.097)
        rim(0,.521,.29,.211,.028,gold)
      }else{
        tower(.217,0,.33,.55,.124,blue);mill(-.267,0,.33,1.2)
        for(let j=0;j<3;j++)rim(0,1.05+j*.07,0,.276+j*.114,.015,gold)
      }break
    case 16:
      circle(10,.804,(x,z,a,i)=>{isle(x,z,.205,.083);drum(x,.083,z,.017,.302+i*.038,wood);ball(x,.391+i*.038,z,.055,.139,.058,leaf)})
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
      break
    case 18:case 24:
      isle(0,0,.942,.17,chalk,0x798692)
      circle(24,.744,(x,z,a,i)=>{if(i>2&&i<22)box(x,.29,z,.207,.28,.147,chalk,a)})
      if(id===18){castle(0,-.219,.17,1.17,0x418487);dock(0,.811,.192,1.51);rim(0,.047,0,1.013,.077,sea)}
      else{pagoda(0,-.283,.17,1.32,4);for(const i of [-1,1])tower(i*.528,.29,.17,.4,.131,ink)}
      break
    case 20:
      ball(0,.068,0,1,.168,.873,0x43223f);castle(0,-.111,.176,1.28,0x262241,0x8d779c)
      for(const i of [-1,1]){ship(.699*i,0,.8,true);tower(i*.252,-.33,.43,.836,.109,ink,0x766491)}
      box(0,.32,.66,.52,.41,.144,0x413750);break
    case 21:
      circle(6,.56,(x,z,a,i)=>{
        const h=.68+.334*Math.sin(i*1.55)
        isle(x,z,.385,.116);drum(x,.119,z,.104,h,wood,.053)
        circle(4,.192,(u,v)=>bend([[x+u,.083,z+v],[x+u*.58,.327,z+v*.58],[x,.41,z]],.03,wood))
        ball(x,h+.172,z,.33,.255,.318,leaf)
        bubble(x+.168,h+.344,z,.132)
      });rim(.2,.52,.711,.256,.022,gold,true);break
    case 22:
      isle();woods(16,.71);ball(0,.441,-.28,.573,.601,.3,0x739055)
      for(const i of [-1,1]){
        bend([[i*.45,.185,-.17],[i*.369,.66,.09],[i*.18,.97,.107],[i*.467,1.113,-.012]],.074,stone)
        ball(i*.467,1.113,-.012,.12,.092,.096,stone)
      }
      pagoda(0,.339,.17,.82,3);break
    case 23:
      for(let j=0;j<4;j++){
        drum(0,.218*j,0,.862-j*.134,.223,0x455572);rim(0,.21*(j+1),0,.856-j*.134,.02,ink)
        circle(15,.859-j*.134,(x,z,a)=>box(x,.103+j*.22,z,.047,.117,.021,ink,a))
      }
      circle(12,.36,(x,z)=>box(x,.93,z,.084,.156,.085,ink));break
    case 25:
      isle();woods(17,.713, .17,0x185d44);woods(11,.416)
      drum(0,.17,0,.366,.891,stone,.086)
      for(const i of [-1,1])ball(i*.313,.35,-.229,.171,.35,.226,0x64785b)
      break
    case 27:
      isle(0,0,.901,.11,0xf0b989,0x5da2ab)
      circle(15,.631,(x,z,a,i)=>{
        const h=.2+rand()*.5,c=pick([pink,tile,0xb875ec,0xffae51])
        bend([[x,.113,z],[x+.053,h*.703,z],[x,h,z]],.032,c)
        ball(x,h,z,.089,.147,.079,c)
      })
      castle(0,0,.11,.958,0x11afae,0xffc7ce);bubble(0,.419,0,1.095);break
    case 28:
      for(const i of [-1,1]){
        const frost=i===1
        isle(i*.441,0,.562,.118,frost?snow:0x5e3a41)
        circle(5,.315,(x,z,a,j)=>drum(x+i*.441,.12,z,.215,.47+.411*rand(),frost?0xa9eeff:0xfd692c,.015,8))
        drum(i*.403,.119,0,.299,.993,frost?0x61ceef:0x753a39,frost?.003:.125)
        if(!frost)ball(-.403,1.119,0,.128,.044,.127,0xff9827)
      }break
    case 29:
      isle();town(16,.702)
      drum(.168,.17,-.166,.218,.863,stone,.284,12);drum(.168,1.033,-.166,.321,.046,grass)
      castle(.168,-.166,1.081,.541,tile)
      circle(17,.29,(x,z,a)=>box(x-.19,.348,z+.249,.091,.336,.052,chalk,a))
      rim(-.19,.529,.249,.29,.042,0xd59e55);break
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
      tower(0,0,1.185,.318,.142,gold);break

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
      }break
    case 32:
      isle();woods(14,.72,.17,pink)
      drum(0,.17,-.121,.568,.405,stone,.398)
      rim(0,.578,-.121,.365,.039,grass)
      pagoda(0,-.121,.582,1.06,5,tile,0x184861)
      for(const i of [-1,1]){house(i*.411,.313,.816,.17,ink);bend([[.163*i,.59,.22],[.166*i,.346,.37],[.192*i,.204,.48],[.168*i,.021,.954]],.044,sea);pivot(parts.length-1,0,0,0,'water',1,falls)}
      break
    case 33:
      isle();circle(6,.63,(x,z,a,i)=>{
        ball(x,.155,z,.223,.261,.216,i%2?snow:0xb8deed)
        rim(x,.249,z,.209,.017,blue)
        ball(x,.651,z,.383,.119,.347,snow)
      })
      ball(0,.984,0,.612,.673,.579,snow)
      rim(0,1.109,0,.612,.045,tile);rim(0,.878,0,.614,.029,ink)
      ball(0,1.421,.409,.168,.082,.046,blue)
      drum(.26,1.523,0,.017,.278,ink);ball(.26,1.815,0,.059,.059,.059,tile);break
    case 34:
      isle();canopy(.17,1.01,0x208356)
      for(const i of [-1,1]){house(i*.421,.442,1.21,.17,wood);tower(i*.671,.148,.17,.452,.117,wood)}
      circle(7,.47,(x,z,a,i)=>ball(x,1.143,z,.326,.219,.31,i%2?grass:leaf),.2);break
    case 35:
      isle();canopy(.17,.883,0x70ae36)
      drum(0,.17,0,.28,.59,wood,.215)
      circle(12,.246,(x,z,a)=>box(x,.492,z,.071,.133,.035,gold,a));town(6,.71,.17,wood);break
    case 36:
      for(const i of [-1,1]){
        ball(i*.507,.149,0,.382,.39,.39,0xd0985d)
        ball(i*.507,.146,.551,.185,.199,.239,0x91ac77)
        for(const j of [-1,1]){
          drum(i*.507+j*.067,.242,.674,.017,.209,leaf);ball(i*.507+j*.067,.456,.674,.039,.037,.036,ink)
        }
      }
      box(0,.466,0,1.641,.125,.88,ink);castle(0,0,.531,1.32,tile,snow);break
    case 37:
      isle(0,0,1,.17,snow,0xd9e4f0);town(14,.669,.17,0xa3c3de,snow);castle(0,0,.17,1,0xc0e1f4,snow);break
    case 38:
      isle();castle(-.16,-.18,.17,1.11,0xba462c);woods(13,.71,.17,0x1b7048,true)
      dock(.166,.861);ship(-.541,.816,.64);break
    case 39:
      isle(0,0,1,.17,0x8c785a);circle(9,.492,(x,z,a,i)=>{
        box(x,.363,z,.24,.371,.244,i%2?wood:0x797979,a)
        drum(x,.541,z,.055,.239+rand()*.566,ink)
      });rim(0,.341,0,.321,.054,0x873822,true);dock(0,.841);break
    case 40:
      isle(0,0,.944,.17,snow);woods(12,.631,.17,0x1c5547,true)
      house(-.267,.041,1.312,.17,snow,stone)
      box(.154,.419,0,.513,.483,.394,0xd79c69);tower(.198,-.195,.17,.651,.121,ink)
      box(.138,.673,0,.582,.088,.441,snow);break
    case 41:
      for(const i of [-1,1]){
        isle(i*.387,0,.566);tree(i*.412,-.184,2.24);house(i*.481,.176,.97,.17,0x38698d)
        drum(i*.691,.17,-.072,.162,.597,stone,.004)
      }break
    case 42:
      isle();woods(14,.7);box(0,.435,0,.844,.511,.558,chalk)
      box(0,.721,0,.886,.096,.597,blue);box(0,.455,.289,.238,.066,.023,tile);box(0,.455,.289,.066,.236,.026,tile);break
    case 43:
      isle();town(15,.66,.17,0x5872af);castle(0,-.107,.17,1.093,0x4863a2);dock(0,.816);break
    case 44:
      isle();pagoda(0,-.247,.17,1.29,4,tile,gold);for(const i of [-1,1])pagoda(i*.447,.333,.17,.581,2)
      break
    case 45:
      isle(0,0,1,.17,0xbad077);town(11,.668,.17,0x683e76)
      for(let i=-3;i<=3;i++)drum(i*.119,.17,0,.053,.496+.388*Math.cos(i),gold)
      rim(0,.544,.149,.397,.036,wood,true);break
    case 46:
      isle()
      for(const i of [-1,1]){
        drum(i*.33,.17,-.09,.321,1.13,stone,.147)
        ball(i*.33,1.282,-.09,.166,.057,.178,grass)
        house(i*.287,.364,1.094)
      }break
    case 47:
      isle();town(8,.48,.17,0xbd5152);woods(15,.713,.17,0x3e9b46)
      house(0,0,1.84,.17,0xb95136);dock(-.156,.835);break
    case 48:
      isle();canopy(.17,.804,0x91c349)
      for(let i=0;i<4;i++)rim(0,1.31+i*.041,0,.341+i*.015,.039,wood)
      ball(0,1.513,0,.12,.171,.12,chalk);town(5,.66,.17,wood);break
    case 49:
      isle(0,0,1,.17,snow);woods(13,.714,.17,0x155c4b,true)
      house(0,0,2.59,.17,blue);tower(-.22,.19,.17,.635,.109,blue)
      box(-.22,1.119,.19,.027,.273,.024,wood);box(-.22,1.15,.19,.153,.027,.028,wood);break
    case 50:
      isle(0,0,1,.17,0x9b903c);town(9,.508,.17,wood,stone);tower(0,0,.17,.711,.157,ink,stone)
      circle(21,.757,(x,z,a,i)=>box(x,.292,z,.188,.161+rand()*.207,.063,stone,a));break
    case 51:
      isle();woods(12,.729);pagoda(0,0,.17,1.23,2)
      for(const i of [-1,1])drum(i*.221,.17,.611,.036,.461,tile)
      box(0,.591,.611,.696,.053,.063,tile);box(0,.684,.611,.76,.063,.071,ink);break
    case 52:
      isle(0,0,.942,.17,0xcbc37d);castle(0,-.239,.17,.932,0x2d8879);dock(0,.797)
      for(const i of [-1,1])ship(.641*i,.532,.84);break
    case 53:
      isle();woods(12,.721,.17,pink)
      box(0,.309,-.16,.863,.274,.566,chalk);drum(0,.45,-.16,.756,.233,ink,.197,4,pi/4)
      for(let i=-3;i<=3;i++)box(.123*i,.312,.127,.022,.28,.025,wood)
      house(-.442,.311,.931,.17,ink);break
    case 54:
      for(let j=-4;j<=4;j++){
        box(j*.278,.161,0,.09,.442,.375,0x9d9a95)
        for(const i of [-1,1])rim(j*.278+.14,.251,i*.141,.134,.034,0xbabcbb,true)
      }
      box(0,.434,0,2.593,.136,.411,0x9ca5ad)
      for(const i of [-1,1])box(0,.535,i*.198,2.596,.058,.041,snow);break
    case 55:
      isle();castle(-.278,-.164,.17,.884,blue);mill(.402,.207,.17,.891)
      woods(13,.742);ball(.285,.31,-.347,.332,.444,.297,grass);break
    case 56:
      isle(0,0,1,.17,0x526555);woods(15,.714,.17,0x254244,true)
      castle(0,0,.17,1.17,0x33244e,0x75667d)
      for(const i of [-1,1])tower(.276*i,-.107,.421,.862,.103,ink,0x534660);break
    case 57:
      circle(8,.563,(x,z,a,i)=>ball(x,.214,z,.511,.179,.241,i%2?grass:leaf,.43,-a+pi/2))
      ball(0,.21,0,.309,.096,.321,0x622932)
      circle(14,.279,(x,z)=>drum(x,.265,z,.048,.118,chalk,0));break
    case 58:
      isle(0,0,1,.17,snow);woods(14,.715,.17,ink,true);box(0,.384,0,.774,.435,.521,0x8da1aa)
      for(let i=-1;i<=1;i++)drum(i*.219,.59,-.116,.068,.297+.417*rand(),0x586776)
      rim(0,.441,.274,.161,.041,gold,true);break
    case 59:
      isle(0,0,1,.17,0xf5a4c3);woods(14,.703,.17,0xe4498b);castle(0,0,.17,1.02,pink,0xfbe9de)
      ball(-.116,1.309,0,.146,.21,.067,tile,.668);ball(.116,1.309,0,.146,.21,.067,tile,-.668);break
    case 60:
      isle(0,0,.94,.17,0x807064);circle(9,.536,(x,z)=>drum(x,.17,z,.152,.23+.59*rand(),0x484658,0))
      rim(0,.19,0,.335,.027,tile);house(0,-.228,1.09,.17,ink,0x614f58);break
    case 62:
      isle(0,0,1,.379,grass,cliff)
      castle(0,-.113,.375,1.285,0x66acd6,snow)
      for(const i of [-1,1])tower(.594*i,.052,.379,.62,.11,blue,snow)
      box(0,.389,.548,.238,.025,.572,0xf6e6db);break
    case 63:
      isle(0,0,1,.17,0x90694c);town(13,.694,.17,ink,stone,.78)
      ball(0,.685,-.086,.523,.506,.48,0xbf9774)
      box(0,.389,.169,.557,.414,.318,stone)
      for(const i of [-1,1])ball(.181*i,.701,.349,.129,.135,.078,ink)
      box(0,.322,.337,.267,.233,.021,ink);ship(.654,.692,.511,true);break
    case 64:
      isle();woods(12,.741);drum(0,.17,0,.344,.598,stone,.178)
      rim(0,1.023,0,.301,.032,gold,true);drum(0,.812,0,.127,.562,gold,.002,5)
      town(6,.526,.17,0xa87041);break
    case 65:
      isle(0,0,1,.17,0x829e50)
      for(let i=-2;i<=2;i++){
        const h=.448+.62*rand()
        drum(i*.3,.17,Math.cos(i)*.27,.161,h,0x68636a,.119,8)
        ball(i*.3,h+.166,Math.cos(i)*.27,.137,.064,.143,grass)
      }
      ship(.627,.691,.637,true);break
    default:throw Error('Missing 3D model for '+place.name)
  }
  const combined=mergeGeometries(parts)
  combined.computeBoundingBox()
  const mesh=new T.Mesh(combined,basic)
  mesh.castShadow=mesh.receiveShadow=true
  group.add(mesh)
  return group
}
