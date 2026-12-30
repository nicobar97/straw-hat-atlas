import {H} from '../data/chart.js'
import {places} from '../data/places.js'
import * as T from 'three'
import {time,swell} from './tide.js'
const pi=Math.PI
const inletSlope=.86
const red=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96})
// Evaluate channel boundaries per fragment for smooth banks at any zoom.
red.onBeforeCompile=shader=>{
  shader.uniforms.clock=time
  shader.uniforms.stoneMap={value:swell}
  shader.vertexShader='attribute vec2 rock; attribute vec3 channel; varying vec2 vChannel, vRock; varying float altitude;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRock=rock;vChannel=channel.xy;altitude=channel.z;')
  shader.fragmentShader='uniform float clock; uniform sampler2D stoneMap; varying vec2 vChannel, vRock; varying float altitude;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 side=abs(vChannel);
    float d=min(abs(side.y-side.x*${inletSlope}),vChannel.x>=0.?side.y:80.);
    float edge=max(.002,min(.04,fwidth(d)));
    // Warped strata run along the face. The cap is sunlit sandstone.
    vec4 stone=texture2D(stoneMap,vRock*vec2(.48,.27)+vec2(.5,.2));
    vec4 vein=texture2D(stoneMap,vec2(vRock.y+vRock.x*.39,altitude*33.)*.49+stone.xy*.12);
    float h=altitude*715.+stone.x*4.+stone.z*2.7;
    float layer=.5+.5*sin(h+sin(h*.32)*1.3);
    float band=(1.-smoothstep(.0,.13,layer))*(1.-smoothstep(.45,1.65,fwidth(h)));
    vec3 sediment=mix(vec3(.215,.024,.021),vec3(.88,.183,.068),smoothstep(.007,.078,altitude));
    sediment=mix(sediment,vec3(1.,.345,.115),smoothstep(.38,.816,stone.r)*.72);
    sediment*=.77+.34*vein.r+.28*stone.g;
    sediment*=1.-.33*band;
    sediment+=vec3(.138,.058,.02)*smoothstep(.63,.9,vein.g);
    // Iron-pink sandstone ribs flank the five channels close to the crossing.
    float banks=(1.-smoothstep(.085,.29,d))*(1.-smoothstep(1.,1.43,length(vChannel)));
    sediment=mix(sediment,vec3(.93,.31,.294)*(.61+.51*vein.r+.35*layer),banks*.76);
    float valley=smoothstep(.22,.72,stone.a+.45*vein.r);
    float moss=smoothstep(.67,.815,stone.g+.11*vein.b)*smoothstep(.051,.081,altitude)*(1.-smoothstep(.095,.12,altitude));
    sediment=mix(sediment,vec3(.22,.294,.058)*valley,moss*.87);
    float coast=1.-smoothstep(.0008,.005,altitude);
    sediment=mix(sediment,vec3(.58,.94,1.)*(.76+.22*sin(vChannel.y*28.+clock*2.)),coast);
    diffuseColor.rgb=mix(sediment,diffuseColor.rgb,.105);
    vec3 current=mix(vec3(.006,.43,.85),vec3(.67,.97,1.),smoothstep(.056-edge,.07+edge,d));
    float outlet=step(0.,vChannel.x)*step(side.y,abs(side.y-side.x*${inletSlope}));
    float flow=mix(-length(vChannel),side.x,outlet);
    vec4 rapids=texture2D(stoneMap,vec2(d*4.,flow*.93-clock*.23));
    float streak=sin(flow*51.-clock*10.+rapids.g*4.+d*35.);
    current+=vec3(.49,.54,.39)*smoothstep(.6,1.45,rapids.r+.42*streak);
    current+=vec3(.17,.14,.08)*smoothstep(.48,.86,rapids.a);
    current+=vec3(.43,.39,.27)*(1.-smoothstep(.005,.086,length(vChannel)));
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
function cliff(u,v,riverU=u,riverV=v){
  const d=Math.abs(u),a=Math.abs(riverV),r=Math.hypot(riverU,riverV)
  const chisel=noise(12*u+2,15*v+3)
  const weather=.54*noise(4*u+7,2.4*v)+.3*noise(8*u-1,6.1*v)+.16*chisel
  const shelf=.72+.18*(weather-.5)+.035*Math.sin(9*v+u*3)+.018*Math.sin(19*v+u*6)
  const wall=1-smooth(clamp((d-shelf)/.114))
  const apron=1-smooth(clamp((d-shelf-.11)/.17))
  const bank=wall*.75+apron*.25
  const mountain=Math.max(0,1-r/1.49)
  const river=Math.min(Math.abs(a-Math.abs(riverU)*inletSlope),riverU>=0?a:100)
  const pass=1-smooth(clamp((river-.072)/.085))
  const teeth=noise(u*5+10,v*3.4+6)
  const ridge=Math.max(0,1-Math.abs(u+.16*Math.sin(v*4)+.097*Math.sin(v*11)))
  const relief=.048+.019*weather+.035*ridge**2+.031*teeth**2+.005*chisel
  const raised=.024*smooth(clamp((weather-.494)/.085))*smooth(clamp((.69-d)/.19))
  const peaks=.067*mountain**.86*(.38+teeth)*smooth(clamp((river-.043)/.36))
  const lip=.024*smooth(clamp((river-.082)/.07))*(1-smooth(clamp((river-.152)/.119)))
  const plateau=relief+raised+peaks+.127*mountain**1.8+lip*smooth(clamp(mountain*3))
  const channel=.049+.145*mountain**1.55
  const height=Math.max(.0005,lerp(plateau*bank,channel*(1-smooth(clamp((d-.59)/.395))),pass))
  const c=new T.Color(0x671725).lerp(new T.Color(0xdb5030),.16+.79*bank)
  c.lerp(new T.Color(0xff9f55),clamp((weather-.32)*.76+mountain*.11)*bank)
  if(d>.962)c.setHex(d>.988?0x4ab5c5:0xb8edff)

  return [height,c]
}
// West and east banks sampled along the two crossings. Unroll the
// outer Red Line around pixel zero so the chart edges meet on the globe.
const banks=[
  [[0,1860,2250],[140,1840,2310],[310,1755,2100],[450,1650,2340],
   [610,1830,2230],[700,1660,2110],[790,1840,2160],[880,1850,2220],
   [1059,1890,2225],[1210,1840,2170],[1380,1820,2260],[1590,1730,2140],
   [1760,1690,2160],[1930,1820,2190],[2085,1830,2160]],
  [[0,-285,276],[180,-300,370],[340,-160,285],[470,-305,310],
   [590,-165,155],[740,-180,190],[870,-160,210],[960,-155,140],
   [1070,-155,130],[1230,-170,175],[1430,-180,255],[1620,-140,280],
   [1740,-240,300],[1900,-190,320],[2085,-200,270]]
]
function bankAt(edge,row){
  const samples=banks[edge]
  const i=Math.max(1,samples.findIndex(([y])=>y>=row))
  const a=samples[i-1],b=samples[i],t=(row-a[0])/(b[0]-a[0])
  return [1,2].map(j=>lerp(a[j],b[j],t))
}
const summitLon=places[8].x*pi/1800
const summit=places[8].y*pi/H
const seam=id=>(places[id].x-Math.sign(places[id].x)*1800)*pi/1800
// The mountain, the planar meridian and the circular globe ridge use one altitude field.
export function ridgeGeometry(view,side=0,fine=false){
  const local=view==='local', flat=view==='flat',N=local?(fine?140:46):64,M=local?(fine?210:70):flat?384:768
  const p=[],col=[],idx=[],channel=[],rock=[]
  for(let i=0;i<=M;i++){
    const t=i/M,q=local?(t-.5)*3.24:flat?pi*(t-.5):2*pi*(t-.5)
    const back=flat?!!side:Math.abs(q)>pi/2
    const latitude=flat?q:Math.asin(Math.sin(q))
    const [west,east]=bankAt(+back,1042.5+latitude*2085/pi)
    // The globe mesh goes over the pole and down the other meridian.
    // Reverse the sampled bank there, never the order of mesh vertices.
    const direction=back&&!flat?-1:1
    const polar=flat?0:smooth(clamp((Math.abs(latitude)-.96)/.57))
    const center=back?0:summitLon
    const rowAngle=back&&!flat&&i===M?-pi:q
    // Keep rock detail independent of the length of the four waterways.
    const terrain=local?q:side?100+q*7:(rowAngle-summit)/.145
    const variation=.97+.032*Math.sin(19*q)+.018*Math.cos(71*q)
    for(let j=0;j<=N;j++){
      const u=2*j/N-1
      const bank=direction*u<0?west:east
      const span=Math.abs(bank-(back?0:2028))*2*pi/4096
      // An equirectangular pixel covers less ground at high latitudes.
      // Limit the cross section and blend into a common polar width.
      const width=flat?Math.min(span,.396):lerp(Math.min(.188,span*Math.cos(latitude)*.78),.105,polar)
      const lon=direction*center*(1-polar)+u*width*variation
      const riverU=local?u:back?u:(lon-center)/(flat?.202:.176)
      // End the inlets at their first encounter with open water. The
      // wider northern headlands would otherwise pick up a second stripe.
      const distance=q-summit
      const inlet=distance/(flat?.465:.325)
      const riverV=local?q:back?100+rowAngle*7:inlet*(1+smooth(clamp((Math.abs(distance)-.56)/.15)))
      const [h,c]=cliff(u,terrain,riverU,riverV)
      let ht=flat||local?h:h*(1-.38*polar)
      // Leave space for the underwater cutaway and the plateau under Mary Geoise.
      if(!local&&(flat?side:Math.abs(q)>2.35)){
        const lat=latitude
        const hollow=1-smooth(clamp((Math.hypot(direction*lon-seam(27),lat-places[27].y*pi/H)-.065)/.046))
        const capital=1-smooth(clamp((Math.hypot(direction*lon-seam(62),lat-places[62].y*pi/H)-.052)/.047))
        ht=lerp(ht,-.008,hollow)
        ht=lerp(ht,.109,capital)
      }
      if(local)p.push(u*.87,h*5.24,q*.765)
      else if(flat)p.push(lon*1800/pi,-q*H/pi,ht*520)
      else p.push(Math.sin(lon)*(1+ht),-Math.sin(q)*Math.cos(lon)*(1+ht),Math.cos(q)*Math.cos(lon)*(1+ht))
      col.push(c.r,c.g,c.b);channel.push(riverU,riverV,ht);rock.push(local?u:lon/.145,terrain)
      if(i&&j){const k=i*(N+1)+j;idx.push(k-N-2,k-1,k,k-N-2,k,k-N-1)}
    }
  }
  if(local){
    for(const i of [0,M])for(let j=0;j<N;j++){
      const a=i*(N+1)+j,b=a+1,k=p.length/3
      for(const u of [a,b]){p.push(p[u*3],-.05,p[u*3+2]);col.push(.31,.033,.026);channel.push(0,100,.045);rock.push(rock[u*2],rock[u*2+1])}
      if(i===0)idx.push(a,b,k,k,b,k+1);else idx.push(a,k,b,k,k+1,b)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  geo.setAttribute('rock',new T.Float32BufferAttribute(rock,2))
  geo.setAttribute('channel',new T.Float32BufferAttribute(channel,3));geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}
export function ridge(view,side=0,fine=false){return new T.Mesh(ridgeGeometry(view,side,fine),red)}

// Cut the actual triangles along the shader's East Blue and outlet axes.
// Their spans, heights and even the bank at which they end differ by view.
export function mountainRun(geometry,flat){
  const {channel,position}=geometry.attributes
  const indices=geometry.index.array
  function branch(inlet){
    const points=[]
    const signed=i=>channel.getY(i)+(inlet?inletSlope:0)*channel.getX(i)
    for(let i=0;i<indices.length;i+=3){
      if(Math.abs(channel.getY(indices[i]))>2)continue
      for(let j=0;j<3;j++){
        const a=indices[i+j],b=indices[i+(j+1)%3]
        const d=signed(a),e=signed(b)
        if(d>0||e<=0)continue
        const f=d/(d-e),u=lerp(channel.getX(a),channel.getX(b),f)
        if(u<0)continue
        const p=new T.Vector3().fromBufferAttribute(position,a)
          .lerp(new T.Vector3().fromBufferAttribute(position,b),f)
        points.push({p,u})
      }
    }
    return points.sort((a,b)=>a.u-b.u).map(({p})=>p)
  }
  const line=new T.CurvePath()
  const points=[...branch(true).reverse(),...branch(false)]
  for(let i=1;i<points.length;i++){
    if(points[i].distanceToSquared(points[i-1])>1e-14)line.add(new T.LineCurve3(points[i-1],points[i]))
  }
  function at(t){
    const p=line.getPoint(t)
    return flat?{x:p.x,y:-p.y,lift:0}:{x:Math.atan2(p.x,p.z)*1800/pi,
      y:-Math.asin(p.y/p.length())*H/pi,lift:p.length()-1}
  }
  // The vessel's X axis is the bow. Turn it about its mast to steer
  // and pitch along the grade. Look ahead an equal distance on both
  // sides of the summit to smooth the sharp junction of the currents.
  function heading(t){
    const a=at(Math.max(0,t-.039)),b=at(Math.min(1,t+.039))
    const dx=(b.x-a.x)*(flat?1:Math.cos(a.y*pi/H)),dy=b.y-a.y
    const grade=Math.atan2((b.lift-a.lift)*536,Math.hypot(dx,dy))
    return {yaw:Math.atan2(-dy,dx),pitch:grade*.76,tilt:flat?1.02:.96}
  }
  return {at,heading}
}
