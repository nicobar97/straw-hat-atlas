import * as T from 'three'
import {florianShapes} from '../strange-seas.js'
import {luffy,zoro,PI,sin,cos,ease,wood,sand,cream,ink,gold,red,many,reachFor,up} from './stage.js'
import {pier,surf,flag} from './harbor.js'
import {laboon} from './paradise.js'

function docks(kind,api){
  const {cast,ship,model,line,on}=api
  const damage=kind==='keel'
  const vessel=ship(damage?17:19,1.58,-.54,-.86,-1.43)
  const mechanic=cast(damage?'Kaku':'Franky',2.45,1.84,-.09,-.86)
  const hero=cast(luffy,2.14,-2.16,-.25,.84,damage?'look-east':'look-return',damage?'solemn':undefined)
  const dock=pier(api,0,-1.32,.41,5.92)
  dock.rotation.x=.22
  surf(api,-1.57,.79)
  model('Galley-La slipway',s=>{
    for(const d of [-1,1]){
      s.box(d*1.52,-1.39,-1.61,.12,3.415,.14,wood)
      s.box(d*1.52,-1.32,-1.53,.39,.61,.163,0x684639)
      for(let j=0;j<3;j++)s.box(d*1.52,-1.24+j*.16,-1.44,.423,.064,.224,0x987754)
    }
    s.box(0,1.94,-1.636,3.562,.171,.22,wood)
    for(let i=0;i<6;i++)s.box(.346*i-.858,-1.341,-1,.14,.519,.24,0x614539)
  })
  for(const d of [-1,1])line(api.root,0xc1934e,.021,[[d*1.36,2,-1.44],[d*1.24,1.54,-1],[d*1.22,-.87,-1]])
  if(damage){
    const keel=model('Broken keel',s=>{
      for(const d of [-1,1]){
        s.box(d*.693,0,0,1.366,.199,.213,wood)
        s.box(d*1.335,-.044,0,.112,.287,.248,ink)
        for(let i=0;i<3;i++)s.box(d*.644,.092+i*.024,.106,.431-i*.04,.013,.028,0xdfa454)
      }
    },0,-1.026,.678)
    line(keel,ink,.034,[[.067,.21,.122],[-.103,.14,.122],[.066,.087,.122],[-.082,-.004,.122]])
  }
  on(t=>{
    const f=ease(t,.26,.943)
    vessel.rotation.y=-.634+.43*f
    vessel.position.y=-.719+(damage?.049*sin(PI*t):-.39*f)
    mechanic.rotation.y=-.71-.57*f
    hero.getObjectByName('Portrait').rotation.x=damage?.333*f:-.135
  })
}

