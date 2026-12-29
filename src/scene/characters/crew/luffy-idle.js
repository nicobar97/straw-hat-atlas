import {AnimationClip,Group,NumberKeyframeTrack,Vector3} from 'three'

const periods={base:5,g2:2.4,g3:4,g4:1.15,tankman:3.2,snakeman:3.6,g5:2.8,giant:6,goldenrifle:3.4,nightmare:4.8}
const wave=t=>Math.sin(2*Math.PI*t)
const lift=t=>.5-.5*Math.cos(2*Math.PI*t)
const pulse=(t,start,length)=>t<start||t>start+length?0:lift((t-start)/length)

export function luffyIdle(root,form){
  const duration=periods[form],tracks=[]
  const body=root.getObjectByName('Upper body')
  const head=root.getObjectByName('Portrait')
  const left=root.getObjectByName('Left shoulder')
  const right=root.getObjectByName('Right shoulder')
  const legs=root.getObjectByName('Lower body')
  // Fourth Gear already pivots at the hips. Other poses use model coordinates.
  let waist=body
  if(legs){
    waist=new Group()
    waist.name='Waist'
    waist.position.copy(new Vector3(0,3.89,0).applyQuaternion(body.quaternion)).add(body.position)
    body.position.sub(waist.position)
    root.add(waist)
    waist.add(body)
  }
  const times=Array.from({length:121},(_,i)=>duration*i/120)
  function track(node,property,axis,curve){
    const rest=node[property][axis]
    const values=times.map((_,i)=>rest+curve(i/120))
    tracks.push(new NumberKeyframeTrack(node.uuid+'.'+property+'['+axis+']',times,values))
  }
  const turn=(node,axis,curve)=>track(node,'rotation',axis,curve)
  const hop=curve=>{
    for(const node of [waist,legs??root.getObjectByName('Fourth Gear legs')])if(node)track(node,'position','y',curve)
  }
  if(form==='g2'){
    for(const shin of root.getObjectsByProperty('name','Gear 2 shin')){
      const last=shin.morphTargetInfluences.length-1
      for(let i=0;i<=last;i++){
        track(shin,'morphTargetInfluences',i,t=>{
          const phase=t<.49?t-.06:t-.49
          const travel=Math.max(0,Math.min(1,(phase-.05)/.25))
          const distance=Math.abs(i-travel*last)
          return Math.max(0,1-distance)*pulse(phase,0,.36)**.36
        })
      }
    }
  }
  // On deck each crew member is baked into a single mesh.
  if(root.isMesh){
    turn(root,'z',t=>.035*wave(t))
    turn(root,'y',t=>.12*wave(t))
    turn(root,'x',t=>.09*pulse(t,.27,.32))
    return new AnimationClip('Idle',duration,tracks)
  }
  switch(form){
    case 'base': {
      const tip=t=>pulse(t,.27,.32)
      turn(head,'y',t=>.17*wave(t))
      turn(head,'x',t=>.11*tip(t))
      turn(root.getObjectByName('Straw hat'),'x',t=>.14*tip(t))
      turn(left,'z',t=>-.105*tip(t))
      turn(waist,'z',t=>.035*wave(t))
      break
    }
    case 'g2': {
      // Two piston strokes. The pulse climbs both shins before the shoulders kick back.
      const beats=t=>pulse(t,.06,.36)+pulse(t,.49,.36)
      const rebound=t=>pulse(t,.32,.16)+pulse(t,.75,.16)
      turn(waist,'x',t=>.081*beats(t)-.034*rebound(t))
      turn(left,'x',t=>-.081*beats(t)+.034*rebound(t))
      turn(right,'x',t=>-.22*beats(t))
      turn(head,'x',t=>-.13*beats(t)+.067*rebound(t))
      break
    }
    case 'g3': {
      const arm=root.getObjectByName('Elephant Gun')
      const sleeve=arm.getObjectByName('Sleeve'),fist=arm.getObjectByName('Armament')
      const reach=fist.position.z
      waist.rotation.set(.16,.27,.15)
      // Slow draw, quick release and a short recoil. Frame zero keeps the
      // fully extended silhouette for stills and reduced-motion viewers.
      const draw=t=>lift(.5*Math.max(0,Math.min(t/.55,(.625-t)/.075)))
      const recoil=t=>pulse(t,.625,.18)+.24*pulse(t,.805,.195)
      const pull=t=>draw(t)+.115*recoil(t)
      const stretch=t=>-.68*pull(t)
      turn(waist,'y',t=>-.39*pull(t))
      turn(waist,'x',t=>-.21*draw(t))
      turn(waist,'z',t=>-.214*pull(t))
      turn(arm,'y',t=>.24*draw(t))
      turn(arm,'x',t=>.34*draw(t)-.027*recoil(t))
      turn(arm,'z',t=>.57*draw(t))
      track(sleeve,'scale','z',stretch)
      track(fist,'position','z',t=>reach*stretch(t))
      turn(right,'y',t=>-.86*pull(t))
      turn(right,'z',t=>.43*draw(t))
      turn(head,'y',t=>.38*pull(t))
      turn(head,'x',t=>.173*draw(t)+.05*recoil(t))
      break
    }
    case 'g4':
      hop(t=>.43*lift(t))
      track(waist,'scale','y',t=>-.055*wave(t+.25))
      turn(left,'x',t=>.12*wave(t))
      turn(right,'x',t=>-.12*wave(t))
      break
    case 'tankman':
      for(const axis of ['x','z'])track(waist,'scale',axis,t=>.055*lift(t))
      track(waist,'scale','y',t=>-.036*lift(t))
      turn(head,'x',t=>-.13*lift(t))
      break
    case 'snakeman': {
      const jab=t=>pulse(t,.34,.14)+.73*pulse(t,.51,.12)
      turn(waist,'y',t=>.23*jab(t)-.065*wave(t))
      turn(left,'y',t=>.36*jab(t))
      track(left,'scale','z',t=>.46*jab(t))
      turn(right,'x',t=>-.21*jab(t))
      break
    }
    case 'g5':
      hop(t=>.34*lift(2*t))
      turn(waist,'z',t=>.12*wave(t))
      turn(head,'x',t=>-.17*lift(4*t))
      turn(right,'z',t=>.38*lift(2*t))
      break
    case 'giant':
      turn(waist,'y',t=>.16*wave(t))
      turn(head,'x',t=>.18*lift(t))
      turn(head,'y',t=>.24*wave(t))
      for(const [arm,side] of [[left,-1],[right,1]])turn(arm,'z',t=>side*.14*lift(t))
      break
    case 'goldenrifle': {
      const spin=new Group()
      spin.name='Rifle spin'
      spin.position.copy(waist.position)
      waist.position.sub(spin.position)
      // The lower sculpt starts at the soles. Swing it around the belt instead.
      const hips=new Group()
      hips.name='Rifle hips'
      legs.position.sub(spin.position)
      hips.add(legs)
      spin.add(waist,hips)
      root.add(spin)
      const coil=root.getObjectByName('Rolled arm')
      const wrist=root.getObjectByName('Rifle wrist')
      const reach=wrist.position.y
      waist.rotation.set(0,-.94,-.29,'YZX')
      left.rotation.set(0,-1.31,.68,'YZX')
      const ease=t=>lift(.5*Math.max(0,Math.min(1,t)))
      const wind=t=>pulse(t,0,.42)
      const roll=t=>ease((t-.18)/.44)
      const throwArm=t=>ease((t-.46)/.16)-ease((t-.69)/.31)
      const fire=t=>ease((t-.53)/.09)-ease((t-.65)/.18)
      const stretch=t=>-.24*wind(t)-.32*pulse(t,.32,.24)+.23*fire(t)-.38*pulse(t,.71,.26)
      turn(spin,'y',t=>2*Math.PI*roll(t)-.34*wind(t))
      track(spin,'position','y',t=>.74*lift(t))
      turn(waist,'y',t=>-.21*wind(t)+1.21*throwArm(t))
      turn(waist,'z',t=>.38*throwArm(t))
      turn(left,'y',t=>2.08*throwArm(t))
      turn(left,'z',t=>-.85*throwArm(t))
      turn(right,'x',t=>.38*wind(t)-.46*throwArm(t))
      turn(head,'y',t=>-1.32*throwArm(t))
      turn(hips,'y',t=>-.52*pulse(t,.18,.42)+.27*pulse(t,.6,.28))
      turn(hips,'z',t=>-.35*lift(t))
      track(coil,'scale','y',stretch)
      track(wrist,'position','y',t=>reach*stretch(t))
      for(const axis of ['x','z'])track(coil,'scale',axis,t=>.19*wind(t)-.38*fire(t))
      for(const node of [coil,wrist])turn(node,'y',t=>-2*Math.PI*wind(t)+4*Math.PI*roll(t))
      // Include the rigid casting and shoulder offset in the swept radius.
      root.userData.motionRadius=1.116*(reach*1.23+2.6)
      break
    }
    case 'nightmare':
      turn(waist,'y',t=>-.14*lift(t))
      turn(right,'x',t=>-.32*lift(t))
      turn(right,'z',t=>.18*lift(t))
      turn(head,'y',t=>.19*lift(t))
      break
  }
  return new AnimationClip('Idle',duration,tracks)
}
