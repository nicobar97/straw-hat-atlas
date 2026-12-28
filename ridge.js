import * as T from 'three'
const pi=Math.PI
const red=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96})
// Evaluate channel boundaries per fragment for smooth banks at any zoom.
red.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec2 channel; varying vec2 vChannel;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvChannel=channel;')
  shader.fragmentShader='varying vec2 vChannel;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 side=abs(vChannel);
    float d=min(abs(side.y-side.x*.86),vChannel.x>=0.?side.y:80.);
    float edge=max(.002,min(.04,fwidth(d)));
    vec3 current=mix(vec3(.006,.43,.85),vec3(.67,.97,1.),smoothstep(.056-edge,.07+edge,d));
    current+=vec3(.15,.16,.12)*smoothstep(.85,1.,sin(d*174.+sin(side.x*32.+side.y*21.)));
    diffuseColor.rgb=mix(current,diffuseColor.rgb,smoothstep(.079-edge,.079+edge,d));
  `)
}
const clamp=x=>Math.min(1,Math.max(0,x))
const hash=(x,y)=>{const a=Math.sin(x*43.727+y*86.239)*17624.847;return a-Math.floor(a)}
const smooth=t=>t*t*(3-2*t)
const lerp=(a,b,t)=>a+(b-a)*t
function noise(x,y){
  const u=Math.floor(x),v=Math.floor(y),a=smooth(x-u),b=smooth(y-v)
  return lerp(lerp(hash(u,v),hash(u+1,v),a),lerp(hash(u,v+1),hash(u+1,v+1),a),b)
}
function cliff(u,v){
  const d=Math.abs(u),a=Math.abs(v),r=Math.hypot(u,v)
  const chisel=noise(12*u+2,15*v+3)
  const weather=.54*noise(4*u+7,2.4*v)+.3*noise(8*u-1,6.1*v)+.16*chisel
  const cliffFace=clamp((d-.736-.14*(weather-.5))/.25)
  const bank=1-smooth(cliffFace)
  const mountain=Math.max(0,1-r/1.49)
  const river=Math.min(Math.abs(a-d*.86),u>=0?a:100)
  const pass=1-smooth(clamp((river-.072)/.085))
  const relief=.039+.041*weather+.021*(1-d)+.004*chisel
  const plateau=relief+.134*mountain**1.48
  const channel=.052+.137*mountain**1.46
  const height=Math.max(.0005,lerp(plateau,channel,pass)*bank)
  const c=new T.Color(0x671725).lerp(new T.Color(0xdb5030),.16+.79*bank)
  c.lerp(new T.Color(0xff9f55),clamp((weather-.32)*.76+mountain*.11)*bank)
  if(d>.962)c.setHex(d>.988?0x4ab5c5:0xb8edff)

  return [height,c]
}
// The mountain, the planar meridian and the circular globe ridge use one altitude field.
export function ridgeGeometry(view,side=0,fine=false){
  const local=view==='local', flat=view==='flat',N=local?(fine?120:46):78,M=local?(fine?190:70):flat?440:880
  const p=[],col=[],idx=[],channel=[]
  for(let i=0;i<=M;i++){
    const t=i/M,q=local?(t-.5)*3.24:flat?pi*(t-.5):2*pi*(t-.5)
    const v=local?q:(q+pi*27/1550)/.158
    const width=.125+.016*Math.sin(19*q)+.011*Math.cos(71*q)+.038*Math.max(0,1-Math.abs(v)*.52)
    for(let j=0;j<=N;j++){
      const u=2*j/N-1
      const [h,c]=cliff(u,side?100+q*7:v)
      const ht=!flat&&!local&&i===M?cliff(u,(-pi+pi*27/1550)/.158)[0]:h
      const lon=u*width
      if(local)p.push(u*.87,h*5.24,q*.765)
      else if(flat)p.push(lon*1800/pi,-q*1550/pi,h*520)
      else p.push(Math.sin(lon)*(1+ht),-Math.sin(q)*Math.cos(lon)*(1+ht),Math.cos(q)*Math.cos(lon)*(1+ht))
      col.push(c.r,c.g,c.b);channel.push(u,side?100+q*7:v)
      if(i&&j){const k=i*(N+1)+j;idx.push(k-N-2,k-1,k,k-N-2,k,k-N-1)}
    }
  }
  if(local){
    for(const i of [0,M])for(let j=0;j<N;j++){
      const a=i*(N+1)+j,b=a+1,k=p.length/3
      for(const u of [a,b]){p.push(p[u*3],-.05,p[u*3+2]);col.push(.31,.033,.026);channel.push(0,100)}
      if(i===0)idx.push(a,b,k,k,b,k+1);else idx.push(a,k,b,k,k+1,b)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  geo.setAttribute('channel',new T.Float32BufferAttribute(channel,2));geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}
export function ridge(view,side=0,fine=false){return new T.Mesh(ridgeGeometry(view,side,fine),red)}
