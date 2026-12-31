import * as T from 'three'
import {Vector3 as V} from 'three'
import {pi,tau,chalk,tile,ink,gold,wood,grass,leaf,stone,blue,snow} from './palette.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const basic=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide})
const glass=new T.MeshPhysicalMaterial({color:0x9aecff,transparent:true,opacity:.2,roughness:.18,depthWrite:false,clearcoat:1})

// Only clone vertex data needed by the merged mesh. Each part transforms its own copy.
function template(geometry){
  geometry.deleteAttribute('uv')
  return geometry.toNonIndexed()
}
const cube=template(new T.BoxGeometry())
const spheres=[template(new T.SphereGeometry(1,9,6)),template(new T.SphereGeometry(1,22,14))]

// Each build owns its seed, coastline records and pending geometry.
export function construction(id,detail,group,parts){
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
  const box=(x,y,z,w,h,d,c,ry=0,rz=0,rx=0)=>add(cube.clone().scale(w,h,d),c,x,y,z,rx,ry,rz)
  const ball=(x,y,z,w,h,d,c,rz=0,ry=0)=>add(spheres[detail?1:0].clone().scale(w,h,d),c,x,y,z,0,ry,rz)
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
    return m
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
    if(tidal){
      const radii=Array.from({length:96},(_,i)=>radius(i*tau/96)*1.045)
      coasts.push({x,z,radii,maxRadius:Math.max(...radii)})
    }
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
      // Green eaves and braced balconies on the pasture mills.
      drum(x,y+.416*s,z,.142*s,.018*s,0x325d51)
      if(detail)circle(8,1,(u,v)=>{
        beam([x+.11*s*u,y+.067*s,z+.11*s*v],[x+.154*s*u,y+.14*s,z+.154*s*v],.006*s,wood)
        box(x+.094*s*u,y+.297*s,z+.094*s*v,.027*s,.052*s,.009*s,ink,Math.atan2(u,v))
      })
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
    // Build the hull from keel to sheer. A curved deck and a bright rail
    // separate dark hulls from the water even at the overview scale.
    const point=(u,v,side)=>{
      const w=.287*(1-u*u)*(.939-.241*u)
      return [x+s*side*w*(.317+.683*v),s*(-.032+.295*v+.091*u*u),z+s*u*(.48+.16*v)]
    }
    function sheet(color,n,at){
      const g=new T.PlaneGeometry(1,1,n,1)
      for(let j=0;j<=1;j++)for(let i=0;i<=n;i++)
        g.attributes.position.setXYZ(j*(n+1)+i,...at(i*2/n-1,j))
      g.computeVertexNormals()
      add(g,color)
    }
    for(const side of [-1,1]){
      sheet(black?ink:wood,8,(u,v)=>point(u,v,side))
      sheet(black?gold:chalk,8,(u,v)=>point(u,.907+.093*v,side*1.012))
      if(detail)beam([x,.92*s,z],point(.23,1,side),.006*s,ink)
    }
    sheet(wood,8,(u,v)=>point(u,1,2*v-1))
    sheet(ink,8,(u,v)=>point(u,0,2*v-1))
    drum(x,.18*s,z,.022*s,.89*s,wood)
    sheet(black?0x372b49:chalk,8,(u,v)=>[
      x+s*u*(.301-.04*v),s*(.426+.467*v-.053*(1-u*u)*(1-v)),z+s*(.026+.091*(1-u*u))
    ])
    box(x,.908*s,z,.624*s,.025*s,.025*s,wood)
    box(x+.092*s,1.02*s,z,.206*s,.105*s,.02*s,tile)
    if(detail){
      box(x,.353*s,z-.271*s,.301*s,.187*s,.214*s,black?ink:wood)
      box(x,.455*s,z-.271*s,.351*s,.026*s,.251*s,black?tile:gold)
      for(const side of [-1,1]){
        box(x+side*.073*s,.36*s,z-.38*s,.079*s,.068*s,.013*s,gold)
        beam([x,.932*s,z],point(-.56,1,side),.006*s,ink)
      }
    }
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
  return {id,group,parts,detail,rand,pick,levels,add,pivot,box,ball,drum,rim,bend,bubble,circle,isle,tree,woods,house,town,tower,castle,pagoda,dock,mill,canopy,ship,beam,gable,windows,flag,gallery,arch}
}
