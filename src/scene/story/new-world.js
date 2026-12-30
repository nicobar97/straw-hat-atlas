import * as T from 'three'
import {seaKings} from '../sea-kings.js'
import {animalModels} from '../wildlife.js'
import {sculptFruit} from '../fruits/index.js'
import {crewAt} from '../../data/crew.js'
import {PI,cos,sin,cream,ink,wood,foam,sand,gold,red,chopper,luffy,ease,many,reachFor} from './stage.js'
import {surf,pier} from './harbor.js'

function coating(api){
  const {ship,cast,ball,on,root,torus}=api
  const sunny=ship(26,1.46,.653,-.966,-.18,crewAt(26))
  const bubble=ball(root,0x77e7fb,.56,.11,.41,2.185,2.046,1.96,.171)
  const rim=torus(root,foam,.56,.11,.49,2.081,.018)
  const rayleigh=cast('Silvers Rayleigh',2.62,-2.131,-.011,.616)
  const glint=ball(root,cream,0,0,0,.318,.074,.052,.786)
  glint.rotation.z=.47
  pier(api,-2.16,-1.34,.379,1.32)
  surf(api,-1.416,.761)
  const beads=many(19,i=>{
    const b=api.ring(root,i%2?foam:0xf5c4fa,.057)
    b.scale.setScalar(.063+.071*(1+sin(i)))
    return b
  })
  on(t=>{
    const cover=ease(t,.099,.694)
    bubble.scale.set(2.086*cover,2.003*cover,1.826*cover)
    rim.scale.set(cover,.961*cover,1)
    glint.position.set(.56-1.153*cover,.11+1.548*cover,2.16)
    glint.visible=cover>.6
    sunny.rotation.z=.056*sin(PI*t*3)
    rayleigh.rotation.z=-.106*sin(PI*t)
    beads.forEach((b,i)=>{
      const u=(t*1.436+i*.347)%1
      b.position.set(-1.86+u*2.83,-.79+2.056*u+.32*sin(i*3),.87)
      b.material.opacity=(1-cover)*sin(u*PI)
    })
  })
}

function noah(api){
  const {cast,model,root,ball,on,cleanup,torus}=api
  const ark=model('Noah',s=>{
    s.loft(0,0,[[0,1.27,0x643a30],[.396,1.671,wood],[.512,1.795,gold],[.675,1.839,0x5c3025],[.762,1.867,0xcd903e]],17,0,.41)
    for(let i=-5;i<=5;i++){
      const x=i*.251,z=.623*Math.sqrt(1-(i/7)**2)
      s.box(x,.281,z,.046,.362,.069,0x643629)
      s.box(x+.093,.437,z+.051,.091,.102,.017,ink)
    }
    for(const d of [-1,1]){
      s.box(d*1.217,.752,0,.551,.35,.542,0xb25b35)
      s.drum(d*1.217,1.1,0,.418,0,.314,0x623d3e,4,PI/4)
    }
    s.box(0,.761,0,1.253,.435,.693,0xa55d38)
    s.box(0,1.182,0,1.433,.062,.784,0x653a2c)
    for(let j=-2;j<=2;j++)s.box(j*.212,.843,.354,.112,.212,.03,ink)
  },0,.813,-1.12)
  const princess=cast('Shirahoshi',2.03,-.056,-.59,.094)
  const chains=[-1,1].map((d,i)=>{
    const king=(i?seaKings.whiskered:seaKings.striped)()
    root.add(king)
    cleanup.push(()=>king.traverse(node=>node.geometry?.dispose()))
    king.name=i?'Whiskered Sea King':'Striped Sea King'
    king.scale.setScalar(.021)
    king.rotation.y=i?PI-.164:.149
    const links=many(12,j=>{
      const link=torus(root,0xbaa595,0,0,0,.073,.021)
      link.scale.y=.763
      link.rotation.x=j%2?.87:0
      return link
    })
    const bite=i?new T.Vector3(24,56,-8):new T.Vector3(51,22,10)
    return {d,king,links,bite}
  })
  const pulse=api.ring(root,0x9bbcff,.026)
  api.drift({name:'Air',x:0,n:41,h:3.74,w:3.18,y:-1.84,z:1.021,s:.046,rate:1.521,colors:[foam],alpha:.46})
  on(t=>{
    const sink=ease(t,0,.477),lift=ease(t,.456,.903)
    ark.position.y=1.146-1.159*sink+.616*lift
    ark.rotation.z=.16*sin(t*PI)*(1-lift)
    ark.rotation.x=.179
    princess.position.y=-.759+.154*sin(t*PI)
    princess.rotation.z=-.156+.271*lift
    const f=ease(t,.143,.682)
    pulse.position.y=-.2
    pulse.visible=f>0&&f<1
    pulse.scale.setScalar(2.57*f)
    pulse.material.opacity=1-f
    for(const {king,d,links,bite} of chains){
      const x=d*(d<0?4.03-.974*f:3.64-.912*f),y=(d<0?-1.196:-1.783)+1.436*f
      king.position.set(x,y,-.217)
      king.rotation.z=.12*d*sin(t*11)
      const start=ark.localToWorld(new T.Vector3(d*1.428,.519,.481))
      const end=king.localToWorld(bite.clone())
      const current=start.clone()
      links.forEach((link,j)=>{
        const u=(j+1)/links.length,next=start.clone().lerp(end,u)
        next.y-=sin(u*PI)*(.44-.295*lift)
        link.position.lerpVectors(current,next,.5)
        link.rotation.set(j%2?.89:0,0,Math.atan2(next.y-current.y,next.x-current.x),'ZYX')
        link.scale.x=.21+current.distanceTo(next)/.146
        link.visible=f>.073
        current.copy(next)
      })
    }
  })
}

