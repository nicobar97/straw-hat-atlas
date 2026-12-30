import * as T from 'three'
import {crewAt} from '../../data/crew.js'
import {voyage} from '../voyage.js'
import {luffy,zoro,ease,sin,cos,PI,foam,ink,cream,red,gold,up} from './stage.js'
import {surf,pier} from './harbor.js'

function grove(kind,api){
  const {cast,ball,torus,model,root,on}=api
  api.floor(0x73936a,0x443c44)
  model('Mangrove roots',s=>{
    for(const d of [-1,1]){
      s.loft(2.642*d,-1.56,[[-1.28,.92,0x644840],[-.83,.422,0x75804b,.26*d],[1.637,.33,0x91aa58,.32*d]],9)
      s.loft(2.75*d,-1.56,[[1.27,.736,0x41694a],[1.71,.977,0x4c8f49],[2.12,.263,0x8db659]],11,0,1,.42)
    }
  })
  for(let i=0;i<11;i++){
    const b=torus(root,foam,2.88*sin(i*7.41),0,-1.19,.079+i%4*.044,.008)
    on(t=>{b.position.y=3.56*((i*.365+t*.79)%1)-1.44})
  }
  if(kind==='pacifista'){
    const cyborg=cast('Bartholomew Kuma',3.24,1.486,.221,-.691,'base','pacifista')
    const hero=cast(luffy,2.368,-1.36,-.176,.915,'look-grove','solemn')
    const port=cyborg.getObjectByName('Laser emitter')
    const ray=model('PX-1 beam',s=>s.drum(0,0,0,.043,.039,1,0xffd457,9))
    const star=ball(root,0xffffbd,0,0,0,.164)
    const target=new T.Vector3(-2.87,-1.13,.061)
    on(t=>{
      const shot=ease(t,.27,.39)
      port.getWorldPosition(star.position)
      star.position.z+=.11
      star.scale.setScalar(.068+.088*sin(t*24)**2+.13*(1-shot))
      ray.position.copy(star.position)
      ray.scale.y=ray.position.distanceTo(target)*shot
      ray.quaternion.setFromUnitVectors(up,target.clone().sub(ray.position).normalize())
      ray.visible=t>.276&&t<.619
      hero.rotation.z=-.42+.76*shot
      hero.position.set(-1.27-.88*shot,-.21+.997*sin(PI*ease(t,.207,.748)),.49)
    })
  }else{
    const admiral=cast('Borsalino',2.94,1.64,.113,-1.13,'light')
    const master=cast('Silvers Rayleigh',2.681,-.186,-.017,.887)
    const swordsman=cast(zoro,2.13,-1.149,-.938,.59)
    const hero=cast(luffy,1.881,-2.14,-.38,1.046,'look-grove','solemn')
    swordsman.position.z=.83
    const light=ball(root,gold,.46,.017,.813,.33,.33,.261,.81)
    const streak=torus(root,0xffea92,.46,.017,.814,.57,.031)
    const hip=admiral.getObjectByName('Kicking hip')
    on(t=>{
      const f=ease(t,.11,.467),fall=ease(t,.58,.917)
      hero.rotation.z=-.21-.247*f
      swordsman.rotation.z=1.374+.077*f
      master.position.x=-1.52+1.469*f
      master.position.y=-.04+.224*sin(PI*f)
      master.rotation.z=-.41*f+.26*fall
      admiral.position.x=1.78-.57*f+.75*fall
      hip.rotation.x=-1.39*f+.933*fall
      light.scale.setScalar(.44*sin(PI*ease(t,.35,.714)))
      streak.visible=t>.396&&t<.81
      streak.scale.setScalar(.26+ease(t,.397,.81)*1.3)
    })
  }
}

function brand(api){
  const {cast,on,model}=api
  api.floor(0xc5a17d,0x874936)
  const sister=cast('Boa Sandersonia',2.54,.22,-.075,.23,'anaconda')
  cast('Boa Hancock',2.701,2.079,-.034,-.86)
  const protector=cast(luffy,2.17,-1.788,-.25,.871,'look-lily','solemn')
  protector.position.z=.66
  model('Kuja arena',s=>{
    for(let i=-7;i<=7;i++){
      s.box(i*.393,-1.391,-1.77,.38,1.5,1.16,0xbd866d)
      s.box(i*.393,.1,-1.77,.394,.156,1.23,0xe6bc89)
      if(i%3===0)s.drum(i*.392,.19,-1.77,.148,.111,1.26,0xcc3a33,8)
    }
  })
  on(t=>{
    const f=ease(t,.126,.496)
    sister.rotation.y=.23+2.99*f
    sister.rotation.z=-.69*f
    protector.position.x=-1.49+1.753*f
    protector.position.y=-.283+.533*f+.871*sin(f*PI)
    protector.rotation.set(.13*f,.777+1.92*f,-1.21*f)
    for(const [i,n] of ['Left shoulder','Right shoulder'].entries())protector.getObjectByName(n).rotation.z=(i?1:-1)*1.123*f
  })
}

