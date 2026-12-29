import {AnimationClip,Group,NumberKeyframeTrack} from 'three'
import {gestures,envelope} from '../gestures.js'
import {outfitGestures} from './outfit-gestures.js'

const radians=Math.PI/180
const axes=['x','y','z']

// Keep the attack's timeline and any existing channel on the same joint.
// Only the unpowered poses get extra movement through the shoulders and waist.
export function outfitIdle(root,name,look){
  const [first,second]=outfitGestures[name][look.id].split(' ')
  const a=gestures[first],b=gestures[second]
  const duration=a.seconds+b.seconds
  const clip=root.animations[0]??new AnimationClip('Idle',duration,[])
  const powerful=look.power!=='base'
  const baked=root.isMesh
  const find=key=>root.getObjectByName(key)
  const all=key=>root.getObjectsByProperty('name',key)
  const times=Array.from({length:121},(_,i)=>clip.duration*i/120)
  const channels=new Map(clip.tracks.map(track=>[track.name,track]))
  function blend(t,x,y,lag=0){
    const time=(t-lag)*duration
    return x*envelope(first,time/a.seconds)+y*envelope(second,(time-.85*a.seconds)/b.seconds)
  }
  function offset(node,property,axis,curve){
    const key=node.uuid+'.'+property+'['+axis+']'
    let track=channels.get(key)
    if(!track){
      track=new NumberKeyframeTrack(key,times,times.map(()=>node[property][axis]))
      channels.set(key,track)
      clip.tracks.push(track)
    }
    for(let i=1;i<track.times.length-1;i++)track.values[i]+=curve(track.times[i]/clip.duration)
  }
  function turn(node,from,to,strength,lag=0){
    if(!node)return
    axes.forEach((axis,i)=>{
      if(from[i]||to[i])offset(node,'rotation',axis,t=>radians*strength*blend(t,from[i],to[i],lag))
    })
  }
  const head=find('Portrait')??find('Reindeer')
  turn(head,a.neck,b.neck,powerful?.34:.81)
  if(baked){
    turn(root,a.torso,b.torso,.22)
    return clip
  }
  for(const cape of all('Cape clasp')){
    offset(cape,'rotation','x',t=>.002*Math.abs(blend(t,12+a.open,12+b.open,.042)))
    offset(cape,'rotation','z',t=>.004*blend(t,a.torso[1],b.torso[1],.035))
  }
  if(look.power==='goldenrifle'){
    // Open the guard to show the Skypiea wristband, then draw it back on impact.
    const guard=find('Right shoulder')
    guard.rotation.z+=.31
    offset(guard,'rotation','z',t=>-.28*Math.sin(Math.PI*t)**2)
  }
  if(powerful)return clip

  const waist=find('Waist')
  turn(waist??find('Stance'),a.torso,b.torso,waist?.55:.18,.017)
  const arms=['Child shoulder','Left shoulder','Right shoulder','Sword shoulder',
    'Raised arm','Iron arm','Battle arm','Karate arm'].flatMap(all)
  for(const arm of arms){
    const side=Math.sign(arm.position.x)
    const book=arm.getObjectByName('Charts')||arm.getObjectByName('Archaeology')
    const strength=book?.12:look.has('child')?.62:look.has('boxing')?.73:.32
    const lead=side<0||arms.length===1
    const pose=g=>[-(lead?g.lift:g.support),-side*g.torso[1],side*g.open]
    turn(arm,pose(a),pose(b),strength,lead?.01:.045)
  }
  // Lift the entire frame, keeping the character viewer's placement independent.
  if(a.travel||b.travel){
    const frame=new Group()
    frame.name='Outfit lift'
    frame.add(...root.children)
    root.add(frame)
    const height=look.has('child')?4:6
    offset(frame,'position','y',t=>height*.6*Math.abs(blend(t,a.travel,b.travel)))
    root.userData.motionMargin=Math.max(root.userData.motionMargin??1,1.12)
  }
  return clip
}
