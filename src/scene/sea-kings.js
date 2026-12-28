import {sculpt} from './sculpt.js'

const {PI,sin,cos}=Math
const sides=[-1,1],ivory=0xfff9ea,ink=0x241d2a

function stripedGiant(){
  const {oval,spike,bend,loft,mesh}=sculpt()
  const black=0x292a37,mint=0x9fe5df
  // Arch the neck into a deep, square-ended muzzle with a level bite.
  loft([
    [-24,-21,23,20,1.58],[-24,2,23,22,1.53],[-24,11,23,23,1.41],
    [-22,22,23,24,1.24],[-17,32,23,25,.95],[-9,39,22,26,.59],
    [0,42,21,26,.25],[9,43,20,25],[18,42,19,24],[26,41,18,23],
    [34,39,16,22],[41,37,14,20],[48,35,12,17],[53,33,10,12],
    [56,31,7,7],[57,30,.1,.1]
  ],(i,u)=>u<-.6?ivory:([2,4,6,7,10,11,14,15].includes(i)?black:ivory),
  (p,i,u,v)=>{
    if(i>5&&i<14)p[0]+=6*sin(5*u+i*.35)*v*v+3*sin(i*.5+3*v)*u*u
    if(i>6&&u<0)p[1]=Math.max(23,p[1]-3*v*v)
  })
  // The pale dorsal sail follows the back of the neck.
  for(const [x,y,w,h,angle] of [[-45,10,8,19,.14],[-37,37,10,18,-.55],[-14,57,15,10,-.33]]){
    oval(mint,x,y,0,w,h,3,angle)
  }
  oval(ivory,26,17,0,29,6,19)
  oval(ink,28,22,0,27,3.8,20)
  for(const s of sides){
    for(let i=0;i<11;i++){
      const a=(i+.5)*PI/11
      const x=28+26*cos(a),z=s*20*sin(a)
      spike(ivory,[x,25,z],[x,20,z*1.03],2.65)
      spike(ivory,[x-1.6,19,z],[x-1.6,23,z*1.03],2.35)
    }
    oval(ink,21,51,s*20,4.4,4.6,3.3)
    oval(ivory,21.6,52,s*20.8,3.8,3.8,2.8)
    oval(0xa32a30,22.8,53.8,s*22.6,1.55,2.3,1.3)
    bend(black,[[16,56,17*s],[21,56,18*s],[26,53,18*s]],1)
    oval(ink,46,47,6*s,2.8,1.3,1.5,-.35)
  }
  return mesh()
}

function whiskeredSerpent(){
  const {oval,spike,bend,loft,eyes,mesh}=sculpt()
  const wine=0x742732,lip=0xf38872,pink=0xff9a89
  for(let i=0;i<10;i++){
    const x=-28+1.6*i-7*sin(i*.43),y=-5+i*6.6
    oval(wine,x,y,0,11,6.6,12)
    oval(0xd8866c,x+6,y,0,7,5.2,9)
  }
  // The pointed hood curls up at either corner of the face.
  loft([[-31,54,0,0],[-24,56,10,12],[-13,58,14,22],[0,59,15,28],
    [9,58,13,35],[11,58,12,36],[12,58,11,33],[4,58,9,24],[1,58,0,0]],
    i=>i===5||i===6?lip:i>6?0x4c1424:wine,
    (p,i,u,v)=>{p[1]+=14*v**4-3*Math.max(u,0)})
  oval(pink,10,57,0,14,12,19)
  eyes(17,63,12,4.6)
  oval(0xffbeb1,22,54,0,5,8,16,.47)
  oval(0x491e30,23,55,0,5,7.3,15,.47)
  for(let i=-4;i<=4;i++){
    const z=i*3.1,f=Math.sqrt(1-(z/15)**2)
    for(const s of sides)oval(ivory,24+3*f-s*1.6,56+f+s*4*f,z,1.65,2.1,1.44,.32)
  }
  for(const s of sides){
    bend(0xb84954,[[17,54,s*14],[25,51,s*24],[19,47,s*35],[-2,44,s*37],[-20,42,s*30]],2.6)
    spike(0xb84954,[-19,42,s*30],[-31,45,s*19],2.8)
    spike(0xb84954,[-18,42,s*30],[-33,42,s*26],2.5)
    oval(wine,24,59,s*3,1,1.1,1)
  }
  return mesh()
}

function hoodedSerpent(){
  const {oval,loft,eyes,mesh}=sculpt()
  const yellow=0xf3ce40,green=0x41663c
  const bands=i=>i%2?green:yellow
  // The white rim folds forward around a broad striped cobra hood.
  loft([[-19,-10,11,14],[-20,6,11,16],[-22,16,11,19],[-24,24,11,25],
    [-25,31,12,31],[-24,39,12,36],[-22,47,12,39],[-20,54,11,40],
    [-18,60,10,37],[-16,64,8,32],[-15,67,6,23],[-14,69,3,14],[-14,69.5,0,0]]
    .map(row=>[...row,PI/2]),(i,u)=>i>=11||Math.abs(u)<.23?ivory:bands(i),
    p=>{p[0]+=13*(p[2]/40)**2;p[1]-=5*(p[2]/40)**2})
  oval(yellow,0,48,0,17,14,18)
  loft([[4,48,12,16],[11,47,12,14],[18,45,11,11],[24,42,10,9],
    [30,39,9,8],[36,36,8,7],[42,33,7,7],[48,31,7,8],[53,31,5,6],[55,31,0,0]],bands)
  for(const s of sides){
    oval(green,6,55,s*13,8,9,7)
    oval(ink,51,35,s*3.7,2.2,1.6,1.3,-.4)
    oval(ivory,14,42,s*12,2,4,2,.3)
  }
  eyes(10,58,14,6.5)
  return mesh()
}

function spikedGiant(){
  const {oval,eyes,spike,mesh}=sculpt()
  const orange=0xffad48,ochre=0xc57135
  // Wide overlapping armor plates, each carrying a row of short spines.
  for(let i=0;i<4;i++){
    const x=-34+17*i,h=25+i*3,w=24+i*2
    oval(i%2?0xf9a545:0xffbd62,x,0,0,19,h,w)
    for(let j=-2;j<=2;j++){
      const a=j*.55,y=h*cos(a),z=w*sin(a)
      spike(ochre,[x,y*.9,z*.9],[x-4,y*1.23,z*1.23],6)
      spike(orange,[x+1,y*.97,z*.97],[x-4,y*1.31,z*1.31],4.7)
    }
  }
  oval(orange,25,5,0,24,27,29)
  oval(0xffc572,42,6,0,10,9,15)
  eyes(39,22,15,10,.29)
  for(const s of sides){
    oval(ochre,48,12,4*s,2.1,1.6,1.5,-.5)
  }
  return mesh()
}

export const seaKings={striped:stripedGiant,whiskered:whiskeredSerpent,hooded:hoodedSerpent,spiked:spikedGiant}
