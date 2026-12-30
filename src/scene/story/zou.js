import {PI,cos,sin,cream,gold,ink,wood,foam,luffy,ease,many} from './stage.js'
import {surf} from './harbor.js'

function sanctuary(api,read){
  const {cast,model,prop,torus,on,drift}=api
  api.floor(0x88735d,0x44333b)
  const wall=prop('Whale Tree')
  model('Roots',s=>{
    for(const d of [-1,1])for(let i=0;i<5;i++){
      const c=i%2?0x5c4236:0x493137,x=d*(2.43+i*.19)
      s.loft(x,-1.47+.099*i,[[-1.445,.516,c],[-.83,.298,c,-d*.219],[.209,.354,c,-d*.137],
        [1.32,.367,c,-d*.27],[1.94,.37,c,-d*1.215],[2.385,.37,0x71463b,-d*2.636]],9,i,1.3,.24)
      for(let j=0;j<3;j++){
        const w=s.random()*.318
        s.drum(x+d*(w-.362),-1.304,-.77+j*.157,.144,.012,.124+w,j%2?0x608144:0x30573f,5)
      }
    }
    for(let i=0;i<39;i++){
      const a=i*2.399,x=2.9*cos(a),z=-1.34+.42*sin(a)
      s.loft(x,z,[[1.919-.402*cos(i)**2,.043,0x556b43],[2.026,.167,0x5c8d45],[2.114,.152,0x36554a]],6,i,.77)
    }
  },0,0,0,wall)
  // Lay each cut as a dark inset beside a pale stone edge, on two faces.
  const stone=model('Road Poneglyph',s=>{
    const edge=1.255
    s.box(0,0,0,2*edge,2*edge,2*edge,0xb51e39)
    for(const d of [-1,1])for(const e of [-1,1]){
      s.box(d*(edge-.012),0,e*(edge-.012),.04,2*edge,.04,0xda4853)
      s.box(0,edge+d*(edge-.033),e*edge,edge*2,.03,.021,0xdf4d52)
    }
    for(const side of [0,1])for(let row=0;row<10;row++)for(let col=0;col<10;col++){
      const u=(col-4.5)*.229,v=.153+row*.226
      const engrave=(x,y,w,h)=>{
        for(let i=0;i<2;i++){
          const a=u+x,b=v+y+i*.012,z=edge+.004+i*.007,c=i?0x5a122e:0xf76958
          if(side)s.box(-z,b,a,.012,h,w,c)
          else s.box(a,b,z,w,h,.012,c)
        }
      }
      engrave(.001,.076,.148,.019)
      engrave(s.pick([-.052,0,.052]),.004,.022,.146)
      engrave(s.pick([-.031,.031]),s.pick([.006,.128]),.086,.024)
      if(s.random()>.3)engrave(.054,.083,.023,.058)
    }
  },0,-1.274,-2.323,wall)
  stone.rotation.set(.113,.278,0)
  drift({name:'Motes',n:44,y:-1.326,z:-.46,w:2.61,h:3.474,s:.025,rate:.637,colors:[gold,cream]})
  if(read){
    const robin=cast('Nico Robin',2.448,-1.986,-.123,.76)
    const captain=cast(luffy,2.073,2.316,-.32,-1.02)
    captain.position.z=-.233
    on(t=>{
      wall.rotation.y=-.094+.262*ease(t,.031,.823)
      stone.rotation.y=.296+.267*t
      robin.position.x=-1.998+.524*ease(t,.053,.823)
      robin.rotation.y=.692+1.806*ease(t,.13,.68)
      captain.rotation.z=.041+.183*sin(t*PI)
    })
    return
  }
  const raizo=cast('Raizo',2.195,0,-.249,.191)
  const binding=prop('Chains')
  for(let i=0;i<2;i++)for(let j=0;j<16;j++){
    const u=j/15
    const link=torus(binding,0x35384b,1.532*(u-.5),-.489+i*.154+.178*cos(u*PI),.238+.399*sin(u*PI),.067,.023)
    link.rotation.set(j%2?.91:0,0,-.211)
    link.scale.y=.68
  }
  const dukes=[cast('Inuarashi',2.768,-.716,.029,.42),cast('Nekomamushi',2.849,.716,.036,-.51)]
  on(t=>{
    const open=ease(t,.047,.55)
    for(const [i,a] of dukes.entries()){
      const d=i*2-1,bow=sin(PI*ease(t,.23,.952))
      a.position.set(d*(.533+1.336*open),.058-.238*bow,.701)
      a.rotation.set(.738*bow,-d*(.172+.518*open),.091*d*open)
    }
    raizo.rotation.z=.067*sin(t*11)
    raizo.position.y=-.401+.199*open
    binding.position.y=-.173+.248*open
  })
}

