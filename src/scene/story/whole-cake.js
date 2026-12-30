import * as T from 'three'
import {PI,cos,sin,cream,wood,foam,sand,gold,red,luffy,ease,many,reachFor,rubberArm} from './stage.js'
import {pier,surf} from './harbor.js'

function lunch(api){
  const {cast,model,root,prop,on,cleanup}=api
  api.floor(0x546774,0x354357)
  model('Sodden field',s=>{
    for(let i=0;i<31;i++){
      const x=(s.random()-.5)*5.466,z=-2.371+s.random()*.836
      s.loft(x,z,[[-1.222,.396,0x534052],[-.867,.437,0x694454],
        [-.69+s.random()*.402,.151,0x976270]],7,i,.715,.42)
    }
  })
  const sanji=cast('Sanji',2.867,1.732,.087,-.591,'look-cake','serving')
  const captain=cast(luffy,2.38,-1.219,-.265,.666,'look-cake','solemn')
  const hands=sanji.getObjectsByProperty('name','Serving arm').map(reachFor)
  const accept=reachFor(captain.getObjectByName('Right shoulder'))
  const basket=prop('Lunch basket')
  model('Woven basket',s=>{
    s.loft(0,0,[[-.184,.389,wood],[-.151,.438,sand],[.072,.489,0xc17b37],[.11,.501,0xf5c679]],24,0,.761)
    for(let j=0;j<24;j++){
      const a=j*PI/12
      s.box(.457*sin(a),-.143,.345*cos(a),.019,.214,.029,wood,a)
    }
    for(let j=0;j<3;j++){
      const r=.461+j*.012,y=-.106+j*.059
      s.loft(0,0,[[y,r,wood],[y+.021,r,0xeab967]],24,0,.774)
    }
    for(let i=0;i<22;i++){
      const x=.307*cos(i*2.39),z=.203*sin(i*2.39),r=.068+.039*s.random()
      s.drum(x,.096,z,r,r*.44,.119+s.random()*.059,s.pick([0xed8833,cream,0xebd2a3,0x809540,0x983229]),7)
    }
  },0,0,0,basket)
  api.line(basket,wood,.027,[[-.461,.079,0],[-.244,.529,0],[.13,.584,0],[.463,.069,0]])
  const handle=prop('Handle',0,.579,0,basket)
  const palm=prop('Support',.178,-.177,.138,basket)
  const snack=prop('Food',-.26,.191,0,basket)
  const rain=new T.InstancedMesh(new T.CylinderGeometry(.008,.004,.257,4),
    new T.MeshBasicMaterial({color:0xc2e6ff,transparent:true,opacity:.573,depthWrite:false}),153)
  root.add(rain)
  rain.frustumCulled=false
  const transform=new T.Object3D()
  cleanup.push(()=>{rain.dispose();rain.geometry.dispose();rain.material.dispose()})
  on(t=>{
    const come=ease(t,0,.426),give=ease(t,.274,.689),acceptance=ease(t,.581,.913)
    sanji.position.set(1.953-1.157*come,.058+.136*Math.abs(sin(come*PI*3))-.064*give,-.06)
    sanji.rotation.z=.091+.319*give
    captain.rotation.z=-.429+.343*acceptance
    captain.position.set(-1.273+.303*acceptance,-.343+.062*acceptance,.063)
    basket.position.set(1.502-1.311*come-.373*give,.111-.372*give+.033*sin(t*PI*3),.441)
    basket.rotation.x=.221
    hands[0](handle,1,1.35);hands[1](palm,1,1.3)
    accept(snack,acceptance,1.56)
    for(let i=0;i<rain.count;i++){
      const f=(t*4.596+i*.179)%1
      transform.position.set(3.423*cos(i*39)-f*.741,2.526-f*4.266,2*sin(i*3.921))
      transform.rotation.z=-.184
      transform.scale.y=.57+.46*sin(i)
      transform.updateMatrix()
      rain.setMatrixAt(i,transform.matrix)
    }
    rain.instanceMatrix.needsUpdate=true
  })
}