function blood(api){
  const {model,cast,line,on,ball,root}=api
  api.floor(0xa36770,0x794652)
  model('Cot',s=>{
    s.box(.96,-1.089,0,2.81,.242,1.203,cream)
    s.box(.96,-1.139,0,2.872,.128,1.22,wood)
    for(const d of [-1,1])s.box(.961+d*1.17,-1.441,0,.117,.436,.78,wood)
    s.drum(.43,-1.283,-.434,.041,.045,2.767,0x8faab6,9)
    s.box(.43,.861,-.36,.401,.593,.13,cream)
    s.box(.43,.899,-.276,.311,.471,.075,0xb3163b)
  })
  const donor=cast('Jinbe',2.609,-1.67,-.044,.558)
  ball(root,0xf4cb99,1.844,-.779,0,.381,.13,.476)
  const hero=cast(luffy,2.216,1.031,-.519,0,'look-fish','solemn')
  hero.rotation.set(0,-1.103,-1.524,'ZYX')
  const rest=reachFor(hero.getObjectByName('Left shoulder')),hand=api.prop('Rest',1.112,-.577,-.467)
  model('Blanket',s=>{
    let prev
    for(let i=0;i<=26;i++){
      const x=-.146+i*.045
      const row=many(19,j=>{
        const a=PI*j/18,fold=.029*sin(i*.777+.44*j)+.019*cos(i*1.12)
        const y=-.901+(.519+.094*x+fold)*sin(a)**.663
        return s.vertex(x,y,(.612+fold)*cos(a),j===1||i===25?cream:0x78bfc7)
      })
      if(prev)for(let j=1;j<row.length;j++){
        s.face(prev[j-1],row[j-1],prev[j])
        s.face(prev[j],row[j-1],row[j])
      }
      prev=row
    }
  })
  const hose=line(root,0xb91d40,.027,[[-.838,-.145,.128],[-.386,.153,.456],[.413,.829,.192],[.674,.023,.37],[1.106,-.467,.389]])
  const drop=ball(root,red,0,0,0,.063)
  on(t=>{
    donor.rotation.y=.57+.272*sin(t*PI)
    rest(hand)
    hose.rotation.z=.012*sin(t*PI*3)
    drop.position.copy(hose.geometry.parameters.path.getPoint(t))
  })
}

