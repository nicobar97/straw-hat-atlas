import * as T from 'three'
import {wingedShadows} from '../strange-seas.js'
import {luffy,zoro,chopper,PI,sin,cos,ease,lerp,wood,sand,cream,ink,foam,gold,red,many,reachFor,up} from './stage.js'
import {pier,surf,hat,palms,flag} from './harbor.js'

export function laboon(api,reprise=false){
  const {cast,model,prop,ball,line,on}=api
  const whale=cast('Laboon',3.42,.83,-.32,-.43)
  const head=whale.getObjectByName('Head')
  const crest=prop('Laboon’s promise',0,.491,.921,head)
  crest.rotation.x=-.48
  for(const d of [-1,1])line(crest,cream,.028,[[-.279,-.198*d,-.036],[0,0,.012],[.269,.207*d,-.053]])
  ball(crest,cream,0,0,.024,.153,.149,.029)
  for(const d of [-1,1])ball(crest,ink,d*.061,.015,.059,.038,.045,.009)
  const skullHat=hat(api,.42)
  crest.add(skullHat)
  skullHat.position.set(0,.068,.07)
  const actor=reprise?cast('Brook',3.06,-1.69,.311,.59,'look-bark'):cast(luffy,2.38,-1.14,-.034,.91)
  const brush=model('Paint brush',s=>{
    s.drum(0,-.178,0,.022,.021,.703,wood)
    s.drum(0,.5,0,.034,.05,.106,gold)
    s.drum(0,.606,0,.063,.029,.18,cream)
  })
  const paint=reachFor(actor.getObjectByName('Right shoulder'))
  const wrist=actor.getObjectByName('Right shoulder')?.getObjectByName('Hand')
  if(!reprise){
    model('Twin Cape lighthouse',s=>{
      s.drum(-2.51,-1.39,-1.5,.51,.19,2.39,cream,16)
      for(let j=0;j<3;j++)s.drum(-2.51,-.89+j*.71,-1.5,.46-.096*j,.42-.096*j,.17,red,16)
      s.drum(-2.51,1,-1.5,.35,.33,.13,ink,16)
      s.drum(-2.51,1.13,-1.5,.209,.209,.418,gold,16)
      s.drum(-2.51,1.54,-1.5,.331,0,.296,red,16)
    })
  }
  pier(api,-1.67,-1.21,1.83,2.11)
  surf(api,-1.369,1.91,3.35,0x2189af,.614)
  const end=new T.Vector3(),start=new T.Vector3(-.69,-.27,.53),tip=new T.Vector3()
  on(t=>{
    whale.rotation.y=-.45+.37*ease(t,.11,.73)
    whale.position.y=-.14+.27*ease(t,0,.45)+sin(t*12)*.064
    actor.rotation.z=-.19*sin(t*PI)
    crest.scale.setScalar(reprise?1:ease(t,.17,.68))
    brush.visible=!reprise
    if(reprise)return
    crest.getWorldPosition(tip)
    const f=ease(t,0,.237)*(1-ease(t,.714,.976))
    end.copy(tip)
    end.x-=.67+.1*sin(t*23);end.y-=.37
    end.z=.76
    brush.position.lerpVectors(start,end,f)
    paint(brush,1,1.64)
    wrist.getWorldPosition(brush.position)
    tip.sub(brush.position)
    brush.scale.y=lerp(1,tip.length()/.78,f)
    tip.normalize().lerp(up,1-f).normalize()
    brush.quaternion.setFromUnitVectors(up,tip)
  })
}

function whisky(kind,api){
  const {cast,prop,model,on}=api
  api.floor(sand,wood)
  api.island(10,1.63,.18,-1.28,-3)
  if(kind==='vivi'){
    const princess=cast('Nefertari Vivi',2.73,.19,-.04,-.32)
    const igaram=cast('Igaram',2.54,1.65,-.104,-.46)
    const crew=cast('Nami',2.32,-1.61,-.19,.84)
    on(t=>{
      igaram.rotation.z=.38*ease(t,.16,.63)
      princess.rotation.y=-1.24+.98*ease(t,.05,.64)
      crew.rotation.z=-.16*sin(t*PI)
    })
    return
  }
  const guest=cast(zoro,2.49,-.24,-.09,.61)
  const hunters=['Miss Monday','Mr. 9','Igaram'].map((name,i)=>cast(name,2.11,(i-1)*2.12,-.29,(1-i)*1.12))
  hunters[1].position.z=-1.31
  const table=prop('Welcome banquet',0,-1.34,.83)
  model('Cups and bottles',s=>{
    for(const d of [-1,1])s.box(d*1.52,0,0,.14,.82,.16,wood)
    s.box(0,.82,0,3.98,.119,.62,0xb37445)
    for(let i=0;i<6;i++){
      const x=-1.51+i*.587
      s.drum(x,.94,0,.091,.077,.252,i%2?0x457b51:gold,10)
      s.drum(x,1.19,0,.088,.038,.053,cream)
    }
  },0,0,0,table)
  on(t=>{
    const f=ease(t,.316,.644)
    table.scale.y=1-f
    table.rotation.x=.87*f
    table.visible=f<.95
    for(const [i,hunter] of hunters.entries()){
      hunter.position.x=(i===1?-1.28:(i-1)*2.24)*(1.43-f*.52)
      hunter.rotation.z=(i-1)*.28*f
    }
    guest.rotation.y=-.9+f*1.94
    guest.getObjectByName('Sword shoulder').rotation.x=-1.03*f
  })
}

