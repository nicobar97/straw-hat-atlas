import {landmarkPoint,newSeas,paradise,totto} from '../data/sea-chart.js'
import {places} from '../data/places.js'
import {scenery,district} from './scenery.js'
import {treats} from './totto-land.js'
import {settlement,roofs} from './settlements.js'

const {sin,cos,PI}=Math
const icing=0xfff4da,berry=0xcf295d,lemon=0xffc530,mint=0x75dfbc
const iron=0x314469,cream=0xfff0d7,red=0xc94b38,wood=0x95623c

function terminus(s,x,z,kind){
  const {drum,box,loft}=s
  const food=kind==='pucci',mask=kind==='carnival',roof=food?red:mask?0xa32778:0x238389
  // Leave the rails exposed across the low platform.
  drum(x,-1,z,14,13,2.2,0xa48670,12)
  for(const d of [-1,1]){
    box(x+d*5.2,1,z,6,4.6,6.1,cream)
    drum(x+d*5.2,5.6,z,5.3,0,5,roof,4,PI/4)
    for(const j of [-1,1])box(x+d*5.2+j*1.38,2.5,z+3.15,1.2,1.8,.26,iron)
  }
  box(x,4.4,z,9,1,4.7,wood)
  if(food){
    for(let j=0;j<5;j++)box(x+(j-2)*1.86,5,z+2,1.84,.85,3,j%2?red:cream)
    loft(x,z,[[6,2.6,red],[9,4,red],[10,3.8,cream]],9)
    for(let j=0;j<3;j++)drum(x-1+j,10,z,.32,.11,4+j,wood)
  }else if(mask){
    loft(x,z,[[6,1.5,lemon],[10,5.5,0xe7a329],[13,4.3,lemon]],10,0,.32)
    for(const d of [-1,1])box(x+d*2.3,9.6,z+1.25,2.4,1.2,1,iron,d*.2)
  }else{
    for(let i=0;i<5;i++){
      const u=x-6+i*3
      drum(u,1,z-6,1,1,9,wood)
      loft(u,z-6,[[5,1.8,0x1b6847],[10,2.4,0x3e9456],[14+i%3*2,0,0x75b13c]],6)
    }
  }
}

function greenBit(s,x,z){
  const home=places[29],a=Math.atan2(z-home.y,x-home.x)
  const {drum,box}=s
  for(let i=0;i<12;i++){
    const u=x+sin(i*2.4)*Math.sqrt(i)*2.7,v=z+cos(i*2.4)*Math.sqrt(i)*2.7,h=6+i%4*2
    drum(u,3,v,1.3,.77,h,wood)
    drum(u,h+2,v,4.3,2,3.7,i%3?0x247244:0xef8952,8)
    drum(u,h+5,v,1.5,.3,1.1,0xb6cb58)
  }
  const length=Math.hypot(home.x-x,home.y-z)-30
  for(let j=0;j<length;j+=3.5){
    const u=x-j*cos(a),v=z-j*sin(a)
    box(u,2.6,v,3.9,.94,3.6,0x989990,-a)
    for(const d of [-1,1])box(u-d*1.75*sin(a),3.5,v+d*1.75*cos(a),3.9,.62,.3,iron,-a)
    if(j%7===0)drum(u,-1,v,1.6,1.15,3.7,0x989990)
  }
}

