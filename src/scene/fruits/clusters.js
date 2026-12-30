import {group,turn,stroke,orb,ring,sweep,blend,green,leaves,spiral,sprout,sin,cos,pi,tau} from './sculpt.js'

// Each pod has a local frame with +z facing out of the cluster.
function pods(root,rows,draw){
  rows.forEach(([n,y,r,tilt,size],j)=>ring(root,n,(p,i)=>{
    const g=group(p,0,y,r)
    g.rotation.x=-tilt
    g.scale.setScalar(size)
    draw(g,i,j)
  },j%2?pi/n:0))
}

function coils(root,style){
  const [color,shade,line]={
    gomu:[0xa279e5,0x522490,0x7842bf],
    sara:[0x506bea,0x222780,0x334ac5],
    bara:[0xff786b,0x9d1834,0xc92d4e],
    yami:[0xad75ee,0x58269b,0x7d45bd],
    moku:[0xeff4ff,0x8e9dc0,0x9eadd0]
  }[style]
  const dark=style==='yami',berry=style==='bara'
  const cloudy=style==='moku'
  orb(root,shade,0,0,0,.91,berry||dark?1:.91)
  const rows=berry||dark?[[4,-.79,.36,-.9,.45],[6,-.36,.63,-.4,.46],[6,.2,.7,.15,.46],[5,.73,.5,.75,.47]]:
    [[5,-.758,.385,-1.11,.345],[8,-.443,.72,-.5,.367],[9,0,.825,0,.366],[8,.43,.72,.5,.367],[5,.75,.39,1.08,.35]]
  const tint=blend(shade,color)
  pods(root,rows,(g,i,j)=>{
    if(cloudy)g.scale.multiplyScalar(1.09+.13*sin(i*7+j))
    if(dark){
      sweep(g,color,[[0,-.8,0,.12],[0,-.13,0,1],[.09,.47,0,.87],[.73,1.04,0,.36],[1.29,1.16,.11,0]],.04,{sides:20})
      spiral(g,line,0,0,1.012,.692,.06,1,.219)
    }else{
      orb(g,(u,v,x,y,z)=>tint(.39+.61*z),0,0,0,1.06,1,.63)
      g.rotation.z=3*sin(i+j*3)
      const relief=style==='gomu'||style==='sara'
      spiral(g,line,0,0,.643,.872,relief?.087:.051,.41,.29)
      if(relief)spiral(g,color,0,.04,.65,.841,.053,.41,.288)
    }
  })
  if(berry||dark){
    for(let i=0;i<2;i++)leaves(root,.94,6,.83-i*.32,.113,dark?0x269538:0x55ad3e,.5+i*.32).rotation.y=i*.4
  }else if(style==='sara')sweep(root,green,[[0,.8],[.04,1.14],[.24,1.32],[.27,1.23],[.21,1.21,0,.003]],.033)
  else if(cloudy){
    sprout(root,.91,{scale:.89})
    orb(root,green,.48,1.34,0,.122)
    orb(root,green,.66,1.32,0,.109)
  }else sprout(root,.88,{color:0xc2a04b,left:'cut',right:'curl',scale:1.04})
}

