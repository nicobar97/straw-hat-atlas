import * as T from 'three'
import {ace,luffy,ease,PI,sin,cos,up,cream,ink,gold,reachFor} from './stage.js'

function waxKey({model,cast,prop,torus,on,drift}){
  const prisoner=cast(ace,2.77,.25,0,-.17,'base','prisoner')
  const brother=cast(luffy,2.32,-1.37,-.21,.95,'look-ford','solemn')
  const three=cast('Mr. 3',2.52,1.98,-.1,-.77)
  const lock=prop('Seastone cuffs')
  const cuffs=[-1,1].map(d=>{
    const cuff=prop('Manacle',d*.3,0,0,lock)
    torus(cuff,ink,0,0,0,.127,.056).rotation.x=.94
    for(let i=0;i<2;i++)torus(cuff,0x596378,-d*(i*.099+.124),0,0,.054,.021).rotation.x=i*.79
    return cuff
  })
  const key=prop('Wax key')
  const grip=torus(key,cream,-.568,0,0,.134,.048)
  const hold=reachFor(brother.getObjectByName('Right shoulder'))
  model('Wax teeth',s=>{
    s.box(-.172,-.04,0,.529,.08,.102,cream)
    for(const x of [-.04,.053])s.box(x,-.113,0,.056,.127,.085,cream)
  },0,0,0,key)
  const arms=prisoner.getObjectsByProperty('name','Shoulder')
  const hands=prisoner.getObjectsByProperty('name','Hand')
  const p=new T.Vector3(),q=new T.Vector3()
  drift({name:'Sparks',x:.1,y:-.04,w:.42,z:1,h:.94,colors:[gold,cream],s:.044,n:16,start:.42,end:.82})
  on(t=>{
    const turn=ease(t,.27,.54),free=ease(t,.49,.84)
    brother.position.x=-1.27+.32*sin(t*PI)
    brother.rotation.z=-.24*sin(t*PI)
    brother.getObjectByName('Right shoulder').rotation.x=-1.09-.38*turn
    brother.getObjectByName('Portrait').rotation.x=.31
    three.rotation.z=.08+.21*turn-.19*free
    prisoner.rotation.z=.13-.17*free
    prisoner.position.y=-.23+.24*free
    for(const [i,s] of arms.entries())s.rotation.set(-.42+.59*free,0,(i?1:-1)*(-.44+.85*free))
    hands[0].getWorldPosition(p);hands[1].getWorldPosition(q)
    lock.position.copy(p).lerp(q,.5)
    lock.position.z+=.055
    for(const [i,c] of cuffs.entries()){
      c.position.set((i?1:-1)*(.5*Math.abs(q.x-p.x)+.33*free),-1.42*free*free,.12*free)
      c.rotation.z=(i?1:-1)*free*3.1
    }
    key.position.copy(p).lerp(q,.5)
    key.position.x+=-.46*(1-ease(t,0,.32))-.58*free
    key.position.y+=.13*(1-turn)-.79*free
    key.position.z+=.17
    key.rotation.set(turn*PI,0,-.31+turn*.31+1.6*free)
    key.visible=free<.97
    hold(grip,1-free,1.42)
  })
}