function feature(s,p){
  const {kind,x,y:z}=p
  if(kind==='pucci'||kind==='carnival'||kind==='poplar'){
    terminus(s,x,z,kind)
    return 13
  }
  const {drum,box,loft}=s
  const sky=kind==='sky'||kind==='balloon',y=sky?28:3.5
  const r=kind==='base'?11:kind==='bridge'?14:13
  if(sky){
    for(let i=0;i<8;i++){
      const u=x+8*sin(i*.82),v=z+6*cos(i*.82)
      loft(u,v,[[y-6,1,0x93bedc],[y-3,6,0xe2faff],[y,5,0xffffff],[y+1,0,0xffffff]],8)
    }
    drum(x,y-2,z,12,11,2,cream,12)
  }else{
    const top=kind==='winter'?icing:kind==='desert'?0xffdf94:kind==='thunder'?0x655594:
      ['volcano','mesa','ruins'].includes(kind)?0xbb7950:kind==='riders'?wood:0x8db748
    loft(x,z,[[-1.2,r*1.14,0xb79160],[.81,r*1.07,0xf9d58f],[1.63,r,0xf6d292],
      [3,r*.94,0x94715a],[y,r*.9,top]],16,x,.93,.24)
  }
  if(kind==='bridge')greenBit(s,x,z)
  else if(kind==='sky')roofs(s,x,y,z,6,7,0x8284c1)
  else if(kind==='balloon'){
    for(let i=0;i<7;i++){
      const u=x+6*sin(i),v=z+5*cos(i),h=y+6+2*(i%3)
      drum(u,y,v,.28,.16,h-y,wood)
      const c=[berry,lemon,mint,0x6489da][i%4]
      loft(u,v,[[h,.7,c],[h+3.8,3,c],[h+6,2.4,c],[h+7,0,c]],7)
    }
  }else if(kind==='mesa'||kind==='thunder'){
    for(let i=0;i<6;i++){
      const u=x+sin(i*2.4)*Math.sqrt(i)*3.2,v=z+cos(i*2.4)*Math.sqrt(i)*3.2
      const h=y+11-i*1.3
      loft(u,v,[[y,4.7,0x804632],[h,3.8,0xb36a48],[h+1,4.3,0xe39c68],[h+2,3.6,0xe6b079]],8,i,.93,.25)
    }
    if(kind==='thunder'){
      for(let j=0;j<4;j++)loft(x+sin(j*3.4)*6,z,[[20,2,iron],[23,7,0x484370],[26,3,0x655893]],7)
      const a=s.vertex(x-5,24,z+5,icing),b=s.vertex(x+1,24,z+5,0xcac0ff)
      const c=s.vertex(x-7,14,z+5,icing),d=s.vertex(x-1,15,z+5,0x9ee0ff)
      s.face(a,b,c);s.face(c,b,d);s.face(c,s.vertex(x+2,16,z+5,icing),s.vertex(x-6,7,z+5,icing))
    }
  }else if(kind==='skull'){
    loft(x,z,[[y,5,icing],[y+6,8,icing],[y+12,6,icing],[y+14,3,icing]],10,0,.82)
    for(const d of [-1,1])drum(x+d*3.1,y+5,z+4.4,2,2,3.8,iron)
    for(let j=-2;j<=2;j++)box(x+j*1.64,y,z+4.7,1.42,3,2.2,icing)
  }else if(kind==='hospital'){
    box(x,y,z,16,6,9,cream)
    box(x,y,z,6,8,16,icing)
    box(x,y+8,z,6.1,.42,2,red);box(x,y+8,z,2,.45,6.1,red)
    for(let i=0;i<6;i++)box(x-6+i*2.4,y+2,z+4.6,1.3,2,.4,iron)
  }else if(kind==='ruins'){
    for(let i=0;i<7;i++){
      const u=x+sin(i)*7,v=z+cos(i)*7,h=2+(i*3)%8
      drum(u,y,v,1.73,1.35,h,0xcab899)
      box(u,y+h,v,3.4,1.25,3,cream)
    }
  }else if(kind==='circus'){
    drum(x,y,z,9,9,6,cream,12)
    for(let j=0;j<12;j++){
      const a=j*PI/6,b=a+PI/6,c=j%2?red:cream
      s.face(s.vertex(x,y+17,z,c),s.vertex(x+11*sin(a),y+6,z+11*cos(a),c),
        s.vertex(x+11*sin(b),y+6,z+11*cos(b),c))
    }
    box(x,y,z+8.8,3.5,5,.6,iron)
  }else if(kind==='riders'||kind==='port'){
    roofs(s,x,y,z-1,5,5,kind==='port'?red:iron,.81)
    for(const k of [-1,1]){
      box(x+k*7,y-1.6,z+7,3,1,13,wood)
      drum(x+k*7,-1,z+12,.86,.72,6,wood)
    }
    if(kind==='riders'){
      // A flying fish weather vane over the dock.
      drum(x,y,z,.42,.42,12,wood)
      loft(x,z,[[13,1,0x4168ae],[16,8,0x456eb5],[19,3,0x91def9]],8,0,.38)
      for(const d of [-1,1])s.face(s.vertex(x-2,16,z,cream),s.vertex(x+5,16,z,cream),s.vertex(x-5,20,z+d*10,0x61d0de))
    }
  }else settlement(s,p,y)
  return sky?0:r
}

export function archipelago(world,flat){
  const surf=[],parts=[]
  const detail=new Set(['region','district','rail','gate','florian','shadows','derelict','current','spout'])
  function shore(x,y,r){
    if(!r)return
    for(let j=0;j<16;j++)surf.push({x:x+r*sin(j*PI/8),y:y+r*.94*cos(j*PI/8),r:r*.61,extra:true})
  }
  for(const [name,sites] of [['Paradise',paradise],['New World',newSeas],['Totto Land',totto]]){
    const s=scenery(157+parts.length)
    sites.forEach((p,i)=>{
      if(detail.has(p.kind))return
      const {x,y}=landmarkPoint(p)
      const r=p.kind==='sweet'?treats(s,x,y,p.name,i):feature(s,{...p,x,y})
      shore(x,y,r)
    })
    parts.push(district(world,flat,s.geometry(),name))
  }
  return {surf,draw(view){for(const update of parts)update(view,view.extra)}}
}