function tier(s,r,h){
  s.drum(0,0,0,r,r*.958,h,0xf49ca9,34)
  for(const [y,c] of [[.032,0xad2444],[h*.39,cream],[h-.108,cream]])s.drum(0,y,0,r+.01,r+.01,.072,c,34)
  for(let i=0;i<24;i++){
    const a=PI*i/12,x=r*sin(a),z=r*cos(a)
    s.drum(x*.977,h-.187,z*.977,.046,.086,.181,cream,9)
    if(i%2===0){
      s.loft(x*.878,z*.878,[[h,.086,red],[h+.105,.097,0xec3039],[h+.181,.041,0xc82142]],8)
      s.drum(x*.878,h+.171,z*.878,.065,.016,.051,0x577d39,5)
    }
  }
}

function wedding(api){
  const {cast,prop,model,on,drift}=api
  api.floor(0xe4b1ac,0x9d4248)
  const cake=many(4,i=>model('Wedding cake',s=>tier(s,1.652-.289*i,.712),-.843,-1.268+.711*i,-1.826))
  const sanji=cast('Sanji',2.441,1.32,-.107,-.293,'look-tea','serving')
  const bride=cast('Charlotte Pudding',2.117,2.488,-.247,-.557)
  const arms=sanji.getObjectsByProperty('name','Serving arm').map(reachFor)
  const bouquet=prop('Bouquet',0,.12,.527,bride)
  model('Roses',s=>{
    for(let i=0;i<14;i++){
      const x=.147*sin(i*3.41),z=.121*cos(i*3.41)
      s.drum(x,-.171,z,.016,.018,.213,0x42936f)
      s.drum(x,.039,z,.072,.062,.141,i%2?red:cream)
    }
  },0,0,0,bouquet)
  const jumpers=many(3,i=>cast(luffy,i===1?1.498:1.178,-.813,0,0,'look-tea'))
  const grips=[prop('Knees',.021,-.517,.121,bride),prop('Back',0,.427,-.132,bride)]
  drift({name:'Icing',n:43,x:-.64,y:-1.394,z:-.627,w:2.031,h:3.47,s:.152,start:.205,end:.899,colors:[cream,0xf992ab]})
  on(t=>{
    const lift=ease(t,.259,.53),jump=ease(t,.41,.991)
    for(const [i,p] of cake.entries()){
      const u=ease(t,.181+.019*i,.873)
      p.position.set(-.843-.352*i*u,-1.268+.711*i+sin(PI*u)*.191*i-.158*i*u,-1.826)
      p.rotation.set(.196,.416*u*i,u*i*.314)
    }
    sanji.position.set(1.102-.177*lift+1.07*jump,-.116+1.406*sin(jump*PI)-.316*jump,.22)
    sanji.rotation.z=-.049-.246*jump
    sanji.rotation.y=.4*lift
    bride.position.set(2.223-1.112*lift+1.07*jump,-.256+.374*lift+1.406*sin(jump*PI)-.316*jump,.192+.607*lift)
    bride.rotation.set(.072,-.481+.433*lift,-1.236*lift)
    arms.forEach((aim,i)=>aim(grips[i],lift,1.441))
    jumpers.forEach((p,i)=>{
      const u=ease(t,.177+.044*i,.853+i*.057)
      p.position.set(-.836+(i-1)*1.138*u,-.731+sin(PI*u)*(i===1?2.081:1.412),-.529+.793*u)
      p.rotation.set(0,.35*(i-1),1.773*(1-i)*sin(u*PI))
      p.scale.setScalar(ease(u,0,.224)*(i===1?1:1-ease(u,.86,1)))
    })
  })
}
export function wholeCake(kind,api){
  api.shade(kind==='lunch'?0x0c1935:kind==='mirror'?0x332045:0x5e1e36,.953)
  if(kind==='lunch')return lunch(api)
  if(kind==='wedding')return wedding(api)
  return mirror(api)
}
// Start on the Sunny. As the glass fills the shot, reveal a second room
// behind the frame and move the two fighters through its opening together.
function mirror(api){
  const {cast,prop,model,torus,ball,on}=api
  const quay=pier(api,0,-1.296,0,6.11),water=surf(api,-1.652,-.339)
  const frame=prop('Mirror',-1.771,.141,-.748)
  const rim=torus(frame,0x9c692d,0,0,0,1.173,.115)
  rim.scale.y=1.419
  const edge=torus(frame,gold,0,0,.056,1.084,.044)
  edge.scale.y=1.444
  const glass=ball(frame,0x9debfd,0,0,0,1.104,1.573,.107,.679)
  for(let i=0;i<34;i++){
    const a=PI*i/17
    ball(frame,i%2?gold:cream,sin(a)*1.194,cos(a)*1.699,.087,.042)
  }
  const chamber=model('Mirro-World',s=>{
    for(let i=-6;i<=6;i++)for(let j=0;j<7;j++){
      const c=(i+j)%2?0xb33e63:0xffe6c6
      s.box(i*.52,-1.451,(j-4)*.518,.518,.114,.515,c)
      s.box(i*.52,-1.34+.526*j,-2.262,.518,.521,.092,(i+j)%2?0x632044:0xb64873)
    }
  })
  chamber.rotation.x=.202
  const mirrors=many(6,i=>{
    const g=prop('Glass',-2.565+i*1.013,.573+.313*sin(i*3.79),-1.619,chamber)
    torus(g,gold,0,0,0,.331,.033).scale.y=1.463
    ball(g,0x7094b5,0,0,0,.317,.471,.061)
    ball(g,foam,-.153,.161,.076,.032,.151,.011,.694).rotation.z=-.42
    return g
  })
  const hero=cast(luffy,2.24,-.064,-.146,1.056,'look-cake')
  const enemy=cast('Charlotte Katakuri',3.097,1.683,.263,-.841)
  const brulee=cast('Charlotte Brûlée',1.936,-1.72,-.316,.214)
  const aim=rubberArm(api,hero)
  const grip=prop('Grapple',-.307,.132,.247,enemy)
  const shards=many(24,i=>{
    const shard=api.shape(api.root,new T.ConeGeometry(.173,.366,3),i%2?foam:0x77deed,.746)
    return shard
  })
  on(t=>{
    const pull=ease(t,.167,.567),cross=ease(t,.423,.712),smash=ease(t,.674,.943)
    const inside=ease(t,.629,.963)
    hero.position.set(-.158-.768*pull-.19*inside,-.144+.639*sin(PI*cross),.516-.997*cross+inside*.693)
    enemy.position.set(1.671-1.512*pull+1.231*inside,.223+.177*sin(PI*pull),.072-.761*cross+.714*inside)
    hero.rotation.z=.274*pull-.442*inside
    enemy.rotation.z=.521*pull-.639*inside
    enemy.rotation.y=-.814+.352*pull-.509*inside
    frame.position.set(-1.834+1.834*pull,.097,-.854+1.787*cross)
    frame.scale.set(1+1.519*cross,1+.264*cross,1)
    frame.visible=smash<.328
    glass.material.opacity=.671-.433*pull
    brulee.position.set(-1.755-.964*pull,-.317,-.399)
    brulee.visible=cross<.46
    chamber.visible=cross>.44
    chamber.position.z=-.183+.29*inside
    for(const [i,m] of mirrors.entries())m.rotation.z=.117*sin(t*5+i)
    quay.visible=water.visible=!chamber.visible
    aim(grip,ease(t,.049,.248)*(1-inside))
    shards.forEach((s,i)=>{
      const a=i*PI/12
      s.visible=smash>0&&smash<1
      s.position.set((.962+2.712*smash)*sin(a),(1.163+1.445*smash)*cos(a)-.841*smash*smash,1.276)
      s.rotation.set(i+smash*3,smash*6,7*smash+i*.673)
      s.material.opacity=.947*(1-smash*smash)
    })
  })
}
