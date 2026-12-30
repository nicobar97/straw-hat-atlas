import * as T from 'three'
import {crewAt} from '../../data/crew.js'
import {reachFor,luffy,zoro,ease,PI,sin,cream,ink,wood,gold,red,foam,sand,many} from './stage.js'
import {hat,surf,pier,crate,palms} from './harbor.js'

function handoff(kind,api){
  const {cast,model,prop,ball,on}=api
  const rescue=kind==='promise'
  const giver=rescue?cast('Shanks',3.08,.72,.15,-.72):cast(luffy,2.77,.87,.01,-.9,'look-east','solemn')
  const friend=rescue?cast(luffy,1.52,-.65,-.61,.71,'look-child'):cast('Nami',2.45,-.66,-.16,.52,'look-arlong')
  const recipient=friend.getObjectByName('Portrait')
  const donor=giver.getObjectByName(rescue?'Head':'Portrait')
  const hand=giver.getObjectByName(rescue?'Shoulder':'Right shoulder')
  const pass=reachFor(hand)
  const straw=hat(api,rescue?.94:.92)
  const brim=prop('Grip',.28,.083,.045,straw)
  const start=prop('Crown',0,.42,0,donor)
  const target=prop('Crown',0,.34,0,recipient)
  const p=new T.Vector3(),q=new T.Vector3()
  if(rescue){
    const beast=cast('Lord of the Coast',3.22,-1.7,-.12,.52)
    beast.position.z=-1.87
    const water=surf(api,-.3,1.43,3.35,0x2189af,1.49)
    const deck=pier(api,0,-1.37,0,4)
    on(t=>{
      const land=ease(t,.25,.49)
      beast.position.x=-1.53+sin(PI*t)*.46-.18*land
      beast.position.y=-.12+.42*sin(t*9)-.23*land
      beast.rotation.z=.12-.72*land
      beast.visible=t<.36
      beast.scale.setScalar(1-ease(t,.224,.36))
      deck.visible=land>.01
      deck.scale.x=deck.scale.z=.01+.99*land
      water.position.y-=1.29*land
      water.scale.y=1-.78*land
      friend.position.set(-.133-.59*land,-.43-.18*land,.38-.38*land)
      giver.position.x=.53+.19*land
      giver.rotation.z=.09+.17*sin(PI*t)
      giver.getObjectByName('Gryphon').visible=land>.7
      friend.rotation.z=-.49*(1-land)
    })
  }else{
    giver.getObjectByName('Straw hat').visible=false
    api.floor(0xc9a163,wood)
    for(const d of [-1,1]){
      const x=d*2.35
      model('Tangerine trunk',s=>s.drum(x,-1.43,-.86,.119,.086,1.56,wood))
      for(let j=0;j<4;j++)ball(api.root,j%2?0x336940:0x43894f,x+.4*sin(j*2.19),.26+.2*j,-.89,.59,.56,.42)
      for(let j=0;j<7;j++)ball(api.root,0xff8826,x+.54*sin(j*2.19),.04+j*.16,-.44,.092)
    }
    api.drift({name:'Rain',n:48,w:3.2,h:-3.67,wind:-.58,s:.083,y:2,z:1,alpha:.69,thin:.112,rate:2.86,colors:[foam]})
    on(t=>{
      const kneel=1-ease(t,.68,1)*.68
      friend.rotation.z=.13*kneel
      friend.getObjectByName('Waist').rotation.x=.47*kneel
      recipient.rotation.x=.12+.26*kneel
      giver.getObjectByName('Waist').rotation.z=.34*sin(t*PI)
      giver.getObjectByName('Left shoulder').rotation.x=1.386
    })
  }
  on(t=>{
    const f=ease(t,rescue?.43:.1,rescue?.795:.68)
    donor.rotation.x=.33
    start.getWorldPosition(p);target.getWorldPosition(q)
    straw.position.lerpVectors(p,q,f)
    straw.position.y+=.36*sin(f*PI)
    straw.rotation.set(.13+.17*f,0,-.091+.21*f)
    const hold=rescue?ease(t,.35,.47):ease(t,0,.098)
    pass(brim,hold*(1-ease(t,rescue?.82:.7,.98)),1.54)
  })
}