function prison(kind,api){
  const {cast,model,drift,ball,root,prop,on}=api
  const snow=kind==='respite',gate=kind==='sacrifice'
  api.floor(snow?0xe8f5ff:0x715b65,ink)
  const prison=model('Impel Down',s=>{
    for(let i=-7;i<=7;i++)s.drum(i*.416,-1.34,-1.786,.083,.086,3.271,snow?0x73909f:0x3e3442)
    for(const y of [-.99,1.63])s.box(0,y,-1.81,6.21,.161,.16,0x434054)
    for(const d of [-1,1]){
      s.box(d*2.83,-1.43,-1.563,.548,3.51,.624,snow?0x74a7c7:0x86757d)
      for(let j=0;j<7;j++)s.box(d*2.83,-1.316+j*.493,-1.571,.617,.073,.713,snow?foam:0x43384a)
    }
  })
  if(gate){
    const ally=cast('Bon Clay',2.46,.17,-.128,-.92)
    const disguise=cast('Magellan',3.08,.17,.176,-.88)
    const lever=prop('Gate lever',-1.026,-.36,.41)
    model('Control panel',s=>{
      s.box(-1.103,-1.451,.382,1.074,.943,.736,0x344452)
      s.box(-1.103,-.508,.382,1.194,.127,.826,0x878a8b)
      for(let i=0;i<3;i++)s.box(-1.427+.296*i,-.832,.761,.142,.098,.039,i===0?red:gold)
    })
    model('Handle',s=>s.drum(0,0,0,.044,.044,.672,0xb6b9b7),0,0,0,lever)
    ball(lever,red,0,.691,0,.137)
    const flash=api.ring(root,0xfdddff,.063)
    on(t=>{
      const f=ease(t,.183,.579)
      flash.visible=f>0&&f<1
      flash.position.z=.92
      flash.scale.setScalar(sin(PI*f)*1.48)
      ally.visible=f<.5;disguise.visible=!ally.visible
      lever.rotation.z=-.787+1.53*ease(t,.51,.856)
      disguise.rotation.z=.421*ease(t,.536,.823)
    })
    return
  }
  const hero=cast(luffy,2.36,snow?-.961:1.415,-.22,-1.086,'look-prison','solemn')
  const poison=prop('Poison',0,0,.01,hero)
  for(let i=0;i<17;i++)ball(poison,0x852bb4,.268*sin(i*4),.84-i*.071,.173+.059*cos(i),.053,.091,.065,.713)
  if(snow){
    const friend=cast('Bon Clay',2.456,-1.687,-.072,.983)
    const savior=cast('Emporio Ivankov',3.176,1.795,.256,-.68)
    hero.position.z=.521
    drift({name:'Level Five',y:1.94,w:3.41,h:-3.341,n:46,wind:.56,z:.419,s:.072,rate:2})
    const entrance=model('Level 5.5',s=>{
      for(const d of [-1,1])s.box(.977+d*.761,-1.34,-1.871,.193,3.069,.222,0xcf558b)
      s.box(.977,1.624,-1.871,1.93,.178,.371,gold)
      s.box(.977,-1.27,-1.899,1.428,2.89,.16,0x84236f)
    })
    on(t=>{
      const f=ease(t,.06,.794)
      hero.rotation.z=1.23
      hero.position.set(-1.594+1.948*f,-.757+.178*f,.449)
      friend.position.x=-2.421+1.532*f
      friend.rotation.z=.343-.546*f
      prison.position.x=-1.391*f
      savior.position.x=2.153-.656*f
      const visible=ease(t,.29,.573)
      entrance.scale.x=savior.scale.x=visible
      poison.scale.setScalar(1-.8*f)
    })
  }else{
    const warden=cast('Magellan',3.18,-1.592,.197,.847,'venom')
    const pool=ball(root,0x8e26b0,.09,-1.238,.008,2.3,.192,.914,.74)
    drift({name:'Venom',n:24,w:2.22,y:-1.22,h:1.821,s:.126,colors:[0xab46ca,0xd66df6],rate:1.6})
    on(t=>{
      const f=ease(t,.16,.803)
      warden.rotation.z=-.206*sin(PI*t)
      poison.scale.setScalar(f)
      pool.scale.x=.6+1.74*f
      hero.position.y=-.236-.679*f
      hero.rotation.z=-1.318*f
    })
  }
}
function message(api){
  const {cast,model,prop,line,on}=api
  const hero=cast(luffy,2.577,-1.59,-.068,.558,'look-training','solemn')
  pier(api,-1.34,-1.39,.14,3.54)
  surf(api,-1.618,.17)
  const bell=model('Ox Bell',s=>{
    s.loft(0,0,[[-1.3,.615,0x956b44],[-1.209,.613,0xb98545],[-1.1,.513,gold],
      [-.567,.321,0xd18d37],[-.278,.296,0xf5c766],[-.126,.165,0xe3aa38],[-.101,.061,gold]],18)
    s.box(0,-.116,0,.137,.246,.136,ink)
  },-2.502,1.743,-.816)
  const paper=prop('News Coo edition',1.053,0,.31)
  model('Newspaper',s=>{
    s.box(0,-1.39,0,2.769,2.78,.036,0xe8cda1)
    s.box(0,1.079,.023,2.536,.186,.012,ink)
    s.box(0,.962,.026,2.571,.056,.012,ink)
    for(let i=0;i<8;i++){
      const w=.41+.346*s.random()
      s.box(-1.273+w/2,.779-i*.221,.026,w,.056,.014,0x986942)
      s.box(1.278-w/2,.779-i*.221,.026,w,.056,.014,0x986942)
    }
    s.box(0,-1.173,.026,2.414,.066,.013,ink)
    s.loft(0,.142,[[-1.033,.403,0xbc6c43],[-.272,.337,0xf2a36f],[.683,.449,0xf7b379],[.898,.208,0xf9bc82]],16,0,.476)
    s.box(0,-.973,.369,.867,.115,.049,cream)
  },0,0,0,paper)
  // Inked strokes on the magnified photograph remain legible on a phone.
  const strokes=[
    [[-.21,.189],[.163,.189],[.154,.013],[-.093,0],[.168,-.016],[.183,-.184],[-.207,-.184]],
    [[-.178,-.185],[-.178,.175],[.094,.157],[.181,.042],[.158,-.104],[.052,-.188],[-.178,-.185]],
    [[-.186,.156],[.021,.193],[.178,.129],[.107,.018],[-.18,-.152],[.152,-.152]],
    [[-.193,.174],[0,.02],[.181,.174],[0,.02],[0,-.189]]
  ]
  for(const [i,points] of strokes.entries())line(paper,ink,.034,points.map(([x,y])=>[x,y+.662-i*.415,.386]))
  const strike=prop('Crossed-out 3D',0,.463,.429,paper)
  for(const d of [-1,1])line(strike,0x9e161f,.044,[[-.359,-d*.412,0],[0,0,0],[.359,d*.412,0]])
  on(t=>{
    paper.rotation.z=-.109+.04*sin(t*PI)
    paper.position.y=-2.211*(1-ease(t,0,.342))
    paper.visible=t>.03
    strike.scale.setScalar(ease(t,.293,.48))
    bell.rotation.z=.39*sin(t*PI*8)*(1-ease(t,.32,.71))
    hero.getObjectByName('Portrait').rotation.x=.267+.21*ease(t,.27,.711)
  })
}