function courthouse(kind,api){
  const {cast,model,prop,ball,line,on}=api
  const burn=kind==='burnFlag'
  const cloth=flag(api,burn?.677:1.291,-1.38,-.536,'government',1.224)
  cloth.visible=burn
  model('Tower of Justice',s=>{
    for(let i=-1;i<=1;i+=2){
      s.box(i*1.69,-1.48,-1.32,2.667,1.251,1.075,0xb7bdba)
      for(let j=0;j<6;j++){
        s.box(i*(.449+.45*j),-.25,-1.32,.295,.289,.382,cream)
        s.box(i*(.513+.41*j),-1.11,-.772,.193,.53,.049,ink)
      }
      s.drum(i*2.636,-1.373,-1.35,.383,.369,1.626,0xd4cab0,11)
      s.drum(i*2.636,.246,-1.35,.451,0,.846,0x395b83,11)
    }
  })
  api.floor(0xa2a9ab,0x5d6771)
  if(burn){
    const sniper=cast('Usopp',2.56,-1.414,-.09,.881,'look-sogeking')
    const pellet=prop('Firebird Star',0,0,.816)
    ball(pellet,0xff920c,0,0,0,.21,.113,.11)
    for(let i=0;i<7;i++)for(const d of [-1,1]){
      const wing=ball(pellet,i%2?gold:red,-.12-.06*i,d*(.15+.04*i),0,.072,.16,.043)
      wing.rotation.z=.7*d
    }
    const sling=prop('Kabuto',-.714,.704,.24)
    line(sling,wood,.041,[[0,-1.87,0],[0,-.68,0],[.076,.05,0]])
    for(let j=0;j<5;j++){
      const a=PI*2*j/5,u=cos(a),v=sin(a)
      line(sling,0x569747,.035,[[.064,0,0],[.2*u,.203*v,0],[.369*u,.411*v,0]])
      line(sling,cream,.008,[[.369*u,.411*v,0],[.17*u,.18*v,0],[0,0,0]])
    }
    const flames=many(25,i=>ball(cloth,i%3?0xff6515:gold,.039+i*.057,-.61,.22,.031,.17,.041))
    api.drift({name:'Ash',x:1.427,y:.97,w:.739,h:1.4,z:.21,n:31,s:.07,start:.386,colors:[gold,0xff8621,0x403038]})
    on(t=>{
      const shoot=ease(t,.209,.458),burnt=ease(t,.41,.92)
      sniper.rotation.z=.124-.417*shoot
      pellet.position.set(-.662+2.189*shoot,.671+.59*shoot+.329*sin(PI*shoot),.66)
      pellet.visible=shoot<1&&t>.201
      pellet.rotation.z=.31
      for(const [i,m] of flames.entries()){
        const heat=ease(t,.385+.004*Math.abs(12-i),.558+.009*Math.abs(12-i))
        m.scale.set(heat*.085,heat*(.536+.239*sin(t*47+i)),.091)
        m.rotation.z=-.249+.096*sin(i+t*21)
      }
      cloth.scale.set(1-burnt*.95,1-burnt*.98,1)
      cloth.visible=burnt<.98
    })
  }else{
    const robin=cast('Nico Robin',3.04,.417,.14,-.38)
    const head=robin.getObjectByName('Portrait')
    const hero=cast(luffy,1.83,-1.856,-.44,1.154,'look-lobby','solemn')
    hero.rotation.y=2.24
    const voice=many(3,i=>api.torus(robin,cream,-.212,1.03,.21,.24+i*.089,.014,1.06))
    const arms=robin.getObjectByName('Raised arm')
    on(t=>{
      const f=ease(t,.13,.489)
      head.rotation.x=.57-.886*f
      head.rotation.y=-.516*f
      arms.rotation.z=.453*f
      for(const [i,v] of voice.entries()){
        v.rotation.z=2.49
        v.scale.setScalar(.7+f*.42)
        v.visible=t>.316+i*.059&&t<.909
      }
    })
  }
}

