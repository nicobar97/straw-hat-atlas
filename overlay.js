import {places,journey} from './places.js'
import {wrap,H} from './world.js'
const art={},tau=Math.PI*2
export const loaded=Promise.all([...new Set(places.map(p=>p.art).filter(Boolean).concat('a8'))].map(async id=>{
  const pic=new Image();pic.src='/'+id+'.webp';await pic.decode();art[id]=pic
}))
export function overlay(g,{w,h,cx,cy,globe,x,y,r,scale,selected,options,hover}){
 const hits=[],labels=[],occupied=[],pi=Math.PI, lat=y*pi/H,sl=Math.sin(lat),cl=Math.cos(lat)
 const k=globe?r/545:scale,small=globe&&k<.435
 const project=(u,v)=>{
   if(!globe)return [cx+wrap(u-x)*scale,cy+(v-y)*scale,1]
   const a=(u-x)*pi/1800,b=v*pi/H,ca=Math.cos(a)*Math.cos(b),sb=Math.sin(b)
   const i=Math.sin(a)*Math.cos(b),j=sb*cl-ca*sl,cos=Math.cos(.21),sin=Math.sin(.21)
   return [cx+r*(cos*i-sin*j),cy+r*(sin*i+cos*j),ca*cl+sb*sl]
 }
 const clear=box=>!occupied.some(b=>box[0]<b[2]&&b[0]<box[2]&&box[1]<b[3]&&b[1]<box[3])
 function title(text,X,Y,size,color='#fffae9',track=0,weight=600){
   g.save();g.textAlign='center';g.textBaseline='middle'
   g.font=weight+' '+size+'px Newsreader,Georgia';g.letterSpacing=track+'px'
   g.lineJoin='round';g.lineWidth=Math.max(2.8,size*.19)
   g.strokeStyle='#04142fcc';g.shadowColor='#001932';g.shadowBlur=4;g.shadowOffsetY=1.5
   g.strokeText(text,X,Y);g.fillStyle=color;g.fillText(text,X,Y);g.restore()
 }
 g.save()
 if(globe){
   g.beginPath();g.arc(cx,cy,r+1,0,tau);g.clip()
 }
 if(options.regions){
   const lines=[['NORTH BLUE',-361,-353],['EAST BLUE',globe?260:901,globe?-643:-545],['WEST BLUE',-266,340],['SOUTH BLUE',globe?365:680,348],['NORTH BLUE',-1200,-463],['WEST BLUE',-1280,479],['EAST BLUE',1250,-600],['SOUTH BLUE',1380,495]]
   const regionsDrawn=new Set()
   if(!small)for(const [txt,u,v] of lines.sort((a,b)=>Math.abs(wrap(a[1]-x))-Math.abs(wrap(b[1]-x)))){
     if(regionsDrawn.has(txt))continue
     const [a,b,d]=project(u,v);if(d<.29)continue
     const f=Math.min(34,Math.max(13,k*(globe?24:29)))
     if(a<f*3.1||a>w-f*3.1||b<f||b>h-f)continue
     if(globe&&Math.hypot(Math.abs(a-cx)+f*3.1,Math.abs(b-cy)+f*.42)>r)continue
     regionsDrawn.add(txt);g.globalAlpha=Math.min(.94,d*2.15)
     title(txt,a,b,f,'#efe5c9',f*.15)
   }
   for(const u of [-1150,-370,435,1220])for(const v of [-277,277]){
     const [a,b,d]=project(u,v)
     if(d<.44||small||k<.8||v>0&&u===1220)continue
     const [a1,b1]=project(u+4,v)
     g.save();g.translate(a,b);g.rotate(Math.atan2(b1-b,a1-a));g.globalAlpha=.9
     title('CALM BELT',0,0,Math.min(18,Math.max(10,k*14)),'#d7f8ff',2);g.restore()
   }
   g.globalAlpha=.95
   for(const u of [0,-1800]){
     const [a,b,d]=project(u,globe?421:168)
     if(d>.32&&!small&&(!globe||Math.hypot(a-cx,b-cy)<r-26)){g.save();g.translate(a,b);const [a1,b1]=project(u,436);g.rotate(Math.atan2(b1-b,a1-a));title('RED LINE',0,0,Math.min(21,Math.max(12,18*k)),'#ffe1b7',2);g.restore()}
   }
   for(const u of [-500,452,1225,-1340]){
     const [a,b,d]=project(u,4)
     if(a>62&&a<w-62&&d>.47&&k>.46&&(!globe||Math.hypot(Math.abs(a-cx)+45,Math.abs(b-cy)+10)<r)){g.globalAlpha=.87;title(u>0?'GRAND LINE':'NEW WORLD',a,b,Math.min(23,Math.max(12,k*16)),'#ffeac4',2)}
   }
   g.globalAlpha=1
 }
 if(options.route){
   const path=new Path2D()
   for(let i=1;i<journey.length;i++){
     const a=journey[i-1],b=journey[i],dx=wrap(b.x-a.x),dy=b.y-a.y
     const bend=Math.min(66,Math.hypot(dx,dy)*.17)*((i>3?i-1:i)%2?1:-1)
     let pen=false
     for(let j=0;j<=42;j++){
       const t=j/42,amt=Math.sin(t*pi)*bend
       const [px,py,d]=project(a.x+dx*t+amt*Math.sign(dy),a.y+dy*t-amt*Math.sign(dx))
       if(d<.03||Math.abs(px-cx)>w/2+12){pen=false;continue}
       if(pen)path.lineTo(px,py);else path.moveTo(px,py)
       pen=true
     }
   }
   g.lineCap='round'
   g.setLineDash(k<.8?[4,5]:[6,7])
   g.lineWidth=k<.8?3.7:5;g.strokeStyle='#653527c4';g.stroke(path)
   g.lineWidth=k<.8?2.1:3;g.strokeStyle='#ffd477';g.stroke(path);g.setLineDash([])
 }
 g.restore()
 const seen=new Set()
 const nodes=places.map(p=>{
   const [a,b,d]=project(p.x,p.y)
   const active=p.id===selected,hot=p.id===hover
   const featured=[0,5,7,8,12,13,17,21,27,29,31,32,33,34].includes(p.id)
   const size=Math.min(192,(p.extra?82:globe&&p.id<8&&k<.8?87:featured?121:97)*k**.84)*(active?1.18:hot?1.1:1)*(.59+.41*d)
   return {p,a,b,d,active,hot,size,rank:active?10:hot?9:featured?3:p.extra?0:1}
 }).filter(t=>t.d>.075&&t.a>-180&&t.b>-180&&t.a<w+180&&t.b<h+180&&(!t.p.extra||t.active||options.extra&&(k>.8||t.p.art&&t.d>.45)))
 .sort((a,b)=>b.rank-a.rank||b.d-a.d)
 for(const node of nodes){
   const {p,a,b,d,active,hot,size}=node,key=p.x+','+p.y
   if(seen.has(key))continue
   seen.add(key)
   const s=p.art?size:0
   if(p.extra&&!active&&!hot&&p.art&&k<.91&&p.id>39)continue
   const box=[a-s*.38,b-s*.56,a+s*.38,b+s*.17]
   if(!clear(box)&&!active&&!hot&&p.art&&globe)node.size=0
   else if(p.art)occupied.push(box)
   labels.push(node)
 }
 for(const node of [...labels].reverse()){
   const {p,a,b,d,active,hot}=node,s=p.art?node.size:0
   const radius=active?8:hot?6:s?3.5:4.5
   g.save()
   g.globalAlpha=Math.min(1,d*3)
   if(s>0&&art[p.art]){
     g.shadowBlur=s*.1;g.shadowColor='#002544c0';g.shadowOffsetY=s*.05
     g.drawImage(art[p.art],a-s/2,b-s*.76,s,s)
     g.shadowBlur=0;g.shadowOffsetY=0
   }
   if(active||hot){
     g.beginPath();g.arc(a,b,radius+6,0,tau);g.fillStyle='#ffb33a46';g.fill();g.strokeStyle='#ffe397';g.lineWidth=1.5;g.stroke()
   }
   if(!p.extra||!s||active||hot){
     g.beginPath();g.arc(a,b,radius,0,tau)
     g.strokeStyle='#402618';g.lineWidth=2;g.stroke();g.fillStyle=active?'#ff6439':p.extra?'#c5f8ff':'#ffce67';g.fill()
     if(active){g.strokeStyle='#ffe9ae';g.stroke()}
   }
   g.restore()
   hits.push({x:a,y:b-s*.26,w:Math.max(s*.46,12),h:Math.max(s*.46,12),id:p.id})
 }
 for(const {p,a,b,d,size,rank,active,hot} of labels){
   if(!hot&&(!options.names||!active&&(d<.24||rank<2&&k<(globe?.74:.50)||p.extra&&k<.7||small)))continue
   const fs=Math.min(25,Math.max(14,k*19))+(active?2:0)
   const yy=b+(p.art?size*.15:5)+fs*.85
   g.font='600 '+fs+'px Newsreader,Georgia'
   const len=g.measureText(p.name).width
   const box=[a-len/2-3,yy-fs*.55,a+len/2+3,yy+fs*.55]
   if(p.id!==8&&!active&&!hot&&(!clear(box)||globe&&Math.hypot(Math.abs(a-cx)+len/2,Math.abs(yy-cy)+fs*.45)>r+17))continue
   occupied.push(box)
   title(p.name,a,yy,fs,active?'#ffda80':'#fff9e6')
   hits.push({x:a,y:yy,w:len/2,h:fs*.7,id:p.id})
 }
 return hits.reverse()
}