function giants(kind,api){
  const {cast,model,prop,on,ball,ring}=api
  if(kind==='wax'){
    api.floor(0xc0ad8e,wood)
    const trapped=[zoro,'Nami','Nefertari Vivi'].map((name,i)=>cast(name,2.33,(i-1)*1.04,-.17))
    const shell=model('Wax seal',s=>{
      for(let j=-1;j<=1;j++){
        s.drum(j*1.04,0,0,.46,.303,1.28,cream,13)
        for(let i=0;i<6;i++)s.drum(j*1.04+.28*sin(i),.84,.28*cos(i),.13,.061,.4+i%3*.16,0xfffaeb)
      }
    },0,-1.342,0)
    const candle=model('Candle set',s=>{
      s.drum(0,-1.3,-1.21,.32,.232,3.06,cream,15)
      s.box(0,1.31,-.76,3.42,.155,.238,cream)
      for(let i=-1;i<=1;i++)s.drum(i*1.41,1.45,-.76,.126,.107,.323,cream)
    })
    for(let i=-1;i<=1;i++)ball(candle,gold,i*1.41,1.92,-.76,.082,.201,.081)
    cast('Mr. 3',1.88,2.24,-.46,-.72)
    api.drift({name:'Falling wax',n:37,w:1.55,y:1.31,z:.49,h:-2.46,rate:2.6,s:.069,thin:.58})
    on(t=>{
      candle.rotation.y=.27*sin(PI*t*4)
      shell.scale.y=.39+1.06*t
      for(const actor of trapped)actor.rotation.z=.11*sin(t*21)*(1-t)
    })
    return
  }
  const duel=kind==='giants'
  const pair=[cast('Dorry',3.05,-1.78,.17,1.06),cast('Brogy',2.98,1.78,.13,-1.08)]
  let merry
  const target=prop('Island Eater',0,0,-2.36)
  if(duel){
    api.floor(0x82aa51,wood)
    api.island(11,1.49,-.51,-1.18,-4)
  }else{
    surf(api,-1.22,1.45)
    api.torus(target,0x737453,0,.1,0,1.69,.531).scale.y=.884
    api.torus(target,0xda977c,0,.04,.514,1.62,.171).scale.y=.9
    const tunnel=api.shape(target,new T.RingGeometry(1,1.65,56),0x4c2639)
    tunnel.position.z=.478
    tunnel.scale.y=.886
    tunnel.name='Hakoku opening'
    const points=tunnel.geometry.attributes.position
    on(t=>{
      const gap=.002+1.24*ease(t,.27,.54)
      for(let j=0;j<=56;j++){
        const a=j*PI/28
        points.setXY(j,gap*cos(a),gap*sin(a))
      }
      points.needsUpdate=true
    })
    for(const d of [-1,1]){
      ball(target,cream,d*1.21,1.266,.62,.282,.294,.15)
      ball(target,ink,d*1.21,1.264,.78,.128,.16,.064)
    }
    for(let i=0;i<23;i++){
      const a=i/23*PI*2
      ball(target,cream,1.51*cos(a),.04+1.324*sin(a),.91,.094,.22,.123).rotation.z=a-PI/2
    }
    merry=api.ship(11,.57,0,-.91,-.97)
  }
  const wave=ring(target,foam,.067)
  wave.position.z=1.27
  on(t=>{
    const hit=duel?(1-cos(t*4*PI))*.5:ease(t,.12,.43)
    pair.forEach((g,i)=>{
      const side=i*2-1
      g.position.x=side*(duel?1.67-.74*hit:2.14+.27*hit)
      g.rotation.z=side*.29*hit
      const arm=g.getObjectByName('Shoulder')
      if(arm)arm.rotation.x=-.48-1.08*hit
    })
    const f=duel?t*2%1:ease(t,.29,.88)
    wave.visible=f>.289&&f<1
    wave.scale.setScalar((f-.28)*3.58)
    wave.material.opacity=(1-f)*1.6
    if(merry){
      const cross=ease(t,.38,.96)
      target.position.y=-.08*cross
      merry.position.y=-.58-.29*cross
      merry.scale.setScalar(.14+1.07*cross)
      merry.rotation.y=-1.41+.97*cross
      merry.visible=t>.39
    }
  })
}

