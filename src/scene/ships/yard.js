import * as T from 'three'
import {join} from '../passages.js'

export const ink=0x201c30,gold=0xf5b648,cream=0xffefcd,oak=0x84462e,red=0xc52c39,
  brass=0xbb702c,sky=0x63dcde,iron=0x4a5064,sides=[-1,1]
const {sin,cos,PI}=Math

// Bow points along +X, deck is Y=0. Batch the fixed fittings into one draw.
export function shipyard(miniature=false){
  const parts=[],pennants=[]
  function part(g,c,x=0,y=0,z=0){parts.push([g,x,y,z,c])}
  function box(c,x,y,z,w,h,d,roll=0,pitch=0){
    part(new T.BoxGeometry(w,h,d).rotateZ(roll).rotateX(pitch),c,x,y,z)
  }
  function ball(c,x,y,z,w,h=w,d=w,roll=0){
    part(new T.SphereGeometry(1,16,10).scale(w,h,d).rotateZ(roll),c,x,y,z)
  }
  function rod(c,a,b,r,end=r,n=10){
    const from=new T.Vector3(...a),dir=new T.Vector3(...b).sub(from)
    const g=new T.CylinderGeometry(end,r,dir.length(),n)
    const mid=from.addScaledVector(dir,.5)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize()))
    part(g,c,...mid.toArray())
  }
  function curve(c,points,r){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    part(new T.TubeGeometry(path,Math.max(12,points.length*3),r,7),c)
  }
  function ring(c,x,y,z,r,t,axis='z',stretch=1){
    const g=new T.TorusGeometry(r,t,7,24).scale(stretch,1,1)
    if(axis==='x')g.rotateY(PI/2)
    if(axis==='y')g.rotateX(PI/2)
    part(g,c,x,y,z)
  }
  function surface(c,n,m,point,batch=parts){
    const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
    for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
    g.computeVertexNormals()
    batch.push([g,0,0,0,c])
  }
  function port(x,y,z,r=.065){
    ball(ink,x,y,z,r,r,.025)
    ring(gold,x,y,z,r,.013)
    ball(sky,x-.012,y+.012,z+Math.sign(z)*.018,r*.55,r*.49,.01)
  }
  // Hull sections narrow into the keel. Plank seams follow the same stations
  // as the gunwales so longboats and broad barges share the fitting layout.
  function hull(color,trim,{length=1.65,beam=.61,depth=.68,guns=0,rail=true,wood=0xe6a45f,keel=oak}={}){
    const width=u=>beam*Math.pow(Math.sin(Math.PI*(.09+.91*u)),.63)*(1.08-.16*u)
    const x=u=>length*(2*u-1)
    function station(u,v,s){
      return [x(u)*(1-.18*v*v),-depth*v,s*width(u)*(1-.94*v*v)]
    }
    for(const s of sides){
      for(const [a,b,c] of [[0,.09,trim],[.09,.46,color],[.46,.51,trim],[.51,.76,color],[.76,1,keel]]){
        surface(c,32,3,(u,v)=>station(s===1?1-u:u,a+(b-a)*v,s))
      }
      if(rail){
        for(let i=0;i<=16;i++){
          const u=i/16
          rod(i%4?oak:trim,[x(u),0,s*width(u)],[x(u),.14,s*width(u)],.017)
        }
        curve(trim,Array.from({length:17},(_,i)=>[x(i/16),.14,s*width(i/16)]),.021)
      }
      for(let i=0;i<guns;i++){
        const u=.18+.63*i/Math.max(1,guns-1),[a,b,d]=station(u,.28,s)
        box(ink,a,b,d,.155,.145,.05)
        rod(iron,[a,b,d],[a,b,d+s*.16],.062,.044)
        ring(brass,a,b,d+s*.153,.044,.009)
        ball(ink,a,b,d+s*.16,.033,.033,.008)
      }
    }
    surface(wood,32,1,(u,v)=>[x(u),0,width(u)*(1-2*v)])
    for(let i=1;i<25;i++){
      const u=i/25
      box(0xb37245,x(u),.001,0,.009,.003,width(u)*2)
    }
    surface(color,1,12,(u,v)=>station(0,v,2*u-1))
    for(const s of sides){
      curve(trim,Array.from({length:11},(_,i)=>station(.011,i/11,s)),.018)
    }
    box(keel,-length*.934,-depth*.62,0,.135,depth*.79,.09,-.24)
    box(trim,-length*.934,-depth*.62,0,.15,.053,.105,-.24)
    surface(keel,32,1,(u,v)=>station(u,1,2*v-1))
    curve(keel,[[-length*.82,-depth,0],[0,-depth,0],[length*.82,-depth,0],[length,0,0]],.035)
  }
  function cabin(x,y,w,h,d,c,roof=red){
    box(c,x,y+h/2,0,w,h,d)
    for(const s of sides){
      for(let i=0;i<4;i++){
        const a=x+w*(i-1.5)/4
        box(gold,a,y+h*.54,s*d*.503,w*.175,h*.53,.022)
        box(ink,a,y+h*.54,s*(d/2+.014),w*.135,h*.42,.022)
        box(sky,a,y+h*.58,s*(d/2+.027),w*.095,h*.28,.012)
      }
      box(oak,x+s*(w/2+.01),y+.15,0,.025,.3,.18)
      ball(gold,x+s*(w/2+.028),y+.13,.055,.02)
    }
    box(gold,x,y+h,0,w+.09,.046,d+.09)
    box(roof,x,y+h+.053,0,w+.13,.075,d+.13)
  }
  function skull(x,y,z,k,c=cream){
    for(const s of sides){
      rod(c,[x,y-.19*k,z+s*.24*k],[x,y+.19*k,z-s*.24*k],.027*k)
      for(const t of sides)ball(c,x,y+t*.19*k,z+s*.24*k,.049*k)
    }
    ball(c,x+.024*k,y+.025*k,z,.074*k,.16*k,.18*k)
    box(c,x+.042*k,y-.12*k,z,.074*k,.12*k,.195*k)
    const detail=c===ink?cream:ink
    for(const s of sides)ball(detail,x+.086*k,y+.025*k,z+s*.075*k,.02*k,.058*k,.048*k)
    for(let i=-1;i<=1;i++)box(detail,x+.082*k,y-.144*k,z+i*.05*k,.01*k,.057*k,.012*k)
  }
  // Billowed canvas, stitched panels, ratlines, crow's nest and pennant.
  function mast(x,h,w,cloth,accent,{mark='skull',low=.87,stripes=0,torn=false}={}){
    rod(oak,[x,0,0],[x,h+.29,0],.06,.029)
    const shape=(u,v)=>[x+.05+.235*sin(PI*v)+.012*cos(12*PI*u)*sin(PI*v),
      h-v*(h-low)+v*.095*cos((u-.5)*PI)+(torn&&v>.91?.17*Math.abs(sin(29*u)):0),
      w*(u-.5)*(1+.15*v)]
    const panels=stripes||6
    for(let i=0;i<panels;i++){
      surface(stripes&&i%2?accent:cloth,6,12,(u,v)=>shape((i+u)/panels,v))
      if(i)curve(stripes?cloth:0xd9b48b,Array.from({length:9},(_,j)=>shape(i/panels,j/8)),.005)
    }
    for(const v of [0,1]){
      const points=Array.from({length:15},(_,j)=>shape(j/14,v))
      curve(accent,points,.021)
    }
    rod(oak,[x,h,-w*.58],[x,h,w*.58],.037)
    for(const s of sides){
      ball(gold,x,h,s*w*.58,.046)
      for(const a of [-.16,.16])rod(ink,[x+a,0,s*.49],[x,h+.02,0],.009)
      for(let i=1;i<10;i++){
        const v=1-i/12
        rod(oak,[x-.16*v,h*(1-v),s*.49*v],[x+.16*v,h*(1-v),s*.49*v],.009)
      }
    }
    rod(brass,[x,h+.015,0],[x,h+.115,0],.09,.15)
    ring(gold,x,h+.11,0,.15,.016,'y')
    surface(accent,10,2,(u,v)=>[x-u*.49,h+.31-v*.17+.05*sin(5*u),.065*sin(6*u)],miniature?parts:pennants)
    ball(gold,x,h+.33,0,.042)
    const y=(h+low)/2+.05,k=Math.min(1.48,w*.71,(h-low)*1.3)
    if(mark==='skull')skull(x+.31,y,0,k,cloth===ink||cloth===0x42343e?cream:ink)
    if(mark==='sun'){
      ring(gold,x+.31,y,0,.185*k,.04*k,'x')
      for(let i=0;i<8;i++){
        const a=i*PI/4
        rod(gold,[x+.31,y+.23*k*sin(a),.23*k*cos(a)],[x+.31,y+.33*k*sin(a),.33*k*cos(a)],.04,.002)
      }
    }
  }
  // Only the small pennant buffer changes. Embroidered sails, hull
  // fittings and deck geometry stay in their static batch.
  function finish(){
    const hull=join(parts)
    if(pennants.length){
      const flags=join(pennants)
      flags.name='Mast pennants'
      hull.add(flags)
    }
    return hull
  }
  return {box,ball,rod,curve,ring,port,hull,cabin,mast,skull,surface,finish}
}
