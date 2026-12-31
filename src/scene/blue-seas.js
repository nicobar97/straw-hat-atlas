import {H,W,chartPoint} from '../data/chart.js'
import {blueLands} from '../data/sea-chart.js'
import {places} from '../data/places.js'
import {sailingCourse} from '../data/course.js'
import coastlines from '../data/coastlines.json' with {type:'json'}
import {siteWidth} from './tide.js'
import {settlement,spans} from './settlements.js'
import {district,scenery} from './scenery.js'
import {redLineShore} from './red-line.js'

const {sin,cos,min,max,sqrt,PI}=Math
const units=W/4096
const sand=0xf5c580,limestone=0xb79471,snow=0xf4f8fc

// A chart pixel spans less ground east–west as the meridians converge.
// Near either pole this can reduce widths to about a third of their
// drawn size. Share the correction between both axes to preserve area.
export function globeScale(y){
  const ratio=min(1,2*H/W*cos(y*PI/H))
  const depth=sqrt(ratio)
  return {width:1/depth,depth}
}

// Lay out the island in its own east/south tangent plane. Convert the
// corrected points back to chart coordinates BEFORE cutting out ports,
// sailing lanes and the surf. The overhead map keeps the original outline.
export function globeOutline(poly){
  const xs=poly.filter((_,i)=>!(i%2)),ys=poly.filter((_,i)=>i%2)
  const cx=(min(...xs)+max(...xs))/2,cy=(min(...ys)+max(...ys))/2
  const lat=chartPoint(cx,cy).y*PI/H,cl=cos(lat),sl=sin(lat)
  const step=globeScale(chartPoint(cx,cy).y).depth*PI*units/H
  // The Briss, Ballywood and Kano shores face narrow straits. Keep each
  // center fixed and fit the whole outline uniformly between the banks.
  for(let fit=1;;fit-=.025){
    const outline=[]
    let shore=-Infinity
    for(let i=0;i<poly.length;i+=2){
      const east=(poly[i]-cx)*step*fit,south=(poly[i+1]-cy)*step*fit
      const along=cl-south*sl
      const u=cx+Math.atan2(east,along)*4096/(2*PI)
      const v=cy+(Math.atan2(sl+south*cl,Math.hypot(along,east))-lat)*H/(PI*units)
      outline.push(u,v)
      shore=max(shore,redLineShore(u,v))
    }
    if(shore<=-16||fit<=.5)return outline
  }
}
// Heights are driven by distance to the measured shore. A ring may have
// concave bays and narrow channels, so a scaled copy won't do as a contour.
function distance(poly,x,z){
  let inside=false,best=Infinity
  for(let i=0,j=poly.length-2;i<poly.length;j=i,i+=2){
    const a=poly[j],b=poly[j+1],u=poly[i]-a,v=poly[i+1]-b
    if((b>z)!==(poly[i+1]>z)&&x<a+u*(z-b)/v)inside=!inside
    const t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
    best=min(best,(x-a-u*t)**2+(z-b-v*t)**2)
  }
  return (inside?1:-1)*sqrt(best)
}
function shippingLanes(){
  const cuts=places.filter(p=>Math.abs(p.y)>225&&p.id!==54).map(p=>({
    x:p.x,z:p.y,r:siteWidth(p)*1.13,stretch:cos(p.y*PI/H)
  }))
  // The ship rounds each harbour along its own arc in Journey Mode.
  for(let i=1;i<=7;i++){
    const path=sailingCourse(places[i-1],places[i],siteWidth)
    const n=Math.ceil(path.length/7)
    for(let j=0;j<=n;j++){
      const {x,y}=path.at(j/n)
      cuts.push({x,z:y,r:8,stretch:cos(y*PI/H)})
    }
  }
  return cuts
}
// Keep small harbours on the landward side of the oversized port models.
// Labels retain the original coordinate. Buildings yield to navigable water.
function settlements(cuts){
  const villages=[]
  for(const p of blueLands){
    if(['district','region','wall'].includes(p.kind))continue
    for(let i=0;i<640;i++){
      const radius=2*Math.sqrt(i),x=p.x+radius*sin(i*2.4),y=p.y+radius*cos(i*2.4)
      if(cuts.some(c=>((c.x-x)*c.stretch)**2+(c.z-y)**2<(c.r+14)**2))continue
      if(villages.some(q=>(q.x-x)**2+(q.y-y)**2<32**2))continue
      villages.push({...p,x,y})
      break
    }
  }
  return villages
}
// A label and its camera should lead to the buildings, including when a
// settlement has been moved just inland for the ship's passage.
const lanes=shippingLanes()
const villages=settlements(lanes)
export function blueLanding(place){
  return villages.find(p=>p.name===place.name&&p.region===place.region)
}
function hamlet(s,p,surf){
  const {x,y:z,kind}=p
  const r=kind==='glacier'?32:15
  const top=kind==='glacier'?snow:kind==='desert'?sand:kind==='winter'?0xdbe7de:0x9db954
  s.loft(x,z,[[-2,r*1.14,0xc4a571],[1,r*1.07,sand],[2,r,sand],[4,r*.89,limestone],[5,r*.88,top]],16,0,.96,.13)
  if(kind==='glacier'){
    for(let j=0;j<4;j++)s.loft(x+j*7+1,z-16-j*11,[[-3,14,0x4695b4],[2,13,snow],[10,9,snow],[24,0,snow]],8,j,.96,.4)
  }
  for(let i=0;i<28;i++)surf.push({x:x+r*1.05*sin(i*PI/14),y:z+r*cos(i*PI/14),r:7})
}
function tree(s,x,z,y,size,conifer){
  const c=s.pick(conifer?[0x11655b,0x195d55,0x28765a]:[0x257343,0x559d38,0x548638,0x148061])
  const h=size*(conifer?2.45:1.75)
  s.drum(x,y-size*.5,z,size*.27,size*.18,size*1.3,0x79492c,4)
  if(conifer){
    s.drum(x,y+h*.14,z,size,0,h*.78,c,5)
    s.drum(x,y+h*.47,z,size*.79,0,h*.73,c,5)
  }else s.loft(x,z,[[y+h*.16,size*.42,c],[y+h*.55,size,c],[y+h,size*.39,c]],6,0,.91,.28)
}
function peak(s,x,z,y,r,cold){
  const lean=(s.random()-.5)*r*.9,h=r*(1.13+s.random()*.93)
  const rock=cold?0x718496:0x9b7662
  const top=cold||h>30?snow:0xd9b289
  s.loft(x,z,[[y-r*.7,r*1.1,rock],[y+r*.22,r*.91,rock],
    [y+h*.68,r*.34,0xb09e85,lean*.66],[y+h*.73,r*.31,top,lean*.73],
    [y+h,0,top,lean]],8,s.random()*PI,.93,.6)
}
function landscape(poly,id,s,cuts,surf,villages,correct=false){
  const xs=poly.filter((_,i)=>!(i%2)),ys=poly.filter((_,i)=>i%2)
  const left=min(...xs),right=max(...xs),top=min(...ys),bottom=max(...ys)
  const box=chartPoint(left,top),end=chartPoint(right,bottom)
  const channels=cuts.filter(({x,z,r,stretch})=>x+r/stretch+8>box.x&&x-r/stretch-8<end.x&&z+r+8>box.y&&z-r-8<end.y)
  const near=villages.filter(p=>p.x>box.x-35&&p.x<end.x+35&&p.y>box.y-35&&p.y<end.y+35)
  const cold=bottom<280||top>1830
  const pine=cold||top<485||top>1600
  const step=min(8,max(3.2,min(right-left,bottom-top)/7))
  const coast=step*.55
  const meadow=cold?0xb7d2c4:pine?0x92ad5c:0x9db954
  const crag=cold?0x788c9a:0x947d61
  const ridge=(x,z)=>sin(x*.057+sin(z*.036)*1.8+id)+.67*cos(z*.083+x*.021)+.4*sin((x-z)*.16)
  function point(u,v){
    const {x,y:z}=chartPoint(u,v)
    let d=distance(poly,u,v)*units
    for(const c of channels){
      if(Math.abs(c.z-z)>c.r+max(0,d))continue
      d=min(d,sqrt(((x-c.x)*c.stretch)**2+(z-c.z)**2)-c.r)
    }
    let room=Infinity
    for(const p of near)room=min(room,sqrt((x-p.x)**2+(z-p.y)**2))
    const relief=ridge(x,z)
    let h=d<=0?max(-2,d*.6):d<=coast?d/coast*1.75:1.75+min(1,(d-coast)/4)*(1.7+.61*relief)
      +min(1,max(0,(d-6)/17))*(4.7+relief*2+max(0,relief-.45)**2*4.2)
    h=min(h,4+max(0,room-14)*.72)
    const color=d<coast?sand:d<coast+1.6?limestone:h>17?(cold?snow:crag):meadow
    return {x,z,d,h,color,room}
  }
  function shoreline(a,b,c){
    // Find both waterline crossings on this triangle, then sample the
    // segment at the resolution of the ocean's bathymetry texture.
    const meet=p=>{
      const t=a.h/(a.h-p.h)
      return [a.x+t*(p.x-a.x),a.z+t*(p.z-a.z)]
    }
    const [x,z]=meet(b),[u,v]=meet(c)
    const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)/1.8))
    for(let i=0;i<n;i++)surf.push({x:x+(u-x)*i/n,y:z+(v-z)*i/n,r:8})
  }
  function triangle(a,b,c){
    if(max(a.d,b.d,c.d)<=0)return
    for(const p of [a,b,c])if(p.index==null){
      p.index=s.vertex(p.x,p.h,p.z,p.color,.84+s.random()*.25)
    }
    if(min(a.d,b.d,c.d)<=0){
      if((a.d>0)===(b.d>0))shoreline(c,a,b)
      else if((a.d>0)===(c.d>0))shoreline(b,a,c)
      else shoreline(a,b,c)
    }
    s.face(a.index,b.index,c.index)
  }
  // Alternate rows of a perturbed triangular grid keep slopes faceted
  // without lining the forests and escarpments up with latitude lines.
  let previous=[]
  for(let v=top-step,row=0;v<=bottom+step*2;v+=step*.86,row++){
    const next=[]
    for(let u=left-2*step;u<=right+2*step;u+=step){
      const p=point(u+step*((row%2)*.5+(s.random()-.5)*.49),v+step*(s.random()-.5)*.48)
      const i=next.length
      next.push(p)
      if(previous.length&&i){
        const a=previous[i-1],b=previous[i],c=next[i-1]
        if(row%2){triangle(a,c,b);triangle(b,c,p)}
        else{triangle(a,c,p);triangle(a,p,b)}
      }
      const {x,z,d,h}=p
      if(d<coast+1||p.room<17)continue
      const detail=()=>{
        if(d>11&&h>10&&s.random()<.23){
          peak(s,x,z,h,min(d*.68,9+s.random()*9),cold)
        }else if(h<12&&s.random()<(step>6?.31:.18)){
          tree(s,x,z,h,step*(.29+s.random()*.28),pine)
        }else if(d<8&&s.random()<.22){
          s.loft(x,z,[[h-3,step*.53,crag],[h+1.4,step*.36,limestone],[h+3,0,limestone]],5,id,.7,.42)
        }
      }
      if(!correct)detail()
      else{
        const {width,depth}=globeScale(z)
        s.footprint(x,z,width,depth,detail)
      }
    }
    previous=next
  }
}

