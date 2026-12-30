import {PI,cos,sin,wood,ink,cream,red,gold,foam,many} from './stage.js'

// Piers and surf are layered, so the water can roll up in front of a
// swimmer, a prow or a mooring without cutting into the distant coast.
export function surf({model,on},y=-1.24,z=.91,width=3.35,color=0x2189af,depth=.4){
  const water=model('Swell',s=>{
    s.loft(0,0,[[-depth,width*.85,0x19567d],[-depth*.67,width*.941,0x17688c],[-.18,width,0x24729d],[0,width,color]],36,0,.39)
    for(let i=0;i<36;i++){
      const u=s.random()*2-1,w=.06+s.random()*.37
      s.box(u*(width-.38),0,s.random()*width*.32*Math.sqrt(1-u*u),w,.014,.036,i%4?0x55c7d7:foam,-.1+s.random()*.24)
    }
  },0,y,z)
  water.rotation.x=.2
  on(t=>{water.position.y=y+.038*sin(12*t);water.rotation.z=.014*cos(t*11)})
  return water
}

export function pier({model},x=0,y=-1.37,z=0,width=3){
  const dock=model('Quay',s=>{
    for(let i=0;i<9;i++){
      const u=width*((i+.5)/9-.5)
      s.box(u,-.108,0,width/9-.02,.108,1.58,i%3?0xab693c:0xc08052)
      for(const d of [-1,1])s.drum(u,0,d*.66,.019,.019,.012,ink)
    }
    for(const d of [-1,1])for(const k of [-1,1]){
      const u=d*(width*.5-.18)
      s.drum(u,-.55,k*.58,.087,.07,.87,wood,9)
      s.drum(u,.157,k*.58,.091,.091,.093,0xd6974a,10)
    }
  },x,y,z)
  dock.rotation.x=.196
  return dock
}

export function hat({model,prop},size=1){
  const g=prop('Promise hat')
  g.scale.setScalar(size)
  model('Straw and ribbon',s=>{
    s.loft(0,0,[[0,.44,0xd28a26],[.026,.472,gold],[.048,.458,0xfac95c],[.042,.287,0xfadd8c],
      [.049,.274,red],[.125,.27,red],[.128,.261,gold],[.199,.238,0xf3bd59],[.25,.182,0xf3bd59],[.279,.127,0xffd782]],32)
  },0,0,0,g)
  return g
}

export function crate({model,prop},x,y,z,size=1){
  const g=prop('Treasure chest',x,y,z)
  g.scale.setScalar(size)
  const lid=prop('Lid',0,.352,-.22,g)
  model('Empty interior',s=>{
    s.box(0,0,0,.75,.098,.48,ink)
    for(const d of [-1,1]){
      s.box(d*.373,0,0,.044,.36,.48,wood)
      s.box(0,0,d*.229,.77,.344,.03,wood)
      for(const a of [-1,1])s.box(.261*d,.01,a*.244,.064,.326,.029,gold)
    }
    s.box(0,.224,.252,.106,.112,.027,gold)
    s.box(0,.262,.275,.043,.045,.009,ink)
  },0,0,0,g)
  model('Chest lid',s=>{
    s.box(0,0,.222,.815,.066,.518,0xbd7536)
    s.box(0,-.013,.222,.694,.024,.397,0x5c3429)
    for(const d of [-1,1])s.box(.25*d,-.017,.222,.055,.018,.49,gold)
    for(let i=0;i<5;i++){
      const a=i*PI/6+PI/6
      const z=.222+.205*cos(a),h=.155*sin(a)
      s.box(0,h,z,.78,.073,.136,wood)
      for(const d of [-1,1])s.box(d*.26,h,z,.065,.092,.146,gold)
    }
  },0,0,0,lid)
  return lid
}

export function palms({model},x,y,z,size=1){
  const tree=model('Palm',s=>{
    s.loft(0,0,[[0,.099,wood],[.5,.079,wood,.07],[1,.064,0xb8884f,.22],[1.54,.054,wood,.29]],9)
    for(let i=0;i<8;i++){
      const a=i*PI/4,dx=sin(a),dz=cos(a)
      s.loft(.29,0,[[1.54,.121,0x319357],[1.72,.174,0x2aae6b,.35*dx,.35*dz],[1.39+i%3*.081,.007,0x9aca63,.86*dx,.86*dz]],5,a)
    }
  },x,y,z)
  tree.scale.setScalar(size)
}

export function flag(api,x,y,z,type,scale=1){
  const {model,prop,on,ball}=api
  const g=prop('Flagstaff',x,y,z)
  g.scale.setScalar(scale)
  model('Pole',s=>{
    s.drum(0,0,0,.043,.031,2.77,wood)
    s.drum(0,2.749,0,.072,.054,.096,gold)
  },0,0,0,g)
  const cloth=prop('Flag',0,2.629,0,g)
  const gov=type==='government'
  const folds=many(9,i=>model('Cloth',s=>{
    s.box(.08,-.94,0,.168,.94,.037,gov?cream:ink)
  },i*.16,0,0,cloth))
  const badge=prop('Emblem',.72,-.474,.096,cloth)
  if(gov){
    for(const d of [-1,1])for(const k of [-1,1]){
      ball(badge,0x2860a2,.382*d,.273*k,0,.106,.106,.033)
      api.line(badge,0x2860a2,.035,[[0,0,0],[.191*d,.136*k,0],[.382*d,.273*k,0]])
    }
    ball(badge,0x2860a2,0,0,0,.139,.139,.039)
  }else{
    for(const d of [-1,1])api.line(badge,cream,.041,[[-.33,.296*d,0],[0,0,0],[.33,-.296*d,0]])
    ball(badge,cream,0,.057,.032,.222,.197,.052)
    for(const d of [-1,1])ball(badge,ink,d*.091,.041,.087,.061,.071,.02)
    for(let i=-1;i<=1;i++)ball(badge,cream,i*.065,-.151,.062,.032,.048,.021)
    if(type==='cherry')for(let i=0;i<6;i++)ball(badge,0xff91bd,.36*sin(i*1.047),.328*cos(i*1.047),0,.072,.083,.012)
    else {const h=hat(api,.66);badge.add(h);h.position.set(0,.123,.093)}
  }
  on(t=>{
    folds.forEach((f,i)=>{
      f.position.y=.056*sin(i*.62-t*9)
      f.position.z=.036*sin(i*.92-t*9)
      f.rotation.y=-.173*cos(i*.92-t*9)
    })
    badge.position.y=folds[4].position.y-.47
    badge.position.z=folds[4].position.z+.106
  })
  return cloth
}
