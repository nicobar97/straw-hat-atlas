import {landmarksByView} from '../scene/landmark-view.js'
import {t} from '../i18n/index.js'

const major=new Set(['florian','current','shadows','rail','gate','spout','bridge'])
const important=new Set(['Corrida Colosseum','Flower Hill','Onigashima','Flower Capital','Cacao Island','Candy Island',
  'Nuts Island','Alubarna','Rainbase','Whale Tree','Castle Town','Sun World','Goa Kingdom'])
const tone={base:'#e6f4ff',sweet:'#ffd5d1',rail:'#ffe1a3',current:'#a6eafa',florian:'#c6c5ed',
  shadows:'#d6c6d6',wall:'#dfc2a8',gate:'#c3e6ee',spout:'#c2eeff',district:'#ffecc4',region:'#bfdae4'}

// Label the visible 3D models. Never cover navigation, the primary port
// names, or a more prominent landmark. At a distance leave the smaller
// settlements to search. At close range draw a fine leader to each district.
export function labelLandmarks(g,{w,h,cx,cy,r,k,globe,landmark,hover,options,project,title,clear,occupied,exclusions,hits}){
  if(options.safe||!options.extra||!options.names&&!landmark||k<.42&&!landmark)return
  const queue=[]
  for(const p of landmarksByView){
    const focus=p===landmark,hot=p.id===hover,region=p.kind==='region'
    const priority=focus?9:hot?8:major.has(p.kind)?4:important.has(p.name)?3:region?2:1
    if(!focus&&!hot){
      if(!options.names||region&&!options.regions)continue
      const threshold=priority===4?.42:priority===3?.85:p.kind==='district'||p.kind==='sweet'?1.85:.81
      if(k<threshold)continue
    }
    const at=globe?p.globe:p.chart
    const [x,y,d]=project(at.x,at.y,globe?at.lift:0)
    if(d<.313||x<3||x>w-3||y<3||y>h-3)continue
    if(globe&&Math.hypot(x-cx,y-cy)>r-8)continue
    const gap=Math.min(62,k*(p.kind==='district'?10:region?5:p.kind==='sweet'?9:14))
    queue.push({p,x,y,d,gap,priority})
  }
  queue.sort((a,b)=>b.priority-a.priority||b.d-a.d)
  for(const {p,x,y,d,gap,priority} of queue){
    const focused=priority>5
    const name=p.conjecture?'{'+t(p.name)+'}':t(p.name)
    const fs=focused?18:Math.min(16,Math.max(11,10+k*1.65))+(priority===4?1:0)
    g.font='600 '+fs+'px Newsreader,Georgia'
    const half=g.measureText(name).width*.5+4
    const dY=gap+fs*.88,dX=gap+half+4,offsets=[[0,dY],[0,-dY],[dX,0],[-dX,0]]
    if(p.kind==='district'||focused)offsets.push([dX,-dY],[dX,dY],[-dX,dY],[-dX,-dY],[0,dY*1.97],[0,-dY*1.97])
    const gapY=fs*.678
    for(const [dx,dy] of offsets){
      const a=x+dx,b=y+dy
      const box=[a-half,b-gapY,a+half,b+gapY]
      if(box[0]<5||box[1]<4||box[2]>w-5||box[3]>h-4||!clear(box,exclusions))continue
      if(globe&&Math.hypot(Math.abs(cx-a)+half,Math.abs(cy-b)+gapY)>r-3)continue
      if(!clear(box)&&!focused)continue
      const color=focused?'#ffde82':tone[p.kind]??'#ddf5eb'
      occupied.push(box)
      g.save()
      g.globalAlpha=focused?1:Math.min(.94,1.8*d)
      if(focused||p.kind==='district'||dy&&dx){
        g.strokeStyle='#112633aa'
        g.beginPath()
        g.moveTo(x,y)
        g.lineTo(a-Math.sign(dx)*half,b-Math.sign(dy)*gapY)
        g.lineWidth=2.2;g.stroke()
        g.strokeStyle=color;g.lineWidth=.85;g.stroke()
      }
      title(name,a,b,fs,color)
      g.restore()
      hits.push({x:a,y:b,w:half,h:gapY,id:p.id})
      if(p.kind!=='district'&&p.kind!=='region'){
        const reach=Math.min(19,Math.max(7,gap*.75))
        hits.push({x,y,w:reach,h:reach,id:p.id})
      }
      break
    }
  }
}