function courtyard({cast,model,on,floor,line}){
  floor(sand,wood)
  model('Marine courtyard',s=>{
    s.box(-1.04,-1.44,-.38,.22,3.35,.181,wood)
    s.box(-1.04,.63,-.38,1.93,.185,.181,wood)
    for(let i=0;i<13;i++)s.box((i-6)*.475,-1.36,-1.35,.46,i%2?1.82:2.15,.42,0x939693)
  })
  const captive=cast(zoro,2.72,-1,-.013,.29)
  const hero=cast(luffy,2.31,1.37,-.21,-.78,'look-east','solemn')
  const offer=reachFor(hero.getObjectByName('Right shoulder'))
  const swords=captive.getObjectsByProperty('name','Katana')
  const ropes=[-.02,.13,.24].map(y=>line(captive,0xbd863a,.037,[[-.38,y,.145],[0,y,.287],[.38,y,.145]]))
  const bundle=model('Three swords',s=>{
    for(let i=-1;i<=1;i++){
      s.drum(i*.14,-.96,0,.057,.058,1.14,i===-1?cream:ink)
      s.drum(i*.14,.16,0,.104,.104,.052,gold)
      s.drum(i*.14,.21,0,.034,.034,.314,i===-1?cream:0x70342e)
      for(let j=0;j<4;j++)s.drum(i*.14,.26+.076*j,0,.038,.038,.021,gold)
    }
  },.56,.23,.69)
  on(t=>{
    const accept=ease(t,.41,.83)
    for(const sword of swords)sword.visible=accept>.89
    for(const rope of ropes){rope.position.y=-1.15*accept;rope.visible=accept<.61}
    hero.position.x=1.48-.92*ease(t,.03,.54)
    hero.getObjectByName('Right shoulder').rotation.x=-1.31
    bundle.position.x=hero.position.x-.48-.67*accept
    bundle.rotation.z=.18+.49*accept
    bundle.visible=accept<=.89
    offer(bundle,1-accept,1.24)
    captive.rotation.y=.79-.53*accept
  })
}

function petShop(api){
  const {cast,model,floor,drift,on}=api
  floor(0xb78a60,wood)
  model('Pet food shop',s=>{
    s.box(.44,-1.36,-1.34,2.87,2.46,.86,0xe5bd86)
    s.box(.44,-1.36,-.87,.76,1.71,.12,0x863823)
    for(const d of [-1,1]){
      s.box(.44+d*.924,-.61,-.87,.661,.88,.13,0x3e6680)
      s.box(.44+d*.924,-.61,-.792,.049,.88,.04,cream)
    }
    for(let j=0;j<11;j++)s.box((j-5)*.291+.44,.43,-.64,.286,.22,.85,j%2?cream:red)
    for(let j=0;j<5;j++)s.box(.44,1.04+j*.095,-1.37,3.262-j*.61,.099,1.21,0xb44137)
    s.box(.44,.714,-.89,1.51,.448,.11,wood)
    for(const d of [-1,1])for(const k of [-1,1])s.drum(.44+d*.375,.928+k*.103,-.77,.102,.107,.099,cream)
    s.box(.44,.881,-.77,.75,.181,.113,cream)
  })
  const dog=cast('Chouchou',1.22,-.12,-.78,-.31)
  const hero=cast(luffy,2.53,-1.91,-.12,.96,'look-east','solemn')
  drift({name:'Fire',n:45,x:1.55,y:-1.22,z:-.45,h:2.69,w:.59,thin:.49,colors:[red,0xff6b18,gold],s:.26,rate:2.4})
  drift({name:'Soot',n:15,x:1.48,y:.28,z:-.59,h:1.81,w:.51,colors:[0x55464d],wind:.93,s:.33,alpha:.51})
  const bag=model('Last bag of food',s=>{
    s.loft(0,0,[[0,.172,cream],[.29,.156,0xcd9153],[.387,.088,cream],[.47,.112,0xa04836]])
    s.box(0,.134,.153,.17,.11,.015,red)
  },0,0,.56)
  on(t=>{
    const offer=ease(t,.24,.68)
    hero.getObjectByName('Waist').rotation.z=-.71*offer
    bag.position.set(-1.578+.83*offer,-.23-1.09*offer,.49)
    dog.rotation.y=-.24-.79*ease(t,.61,.92)
    dog.position.y=-.768+.065*sin(t*28)**2
  })
}

function treasure(api){
  const {model,on,cast}=api
  const hill=model('Treasure cliff',s=>{
    s.loft(1.13,-.65,[[-1.53,1.5,wood],[-1.06,1.21,0x975e3e],[.37,1.174,0xb68253],[.58,1.29,0x80a651]],11,0,.59,.09)
    s.loft(-1.28,0,[[-1.68,1.12,wood],[-1.36,1.54,0x658940]],11)
    for(let i=0;i<6;i++)s.drum(1.858+i*.116,-1.51,-.42,.25,.23,2.03-i*.29,i%2?0xc59162:0xa27551)
  })
  hill.rotation.x=.081
  const gaimon=cast('Gaimon',2.23,-1.36,-.21,.86)
  const lids=many(5,i=>crate(api,.203+i*.386,.612+.042*(i%2),-.293-(i%2)*.54,.59))
  const hero=cast(luffy,1.34,2.127,1.29,-.99)
  palms(api,-2.61,-1.42,-.49,1.49)
  on(t=>{
    for(const [i,lid] of lids.entries()){
      lid.parent.rotation.x=.25
      lid.rotation.x=-1.76*ease(t,.039+i*.117,.33+i*.117)
    }
    gaimon.rotation.z=.11-.23*ease(t,.45,.83)
    hero.getObjectByName('Waist').rotation.z=.26+.47*sin(t*PI)
  })
}