// Partition by sea for frustum culling and independent chart wrapping.
export function blueSeas(world,flat){
  const batches=new Map(),surf=[]
  const chartShore=[],globeShore=[]
  const batch=(x,y)=>{
    const sea=(x<0?'W':'E')+(y<0?'N':'S')
    if(!batches.has(sea)){
      const seed=1861+batches.size
      // Retain East Blue's original globe seed and the four chart seeds.
      batches.set(sea,{chart:scenery(seed),globe:scenery(sea==='EN'?1862:seed)})
    }
    return batches.get(sea)
  }
  coastlines.forEach((poly,id)=>{
    const {x,y}=chartPoint(poly[0],poly[1])
    const {chart,globe}=batch(x,y)
    landscape(poly,id,chart,lanes,chartShore,villages)
    landscape(globeOutline(poly),id,globe,lanes,globeShore,villages,true)
  })
  const towns=scenery(871),globeTowns=scenery(871)
  for(const p of villages){
    const {x,y}=p,{chart,globe}=batch(x,y)
    hamlet(chart,p,chartShore)
    settlement(towns,p,5)
    const {width,depth}=globeScale(y),shore=[]
    globe.footprint(x,y,width,depth,()=>hamlet(globe,p,shore))
    globeTowns.footprint(x,y,width,depth,()=>settlement(globeTowns,p,5))
    for(const q of shore)globeShore.push({x:x+(q.x-x)*width,y:y+(q.y-y)*depth,r:q.r})
  }
  for(const p of blueLands)if(p.kind==='wall'){
    for(const s of [towns,globeTowns])spans(s,p.x,p.y,p.y<0?129:p.x<0?170:114)
  }
  for(const p of chartShore)surf.push({...p,chartOnly:true})
  for(const p of globeShore)surf.push({...p,chartOnly:false})
  const structures=district(world,flat,towns.geometry(),'Kingdoms, outposts and bridges',undefined,globeTowns.geometry())
  const layers=Array.from(batches,([name,{chart,globe}])=>district(world,flat,chart.geometry(),
    'Four Blues · '+name,undefined,globe.geometry()))
  return {surf,draw(view){
    for(const update of layers)update(view)
    structures(view,view.extra)
  }}
}