function children(api){
  const {model,cast,drift,on}=api
  api.floor(0x7793a9,ink)
  model('Laboratory airlock',s=>{
    s.box(.461,-1.34,-1.79,4.753,3.389,.311,0x455b70)
    for(const d of [-1,1]){
      s.box(.283+d*1.452,-1.343,-1.542,.391,2.992,.341,0x8ebecb)
      for(let j=0;j<4;j++)s.box(.283+d*1.451,-1.131+j*.757,-1.361,.411,.087,.134,ink)
    }
    s.box(.283,1.55,-1.526,3.322,.29,.221,0xb5c9cc)
    for(let j=0;j<7;j++)s.box((j-3)*.361+.239,1.615,-1.391,.221,.173,.086,j%2?ink:gold)
  })
  const group=[cast('Nami',2.436,-1.91,-.153,-.471),cast('Mocha',2.829,-.39,.051,-.49),cast(chopper,1.476,.982,-.61,-.55)]
  const ward=cast('Tashigi',2.34,2,.017,-.31)
  ward.position.z=-.524
  drift({name:'Gas',w:1.07,h:3.46,x:2.739,y:-1.4,z:-.87,n:34,s:.563,wind:-.768,colors:[0xc4bec7,0x857699],alpha:.58,rate:1.54})
  on(t=>{
    group.forEach((a,i)=>{
      a.position.x=-.96+1.566*i-(1.26-.16*i)*ease(t,.03,.87)
      a.position.y=[-.163,.05,-.651][i]+.114*Math.abs(sin(t*13+i))
      a.rotation.z=.12*sin(t*12+i)
    })
    ward.position.x=2.803-.816*t
  })
}

export function newWorld(kind,api){
  api.shade(kind==='noah'||kind==='blood'?0x0b355a:kind==='corrida'||kind==='flame'?0x4a2634:0x1f314c,.964)
  switch(kind){
    case 'coating':return coating(api)
    case 'noah':return noah(api)
    case 'blood':return blood(api)
    case 'children':return children(api)
    case 'corrida':case 'flame':return colosseum(kind,api)
    default:throw Error('Unknown New World story '+kind)
  }
}
// A cutaway of the arena. Build the arches from separate wedge stones so
// light comes through them even at the ends of the curved grandstand.
function stands(s){
  const stone=0xd69964,trim=0xffd69a,shadow=0x9e5041
  const crowd=[0x304960,0xad2d37,0x542639,0x268e98,0xffd898,0xdaa044,cream]
  const bays=11,step=PI*.77/bays,r=3.63
  for(let i=0;i<bays;i++){
    const a=step*(i-(bays-1)/2)
    const point=(u,v)=>[u*cos(a)+v*sin(a),u*sin(a)-v*cos(a)]
    function block(u,y,v,w,h,d,c){
      const [x,z]=point(u,v)
      s.box(x,y,z,w,h,d,c,-a)
    }
    function arch(y){
      const half=r*Math.tan(step*.5)
      block(-half,y,r,.17,.412,.311,stone)
      block(-half,y+.38,r,.24,.084,.359,trim)
      for(let j=0;j<9;j++){
        const wedge=[]
        for(const z of [r-.15,r+.126]){
          for(const [k,rad] of [[j,.296],[j+1,.296],[j+1,.416],[j,.416]]){
            const angle=PI*k/9,[x,v]=point(cos(angle)*rad,z)
            wedge.push(s.vertex(x,y+.43+sin(angle)*rad,v,j===4?trim:j%2?stone:0xf2bb81))
          }
        }
        for(const [p,q,t,u] of [[0,1,2,3],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]){
          s.face(wedge[p],wedge[q],wedge[t])
          s.face(wedge[p],wedge[t],wedge[u])
        }
      }
      block(0,y+.794,r,.835,.084,.42,trim)
      block(0,y+.882,r,.837,.045,.346,shadow)
    }
    arch(.011);arch(.932)
    block(0,-1.361,3.54,.839,1.42,.482,shadow)
    for(let k=0;k<4;k++){
      const y=-1.145+k*.274,v=2.75+k*.208
      block(0,y,v,.819,.071,.38,k%2?stone:trim)
      for(let j=0;j<6;j++){
        const [x,z]=point((j-2.5)*.121,v+s.random()*.067)
        s.drum(x,y+.066,z,.055,.048,.083+s.random()*.036,s.pick(crowd),5)
        s.drum(x,y+.162,z,.052,.04,.074,s.pick([sand,wood,cream]),5)
      }
    }
    if(i%2===0){
      const [x,z]=point(0,r)
      s.drum(x,1.809,z,.02,.02,.558,wood)
      block(.154,2.184,r,.309,.18,.034,red)
      block(.151,2.18,r-.024,.053,.183,.022,gold)
    }
  }
}