function drum(kind,api){
  const {cast,on}=api
  api.floor(0xe4f6ff,0x628cac)
  api.drift({name:'Snow',y:1.97,z:1.26,h:-3.63,w:3.26,n:46,wind:.46,rate:1.79,s:.05})
  if(kind==='flag'){
    const hero=cast(luffy,2.71,-.43,-.01,-.76)
    const cloth=flag(api,-1.26,-1.41,.2,'cherry',1.27)
    const pole=cloth.parent
    on(t=>{
      const hit=ease(t,.37,.45)*(1-ease(t,.52,.76))
      pole.rotation.z=-.24*hit
      hero.rotation.z=.22+.26*hit
    })
  }else{
    const doctor=cast(chopper,1.64,.18,-.56,.63)
    cast('Kureha',2.77,-1.91,.02,.72)
    cast(luffy,2.58,1.92,-.08,-.91)
    on(t=>{
      doctor.position.x=-.83+1.95*ease(t,.1,.79)
      doctor.position.y=-.56+.36*Math.abs(sin(PI*t*3))
      doctor.rotation.z=.18*sin(PI*t*3)
    })
  }
}

function alabasta(kind,api){
  const {model,cast,prop,on,ball,line}=api
  if(kind==='desert'){
    api.floor(0xe8c476,0xa67653)
    const towns=prop('Sandy Island')
    // Three different skylines, in the order the travellers see them.
    model('Nanohana',s=>{
      for(let i=-2;i<=2;i++){
        const h=.71+.193*(2-Math.abs(i))
        s.box(i*.614,-1,-1.67,.68,h,.624,i%2?0xe8b96c:cream)
        s.loft(i*.614,-1.67,[[h-1,.296,0x2879a1],[h-.901,.326,0x5bb2c3],[h-.716,.238,0x56b1b1],[h-.53,0,gold]],12)
        for(const d of [-1,1])s.box(i*.614+d*.129,h-1.42,-1.344,.097,.238,.041,ink)
        for(let j=0;j<4;j++)s.box(i*.614+(j-1.5)*.147,h-1.58,-1.209,.146,.11,.41,j%2?red:cream)
      }
    },-3.23,0,0,towns)
    model('Rain Dinners',s=>{
      s.drum(0,-.99,-1.31,1.37,.898,.926,0x954933,4,PI/4)
      s.drum(0,-.071,-1.31,.974,0,1.23,0x58a7aa,4,PI/4)
      s.box(0,-1,-.375,.429,.812,.13,0x652840)
      for(let j=-1;j<=1;j+=2){
        s.box(j*.479,-.784,-.517,.233,.43,.167,0x376b8e)
        s.box(j*.479,-.361,-.489,.267,.059,.186,gold)
      }
      for(let j=0;j<4;j++)s.drum(0,-.021+j*.217,-1.31,1.016-.192*j,.982-.192*j,.042,gold,4,PI/4)
      // The golden crocodile stretches across the pyramid.
      s.box(0,1.097,-1.31,1.24,.211,.309,gold)
      s.box(.617,1.109,-1.31,.514,.074,.263,0xffd25a)
      s.box(.446,1.223,-1.31,.299,.165,.312,0xffd25a)
      s.box(.473,1.311,-1.148,.051,.041,.018,ink)
      for(let i=0;i<5;i++)s.drum(-.509+i*.159,1.288,-1.311,.092,0,.116,gold,4)
      s.box(-.739,1.163,-1.31,.496,.113,.155,gold)
    },0,0,0,towns)
    model('Alubarna',s=>{
      s.drum(0,-1.119,-1.21,1.27,1.068,1.081,0xc0865c,12)
      for(let i=-2;i<=2;i++){
        const x=i*.37,h=1.47-.25*Math.abs(i)
        s.drum(x,0,-1.21,.238,.174,h,cream)
        s.drum(x,h-.16,-1.21,.256,.256,.061,gold,13)
        for(let j=0;j<2;j++)s.box(x,h-.406-j*.275,-1.017,.087,.17,.052,0x3e6680)
        s.loft(x,-1.21,[[h,.17,0x3784ae],[h+.151,.24,0x5bb8c9],[h+.49,0,0x3587aa]],10)
      }
    },3.23,0,0,towns)
    const hero=cast(luffy,1.41,-.712,-.66,.86)
    const vivi=cast('Nefertari Vivi',1.53,.61,-.61,.62)
    on(t=>{
      towns.position.x=2.27-4.54*ease(t,.06,.94)
      towns.children.forEach(town=>{
        const d=Math.abs(town.position.x+towns.position.x)
        town.visible=d<3.19
        town.scale.setScalar(1-.99*ease(d,1.77,3.21))
        town.position.y=town.scale.x-1
      })
      hero.position.y=-.66+.066*Math.abs(sin(PI*t*8))
      vivi.position.y=-.61+.063*Math.abs(cos(PI*t*8))
    })
    return
  }
  const shore=cast('Nefertari Vivi',1.58,.04,.7,-.19)
  shore.position.z=-2
  model('Nanohana coast',s=>{
    s.loft(0,-2,[[-.33,2.87,0xb27848],[-.18,2.738,sand],[.234,2.21,0xffda96]],16,0,.58)
  })
  palms(api,-1.937,.237,-2.68,.78)
  surf(api,-.27,-.56,3.19)
  pier(api,0,-1.482,1,5.74)
  model('Stern rail',s=>{
    for(let i=0;i<6;i++)s.box((i-2.5)*.844,-1.48,1.33,.115,.39,.123,wood)
    s.box(0,-1.302,1.37,5.36,.129,.117,0xc2833a)
    s.box(0,-1.168,1.37,5.36,.036,.119,gold)
  })
  // Frame the gesture from astern. Each arm has a thumb, knuckles, a
  // rolled cuff and a crossed mark on the inner forearm, facing the quay.
  const sleeves=[ink,0x99713e,red,0x75503b,0x4d843a,0x5bbee0]
  const arms=sleeves.map((sleeve,i)=>{
    const g=prop('X mark',(i-2.5)*.844,-1.458,1.16)
    const skin=i===3?0xab7454:i===1?0xe99d5f:0xfab780
    model('Sleeve',s=>{
      s.drum(0,0,0,.189,.149,.59,sleeve,12)
      s.drum(0,.51,0,.187,.18,.107,cream,12)
      s.drum(0,.61,0,.153,.124,.824,skin,14)
      s.drum(0,1.38,0,.157,.211,.309,skin,12)
      for(let j=0;j<4;j++)s.drum((j-1.5)*.094,1.55,.091,.061,.055,.18,skin,9)
      s.drum(.134,1.47,.129,.072,.077,.16,skin,9)
    },0,0,0,g)
    if(i===3)for(const d of [-1,1])ball(g,0x523126,.088*d,1.611,0,.119,.183,.165)
    for(const d of [-1,1])line(g,ink,.028,[[-.101,1.002-.146*d,.104],[0,1.002,.155],[.101,1.002+.146*d,.104]])
    return g
  })
  on(t=>{
    arms.forEach((g,i)=>{
      const lift=ease(t,.043+.019*i,.403+.017*i)
      g.rotation.x=-1.21*(1-lift)
      g.rotation.z=-.056*(i-2.5)
      g.scale.y=i===3?.79:1+.058*cos(i)
    })
    shore.position.y=.99-.194*ease(t,.51,.98)
    shore.scale.setScalar(1-.263*ease(t,.51,.98))
  })
}
function jaya(api){
  const figures=api.model('Winged shadows',s=>wingedShadows(s,{x:0,y:0}),0,-1.23,-1.99)
  const boat=api.ship(14,.79,-1.14,-1.04,.58)
  surf(api,-1.29,1.22)
  api.drift({name:'High fog',n:25,y:-1.22,z:-1,w:2.96,h:1.49,wind:.79,colors:[0xc4e8f1],s:.38,thin:1.52,alpha:.28,rate:.76})
  api.on(t=>{
    figures.scale.setScalar(.032+.029*ease(t,.09,.78))
    boat.position.x=-1.24+2.38*t
    boat.rotation.z=.17*sin(PI*t*4)
  })
}

