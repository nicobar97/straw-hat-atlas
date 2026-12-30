// Low-poly landmarks for the smaller islands. Keep the forms distinct
// from above as well as in silhouette against the horizon.
const {sin,cos,PI}=Math
const plaster=0xffe6bc,tile=0xc14935,azure=0x205d84,wood=0x935633
const stone=0x9097a1,iron=0x485466,snow=0xf5faff,gold=0xffc356

export function spans(s,x,z,length){
  const n=Math.round(length/13),w=length/n
  for(let i=0;i<=n;i++){
    const u=x-length/2+i*w
    s.box(u,-2,z,4.7,13,6.1,stone)
    s.box(u,.2,z,6,2.1,7,iron)
    s.box(u,11,z,5.1,1.3,6.5,snow)
    if(i===n)break
    for(const dir of [-1,1]){
      const foot=u+w/2+dir*(w-5)/2
      s.box(foot,5,z,4,2.4,5.3,stone)
      s.box(foot,7,z,6,2,5.3,stone)
    }
    s.box(u+w/2,8.6,z,w,1.2,5.7,stone)
    for(const dir of [-1,1])s.box(u+w/2,9.8,z+dir*2.7,w,1,.5,snow)
  }
}

export function roofs(s,x,y,z,n,r,roof=tile,size=1){
  for(let i=0;i<n;i++){
    const a=2*PI*i/n+.25,u=x+sin(a)*r,v=z+cos(a)*r,h=(3+s.random()*2)*size
    s.box(u,y-1,v,4.7*size,1+h,4.1*size,plaster,a)
    s.drum(u,y+h,v,4*size,0,3.8*size,roof,4,a+PI/4)
    s.box(u+sin(a)*2*size,y,v+cos(a)*2*size,1.2*size,2.8*size,.38*size,wood,a)
  }
}
function banner(s,x,y,z,c){
  s.drum(x,y,z,.32,.28,6,wood,5)
  s.box(x+2.6,y+3.1,z,5.2,2.7,.3,c)
}
export function stronghold(s,x,y,z,roof,wall){
  s.box(x,y,z,10,7,8,wall)
  s.box(x,y,z+4,3.1,4,1,wood)
  for(const a of [-1,1])for(const b of [-1,1]){
    const u=x+4.8*a,v=z+3.8*b
    s.drum(u,y,v,2.15,1.9,9,wall,8)
    s.drum(u,y+8.8,v,2.4,2.4,.85,gold,8)
    s.drum(u,y+9.65,v,2.7,0,5,roof,8)
  }
  s.drum(x,y+7,z,3.8,3.2,5.5,wall)
  s.drum(x,y+12.5,z,4,0,6.2,roof)
  banner(s,x,y+18,z,roof)
}

export function settlement(s,{x,y:z,kind},y){
  const {drum,box,loft,pick}=s
  if(kind==='keep'||kind==='winter'){
    const cold=kind==='winter',roof=cold?azure:pick([azure,tile,0x964675,0x227566])
    stronghold(s,x,y,z,roof,cold?snow:plaster)
    roofs(s,x,y,z,6,10,roof,.68)
  }else if(kind==='base'){
    drum(x,y,z,9.1,8.5,3.5,0xc3c5c6,12)
    box(x,y+3.5,z,11,5,8,snow)
    box(x,y+8.5,z,13,1.3,10,azure)
    for(const side of [-1,1]){
      const u=x+side*5.7
      drum(u,y+3,z,3.1,2.4,8,snow,9)
      drum(u,y+11,z,3.1,3.1,1.2,azure,9)
      box(u,y+8.2,z+2,1.6,1.6,5.3,iron)
    }
    banner(s,x,y+9,z,azure)
  }else if(kind==='grove'||kind==='forest'){
    const fruit=kind==='grove'
    for(let i=0;i<8;i++){
      const a=i*2.4,r=Math.sqrt(i)*3.2,u=x+r*sin(a),v=z+r*cos(a),h=fruit?4:4+s.random()*6
      drum(u,y,v,.84,.59,h,wood,5)
      const c=pick([0x42862a,0x2d8140,0x216d49])
      loft(u,v,[[y+h-2,2,c],[y+h,3.7,c],[y+h+3.5,1.7,c]],6)
      if(fruit)for(const d of [-1,1])drum(u+d*1.6,y+h,v+2.3,.94,.71,1.4,0xff8424,6)
    }
    if(fruit)roofs(s,x,y,z,2,8,tile,.8)
  }else if(kind==='foundry'){
    box(x,y,z,16,6.5,11,iron)
    for(const i of [-1,0,1]){
      const u=x+i*5,h=y+15+i*2
      box(u,y,z+5.6,2.3,4,.5,gold)
      drum(u,y+6,z,2,1.62,h-y-6,stone)
      drum(u,h,z,2,2,1.4,tile)
      drum(u,h+1.35,z,1.5,1.5,.1,iron)
    }
  }else if(kind==='glacier'){
    for(let i=0;i<11;i++){
      const a=i*2.4,r=7*Math.sqrt(i),u=x+r*sin(a),v=z+r*cos(a),h=y+15+s.random()*22
      loft(u,v,[[y-3,11,0x71b3ce],[h-8,5,0x9bd5ed],[h-6,4,snow],[h,0,snow,2]],6,a,.88,.53)
    }
  }else if(kind==='volcano'){
    loft(x,z,[[y,12,iron],[y+6,7,0x674441],[y+13,5,0x513741],[y+14,3,0xff591e],[y+13,1,gold]],9,0,1,.36)
  }else if(kind==='disco'){
    drum(x,y,z,3,2,5,iron)
    for(let j=0;j<7;j++){
      const a=PI*(j/7-.5),b=a+PI/7
      drum(x,y+12+sin(a)*8,z,Math.max(.15,8*cos(a)),8*cos(b),8*(sin(b)-sin(a)),
        [azure,0x9475aa,0xe68caa,0x97e4f8,0x7584b2,0xf5d58b,snow][j],10,j*.08)
    }
  }else if(kind==='desert'){
    for(let i=0;i<3;i++)loft(x+i*5-5,z,[[y,6,0xdaaa67],[y+3+i,3,0xf4c579],[y+4+i,0,0xffde9d,1]],7,0,.65,.32)
  }else{
    roofs(s,x,y,z,kind==='town'?8:5,8.4,pick([tile,0x398f96,0xaf5843]))
    if(kind==='town'){
      box(x,y,z,6,12,5,plaster)
      drum(x,y+12,z,5,0,6,tile,4,PI/4)
      banner(s,x,y+17,z,tile)
    }
  }
}