function flames(root,ice){
  const tint=ice?blend(0x1d94c3,0xe7fbff):blend(0xdd3005,0xffac20)
  orb(root,tint(.1),0,0,0,.88,.84,.88)
  pods(root,[[6,-.69,.49,-.91,.36],[9,-.31,.8,-.22,.39],[9,.17,.81,.1,.38],[7,.56,.58,.46,.36],[4,.76,.26,.88,.29]],(g,i,j)=>{
    const dir=(i+j)%2?1:-1
    const h=ice?2.45:1.7
    g.scale.x*=dir
    g.rotation.x*=.52
    sweep(g,(t)=>tint((j+t*2)/6),[[0,-1,0,0],[0,-.57,0,.82],[0,-.02,0,.98],[.15,.59,0,.65],[-.13,h*.67,.03,.24],[.06,h*.89,.12,.117],[0,h,.14,0]],.1,{sides:20,steps:38})
    spiral(g,ice?0x429fc6:0xb3290c,0,-.104,1,.662,.039,.15,.228)
    if(ice)sweep(g,0xbbefff,[[.1,.56,0,.18],[.55,.92,0,.12],[.36,1.38,0,.065],[.61,1.65,0,0]])
  })
  sprout(root,1.02,{color:ice?green:0x31a7a5,left:ice?'curl':'hook',right:'curl',scale:.92})
}
function scales(root,phoenix){
  orb(root,phoenix?0x2d7647:0x154678,0,0,0,.78,.93,.78)
  pods(root,[[4,-.77,.3,-.93,.29],[7,-.51,.59,-.57,.344],[9,-.14,.73,-.23,.34],[9,.25,.71,.22,.346],[7,.58,.55,.55,.33],[5,.78,.33,.79,.29]],(g,i,j)=>{
    const color=(phoenix?[0x70c63e,0xbada46,0x469735]:[0x35bae5,0x218fcc,0x98daf3])[(i+j*2)%3]
    const profile=phoenix?[[0,-1.15],[.78,-.77],[.99,-.06],[.77,.52],[0,1.26]]:
      [[0,-1.33],[.76,-.85],[.98,-.21],[.87,.49],[0,1.18]]
    const scale=turn(g,color,profile,{u:24,v:18})
    scale.scale.z=.58
    scale.rotation.x=-.26
    const whorl=group(g)
    whorl.rotation.x=-.26
    spiral(whorl,phoenix?0x244832:0x16416a,0,-.12,.60,.65,.058,.5,.115)
  })
  if(phoenix){
    ring(root,10,(p,i)=>{
      const h=1.63+.29*cos(i*4)
      const fire=[[0,.69,.19,.09],[0,.99,.36,.19],[.13,1.19,.47,.133],[-.06,h,.61,.082],[.093,h+.18,.79,.041],[.012,h+.31,.82,0]]
      sweep(p,0x3bcfe7,fire)
      sweep(p,0xffcb20,fire.map(([x,y,z,r])=>[x,y,z+r*.88,r*.39]))
    })
  }else{
    leaves(root,.84,8,.64,.145,0xff951d,.15)
    sprout(root,.83,{left:'curl',right:'hook',color:0x9f53c6,scale:.98})
    stroke(root,0xb968c8,[[0,1.12],[.123,1.42],[.25,1.66],[.135,1.695],[.073,1.55]],.031)
  }
}
function hana(root){
  orb(root,0xc83c72,0,0,0,.93)
  // Layer petals from the outer rim towards a central gold spiral on each face.
  for(const sign of [-1,1]){
    const face=group(root)
    if(sign<0)face.rotation.y=pi
    for(let row=0;row<5;row++){
      const n=18-row*3,angle=1.57-row*.313
      for(let j=0;j<n;j++){
        const petal=group(face)
        petal.rotation.z=tau*(j+.5*row)/n
        const base=group(petal,0,.92*sin(angle),.92*cos(angle))
        base.rotation.x=-angle+.85
        const tint=blend(0xd04276,0xffc7d7)
        const flower=turn(base,(u,v)=>tint(.08+v*1.35),[[0,-.406],[.196,-.19],[.214,.073],[.16,.189],[0,.332]],{u:22,v:20})
        flower.scale.z=.45
        spiral(base,0x8a234a,0,.038,.101,.12,.011,2,.014)
      }
    }
    orb(face,0xffc529,0,0,1.06,.144,.144,.073)
    spiral(face,0xb95514,0,0,1.134,.109,.011,0,.022)
  }
  sprout(root,1.01,{scale:1.02})
}
function jiki(root){
  orb(root,0x283546,0,0,0,.86)
  pods(root,[[5,-.66,.47,-.94,.37],[7,-.24,.77,-.32,.37],[7,.26,.77,.32,.37],[5,.66,.47,.94,.37]],g=>{
    orb(g,0x8097b8,0,0,0,1)
    spiral(g,0x283850,0,0,1,.72,.055,0,.32)
    sweep(g,0x6682a4,[[.51,0,.46,.32],[.81,.06,.94,.18],[1.25,.25,1.37,0]])
  })
  stroke(root,0xffbc22,Array.from({length:140},(_,i)=>{
    const t=i/139,a=t*tau*2.7,r=1.21*sin(pi*(.19+.62*t))
    return [sin(a)*r,1.88*t-.94,cos(a)*r]
  }),.058)
  sprout(root,.98,{color:0xffbd20,left:'hook',right:'curl'})
}
export const clusters={hana,jiki,mera:g=>flames(g,false),soru:g=>flames(g,true),
  phoenix:g=>scales(g,true),uo:g=>scales(g,false)}
for(const key of ['gomu','bara','sara','yami','moku'])clusters[key]=root=>coils(root,key)