function bell(api){
  const {cast,model,prop,on,ball,ring,torus}=api
  const cricket=cast('Mont Blanc Cricket',1.91,-2.14,-.329,.727)
  pier(api,-2.12,-1.35,.17,1.83)
  surf(api,-1.41,.4)
  model('Shandora belfry',s=>{
    for(const d of [-1,1]){
      s.drum(.79+d*1.117,-.628,-.88,.153,.102,2.4,0xc69026,10)
      s.drum(.79+d*1.117,1.62,-.88,.206,.206,.196,0xffdb77)
      for(let j=0;j<4;j++)s.drum(.79+d*1.117,-.428+j*.442,-.88,.173,.169,.065,gold)
    }
    s.box(.79,1.75,-.88,2.82,.152,.27,gold)
  })
  const g=prop('Golden bell',.79,1.77,-.786)
  model('Bell',s=>{
    s.loft(0,0,[[-1.81,.846,0xb9680b],[-1.713,.862,gold],[-1.619,.733,0xffdb56],[-1.49,.592,0xb8660e],
      [-1.23,.527,0xf5b22f],[-.699,.517,gold],[-.38,.458,0xfdd06f],[-.192,.27,gold],[-.121,.093,0xd18f1f]],29)
    for(let i=0;i<11;i++)s.drum(.497*cos(i*.571),-.94,.497*sin(i*.571),.056,.054,.107,0xb96520,6)
    s.drum(0,-.153,0,.097,.097,.176,gold)
  },0,0,0,g)
  for(const y of [-.558,-1.08,-1.182])torus(g,0xffe890,0,y,0,.543,.022).rotation.x=PI/2
  ball(g,gold,0,-1.811,0,.158,.17,.162)
  for(let i=0;i<8;i++)ball(api.root,i%2?foam:cream,(i-3.5)*.49,-.596,-.78,.566,.213+.139*sin(i*3),.503)
  const waves=many(4,()=>ring(g,0xffed86,.017))
  on(t=>{
    g.rotation.z=.517*sin(PI*t*4)*sin(PI*t)
    cricket.rotation.z=.191*ease(t,.194,.67)
    waves.forEach((m,i)=>{
      const f=(t*1.44+i*.25)%1
      m.position.set(0,-1.16,0)
      m.scale.set(1+2.33*f,.43+.54*f,1)
      m.material.opacity=(1-f)*.78
    })
  })
}