function scattered(api){
  // Match each person to the existing atlas destination. These are eight
  // separate models, with a pre-reunion crew figure standing in front.
  const ids=[56,61,57,59,48,54,58,60]
  const members=crewAt(21).filter(m=>m.slot>0)
  const v=voyage(21,undefined,false,members)
  api.cleanup.push(()=>v.dispose())
  const crew=api.prop('Scattered crew')
  for(const [i,id] of ids.entries()){
    const x=(i%4-1.5)*1.734,y=i<4?.471:-1.417
    const site=api.island(id,.659,x,y,-1.65)
    const actor=v.crew.getObjectByName(members[i].name)
    crew.add(actor)
    actor.rotation.y=-.22
    const ray=api.ring(crew,foam,.023)
    ray.rotation.x=.59
    ray.position.set(x,y+.27,-.32)
    api.on(t=>{
      const land=ease(t,i*.064,i*.064+.284)
      site.position.y=y-(1-land)*.452
      site.rotation.y=.19*sin(t*PI+i)
      actor.position.set(x+.331,y+.01+(1-land)*.64,.216)
      actor.scale.setScalar(land*(i===4?.63:i===7?1.043:.961))
      ray.visible=land>0&&land<1
      ray.material.opacity=1-land
      ray.scale.setScalar(.246+.646*land)
    })
  }
}

export function separation(kind,api){
  api.shade(kind==='venom'?0x381a41:0x1a2844,.962)
  switch(kind){
    case 'pacifista':case 'rescue':return grove(kind,api)
    case 'secret':return brand(api)
    case 'venom':case 'respite':case 'sacrifice':return prison(kind,api)
    case 'message':return message(api)
    case 'scattered':return scattered(api)
    default:throw Error('Unknown separation story '+kind)
  }
}
