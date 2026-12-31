import {legs,railway} from '../data/course.js'
import {belt,chartPoint,reverseMountain} from '../data/chart.js'
import {places,journey} from '../data/places.js'
import {wrap,H} from '../scene/world.js'
import {locale,placeName,t} from '../i18n/index.js'
import {labelLandmarks} from './landmarks.js'
const seaLabel=name=>t(name).toLocaleUpperCase(locale)
const tau=Math.PI*2
export function overlay(g,{w,h,cx,cy,globe,x,y,r,scale,selected,current,options,hover,landmark,webgl,riverLift,hiddenStop,exclusions}){
 const hits=[],labels=[],occupied=[],pi=Math.PI, lat=y*pi/H,sl=Math.sin(lat),cl=Math.cos(lat)
 const k=globe?r/545:scale,small=globe&&k<.37,compact=!globe&&k<.23
 const project=(u,v,lift=0)=>{
   if(!globe)return [cx+wrap(u-x)*scale,cy+(v-y)*scale,1]
   const a=(u-x)*pi/1800,b=v*pi/H,ca=Math.cos(a)*Math.cos(b),sb=Math.sin(b)
   const i=Math.sin(a)*Math.cos(b),j=sb*cl-ca*sl,cos=Math.cos(.21),sin=Math.sin(.21)
   return [cx+r*(1+lift)*(cos*i-sin*j),cy+r*(1+lift)*(sin*i+cos*j),ca*cl+sb*sl]
 }
 const clear=(box,areas=occupied)=>!areas.some(b=>box[0]<b[2]&&b[0]<box[2]&&box[1]<b[3]&&b[1]<box[3])
 function title(text,X,Y,size,color='#fffae9',track=0,weight=600){
   g.save();g.textAlign='center';g.textBaseline='middle'
   g.font=weight+' '+size+'px Newsreader,Georgia';g.letterSpacing=track+'px'
   const width=g.measureText(text).width/2
   const matrix=g.getTransform(),ratio=Math.hypot(matrix.a,matrix.b)
   const {x:tx,y:ty}=matrix.transformPoint({x:X,y:Y})
   const dx=(Math.abs(matrix.a)*width+Math.abs(matrix.c)*size*.6)/ratio
   const dy=(Math.abs(matrix.b)*width+Math.abs(matrix.d)*size*.6)/ratio
   const bounds=[tx/ratio-dx,ty/ratio-dy,tx/ratio+dx,ty/ratio+dy]
   if(!clear(bounds,exclusions)){g.restore();return}
   occupied.push(bounds)
   g.lineJoin='round';g.lineWidth=Math.max(2.8,size*.19)
   g.strokeStyle='#04142fcc';g.shadowColor='#001932';g.shadowBlur=4;g.shadowOffsetY=1.5
   g.strokeText(text,X,Y);g.fillStyle=color;g.fillText(text,X,Y);g.restore()
 }
 g.save()
 if(globe){
   g.beginPath();g.arc(cx,cy,r+1,0,tau);g.clip()
 }
 if(options.regions){
   const lines=globe?[['North Blue',-361,-353],['East Blue',260,-643],['West Blue',-266,376],['South Blue',365,348],['North Blue',-1200,-463],['West Blue',-1280,479],['East Blue',1250,-600],['South Blue',1380,495]]:[['North Blue',-900,-650],['East Blue',compact?806:900,compact?-761:-650],['West Blue',-900,650],['South Blue',900,650]]
   const regionsDrawn=new Set()
   if(!small)for(const [txt,u,v] of lines.sort((a,b)=>Math.abs(wrap(a[1]-x))-Math.abs(wrap(b[1]-x)))){
     if(regionsDrawn.has(txt))continue
     const [a,b,d]=project(u,v);if(d<.29)continue
     const f=compact?10:Math.min(34,Math.max(globe?13:16,k*(globe?24:34)))
     if(a<f*3.1||a>w-f*3.1||b<f||b>h-f)continue
     if(globe&&Math.hypot(Math.abs(a-cx)+f*3.1,Math.abs(b-cy)+f*.42)>r)continue
     regionsDrawn.add(txt);g.globalAlpha=Math.min(.94,d*2.15)
     title(seaLabel(txt),a,b,f,'#efe5c9',f*.15)
   }
   if(!compact)for(const u of globe?[-1150,-370,435,1220]:[-900,900])for(const v of [-belt,belt]){
     const [a,b,d]=project(u,v)
     if(d<.44||small||globe&&k<.8||v>0&&u===1220)continue
     const [a1,b1]=project(u+4,v)
     g.save();g.translate(a,b);g.rotate(Math.atan2(b1-b,a1-a));g.globalAlpha=.9
     title(seaLabel('Calm Belt'),0,0,Math.min(18,Math.max(10,k*14)),'#d7f8ff',2);g.restore()
   }
   g.globalAlpha=.95
   for(const u of [0,-1800]){
     const [a,b,d]=project(u,globe?421:-442)
     if(!compact&&a>12&&a<w-12&&d>.32&&!small&&(!globe||Math.hypot(a-cx,b-cy)<r-26)){g.save();g.translate(a,b);const [a1,b1]=project(u,globe?436:-427);g.rotate(Math.atan2(b1-b,a1-a));title(seaLabel('Red Line'),0,0,Math.min(21,Math.max(12,18*k)),'#ffe1b7',2);g.restore()}
   }
   if(!compact)for(const u of globe?[-500,425,1225,-1340]:[-1500,270]){
     const [a,b,d]=project(u,globe?-128:-119)
     if(a>62&&a<w-62&&d>.47&&(!globe||k>.46)&&(!globe||Math.hypot(Math.abs(a-cx)+45,Math.abs(b-cy)+10)<r)){g.globalAlpha=.87;title(seaLabel(u>0?(globe?'Grand Line':'Paradise'):'New World'),a,b,Math.min(23,Math.max(12,k*16)),'#ffeac4',2)}
   }
   g.globalAlpha=1
 }
 if(!webgl){
   const trace=path=>{
     g.beginPath()
     for(let i=0;i<=60;i++){
       const p=path.at(i/60),[a,b]=project(p.x,p.y)
       g.lineTo(a,b)
     }
   }
   for(const path of railway){
     trace(path)
     g.lineWidth=4;g.strokeStyle='#342d38';g.stroke()
     g.setLineDash([2,3]);g.lineWidth=2;g.strokeStyle='#ead8a8';g.stroke();g.setLineDash([])
   }
   const [px,py]=project(journey[8].x,journey[8].y)
   const {north,inlet,west,south,outlet}=reverseMountain
   for(const end of [north,inlet,west,south,outlet]){
     const p=chartPoint(...end),[a,b]=project(p.x,p.y)
     g.beginPath();g.moveTo(px,py);g.lineTo(a,b)
     g.lineWidth=14*k;g.strokeStyle='#58bde5';g.stroke()
   }
 }
 if(options.route){
   const paths=Array.from({length:4},()=>new Path2D())
   let arrow
   for(let i=1;i<journey.length;i++){
     if(hiddenStop(journey[i]))break
     const {at,length}=legs[i]
     const next=i===current+1
     const path=paths[next?3:i===22?1:i>=26?2:0]
     const steps=Math.max(16,Math.ceil(length/4))
     let prev
     for(let j=0;j<=steps;j++){
       const t=j/steps
       const point=at(t)
       const lift=globe&&riverLift&&(i===8||i===9)?riverLift(point.x,i===8):0
       const [px,py,d]=project(point.x,point.y,lift)
       if(webgl&&Math.min(t,1-t)*length<Math.min(18,length*.14))continue
       if(d<.03||Math.abs(px-cx)>w/2+12){prev=null;continue}
       if(prev&&Math.abs(prev[0]-px)>w/2)prev=null
       if(prev&&next&&j===Math.round(steps*.55))arrow=[px,py,Math.atan2(py-prev[1],px-prev[0])]
       if(prev)path.lineTo(px,py);else path.moveTo(px,py)
       prev=[px,py]
     }
   }
   g.lineCap='round'
   paths.forEach((path,i)=>{
     g.setLineDash(i===1||i===3?[]:[.1,Math.min(12,Math.max(5,12*k))])
     g.lineWidth=i===3?5:4.2;g.strokeStyle='#071c35cc';g.stroke(path)
     g.lineWidth=i===3?3:2.6;g.strokeStyle=['#ff4035','#567aff','#ffeb33','#ffce64'][i];g.stroke(path)
   })
   g.setLineDash([])
   if(arrow){
     const [a,b,angle]=arrow
     g.save();g.translate(a,b);g.rotate(angle);g.beginPath()
     g.moveTo(-6,-6);g.lineTo(6,0);g.lineTo(-6,6);g.closePath()
     g.fillStyle='#ffce64';g.strokeStyle='#442813';g.lineWidth=1;g.stroke();g.fill();g.restore()
   }
 }
 g.restore()
 const seen=new Set()
 const nodes=places.filter(p=>!hiddenStop(p)).map(p=>{
   const [a,b,d]=project(p.x,p.y,globe&&riverLift&&p.id===8?riverLift(p.x,true):0)
   const active=p.id===selected,hot=p.id===hover
   const featured=[0,5,7,8,12,13,17,21,27,29,31,32,33,34].includes(p.id)
   const size=Math.min(192,(p.extra?82:globe&&p.id<8&&k<.8?87:featured?121:97)*k**.84)*(active?1.18:hot?1.1:1)*(.59+.41*d)
   return {p,a,b,d,active,hot,size:webgl?size:30,rank:active?10:hot?9:!p.extra&&Math.abs(p.id-current)===1?8:featured?3:p.extra?0:1}
 }).filter(t=>t.d>.075&&t.a>-180&&t.b>-180&&t.a<w+180&&t.b<h+180&&(!t.p.extra||t.active||options.extra&&(k>.8||t.d>.35)))
 .sort((a,b)=>b.rank-a.rank||b.d-a.d)
 for(const node of nodes){
   const {p,a,b,d,active,hot,size}=node,key=p.x+','+p.y
   if(seen.has(key))continue
   seen.add(key)
   const s=size
   const box=[a-s*.38,b-s*.56,a+s*.38,b+s*.26]
   occupied.push(box)
   labels.push(node)
 }
 for(const node of [...labels].reverse()){
   const {p,a,b,d,active,hot}=node,s=node.size
   const radius=active?5:hot?4:3
   g.save()
   g.globalAlpha=Math.min(1,d*3)
   if(active||hot){
     g.beginPath();g.arc(a,b,radius+6,0,tau);g.fillStyle='#ffb33a46';g.fill();g.strokeStyle='#ffe397';g.lineWidth=1.5;g.stroke()
   }
   if(active||hot||!p.extra&&k<.21||!webgl){
     g.beginPath();g.arc(a,b,radius,0,tau)
     g.strokeStyle='#402618';g.lineWidth=2;g.stroke();g.fillStyle=active?'#ff6439':p.extra?'#c5f8ff':'#ffce67';g.fill()
     if(active){g.strokeStyle='#ffe9ae';g.stroke()}
   }
   if(active&&!p.extra&&options.route){
     g.beginPath();g.arc(a,b,11,0,tau);g.fillStyle='#ffcf79';g.fill()
     g.strokeStyle='#142c38';g.lineWidth=1.5;g.stroke()
     g.fillStyle='#142c38';g.font='bold 11px sans-serif';g.textAlign='center';g.textBaseline='middle'
     g.fillText(String(p.id+1).padStart(2,'0'),a,b+.5)
   }
   g.restore()
   hits.push({x:a,y:b-s*.06,w:Math.max(s*.46,12),h:Math.max(s*.46,12),id:p.id,pinY:active?b:undefined})
 }
 for(const {p,a,b,d,size,rank,active,hot} of labels){
   if(!hot&&(compact||!options.names||!active&&(d<.24||rank<2&&k<(globe?.74:.50)||p.extra&&k<.7||small&&rank<8)))continue
   const fs=Math.min(25,Math.max(k<.435?13:14,k*19))+(active?2:0)
   const yy=b+(size*.39)+fs*.85
   g.font='600 '+fs+'px Newsreader,Georgia'
   const name=placeName(p),len=g.measureText(name).width
   const labelX=globe?a:Math.max(len/2+6,Math.min(w-len/2-6,a))
   if(Math.abs(labelX-a)>len*.38)continue
   const box=[labelX-len/2-3,yy-fs*.55,labelX+len/2+3,yy+fs*.55]
   if(!clear(box,exclusions)||box[0]<0||box[2]>w)continue
   if(p.id!==8&&!active&&!hot&&(!clear(box)||globe&&Math.hypot(Math.abs(a-cx)+len/2,Math.abs(yy-cy)+fs*.45)>r+17))continue
   occupied.push(box)
   title(name,labelX,yy,fs,active?'#ffda80':'#fff9e6')
   hits.push({x:labelX,y:yy,w:len/2,h:fs*.7,id:p.id})
 }
 labelLandmarks(g,{w,h,cx,cy,r,k,globe,landmark,hover,options,project,title,clear,occupied,exclusions,hits})
 return hits.reverse()
}
