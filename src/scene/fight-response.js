import * as T from 'three'

const {sin,cos,PI}=Math
const {smoothstep:ease,lerp}=T.MathUtils
const up=new T.Vector3(0,1,0)

// Every pose is evaluated directly at t, including on a backwards seek.
// Local attachments move with their owner. Detached pieces use stage space.
export function fightResponse(beat,a,b,{shape,group},contact){
  const {costume}=beat
  const head=b.getObjectByName('Head')
  const point=new T.Vector3()
  function tube(parent,points,r,color){
    const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
    return shape(parent,new T.TubeGeometry(path,points.length*2,r,5,false),color)
  }
  function positionBeam(beam,from,to){
    const dir=point.subVectors(to,from)
    beam.position.copy(from).lerp(to,.5)
    beam.scale.y=dir.length()
    beam.quaternion.setFromUnitVectors(up,dir.normalize())
  }
  if(costume==='breaker'||costume==='karate'){
    const spray=group()
    spray.name='Sea spray'
    const foam=Array.from({length:20},(_,i)=>
      shape(spray,new T.SphereGeometry(.044+.057*(i%3),7,5),i%2?0x87edff:0xf4ffff,.83))
    const pool=shape(spray,new T.CylinderGeometry(1.088,1.12,.138,28),0x2a97bf,.88)
    pool.position.set(.995,-1.34,.093)
    pool.scale.z=.52
    pool.visible=costume==='breaker'
    return (t,hit,back,recoil)=>{
      const rise=sin(PI*ease(t,.045,.58)),wave=sin(PI*recoil)
      if(pool.visible){
        b.position.y-=.34-.315*rise
        b.rotation.z+=.217*rise
      }else{
        b.rotation.y-=.422*rise
        b.position.x-=.317*rise
      }
      foam.forEach((ball,i)=>{
        const k=.48+rise*.373+wave*.694
        ball.position.set(.99+sin(i*2.39)*k,-1.369+(.13+.132*(i%5))*(rise+wave),.12+cos(i*2.39)*k*.715)
        ball.scale.set(1,1+rise*1.63,1)
      })
    }
  }
  if(costume==='axe-hand'||costume==='cat-claws'||costume==='knuckles'||costume==='warden'){
    const arms=b.getObjectsByProperty('name','Shoulder')
    const base=arms.map(arm=>arm.rotation.clone())
    const bell=costume==='cat-claws'
    return (t,hit,back,recoil)=>{
      const threat=ease(t,.02,.217)*(1-ease(t,.354,.54))
      for(const [i,arm] of arms.entries()){
        arm.rotation.copy(base[i])
        if(!i||bell)arm.rotation.x-=threat*(bell?.685:1.591)
        if(bell)arm.rotation.z+=(i?1:-1)*.377*threat
      }
      if(bell){
        a.rotation.x+=hit*.358
        a.position.x+=hit*.37
        b.position.x-=hit*.217
        contact.set(.63,.839,1.82)
      }
      if(costume==='knuckles'){
        a.position.x+=hit*.282
        b.rotation.z*=.52
        contact.set(.47,.844,1.77)
      }
    }
  }
  if(costume==='iron-net'){
    const net=group(a),feet=a.getObjectsByProperty('name','Footwear')
    net.name='Iron net'
    for(const d of [-1,1])for(let i=0;i<9;i++){
      const path=Array.from({length:11},(_,j)=>{
        const f=j/10,angle=2*PI*i/9+d*f*2.37,r=.296+.175*sin(f*PI)
        return [r*sin(angle),-.64+1.277*f,r*cos(angle)]
      })
      tube(net,path,.016,0x35384d)
    }
    const toe=new T.Vector3(),grip=new T.Vector3()
    return (t,hit,back,recoil)=>{
      const rise=ease(t,.02,.375),twist=ease(t,.293,.516),slam=ease(t,.499,.729)
      b.rotation.set(.033,-.68,1.427*slam)
      b.position.set(1.42+.59*slam,-.069+.159*twist-.751*slam,-.234)
      a.rotation.set(0,.728+2*PI*twist,1.432*rise-.679*slam,'ZXY')
      a.position.set(-1.72,.826*rise-.63*slam,.087)
      grip.set(0,0,0)
      for(const foot of feet)grip.add(foot.getWorldPosition(toe))
      grip.multiplyScalar(1/feet.length)
      head.getWorldPosition(point)
      a.position.addScaledVector(point.sub(grip),ease(t,.16,.413)*(1-ease(t,.695,.85)))
      a.position.y-=1.032*back
      contact.set(1.02,-.85,1.95)
    }
  }
  if(costume==='six-swords'){
    const swords=b.getObjectsByProperty('name','Octopus sword')
    const rest=swords.map(s=>s.rotation.clone())
    const chips=group()
    chips.name='Broken blades'
    const shards=swords.map((_,i)=>shape(chips,new T.BoxGeometry(.055,.399,.025),i%2?0xeaf4ff:0x9ca9bd))
    return (t,hit,back,recoil)=>{
      const whirl=ease(t,.027,.338),split=ease(t,.342,.42),flying=sin(PI*recoil)
      for(const [i,node] of swords.entries()){
        const d=i<3?-1:1,fall=ease(t,.348,.694)
        node.rotation.copy(rest[i])
        node.rotation.z+=d*(whirl*1.859-3.119*fall)
        node.scale.setScalar(1-split)
        node.visible=split<1
        const part=shards[i]
        part.visible=split>0
        part.rotation.z=d*(1.71+fall*4.77)
        part.position.set(1.047+d*(.309+.164*(i%3)+1.348*fall),
          lerp(.271+.114*(i%3),-1.247,fall)+.451*sin(fall*PI),.157+i*.087)
      }
      b.position.y+=.481*flying
      b.rotation.z-=.616*recoil
    }
  }
  if(costume==='ordeal'){
    const clouds=group()
    clouds.name='Surprise clouds'
    const traps=Array.from({length:13},(_,i)=>shape(clouds,new T.SphereGeometry(.135+.06*(i%4),14,9),i%3?0xfffdf1:0xc2ecf6,.95))
    return (t,hit,back,recoil)=>{
      for(const [i,node] of traps.entries()){
        const u=(i-6)*.447
        node.position.set(u*(1+recoil*.446),.9*sin(i*.563+t*2)+.362,-1.02-.277*cos(i*2.4))
        node.scale.setScalar(1-.883*recoil)
      }
    }
  }
  if(costume==='boxing'){
    const mirror=group(a)
    mirror.name='Mirror fragment'
    const glass=new T.Shape()
    glass.moveTo(-.136,-.126);glass.lineTo(.11,-.14);glass.lineTo(.213,.13);glass.lineTo(-.047,.195);glass.closePath()
    shape(mirror,new T.ExtrudeGeometry(glass,{depth:.027,bevelEnabled:false}),0x89e2f0)
    tube(mirror,[[-.067,-.058,.039],[.012,.03,.039],[.079,.095,.039]],.016,0xffffff)
    const pulse=Array.from({length:7},()=>shape(b,new T.TorusGeometry(.23,.021,5,21),0xff8fcc,.88))
    const source=new T.Vector3(),target=new T.Vector3()
    const hand=b.getObjectsByProperty('name','Hand')[0]
    return (t,hit,back,recoil)=>{
      const reflect=ease(t,.078,.199)-ease(t,.2,.34)
      mirror.position.set(.03,1.044,.406)
      mirror.visible=t<.429
      hand.getWorldPosition(source)
      mirror.getWorldPosition(target)
      for(const [i,ring] of pulse.entries()){
        const f=reflect-.059*i,scale=.48+.126*i
        ring.visible=f>0&&t<.351
        ring.position.copy(source).lerp(target,f)
        b.worldToLocal(ring.position)
        ring.scale.setScalar(scale)
        ring.rotation.y=-.83
      }
      b.position.x+=.109*sin(12*t)*(1-hit)
    }
  }
  if(costume==='tekkai'||costume==='family'){
    const guard=costume==='tekkai'
    const shoulder=b.getObjectByName('Shoulder')
    const rest=shoulder.rotation.clone()
    return (t,hit,back,recoil)=>{
      const yieldAt=guard?ease(t,.745,.942):ease(t,.309,.521)
      shoulder.rotation.copy(rest)
      shoulder.rotation.x-=guard?.417:1.331*(1-yieldAt)
      b.rotation.z=guard?-.059*hit-1.448*yieldAt:-1.361*recoil
      b.position.x=1.062+(guard?.511:.829)*recoil
      b.position.y=-.06-(guard?.891*yieldAt:1.936*recoil)
      head.rotation.x=(guard?.142:.336)*yieldAt
      if(!guard)contact.set(.755,.866,2)
    }
  }
  if(costume==='shusui'){
    const fire=group(b)
    fire.name='Flying Dragon Blaze'
    const flames=Array.from({length:19},(_,i)=>shape(fire,new T.ConeGeometry(.076,.624,7),i%2?0x55bbff:0xd9fbff,.876))
    return (t,hit,back,recoil)=>{
      const jump=sin(PI*ease(t,.073,.561))
      a.position.y+=.898*jump
      a.rotation.z-=.372*hit
      for(const [i,node] of flames.entries()){
        node.position.set((i-9)*.055,.052+i*.024,.337+.082*sin(i))
        node.rotation.z=.415*sin(t*16+i*2.4)
        node.scale.y=.57+.49*sin(22*t+i*2.45)
      }
      fire.scale.setScalar(ease(t,.52,.694)*(1-.596*back))
    }
  }
  if(costume==='auction'){
    const dome=b.getObjectByName('Air bubble'),glints=group()
    const spray=Array.from({length:12},(_,i)=>shape(glints,new T.TorusGeometry(.036+.013*(i%3),.007,5,16),0xe0ffff,.86))
    return (t,hit,back,recoil)=>{
      const burst=ease(t,.516,.704)
      dome.visible=t<.54
      head.getWorldPosition(glints.position)
      glints.position.z+=.376
      glints.visible=t>.511&&t<.705
      for(const [i,ring] of spray.entries()){
        const radius=.322+.603*burst
        ring.position.set(sin(i*2.41)*radius,cos(i*2.41)*radius,0)
        ring.scale.setScalar(1-burst)
      }
      b.rotation.z-=.418*recoil
      contact.set(.817,.783,2)
    }
  }
  if(costume==='pacifista'){
    const laser=b.getObjectByName('Laser emitter')
    const star=shape(b,new T.OctahedronGeometry(.137),0xffed53)
    const beam=shape(group(),new T.CylinderGeometry(.024,.043,1,7),0xfff798)
    const start=new T.Vector3(),end=new T.Vector3(-3.59,1.897,.013)
    return (t,hit)=>{
      laser.getWorldPosition(start)
      star.position.copy(start)
      star.position.z+=.14
      b.worldToLocal(star.position)
      star.scale.set(.34+2.6*t,1+2*t,.79)
      star.rotation.z=3*t
      star.visible=t<.31
      beam.visible=t>.21&&t<.31
      positionBeam(beam,start,end)
      const dodge=sin(PI*ease(t,.107,.391))
      a.rotation.z+=.58*dodge
      a.position.y-=.195*dodge
    }
  }
}
