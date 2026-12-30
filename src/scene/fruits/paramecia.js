import {group,turn,surface,stroke,orb,ring,sweep,blend,green,spiral,sprout,sin,cos,pi,tau} from './sculpt.js'
function kiro(root){
  turn(root,0xe68c8e,[[0,-.91],[.657,-.892],[.847,-.739],[.859,.473],[.69,.67],[0,.69]],{ink:0x813749,cols:18,rows:10})
  sweep(root,green,[[0,.61,0,.2],[0,.77,0,.133],[0,1.158,0,.12]])
  sweep(root,green,[[-.633,1.102,0,.187],[.31,1.08,0,.169],[.56,1.226,0,.132],[.52,1.519,0,.079],[.275,1.54,0,0]])
  orb(root,0xf6efab,-.632,1.102,0,.02,.179,.18)
}
function bomu(root){
  turn(root,0x452a60,[[0,-.89],[.726,-.661],[.986,0],[.716,.694],[.342,.856],[0,.653]],{ink:0xf37482,cols:10,rows:5})
  const pts=[[0,.64],[.01,.92],[-.335,1.222],[-.206,1.425],[.31,1.321],[.506,1.533]]
  stroke(root,0xe99924,pts,.065)
  const tip=group(root,.506,1.533)
  orb(tip,0xffcb38,0,0,0,.104)
  for(let i=0;i<11;i++){
    const a=tau*i/11,r=.166+.053*sin(14*i)
    sweep(tip,0xff901c,[[0,0,0,.039],[r*cos(a),r*sin(a),0,0]])
  }
}
function baku(root){
  const tone=blend(0x444caa,0xb41e9d)
  const seam=y=>.171*(4*Math.abs(y*1.65-Math.round(y*1.65))-1)
  surface(root,(u,v,x,y,z)=>tone(Math.abs(z)),(a,t)=>{
    const y=2*t-1,r=Math.sqrt(1-y*y)
    return [sin(a)*r,y,cos(a)*r]
  },{ink:0x6a296e,cols:14,rows:7})
  for(const s of [-1,1]){
    const cut=Array.from({length:7},(_,i)=>{
      const y=(i-3)/3.3,x=seam(y)
      return [x,y,s*Math.sqrt(1-x*x-y*y)]
    })
    for(let i=1;i<cut.length;i++){
      const segment=Array.from({length:7},(_,k)=>{
        const x=cut[i-1][0]*(1-k/6)+cut[i][0]*k/6
        const y=cut[i-1][1]*(1-k/6)+cut[i][1]*k/6
        return [x,y,s*Math.sqrt(1-x*x-y*y)]
      })
      stroke(root,0x381036,segment,.041)
      stroke(root,0xffd0e3,segment.map(([x,y,z])=>[x-.025,y,z+s*.023]),.016)
    }
  }
  sprout(root,.98,{left:'curl'})
}
function doru(root){
  turn(root,0xfff9df,[[0,-1.05],[.62,-.991],[.88,-.707],[.803,-.256],[.541,.467],[.567,.961],[0,.967]],{ink:0xc2a878,cols:15,rows:9})
  turn(root,0xfffced,[[0,.694],[.59,.66],[.69,.931],[.566,1.038],[.338,.978],[0,.94]])
  ring(root,8,(p,i)=>{
    const h=.437+.178*sin(i*7)
    sweep(p,0xfffcec,[[0,.951,.61,.077],[0,.823,.621,.111],[0,.652,.562,.078],[0,h,.555,.102],[0,h-.097,.541,0]])
  })
  sprout(root,.97,{left:'cut',right:'hook'})
  for(const s of [-1,1])sweep(root,green,[[s*.67,1.37,0,.023],[s*.67,1.189,0,.052],[s*.67,1.123,0,0]])
}
function mochi(root){
  const snow={ink:0xaca694,cols:14,rows:7}
  orb(root,0xfffcf4,0,.163,0,.91,.883,.91,snow)
  turn(root,0xfffaeb,[[0,-1.34],[.39,-1.266],[.517,-1.016],[.356,-.817],[.149,-.713],[.185,-.56],[0,-.54]],{...snow,cols:8,rows:4})
  sprout(root,1.003,{right:'hook'})
}
function ito(root){
  turn(root,0xe3cff7,[[0,-1.01],[.707,-.901],[.944,-.549],[.764,.02],[.521,.39],[.374,1.018],[0,1.039]],
    {ink:0x6f4a91,cols:10,rows:6,deform:(a,r,y)=>[sin(a)*r+.19*y,y,cos(a)*r]})
  sprout(group(root,.196),1.01,{color:0xab317e,scale:1.021})
}
function awa(root){
  const g=group(root)
  g.rotation.z=.75
  orb(g,0x8172c3,0,0,0,.737,1.28,.737,{ink:0x35246a,cols:15,rows:11})
  sprout(g,1.24,{scale:.867})
}
function mane(root){
  for(const s of [-1,1]){
    const g=group(root,.676*s,-s*.057)
    g.rotation.z=-s*.18
    const shade=blend(0xc22546,0xffbe61)
    turn(g,(u,v,x,y,z)=>shade(.16+z+.25*v),[[0,-1.12],[.47,-.948],[.616,-.6],[.427,.024],[.395,.708],[.25,.913],[0,.977]],
      {ink:0x9b3230,cols:12,rows:10})
    ring(g,8,p=>stroke(p,0xff9827,[[0,-1.12,0],[0,-.948,.47],[0,-.6,.616],[0,.024,.427],[0,.708,.395],[0,.934,.25],[0,.979,.02]],.025))
    sweep(root,green,[[s*.527,.794],[s*.411,1.208],[0,1.438]],.039)
  }
  sweep(root,green,[[-.897,1.397,0,.059],[0,1.424],[.489,1.38],[.698,1.483],[.632,1.634],[.506,1.595],[.526,1.518,0,0]],.04)
}
function horo(root){
  for(const s of [-1,1])for(let i=0;i<3;i++){
    const z=(1-i)*.51,x=s*(.57+i*.348),y=.467-i*.253
    const cream=0xffea95
    sweep(root,cream,[[0,.85,0,.091],[s*.091,.156-i*.233,z*.45,.102],[x*.674,y-.65,z,.185],[x,y-.35,z,.241],[x,y,z,.218],[x,y+.18,z,0]],.04,{sides:18})
    for(const eye of [-1,1])orb(root,0x301c27,x+eye*.077,y-.091,z+.221,.036,.079,.03)
    spiral(root,0x8c551f,x,y+.061,z+.204,.092,.012,0,.031)
  }
  sprout(root,.778,{left:'curl',right:'curl',scale:.881})
}
function nikyu(root){
  orb(root,0xb06d56,0,0,0,.975,.964,.975,{ink:0x683729,cols:9,rows:5})
  for(const s of [-1,1]){
    const face=group(root)
    face.rotation.y=s<0?pi:0
    for(const x of [-.541,0,.541]){
      const z=x===0?.81:.694,y=x===0?.726:.477
      orb(face,0xe08b72,x,y,z,.259)
    }
    orb(face,0xd18a70,0,-.171,.94,.561,.462,.218)
    spiral(face,0x7d4235,0,-.17,1.163,.42,.022,0,.13)
  }
  sprout(root,.912,{scale:.96})
}
function fude(root){
  turn(root,0xfffaf0,[[0,-.799],[.682,-.766],[.956,-.516],[1,-.324],[.859,.108],[0,.181]],{ink:0x242124,cols:11,rows:4})
  turn(root,0x18131e,[[0,-.19],[.94,-.188],[1,-.133],[.931,.111],[.321,.663],[0,1.061]],
    {deform:(a,r,y)=>[sin(a)*r,y+.07*cos(12*a)*r,cos(a)*r]})
  ring(root,12,p=>{
    spiral(p,0xf9f6e5,0,.016,.977,.14,.012,0,.021)
    sweep(p,0xf5edeb,[[.056,.11,.95,.021],[.068,.341,.723,.013],[0,.644,.352,0]])
  })
  sprout(root,.944,{color:0xdbd6d3,left:'curl',right:'curl'})
}
export const paramecia={kiro,bomu,baku,doru,mochi,ito,awa,mane,horo,nikyu,fude}