function davy(kind,api){
  const {model,cast,on}=api
  const race=kind==='race'
  const foxy=cast('Foxy',2.24,2.08,.04,-1.041)
  const doctor=cast(chopper,1.36,-.79,-.397,.56)
  const hero=cast(luffy,2.21,-1.9,.05,.91,race?'look-east':'look-afro')
  surf(api,-1.292,.864)
  const rafts=[-1,1].map(d=>model('Donut Race raft',s=>{
    for(let i=0;i<4;i++)s.box(0,0,(i-1.5)*.29,2.242,.191,.282,wood)
    for(const k of [-1,1])s.box(k*.674,-.042,0,.087,.266,1.23,sand)
    s.drum(.98*d,0,-.554,.027,.027,2.649,wood)
    for(let i=0;i<6;i++)for(let j=0;j<4;j++)s.box(d*(1.042+i*.096),2.22+j*.106,-.55,.096,.106,.019,(i+j)%2?cream:ink)
  },d*1.649,-1.282,-.11))
  on(t=>{
    const f=ease(t,.28,.8)
    rafts.forEach((raft,i)=>{
      raft.rotation.z=.065*sin(PI*4*t+i*.76)
      raft.position.y=-1.284+.088*sin(t*12+i*.76)
    })
    hero.position.y=rafts[0].position.y+1.327
    foxy.position.y=rafts[1].position.y+1.33
    doctor.position.x=(race?1:-1)*lerp(-.857,.93,f)
    doctor.position.y=-.394+.72*sin(PI*f)
    doctor.rotation.z=.243*sin(t*PI*3)
  })
}

export function paradise(kind,api){
  api.shade(kind==='shadows'?0x7797af:0x123253,.962)
  switch(kind){
    case 'laboon':return laboon(api)
    case 'vivi':case 'ambush':return whisky(kind,api)
    case 'giants':case 'wax':case 'hakoku':return giants(kind,api)
    case 'flag':case 'doctor':return drum(kind,api)
    case 'desert':case 'crosses':return alabasta(kind,api)
    case 'shadows':return jaya(api)
    case 'bell':return bell(api)
    case 'race':case 'wager':return davy(kind,api)
    default:throw Error('Unknown Paradise story '+kind)
  }
}
