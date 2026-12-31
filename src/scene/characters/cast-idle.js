import {AnimationClip,Box3,Group,NumberKeyframeTrack} from 'three'
import {choreography} from './choreography.js'
import {gestures,quick,envelope} from './gestures.js'

const radians=Math.PI/180
const axes=['x','y','z']
const compression={grow:.058,pulse:.033,crouch:-.061,stomp:-.032,fade:-.042,spring:-.06,bounce:-.025}

function waist(root){
  const upper=root.children.find(o=>o.name==='Upper body')
  const tailoring=root.getObjectByName('Tailoring')
  if(!upper&&!tailoring)return root.getObjectByName('Waist')??root
  const pivot=new Group()
  pivot.name='Waist'
  pivot.position.y=tailoring?.position.y??upper.position.y+(upper.userData.hip??3.8)
  const moving=upper?['Upper body','Transformation']:['Tailoring','Jacket and arms','Head','Transformation']
  for(const node of [...root.children]){
    if(!moving.includes(node.name))continue
    node.position.y-=pivot.position.y
    pivot.add(node)
  }
  root.add(pivot)
  return pivot
}

export function castIdle(root,name,form){
  const [first,second]=choreography[name][form].split(' ')
  const a=gestures[first],b=gestures[second]
  const duration=a.seconds+b.seconds
  const baked=root.isMesh
  const body=baked?root:waist(root)
  const tracks=[]
  const times=Array.from({length:81},(_,i)=>duration*i/80)
  function track(node,property,axis,sample){
    const base=node[property][axis]
    const values=times.map((t,i)=>base+(i===0||i===80?0:sample(t)))
    if(values.every(v=>v===base))return
    tracks.push(new NumberKeyframeTrack(node.uuid+'.'+property+'['+axis+']',times,values))
  }
  // Start the answer during recovery, leaving a short rest before the loop.
  function blend(t,x,y,delay=0){
    // Ease the phase lead in from zero so the first frame stays at rest.
    const local=t-delay*Math.min(1,t/.18)
    return x*envelope(first,local/a.seconds)+y*envelope(second,(local-a.seconds*.86)/b.seconds)
  }
  function turn(node,from,to,amount=1,delay=0){
    axes.forEach((axis,i)=>track(node,'rotation',axis,t=>radians*amount*blend(t,from[i],to[i],delay)))
  }
  const whole=body===root
  const torso=pose=>whole?[pose.torso[0]*.39,pose.torso[1]*.78,pose.torso[2]*.49]:pose.torso
  turn(body,torso(a),torso(b),baked?.62:1)
  // Shift over the supporting leg before a reach. Keep the legs and feet
  // outside the pivot, and counterbalance the shoulder during recovery.
  if(!whole&&body.name==='Waist'){
    const transfer=(pose,key)=>Math.max(-.065,Math.min(.065,
      -.004*pose.torso[2]+(quick.has(key)?.028:0)))
    track(body,'position','x',t=>blend(t,transfer(a,first),transfer(b,second),-.052))
    track(body,'position','y',t=>-.021*Math.abs(blend(t,a.lift/45,b.lift/45,.04)))
  }
  const heads=root.getObjectsByProperty('name','Head')
  if(!heads.length)heads.push(...root.getObjectsByProperty('name','Portrait'))
  heads.forEach((head,i)=>turn(head,a.neck,b.neck,.92,
    .035*(i%4)+(quick.has(first)?-.042:.052)))
  const newt=root.getObjectByName('Newt tail')
  if(newt)track(newt,'rotation','y',t=>-.14*blend(t,1,-1,.16))
  const tail=root.getObjectByName('Leopard tail')
  if(tail){
    track(tail,'rotation','y',t=>.39*Math.sin(4*Math.PI*t/duration))
    track(tail,'rotation','z',t=>.22*Math.sin(6*Math.PI*t/duration))
  }
  if(!baked){
    const arms=['Shoulder','Forelimb','Power arm','Left shoulder','Right shoulder']
      .flatMap(key=>root.getObjectsByProperty('name',key)).filter(o=>o.position.x!==0)
    const armed=arm=>arm.getObjectsByProperty('name','Equipment').some(item=>item.children.length)
    const rightLead=['Crocodile','Kuzan','Sakazuki','Eustass Kid','Portgas D. Ace','Koby'].includes(name)
    const lead=(rightLead?arms.at(-1):arms.find(armed))??arms[0]
    const hip=root.getObjectByName('Kicking hip')
    if(hip){
      const kick=t=>blend(t,first==='kick'?1:0,second==='kick'?1:0)
      track(hip,'rotation','x',t=>-1.23*kick(t))
      track(hip,'rotation','z',t=>.45*Math.max(0,kick(t)))
    }
    for(const arm of arms){
      const side=Math.sign(arm.position.x)
      const reach=pose=>arm===lead?pose.lift:pose.support
      const angles=(pose,key)=>[-reach(pose),side*(quick.has(key)?-13:2),side*pose.open]
      const weight=arm.getObjectByName('Murakumogiri')?.16:armed(arm)?.54:.79
      turn(arm,angles(a,first),angles(b,second),weight,arm===lead?0:.086)
    }
    root.getObjectsByProperty('name','Wing').forEach((wing,i)=>{
      track(wing,'rotation','z',t=>(i?1:-1)*.008*blend(t,a.open,b.open))
    })
    for(const key of ['Wings','Shoulder wings','Cloud mantle','Scrap arm','Prometheus']){
      for(const node of root.getObjectsByProperty('name',key)){
        if(node===root)continue
        track(node,'rotation','x',t=>-.004*blend(t,a.open,b.open,.09))
      }
    }
    for(const wing of root.getObjectsByProperty('name','Flight feathers')){
      const side=Math.sign(wing.position.x)
      track(wing,'rotation','z',t=>side*.104*Math.sin(4*Math.PI*t/duration))
      track(wing,'rotation','x',t=>.072*(1-Math.cos(4*Math.PI*t/duration)))
    }
    const lining=root.getObjectByName('Cape lining')
    if(lining){
      track(lining,'rotation','x',t=>.048*Math.abs(blend(t,1,.75,.14)))
      track(lining,'rotation','z',t=>-.002*blend(t,a.torso[1],b.torso[1],.12))
    }
    if(form==='chop'){
      const head=heads[0]
      track(head,'position','y',t=>.32*Math.sin(4*Math.PI*t/duration))
    }
    if(form==='copy'||form==='mirror'){
      turn(root.getObjectByName('Straw hat'),[8,0,0],[-6,0,4],1,.14)
    }
    // Vertical travel stays local so the viewer can center and scale the figure.
    const lift=name!=='Rob Lucci'&&(a.travel||b.travel)
    if(lift||compression[first]||compression[second]){
      const stage=new Group()
      stage.name='Footing'
      stage.add(...root.children)
      root.add(stage)
      track(stage,'scale','y',t=>blend(t,compression[first]??0,compression[second]??0))
      if(lift){
        const bounds=new Box3().setFromObject(root)
        const height=(bounds.max.y-bounds.min.y)/root.scale.y
        track(stage,'position','y',t=>height*(a.travel*Math.abs(envelope(first,t/a.seconds))+
          b.travel*Math.abs(envelope(second,(t-a.seconds*.86)/b.seconds))))
      }
    }
    root.userData.motionMargin=lift?1.17:1.09
  }
  return new AnimationClip('Idle',duration,tracks)
}
