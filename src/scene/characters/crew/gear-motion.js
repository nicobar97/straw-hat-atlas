import {bounce,runningPose} from './runner.js'
import {AnimationClip,Group,NumberKeyframeTrack,Vector3} from 'three'

const wave=t=>Math.sin(t*Math.PI*2)
const lift=t=>(1-Math.cos(t*Math.PI*2))*.5
const beat=(t,start,length)=>lift(Math.min(1,Math.max(0,(t-start)/length)))
// Ease into the anticipation, accelerate into contact, then settle.
function draw(t,release=.48,hit=.61){
  if(t<release)return lift(.5*t/release)
  if(t<hit)return 1-lift(.5*(t-release)/(hit-release))
  return -.073*beat(t,hit,.17)
}

function pivot(root,child,at){
  const node=new Group()
  node.name='Waist'
  node.position.copy(at)
  child.position.sub(at)
  root.add(node)
  node.add(child)
  return node
}

// All channels are relative to the authored pose. The viewer samples them
// by absolute time, including when a thumbnail is recycled or playback seeks.
export function gearMotion(root,key){
  // Reserve space for the parts of the arc outside the resting silhouette.
  root.userData.motionMargin=({star:1.55,rope:1.29,cymbal:1.18,whip:1.16,
    grizzly:1.09,blackmamba:1.07,kongorgan:1.07,hawkgatling:1.04,jetshell:1.04,
    aged:1.08,bajrang:1.055})[key]??1
  const one=name=>root.getObjectByName(name)
  const all=name=>root.getObjectsByProperty('name',name)
  const head=one('Portrait'),upper=one('Upper body'),legs=one('Lower body')
  const waist=legs?pivot(root,upper,new Vector3(0,3.89,0).applyQuaternion(upper.quaternion).add(upper.position)):upper??one('Feral Nika')
  const left=all('Left shoulder'),right=all('Right shoulder')
  const arms=[...left,...right],kicks=all('Kick')
  const tracks=[]
  const times=Array.from({length:121},(_,i)=>i/120)
  function channel(node,property,axis,curve){
    const base=node[property][axis]
    const values=times.map(t=>base+(property==='scale'?base:1)*curve(t))
    tracks.push(new NumberKeyframeTrack(node.uuid+'.'+property+'['+axis+']',times,values))
  }
  const turn=(n,a,f)=>channel(n,'rotation',a,f)
  const shift=(n,a,f)=>channel(n,'position',a,f)
  const stretch=(n,a,f)=>channel(n,'scale',a,f)
  function hop(f){
    for(const node of [waist,legs??one('Fourth Gear legs')])if(node)shift(node,'y',f)
  }
  function strike(power,twist,release,hit){
    const pull=t=>draw(t,release,hit)
    turn(waist,'y',t=>twist*pull(t))
    turn(head,'y',t=>-.72*twist*pull(t))
    turn(right[0],'x',t=>-.35*pull(t))
    stretch(left[0],'z',t=>-power*pull(t))
    turn(left[0],'y',t=>-.24*pull(t))
    turn(waist,'x',t=>-.13*pull(t)+.083*beat(t,hit,.21))
  }
  function volley(cycles,depth,swing,pitch=.19){
    arms.forEach((arm,i)=>{
      const phase=(i%3)*.333+(i>=3?.5:0)
      const jab=t=>lift(cycles*t+phase)*Math.min(1,12*t,12*(1-t))
      stretch(arm,'z',t=>-depth*jab(t))
      turn(arm,'y',t=>(i<3?-1:1)*swing*jab(t))
      turn(arm,'x',t=>(i%3-1)*pitch*jab(t))
    })
    turn(waist,'y',t=>.115*wave(cycles*t))
    turn(head,'y',t=>-.09*wave(cycles*t))
  }
  function swell(amount,compression){
    const body=one('Inflated torso')
    for(const a of ['x','z'])stretch(body,a,t=>-amount*lift(t))
    stretch(body,'y',t=>compression*lift(t))
    shift(head,'y',t=>compression*lift(t))
    arms.forEach((arm,i)=>turn(arm,'z',t=>(i?1:-1)*amount*lift(t)))
  }
  let duration
  switch(key){
    case 'small':
      duration=3.1
      turn(head,'z',t=>.097*wave(t))
      turn(head,'x',t=>.115*lift(2*t))
      turn(one('Straw hat'),'x',t=>-.09*beat(t,.44,.33))
      all('Hand').forEach((hand,i)=>turn(hand,'x',t=>(i?1:-1)*.29*wave(t)))
      break
    case 'redhawk':
      duration=2.14
      strike(.59,.57,.45,.56)
      turn(left[0],'x',t=>-.37*draw(t,.45,.56))
      break
    case 'jetpistol':
      duration=1.09
      strike(.78,.28,.31,.39)
      break
    case 'jetgatling':duration=1.62;volley(5,.72,.24);break
    case 'hawkgatling':duration=1.91;volley(4,.59,.36);break
    case 'elephantgatling':duration=2.68;volley(3,.51,.22);break
    case 'kongorgan':duration=2.33;volley(3,.44,.31);break
    case 'blackmamba':duration=1.87;volley(4,.37,.11,.08);break
    case 'dawngatling':
      duration=2.24
      volley(5,.63,.39)
      hop(t=>.24*lift(3*t))
      break
    case 'jetbazooka':
    case 'grizzly': {
      const heavy=key==='grizzly'
      duration=heavy?2.91:1.55
      const pull=t=>draw(t,heavy?.54:.38,heavy?.69:.47)
      arms.forEach((arm,i)=>{
        stretch(arm,'z',t=>-(heavy?.48:.73)*pull(t))
        turn(arm,'y',t=>(i?1:-1)*(heavy?.38:.63)*pull(t))
      })
      turn(waist,'x',t=>-.24*pull(t))
      turn(head,'x',t=>.17*pull(t))
      break
    }
    case 'redroc':
      duration=2.78
      strike(.36,.44,.53,.68)
      turn(left[0],'x',t=>-.68*draw(t,.53,.68))
      break
    case 'thor':
      duration=3.15
      strike(.46,.51,.59,.72)
      turn(left[0],'z',t=>-.46*draw(t,.59,.72)+.031*wave(12*t)*beat(t,.22,.38))
      break
    case 'giantaxe':
      duration=2.77
      turn(kicks[0],'x',t=>1.87*beat(t,.29,.57))
      turn(waist,'x',t=>.24*beat(t,.34,.53))
      turn(right[0],'z',t=>.79*lift(t))
      break
    case 'giantwhip':
      duration=2.19
      turn(kicks[0],'y',t=>1.27*beat(t,.19,.61))
      turn(waist,'y',t=>-.69*beat(t,.11,.68))
      turn(head,'y',t=>.44*beat(t,.18,.59))
      break
    case 'giantballoon':duration=3.76;swell(.24,-.14);break
    case 'jetshell':
      duration=2.41
      swell(.19,.084)
      shift(waist,'z',t=>-.64*draw(t))
      turn(waist,'x',t=>-.4*draw(t))
      break
    case 'partial':
      duration=2.54
      strike(.39,.36,.48,.6)
      stretch(left[0],'y',t=>-.44*lift(t))
      break
    case 'kingkong':
      duration=3.67
      strike(.51,.42,.56,.73)
      hop(t=>.31*lift(t))
      turn(left[0],'z',t=>-.26*draw(t,.56,.73))
      break
    case 'kingcobra':
      duration=2.68
      strike(.58,.27,.54,.67)
      turn(left[0],'z',t=>.42*wave(t)*lift(t))
      break
    case 'culverin':
      duration=2.49
      strike(.47,.23,.47,.63)
      turn(left[0],'x',t=>.27*beat(t,.12,.32)-.34*beat(t,.41,.42))
      break
    case 'rhino': {
      duration=2.08
      const lower=one('Fourth Gear legs')
      turn(lower,'x',t=>1.23*draw(t,.46,.59))
      turn(waist,'x',t=>-.32*beat(t,.37,.45))
      hop(t=>.47*lift(t))
      break
    }
    case 'spent':
      duration=3.08
      turn(waist,'x',t=>-.138*lift(2*t))
      turn(head,'x',t=>-.19*beat(t,.19,.51))
      arms.forEach(arm=>turn(arm,'x',t=>.092*lift(2*t)))
      break
    case 'aged':
      duration=4.62
      turn(one('Tongue'),'x',t=>.29*wave(2*t))
      turn(one('Tongue'),'z',t=>.23*wave(t))
      turn(head,'z',t=>.128*wave(t))
      turn(head,'x',t=>.154*lift(t)+.041*wave(7*t))
      turn(waist,'x',t=>-.19*beat(t,.07,.61))
      turn(right[0],'z',t=>.038*wave(9*t))
      break
    case 'muscle':
      duration=2.83
      arms.forEach((arm,i)=>{
        turn(arm,'z',t=>(i?1:-1)*.34*lift(2*t))
        stretch(arm,'x',t=>-.13*lift(2*t))
      })
      turn(head,'x',t=>-.19*lift(t))
      break
    case 'balloon':
      duration=3.33
      swell(.21,-.16)
      hop(t=>.44*lift(t))
      break
    case 'dawnballoon':
      duration=2.62
      swell(.32,.08)
      turn(waist,'y',t=>.31*wave(t))
      break
    case 'feral':
    case 'feralbolt': {
      const armed=key==='feralbolt'
      duration=armed?2.94:2.17
      const rush=t=>armed?beat(t,.33,.51):lift(2*t)
      hop(t=>.38*rush(t))
      turn(one('Curled tail'),'y',t=>.59*wave(t))
      turn(one('Curled tail'),'z',t=>.24*wave(2*t))
      turn(left[0],'x',t=>(armed?.88:.29)*rush(t))
      turn(right[0],'y',t=>-(armed?.79:.32)*rush(t))
      if(armed)turn(one('Cloud shield'),'y',t=>.48*rush(t))
      turn(head,'x',t=>-.23*rush(t))
      turn(head,'z',t=>.16*wave(t))
      break
    }
    case 'silhouette': {
      // The dancer faces left. Keep the moon in the original front plane.
      const dancer=new Group()
      dancer.name='Nika profile'
      dancer.rotation.y=-Math.PI/2
      dancer.position.y=.36
      root.add(dancer)
      dancer.add(waist,legs)
      duration=2.1
      hop(t=>.23*lift(2*t))
      turn(head,'x',t=>.175*wave(t))
      arms.forEach((arm,i)=>turn(arm,'x',t=>(i?1:-1)*.21*wave(2*t)))
      kicks.forEach((leg,i)=>turn(leg,'x',t=>(i?1:-1)*.19*wave(2*t)))
      break
    }
    case 'flat':
      duration=2.36
      for(const node of [legs,waist]){
        stretch(node,'y',t=>-.36*beat(t,.27,.38)+.18*beat(t,.65,.26))
        stretch(node,'x',t=>.12*beat(t,.27,.38))
      }
      shift(waist,'y',t=>waist.position.y*(-.36*beat(t,.27,.38)+.18*beat(t,.65,.26)))
      break
    case 'baseball':
      duration=2.74
      turn(waist,'y',t=>.51*beat(t,0,.42)-1.81*beat(t,.34,.64))
      turn(waist,'z',t=>-.32*beat(t,.29,.59))
      turn(head,'y',t=>-.29*beat(t,0,.42)+.96*beat(t,.34,.64))
      break
    case 'goggles':
      duration=2.39
      turn(waist,'y',t=>.32*wave(t))
      turn(head,'x',t=>.11*lift(2*t))
      arms.forEach((arm,i)=>turn(arm,'z',t=>(i?1:-1)*.108*lift(2*t)))
      break
    case 'lightning':
      duration=2.84
      turn(left[0],'x',t=>-.39*beat(t,0,.41)+1.08*beat(t,.36,.51))
      turn(waist,'y',t=>-.42*wave(t))
      hop(t=>.31*lift(t))
      break
    case 'bajrang':
      duration=4.61
      turn(left[0],'x',t=>.381*beat(t,.35,.55))
      turn(left[0],'z',t=>.081*wave(t))
      turn(waist,'x',t=>-.098*lift(t))
      turn(head,'x',t=>-.46*beat(t,.04,.48))
      break
    case 'star':
      duration=2.07
      turn(waist,'y',t=>Math.PI*2*lift(Math.min(1,t/.68)*.5))
      turn(left[0],'z',t=>.39*beat(t,.28,.54))
      hop(t=>.46*lift(t))
      break
    case 'cymbal':
      duration=2.45
      arms.forEach((arm,i)=>turn(arm,'y',t=>(i?-1:1)*(.33*beat(t,.43,.32)-.45*beat(t,.02,.43))))
      turn(head,'x',t=>.14*beat(t,.51,.3))
      break
    case 'whip':
      duration=1.98
      turn(waist,'y',t=>-1.11*lift(t))
      turn(kicks[0],'y',t=>1.64*beat(t,.13,.69))
      hop(t=>.28*lift(t))
      break
    case 'rocket':
      duration=1.89
      strike(.66,.38,.38,.49)
      hop(t=>.32*beat(t,.29,.56))
      break
    case 'rope':
      duration=1.43
      turn(one('Skipping rope'),'x',t=>Math.PI*2*t)
      hop(t=>.41*lift(t))
      kicks.forEach(kick=>turn(kick,'x',t=>.26*lift(t)))
      break
    case 'runner': {
      duration=.68
      const profile=new Group()
      profile.name='Sprint'
      profile.rotation.y=-1.108
      root.add(profile)
      const wheel=one('Speed trails')
      profile.add(legs,waist,wheel,one('Road dust'))
      turn(wheel,'x',t=>-Math.PI*4*t)
      for(const [index,name] of ['Running thigh','Running shin','Running ankle'].entries()){
        all(name).forEach((node,i)=>{
          const rest=node.rotation.x
          turn(node,'x',t=>runningPose(t+(i?0:.5))[index]-rest)
        })
      }
      arms.forEach((arm,i)=>{
        const swing=i?1.35:-.81
        arm.rotation.x=swing
        turn(arm,'x',t=>swing*(Math.cos(2*Math.PI*t)-1))
      })
      hop(t=>bounce(t)-bounce(0))
      turn(waist,'y',t=>.127*wave(t))
      turn(head,'x',t=>.072*wave(2*t))
      break
    }
    default:throw Error('Missing Gear motion '+key)
  }
  for(const track of tracks)track.scale(duration)
  return new AnimationClip('Idle',duration,tracks)
}