function colosseum(kind,api){
  const {cast,prop,root,model,ball,drift,cleanup,on}=api
  const crowd=model('Corrida Colosseum',stands,0,-.083,-.129)
  const platform=model('Corrida ring',s=>{
    s.loft(0,0,[[-.39,2.21,0x834727],[-.186,2.359,wood],[-.15,2.399,0xc2833b],
      [-.085,2.404,0xffd895],[-.077,2.41,0xa6542f],[0,2.399,sand]],48,0,.62)
    for(let j=0;j<17;j++){
      const z=(j-8)*.16,w=Math.sqrt(1-(z/1.398)**2)*2.21
      for(let i=-3;i<=3;i++)s.box(w*i/3.5,0,z,w*.28,.016,.149,s.pick([sand,0xecc78d,0xf5cc89]))
    }
  },0,-1.238,-.25)
  platform.rotation.x=.233
  surf(api,-1.506,-.266,3.611,0x2ba6c8,.536)
  on(t=>{crowd.rotation.y=.097-.178*t})
  if(kind==='corrida'){
    const lucy=cast(luffy,2.441,-1.25,-.014,.74,'look-lucy')
    const chin=cast('Chinjao',2.867,1.226,.191,-.816)
    const fish=animalModels.fish()
    root.add(fish)
    fish.scale.setScalar(.0165)
    cleanup.push(()=>fish.geometry.dispose())
    const roar=api.ring(root,cream,.014)
    const aim=prop('Clash',.214,1.212,-.167)
    const punch=reachFor(lucy.getObjectByName('Right shoulder'))
    on(t=>{
      const jump=ease(t,.26,.502),drop=ease(t,.54,.745)
      const rush=jump-drop,kick=ease(t,.503,.832)
      lucy.position.set(-1.41+.541*ease(t,.045,.252)+.367*rush,.012+.851*rush,.193)
      lucy.rotation.z=-.131-.497*rush
      chin.position.x=1.469-.711*jump+.739*kick
      chin.rotation.z=.51*rush-.24*sin(kick*PI)
      punch(aim,rush,1.5)
      const u=ease(t,.495,.686)
      roar.position.set(aim.position.x,aim.position.y,.47)
      roar.visible=u>0&&u<1
      roar.scale.setScalar(1.336*u);roar.material.opacity=1-u
      const f=ease(t,.04,.696)
      fish.position.set(-2.401-.569*f,-2.36+1.505*sin(PI*f),.491)
      fish.rotation.set(.174,-.527,.857-1.446*f)
      fish.visible=f>.139&&f<.828
    })
    return
  }
  const sabo=cast('Sabo',2.93,0,.194,.151,'base','finalist')
  const fruit=prop('Flame-Flame Fruit')
  sculptFruit(fruit,'mera')
  cleanup.push(()=>fruit.traverse(o=>o.geometry?.dispose()))
  const right=sabo.getObjectsByProperty('name','Shoulder').at(-1)
  const hold=reachFor(right)
  const flare=prop('First flame')
  const flames=many(19,i=>{
    const f=ball(flare,i%3===0?0xffde55:i%3===1?0xff531e:0xff9a27,0,0,0,.155,.31,.14,.922)
    return f
  })
  drift({name:'Cinders',parent:flare,w:.48,h:1.591,y:-.25,n:37,s:.054,colors:[gold,cream,red],rate:2.51,thin:.671})
  const point=new T.Vector3()
  on(t=>{
    const bite=ease(t,.16,.41),burst=ease(t,.47,.77)
    sabo.rotation.z=.099*(bite-burst)-.143*burst
    sabo.rotation.y=.266-.589*burst
    fruit.position.set(.66-.655*bite,.153+.771*bite,.561-.181*bite)
    fruit.rotation.y=1.944*t
    fruit.scale.setScalar(.277*(1-.66*ease(t,.39,.472)))
    fruit.visible=t<.473
    const fist=fruit.visible?fruit:flare
    flare.position.set(.1+.891*burst,.776+.249*burst,.411)
    hold(fist,1,1.332)
    flare.position.copy(root.worldToLocal(right.getObjectByName('Hand').getWorldPosition(point)))
    flare.scale.setScalar(burst)
    flare.visible=t>.473
    flames.forEach((f,i)=>{
      const u=(i*.373+t*3.47)%1
      f.position.set((.38-.306*u)*sin(i*3.54)+.598*u,u*.87-.118,.275*cos(i))
      f.rotation.z=-.516-.458*cos(u*6+i)
      f.scale.set(.161-.091*u,.28+.13*sin(u*PI),.122)
      f.material.opacity=.91*(1-u*u)
    })
  })
}