function departure(kind,api){
  const {ship,cast,on,model}=api
  const z=kind==='swordsman',syrup=kind==='merry',baratie=kind==='zeff'
  const id=z?1:syrup?4:5
  const crew=crewAt(id)
  const boat=ship(id,z?1.68:1.34,-1.263,-1.12,0,crew)
  const deck=boat.children[0].children[1]
  const boarder=deck.getObjectByName(z?zoro:syrup?'Usopp':'Sanji')
  const destination=boarder.position.clone()
  surf(api,-1.32,1.11)
  pier(api,1.87,-1.07,0,2.3)
  if(syrup){
    const kaya=cast('Kaya',2.42,2.045,.13,-.75)
    palms(api,2.79,-1.07,-.98,1.11)
    on(t=>{kaya.rotation.z=.21*sin(t*PI)})
  }else if(z){
    const koby=cast('Koby',1.98,2.05,-.09,-.59)
    on(t=>{koby.rotation.z=.12*sin(t*PI)})
  }else{
    cast('Zeff',2.92,2.39,.38,-.88)
    const cook=cast('Sanji',2.2,.96,.04,.74)
    cook.position.z=.29
    const waist=cook.getObjectByName('Waist')
    on(t=>{
      waist.rotation.x=1.34*ease(t,0,.42)*(1-ease(t,.64,.97))
      cook.visible=t<.81
    })
  }
  model('Mooring rope',s=>s.box(1.86,-.72,-.584,1.94,.027,.035,sand))
  const start=new T.Vector3()
  on(t=>{
    const f=ease(t,baratie?.81:.11,baratie?.98:.78)
    boat.rotation.z=.029*sin(t*PI*3)
    boat.position.x=-.96-.57*ease(t,.74,1)
    deck.worldToLocal(start.set(1.17,-1,0))
    boarder.visible=!baratie||t>=.81
    boarder.position.lerpVectors(start,destination,f)
    boarder.position.y+=.23*sin(PI*f)
  })
}

function loguetown(kind,api){
  const {model,cast,on,drift,prop,line}=api
  drift({name:'Squall',n:57,w:3.48,h:-4,wind:-1.25,s:.139,y:2,alpha:.68,thin:.072,rate:3,colors:[foam]})
  if(kind==='smoker'){
    api.floor(0x677a82,ink)
    const smoker=cast('Smoker',2.69,.55,-.03,-.82,'smoke')
    const dragon=cast('Monkey D. Dragon',2.96,1.63,.085,-.92)
    const hero=cast(luffy,2.25,-1.08,-.24,-1.18)
    drift({name:'Gust',n:22,s:.082,h:1.073,x:2,y:-.88,w:1.26,wind:-4.3,rate:1.65,thin:2,colors:[foam]})
    on(t=>{
      hero.position.x=-.89-ease(t,.26,.88)*1.71
      smoker.position.x=.35-.64*sin(t*PI)
      smoker.rotation.z=.41*sin(t*PI)
      dragon.position.x=1.81-.95*ease(t,.14,.53)
      dragon.rotation.z=.25*sin(PI*t)
    })
    return
  }
  const stand=model('Execution platform',s=>{
    for(const d of [-1,1])for(const k of [-1,1]){
      s.box(d*1.98,-1.68,k*.64,.18,2.54,.18,wood)
      s.box(d*1.68,-1.53,k*.64,.083,1.52,.083,0x604731)
    }
    s.box(0,-.58,0,4.87,.186,1.61,wood)
    for(let i=0;i<5;i++)s.box(.9,-1.59+i*.23,.59,.55,.049,.092,sand)
    for(const d of [-1,1])s.box(.9+d*.25,-1.65,.59,.058,1.21,.061,sand)
    for(const y of [.27,.69])s.box(0,y,-.61,4.33,.092,.122,0xbd8b60)
  })
  const hero=cast(luffy,1.89,-.52,.53,.26)
  const buggy=cast('Buggy',2.21,1,.734,-1.01)
  const bolt=prop('Lightning')
  for(const [r,c] of [[.094,gold],[.047,cream]]){
    const m=line(bolt,c,r,[[.3,2.84,0],[-.61,1.97,0],[-.21,1.86,0],[-.82,1.03,0],[-.52,1.06,0],[-1.186,-.38,0]])
    m.position.z=1.2-r
  }
  drift({name:'Wood splinters',n:21,s:.096,h:2.2,w:1.3,colors:[wood,gold],y:-.46,start:.398})
  on(t=>{
    const fall=ease(t,.48,.919)
    stand.rotation.z=.36*fall
    stand.position.y=-.83*fall
    hero.position.y=.53-.82*fall
    buggy.rotation.z=-.32-.59*fall
    buggy.position.x=1+.64*fall
    bolt.visible=t>.39&&t<.62&&!(t>.441&&t<.468)
  })
}

export function eastBlue(kind,api){
  api.shade(kind==='scaffold'||kind==='smoker'?0x161b30:0x123148,.949)
  switch(kind){
    case 'promise':case 'help':return handoff(kind,api)
    case 'courtyard':return courtyard(api)
    case 'chouchou':return petShop(api)
    case 'treasure':return treasure(api)
    case 'merry':case 'zeff':case 'swordsman':return departure(kind,api)
    case 'scaffold':case 'smoker':return loguetown(kind,api)
    default:throw Error('Unknown East Blue story '+kind)
  }
}