function convoy(s,lead){
  s.loft(0,0,[[0,.393,0x422a2e],[.11,.532,wood],[.197,.562,0xcd743d],
    [.209,.561,ink],[.241,.552,0xa35f38]],14,0,.433)
  for(const d of [-1,1]){
    s.drum(d*.221,.22,0,.021,.014,.791,wood)
    for(let i=0;i<2;i++){
      const y=.394+i*.241
      s.box(d*.221,y,0,.381,.206,.055,lead?ink:0x822c34)
      s.box(d*.221,y+.197,0,.446,.031,.059,0xb78a53)
      s.box(d*.221,y+.081,.032,.144,.033,.014,cream)
      s.box(d*.221,y+.023,.032,.039,.149,.014,cream)
    }
    s.box(d*.221-.064,.966,0,.174,.098,.024,ink)
    if(lead){
      s.loft(-.569,.121*d,[[.139,.034,cream],[.131,.024,cream,-.106],[.194,.021,cream,-.142],[.296,0,cream,-.184]],7)
      s.drum(-.508,.197,d*.048,.142,.094,.185,0x734546,8)
    }
  }
}

function fleet(api){
  const {island,on,model,ball,root}=api
  const zou=island(30,2.038,-1.294,-1.514,-1.532)
  const trunk=zou.children.find(o=>o.userData.motion?.kind==='trunk')
  trunk.name='Zunesha’s trunk'
  surf(api,-1.338,-.037,3.717,0x167091,.519)
  const ships=many(3,i=>model(i?'Escort':'Mammoth',s=>convoy(s,i===0)))
  const spray=many(51,i=>ball(root,i%2?foam:0x68d1f6,0,0,0,.034,.064,.041,.813))
  on(t=>{
    const swing=ease(t,.214,.615),recover=ease(t,.661,1)
    zou.rotation.set(.09,.657-.161*sin(t*PI),-.04+.097*swing)
    trunk.rotation.set(-.56+.275*swing,.042,-.627+2.17*swing-.462*recover)
    trunk.scale.y=1+.976*swing-.697*recover
    ships.forEach((v,i)=>{
      const u=ease(t,.425+.046*i,.963+.024*i)
      v.rotation.set(.22,-.15+.216*i,(-.16-.37*i)*u*PI*2)
      v.position.set([1.677,2.387,2.847][i]-.951*t+u*(1.093+i*.131),
        [-1.4,-1.172,-1.367][i]+sin(PI*u)*(.963+i*.23)-.995*u*u+[0,.03,.11][i]*cos(13*t),
        [.636,-.71,.42][i])
      v.scale.setScalar((i?.718:1.291)*(1-ease(u,.86,1)))
    })
    spray.forEach((b,i)=>{
      const u=ease(t,.383+.0035*i,.786+i*.004)
      b.visible=u>0&&u<1
      b.position.set(.547+(.66+1.79*sin(i*3.761)+1.224)*u,-1.18+(.367+i*.028)*sin(PI*u),1.106+.304*cos(i))
      b.scale.set(.026+.019*cos(i),.085+.059*sin(i),.031)
      b.rotation.z=-1.234*u
      b.material.opacity=.971*(1-u)
    })
  })
}

export function zou(kind,api){
  api.shade(kind==='jack'?0x0d334c:0x251323,.958)
  return kind==='jack'?fleet(api):sanctuary(api,kind==='stone')
}