function apology(api){
  const {cast,on,prop,line}=api
  const hero=cast(luffy,2.27,-1.28,-.056,.961,'look-return','solemn')
  const sniper=cast('Usopp',2.34,1.69,-.01,-.761)
  pier(api,1.72,-1.144,0,2.179)
  pier(api,-1.739,-1.161,0,2.12)
  surf(api,-1.44,.37)
  const hand=hero.getObjectByName('Right shoulder')
  const grab=reachFor(hand)
  const target=prop('Outstretched hand')
  // Only the forearm lengthens. Keep the sleeve and fist at their
  // original size while the rubber arm crosses the water.
  const palm=hand.getObjectByName('Hand')
  const length=new T.Vector3(),start=new T.Vector3()
  const arm=api.model('Rubber forearm',s=>s.drum(0,0,0,.043,.039,1,0xfab781,12))
  const fist=palm.clone()
  target.add(fist)
  fist.position.set(0,0,0)
  fist.rotation.set(0,.82,1.2)
  fist.scale.setScalar(.36)
  const other=sniper.getObjectByName('Raised arm')
  const join=reachFor(other)
  for(const d of [-1,1])line(api.root,0xb87a3c,.024,[[2.6*d,-1,.154],[1.84*d,-.891,.171],[.819*d,-1,.154]])
  on(t=>{
    const catchUp=ease(t,.28,.66),aboard=ease(t,.69,.998)
    sniper.position.x=1.69-2.37*aboard
    sniper.position.y=-.01+.77*sin(PI*aboard)
    sniper.getObjectByName('Waist').rotation.x=1.148*(1-catchUp)
    sniper.rotation.z=.116*sin(PI*t)
    hero.position.x=-1.28-.37*aboard
    hero.rotation.z=-.18*catchUp+.29*aboard
    target.position.set(-.876+1.93*catchUp-2.049*aboard,.318+.483*sin(PI*aboard),.42)
    grab(target,1)
    palm.getWorldPosition(start)
    length.subVectors(target.position,start)
    arm.scale.y=length.length()
    arm.position.copy(start)
    arm.quaternion.setFromUnitVectors(up,length.normalize())
    arm.visible=fist.visible=arm.scale.y>.12
    palm.visible=!arm.visible
    join(target,catchUp,1.39)
  })
}

function bark(kind,api){
  const {cast,on,prop,model,ball,drift}=api
  if(kind==='reprise')return laboon(api,true)
  if(kind==='florian'){
    const shapes=model('Florian silhouettes',s=>florianShapes(s,{x:0,y:0},{x:-34,y:9}),0,-1.34,-2.49)
    shapes.scale.setScalar(.046)
    surf(api,-1.334,.24,3.52,0x345570)
    pier(api,1.06,-1.163,.23,2.43)
    const brook=cast('Brook',2.866,1.15,.269,-.521,'look-bark')
    const ship=api.ship(20,.859,-1.831,-1.181,.292)
    drift({name:'Florian mist',n:43,y:-1.507,h:2.819,w:3.64,s:.46,thin:1.96,colors:[0x8688a7,0x768395],alpha:.24,rate:.799,wind:.46,z:-.22})
    on(t=>{
      brook.rotation.y=-1.71+1.329*ease(t,.18,.79)
      brook.rotation.z=.149*sin(t*PI)
      ship.position.x=-2.43+1.116*t
      ship.rotation.z=.066*sin(9*t)
    })
    return
  }
  const swordsman=cast(zoro,2.727,.856,-.037,-.819)
  cast('Bartholomew Kuma',3.21,-1.79,.187,.672)
  api.floor(0x837986,0x41334d)
  const pain=prop('Paw of pain',0,.096,.841)
  const pulse=api.ring(pain,0xff5989)
  ball(pain,0xfb5589,0,-.084,0,.81,.663,.49,.42)
  for(let i=0;i<4;i++)ball(pain,0xff7792,(i-1.5)*.454,.627+.269*sin(PI*i/3),0,.216,.283,.221,.64)
  on(t=>{
    const enter=ease(t,.14,.76),absorb=ease(t,.621,.914)
    swordsman.position.x=1.311-1.121*enter
    swordsman.getObjectByName('Waist').rotation.x=.67*absorb
    swordsman.getObjectByName('Portrait').rotation.x=.52*absorb
    pain.scale.setScalar((1.116+sin(25*t)*.059)*(1-absorb))
    pulse.material.opacity=enter*.61
    pulse.scale.setScalar(1+enter*.316)
  })
}

export function escape(kind,api){
  api.shade(kind==='florian'?0x25314d:kind==='pain'?0x3e1834:0x113247,.959)
  switch(kind){
    case 'keel':case 'shipwright':return docks(kind,api)
    case 'burnFlag':case 'robin':return courthouse(kind,api)
    case 'apology':return apology(api)
    case 'florian':case 'pain':case 'reprise':return bark(kind,api)
    default:throw Error('Unknown Water 7 or Thriller Bark story '+kind)
  }
}