function sacrifice(kind,api){
  const {cast,prop,shape,torus,ball,drift,model,on,cleanup}=api
  const farewell=kind==='brothers'
  const brother=cast(luffy,2.23,1.3,-.25,-1.04,'look-ford',farewell?'grief':'solemn')
  const shield=cast(ace,2.89,0,.05,.79,'base','freed')
  const spine=shield.getObjectByName('Upper body')
  const shoulders=shield.getObjectsByProperty('name','Shoulder')
  const head=shield.getObjectByName('Head')
  const waist=shield.getObjectByName('Waist')
  const left=brother.getObjectByName('Left shoulder'),right=brother.getObjectByName('Right shoulder')
  const hold=reachFor(left),brace=reachFor(right)
  const back=prop('Back',-.19,5.31,-.23,spine)
  const chest=prop('Chest',.15,5.06,.31,spine)
  const bend=brother.getObjectByName('Waist'),face=brother.getObjectByName('Portrait')
  const mark=prop('Scorched opening',0,4.52,.331,spine)
  torus(mark,0x511f22,0,0,0,.287,.084)
  torus(mark,0xff6826,0,0,.062,.243,.027)
  ball(mark,0x220e18,0,0,.029,.251,.254,.052)
  const smoke=drift({name:'Cinders',colors:[0x574858,0x332935,0xa48a85],n:12,x:0,y:.31,z:-.27,h:1.55,
    start:farewell?0:.46,end:1.08,s:.17,w:.19,wind:-.78,alpha:.6,rate:1.65})
  on(t=>{
    const reach= farewell?1:ease(t,.09,.38)
    const impact=farewell?1:ease(t,.396,.497)
    const settle=farewell?1:ease(t,.66,.99)
    const collapse=farewell?ease(t,.04,.68):0
    const guard=reach-.36*settle-1.39*collapse
    shield.position.set(-.54+.57*reach+.14*impact-1.01*collapse,.17*sin(PI*reach)+.071*impact-.08*settle-.38*collapse,-.1+.36*reach+.31*collapse)
    shield.rotation.set(.02+.11*collapse,.79-.42*settle,-.14*reach-.09*impact-.67*collapse)
    waist.rotation.z=-.11*impact-.17*collapse
    shoulders[0].rotation.set(-.35*guard,-.14,-1.08*guard-.13*collapse)
    shoulders[1].rotation.set(-.61*guard,.14,1.17*guard+1.44*collapse)
    head.rotation.x=.21-.39*impact+.59*settle+.38*collapse
    head.rotation.y=.27*reach+.34*collapse
    brother.position.set(1.53+.22*impact-.55*settle-.74*collapse,-.3-.08*reach+.12*settle-.06*collapse,.6-.24*collapse)
    brother.rotation.set(.14,-.94+.49*collapse,.26-.14*settle+.04*collapse)
    if(bend)bend.rotation.x=.64-.58*settle+.18*collapse
    face.rotation.set(.29-.41*settle+.61*collapse,.17-.45*collapse,0)
    left.rotation.set(.47-.51*settle,0,1.45-1.03*settle-.22*collapse)
    right.rotation.set(-.27-1.19*settle,0,-.5*collapse)
    hold(chest,collapse,1.3)
    brace(back,collapse,1.28)
    mark.visible=impact>.12
    mark.scale.setScalar(impact*.93)
    smoke.position.x=shield.position.x
  })
  if(farewell)return
  const admiral=cast('Sakazuki',3.24,-1.81,.23,.96)
  // Use the admiral's shoulder socket and his own hand. Replace the short
  // bent sleeve with a lava arm between them. The hot end is outside Ace's
  // torso only during the follow-through, before the arm draws back.
  const socket=admiral.getObjectsByProperty('name','Shoulder')[1]
  const hand=socket.getObjectByName('Hand')
  socket.visible=false
  const arm=prop('Magma arm')
  const hot=model('Lava crust',s=>{
    s.loft(0,0,[[0,.133,0x95222c],[.18,.117,0xc33628],[.29,.168,0x391628],[.38,.163,0xe7411a],
      [.42,.157,0x381e23],[.59,.182,0x63222a],[.63,.163,0xff5d18],[.73,.16,0x2d1b25],[.92,.17,0xef4312],[1,.148,0xffc130]],11,0,1,.15)
    for(let i=0;i<21;i++){
      const a=i*2.39,y=.33+.029*i
      s.drum(.134*sin(a),y,.135*cos(a),.044,.029,.08,i%4?0x351b26:0xff9a15,6)
    }
  },0,0,0,arm)
  const end=prop('Magma fist',0,0,0,arm)
  // Return the borrowed hand to the owner's disposal traversal.
  const owner=hand.parent
  cleanup.unshift(()=>owner.add(hand))
  end.add(hand)
  hand.position.set(0,0,0)
  hand.scale.setScalar(.91)
  hand.rotation.x=-PI/2
  ball(end,0xff5d17,0,.039,0,.167,.185,.202)
  for(let i=0;i<4;i++)ball(end,i%2?0x461c1b:0x732024,-.081,.132,.134-.089*i,.111,.105,.055)
  const ember=drift({name:'Magma sparks',h:1.61,w:.55,wind:.56,s:.053,thin:.55,n:29,rate:2.1,colors:[0xff531e,gold,cream],start:.36,end:.91})
  const flare=shape(arm,new T.SphereGeometry(1,16,9),0xff6a00,.21)
  const aim=new T.Vector3(),direction=new T.Vector3(),rest=new T.Vector3()
  on(t=>{
    const thrust=ease(t,.24,.452),pull=ease(t,.62,.81)
    admiral.position.set(-2.01+.57*thrust-.56*pull,.24-.071*thrust,-1.28)
    admiral.rotation.z=.11-.31*thrust+.18*pull
    socket.getWorldPosition(arm.position)
    mark.getWorldPosition(aim)
    direction.subVectors(aim,arm.position).normalize()
    aim.addScaledVector(direction,.51)
    rest.set(.61,-.32,.37).add(arm.position)
    aim.lerp(rest,1-thrust+pull)
    direction.subVectors(aim,arm.position)
    hot.scale.y=end.position.y=direction.length()
    arm.quaternion.setFromUnitVectors(up,direction.normalize())
    flare.position.y=hot.scale.y
    flare.scale.setScalar(.35+.058*sin(75*t))
    mark.getWorldPosition(ember.position)
    ember.position.z+=.12
  })
}

export function marineford(kind,api){
  const {shade,model,drift,floor}=api
  const key=kind==='waxKey'
  shade(key?0x1d3853:0x2b142b,.97)
  floor(key?0x986346:0x768392,key?0x543328:0x475266)
  model('Marineford battlements',s=>{
    for(const d of [-1,1]){
      s.drum(2.51*d,-1.42,-3,.72,.54,2.39,0x848da2,12)
      s.drum(2.51*d,.97,-3,.77,.24,.42,0x294962,12)
      s.drum(2.51*d,1.38,-3,.026,.026,.59,0x765040)
      s.box(2.51*d+.21,1.63,-3,.42,.31,.028,cream)
      for(let i=0;i<3;i++)s.box(2.51*d+.18*(i-1),.23,-2.39,.091,.36,.15,ink)
    }
    if(key){
      for(const d of [-1,1])s.box(1.51*d,-1.35,-1.57,.14,2.79,.16,0x6a483e)
      for(let i=0;i<3;i++)s.box(0,-.99+i*.58,-1.58,4.89,.093,.13,0xa16b47)
    }else for(let i=0;i<54;i++){
      const a=PI*(i/53-.5),r=s.random()*.42+.11
      s.drum(2.81*sin(a),-1.36,-1.38*cos(a)-.47,r,r*.49,r*1.41,s.pick([0x3c4656,0x545e68,0x8995a2]),5)
    }
  })
  for(const d of [-1,1])drift({name:'Smoke',x:d*2.68,y:-1.17,z:-2,n:11,h:3,w:.35,s:.41,colors:[0x5b5e6b,0x96777a],wind:-.85,alpha:.62})
  if(key)waxKey(api)
  else sacrifice(kind,api)
}
