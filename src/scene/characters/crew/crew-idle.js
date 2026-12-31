import {AnimationClip,Group,NumberKeyframeTrack} from 'three'

const wave=t=>Math.sin(2*Math.PI*t)
const lift=t=>.5-.5*Math.cos(2*Math.PI*t)
const beat=(t,start,length)=>t<start||t>start+length?0:lift((t-start)/length)

// Rotate the torso about the belt. Free-standing sculpts get a separate
// motion group so normalization and placement remain under viewer control.
function pivot(root){
  if(root.isMesh)return root
  const body=root.children.find(o=>o.name==='Upper body')
  const joint=new Group()
  if(body){
    joint.name='Waist'
    joint.position.y=body.position.y+body.userData.hip
    body.position.y-=joint.position.y
    joint.add(body)
  }else{
    joint.name='Stance'
    joint.add(...root.children)
  }
  root.add(joint)
  return joint
}

export function crewIdle(root,name,form){
  const body=pivot(root),baked=root.isMesh
  const find=key=>root.getObjectByName(key)
  const all=key=>root.getObjectsByProperty('name',key)
  const head=find('Portrait')??find('Reindeer')??find('Head')
  const tracks=[]
  let duration
  function animate(node,property,axis,curve){
    if(!node)return
    const base=node[property][axis]
    const values=Array.from({length:121},(_,i)=>base+curve(i===120?0:i/120))
    const times=values.map((_,i)=>duration*i/120)
    tracks.push(new NumberKeyframeTrack(node.uuid+'.'+property+'['+axis+']',times,values))
  }
  const turn=(node,axis,curve)=>animate(node,'rotation',axis,curve)
  const lean=(axis,curve)=>turn(body,axis,t=>curve(t)*(baked?.38:1))
  const breathe=curve=>animate(body,'scale','y',t=>body.scale.y*curve(t))
  switch(name){
    case 'Roronoa Zoro': {
      const asura=form==='asura'
      duration=asura?3.2:4.6
      const draw=t=>beat(t,.12,.48),cut=t=>beat(t,.55,.21)
      lean('y',t=>.17*draw(t)-.23*cut(t))
      turn(head,'y',t=>-.21*draw(t)+.09*cut(t))
      turn(find('Sword shoulder'),'x',t=>.22*draw(t)+.58*cut(t))
      turn(find('Sword shoulder'),'z',t=>.26*draw(t)-.12*cut(t))
      for(const torso of all('Asura torso')){
        const side=Math.sign(torso.position.x)
        turn(torso,'y',t=>side*.19*draw(t)-.16*cut(t))
      }
      break
    }
    case 'Nami': {
      duration=5.2
      const check=t=>beat(t,.28,.42)
      lean('z',t=>.035*wave(t)-.052*check(t))
      turn(head,'y',t=>.24*wave(t)+.47*check(t))
      turn(head,'x',t=>.18*check(t))
      turn(find('Raised arm'),'x',t=>.72*check(t))
      turn(find('Raised arm'),'z',t=>-.16*check(t))
      break
    }
    case 'Usopp': {
      duration=3.8
      const startle=t=>beat(t,.34,.19)+.42*beat(t,.55,.17)
      lean('x',t=>.093*lift(t)-.21*startle(t))
      turn(head,'y',t=>.32*wave(t))
      turn(head,'z',t=>-.16*startle(t))
      turn(find('Raised arm'),'z',t=>.35*startle(t))
      break
    }
    case 'Sanji': {
      const hot=form==='ifrit',kick=find('Kick')
      duration=hot?2.4:kick?3.1:form==='raid'?3.6:4.8
      const snap=t=>beat(t,.32,.23)+(hot?.63*beat(t,.59,.19):0)
      lean('y',t=>kick?.24*snap(t):.085*wave(t))
      turn(kick,'z',t=>-.46*beat(t,.05,.32)+.41*snap(t))
      turn(kick,'y',t=>-.36*snap(t))
      turn(head,'x',t=>kick?-.12*snap(t):.16*beat(t,.26,.39))
      turn(head,'z',t=>.067*wave(t))
      turn(find('Transformation'),'x',t=>.055*lift(2*t))
      break
    }
    case 'Tony Tony Chopper': {
      const [period,height,nod,squash]=({
        jump:[2.2,.89,.23,.09],kungfu:[1.8,.18,.21,.05],baby:[3,.1,.26,.044],
        heavy:[4,0,.14,.026],monster:[5.6,0,-.23,.032],arm:[2.6,0,.24,.046],
        guard:[3.2,0,.12,.064],walk:[3.6,0,.31,.014],horn:[2.8,0,.47,.034]
      })[form]??[2.7,.19,.16,.038]
      duration=period
      const hop=t=>beat(t,.2,.36)+.53*beat(t,.6,.26)
      if(height)animate(body,'position','y',t=>height*(baked?.08:1)*hop(t))
      if(form==='jump'){
        // Separate the load, landing and smaller rebound from the airborne arcs.
        breathe(t=>-squash*(beat(t,.07,.17)+beat(t,.495,.12)+.54*beat(t,.809,.12)))
      }else breathe(t=>-squash*(height?beat(t,.06,.22)+beat(t,.48,.2):lift(t)))
      turn(head,'x',t=>nod*(height?hop(t):lift(t)))
      turn(head,'z',t=>(form==='guard'?.19:.071)*wave(t))
      break
    }
    case 'Nico Robin': {
      duration=form==='demonio'?3.6:5.8
      lean('y',t=>.094*wave(t))
      turn(head,'z',t=>.105*lift(t))
      turn(find('Raised arm'),'z',t=>.31*lift(t))
      all('Fleur arm').forEach((arm,i)=>{
        const side=Math.sign(arm.position.x),delay=(i%5)*.057+(side>0?.041:0)
        turn(arm,'z',t=>side*(form==='demonio'?-.24:.18)*beat(t,delay,.72))
        turn(arm,'y',t=>-side*.16*beat(t,delay,.72))
      })
      break
    }
    case 'Franky': {
      const general=form==='general'
      duration=general?4:3.2
      const flex=t=>beat(t,.12,.56)+.37*beat(t,.7,.21)
      if(baked)lean('x',t=>-.13*flex(t))
      breathe(t=>.023*flex(t))
      turn(head,'x',t=>-.16*flex(t))
      for(const arm of [...all('Battle arm'),...all('Gauntlet'),...all('Iron arm')]){
        const side=Math.sign(arm.position.x)
        turn(arm,'x',t=>(general?-.78:side<0?.39:-.91)*flex(t))
        turn(arm,'z',t=>side*.26*flex(t))
      }
      break
    }
    case 'Brook':
      if(form==='soul'){
        duration=4.4
        animate(body,'position','y',t=>.38*lift(t))
        lean('z',t=>.091*wave(t))
        turn(head,'y',t=>.28*wave(t))
      }else{
        duration=2.8
        lean('z',t=>.063*wave(t))
        turn(head,'x',t=>.15*lift(4*t))
        turn(head,'z',t=>-.074*wave(2*t))
        if(find('Shark guitar'))turn(find('Picking arm'),'z',t=>.135*wave(4*t))
      }
      break
    case 'Jinbe':
      duration=6
      if(baked)lean('x',t=>.12*beat(t,.46,.39))
      breathe(t=>.018*lift(t))
      turn(head,'x',t=>.17*beat(t,.46,.39))
      for(const arm of all('Karate arm')){
        const side=Math.sign(arm.position.x)
        turn(arm,'x',t=>-(side>0?.56:.33)*lift(t))
        turn(arm,'z',t=>side*(.14*lift(t)-.28*beat(t,.43,.38)))
      }
      break
  }
  return new AnimationClip('Idle',duration,tracks)
}
