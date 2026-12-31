import {rapids,passScale} from './rapids.js'
import {redLineGrid,capBlend,capRadius,capShore} from './red-line.js'
import {H,chartPoint,reverseMountain} from '../data/chart.js'
import {places} from '../data/places.js'
import * as T from 'three'
import {time,swell} from './tide.js'
const pi=Math.PI
const inletSlope=.86
const {x:summitX,y:summitY,inlet,outlet,north,south,west:westMouth}=reverseMountain
const outletGrade=(outlet[1]-summitY)/(outlet[0]-summitX)
const gradeTo=([x,y])=>Math.abs((y-summitY)/(x-summitX))
const eastGrade=gradeTo(inlet)+outletGrade,northGrade=gradeTo(north)
const southGrade=gradeTo(south)-outletGrade,westGrade=gradeTo(westMouth)
const red=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96})
// Evaluate channel boundaries per fragment for smooth banks at any zoom.
red.onBeforeCompile=shader=>{
  shader.uniforms.clock=time
  shader.uniforms.stoneMap={value:swell}
  const varyings='varying vec2 vChannel, vRock; varying vec3 cap; varying float altitude, beyond;\n'
  shader.vertexShader=varyings+'attribute vec3 rock; attribute vec4 channel;\n'+shader.vertexShader.replace('#include <begin_vertex>', `
    #include <begin_vertex>
    vRock=rock.xy;
    cap=vec3(position.xz*10./(1.+channel.z),rock.z);
    vChannel=channel.xy;
    altitude=channel.z;
    beyond=channel.w;
  `)
  shader.fragmentShader=varyings+'uniform float clock; uniform sampler2D stoneMap;\n'+rapids+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 side=abs(vChannel);
    float d=min(abs(side.y-side.x*${inletSlope}),vChannel.x>=0.?side.y*1.7:80.);
    float edge=clamp(.65*fwidth(d),.002,.08);
    // Warped strata run along the face. The cap is sunlit sandstone.
    vec4 stone=texture2D(stoneMap,vRock*vec2(.48,.27)+vec2(.5,.2));
    vec4 vein=texture2D(stoneMap,vec2(vRock.y+vRock.x*.39,altitude*33.)*.49+stone.xy*.12);
    if(cap.z>0.){
      vec4 polarStone=texture2D(stoneMap,cap.xy*vec2(.48,.27)+vec2(.5,.2));
      vec4 polarVein=texture2D(stoneMap,vec2(cap.y+cap.x*.39,altitude*33.)*.49+polarStone.xy*.12);
      stone=mix(stone,polarStone,cap.z);
      vein=mix(vein,polarVein,cap.z);
    }
    float h=altitude*520.+stone.x*3.+stone.z*2.;
    float layer=.5+.5*sin(h+sin(h*.32)*1.3);
    float band=(1.-smoothstep(.0,.13,layer))*(1.-smoothstep(.45,1.65,fwidth(h)));
    vec3 sediment=mix(vec3(.215,.024,.021),vec3(.88,.183,.068),smoothstep(.007,.078,altitude));
    sediment=mix(sediment,vec3(1.,.345,.115),smoothstep(.38,.816,stone.r)*.72);
    sediment*=.77+.34*vein.r+.28*stone.g;
    sediment*=1.-.21*band;
    sediment+=vec3(.138,.058,.02)*smoothstep(.63,.9,vein.g);
    // Iron-pink sandstone ribs flank the five channels close to the crossing.
    float banks=(1.-smoothstep(-.19,.18,beyond))*(1.-smoothstep(.085,.29,d))*(1.-smoothstep(1.,1.43,length(vChannel)));
    sediment=mix(sediment,vec3(.93,.31,.294)*(.61+.51*vein.r+.35*layer),banks*.76);
    float valley=smoothstep(.22,.72,stone.a+.45*vein.r);
    float moss=smoothstep(.62,.87,stone.g+.11*vein.b)*smoothstep(.051,.081,altitude)*(1.-smoothstep(.095,.12,altitude));
    sediment=mix(sediment,vec3(.22,.294,.058)*valley,moss*.87);
    float coast=1.-smoothstep(.0008,.004+.65*fwidth(altitude),altitude);
    float wash=mix(sin(vChannel.y*28.+clock*2.),sin(cap.y*4.+clock*2.),cap.z);
    sediment=mix(sediment,vec3(.58,.94,1.)*(.76+.22*wash),coast);
    diffuseColor.rgb=mix(sediment,diffuseColor.rgb,.105);
    vec3 current=mix(vec3(.006,.43,.85),vec3(.67,.97,1.),smoothstep(.056-edge,.07+edge,d));
    float outlet=step(0.,vChannel.x)*step(side.y*1.7,abs(side.y-side.x*${inletSlope}));
    float flow=mix(-length(vChannel),side.x,outlet);
    vec4 rapids=texture2D(stoneMap,vec2(d*4.,flow*.93-clock*.23));
    float streak=sin(flow*51.-clock*10.+rapids.g*4.+d*35.);
    current+=vec3(.49,.54,.39)*smoothstep(.6,1.45,rapids.r+.42*streak);
    current+=vec3(.17,.14,.08)*smoothstep(.48,.86,rapids.a);
    current+=vec3(.43,.39,.27)*(1.-smoothstep(.005,.086,length(vChannel)));
    float river=(1.-smoothstep(.079-edge,.079+edge,d))*(1.-smoothstep(-.30,-.04,beyond));
    diffuseColor.rgb=mix(diffuseColor.rgb,current,river);
  `).replace('#include <colorspace_fragment>',`
    #include <colorspace_fragment>
    if(vChannel.y<10.){
      vec2 pixel=vRock*vec2(160.,130.)+vec2(${summitX}.,1059.);
      vec4 plume=riverMouth(pixel,stoneMap,clock);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,plume.rgb,plume.a);
    }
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
const base=new T.Color(0x671725),clay=new T.Color(0xdb5030),ochre=new T.Color(0xff9f55)
function cliff(u,v,riverV,bank,beyond){
  const d=Math.abs(u),a=Math.abs(riverV),r=Math.hypot(u,riverV)
  const chisel=noise(12*u+2,15*v+3)
  const weather=.54*noise(4*u+7,2.4*v)+.3*noise(8*u-1,6.1*v)+.16*chisel
  const mountain=Math.max(0,1-r/1.49)
  const river=Math.max(beyond,Math.min(Math.abs(a-d*inletSlope),u>=0?a*1.7:100))
  const pass=1-smooth(clamp((river-.063)/.125))
  const teeth=noise(u*5+10,v*3.4+6)
  const ridge=Math.max(0,1-Math.abs(u+.16*Math.sin(v*4)+.097*Math.sin(v*11)))
  const relief=.042+.018*weather+.033*ridge**2+.025*teeth**2+.003*chisel
  const raised=.019*smooth(clamp((weather-.42)/.24))*smooth(clamp((.74-d)/.32))
  const peaks=.067*mountain**.86*(.38+teeth)*smooth(clamp((river-.043)/.36))
  const lip=.019*smooth(clamp((river-.075)/.11))*(1-smooth(clamp((river-.185)/.15)))
  // Four high rock shoulders frame the X. Fade to the old grade at
  // each watercourse to keep the current and ship on the same surface.
  const shoulders=.079*mountain**1.4*smooth(clamp((river-.155)/.174))*(.96+.32*teeth)
  const plateau=shoulders+relief+raised+peaks+.127*mountain**1.8+lip*smooth(clamp(mountain*3))
  const channel=.049+.145*mountain**1.55
  const height=bank*lerp(plateau,channel,pass)
  const c=base.clone().lerp(clay,.16+.79*bank)
  c.lerp(ochre,clamp((weather-.32)*.76+mountain*.11)*bank)
  // Exposed strata along the shoulders of the mountain pass.
  const strata=Math.sin(height*231+weather*6)
  c.lerp(base,.28*mountain*bank*(1-pass)*Math.max(0,strata))
  return [height,c]
}
const seam=id=>(places[id].x-Math.sign(places[id].x)*1800)*pi/1800

// Build the same relief on paper and on the globe. Longitude and latitude
// come directly from the chart, including the overhangs on both meridians.
export function ridgeGeometry(view,side=0,fine=false){
  const local=view==='local',flat=view==='flat'
  const p=[],col=[],idx=[],channel=[],rock=[]
  function vertex(x,y,z,c,u,v,h,t,beyond,polar=0){
    p.push(x,y,z);col.push(c.r,c.g,c.b);channel.push(u,v,h,beyond);rock.push(u,t,polar)
  }
  function quad(a,b,c,d){
    idx.push(a,b,c,a,c,d)
  }
  // Both chart halves use the same cross-section at each pole. Reuse
  // its vertex indices so normals interpolate across the join as well.
  const poles=[new Map(),new Map()]
  function crossing(back){
    const {xs,ys,step,shore:distances}=redLineGrid(back)
    const indices=new Int32Array(distances.length).fill(-1)
    // The standalone model is a cutaway around the summit. Keep all
    // five river mouths, even in the lower resolution panel preview.
    const stride=local&&!fine?2:1,span=106
    const summit=ys.indexOf(summitY)
    const start=local?summit-span:0,endRow=local?summit+span:ys.length-1
    for(let i=start;i<=endRow;i+=stride)for(let j=0;j<xs.length;j+=stride){
      const k=i*xs.length+j
      const x=xs[j],y=ys[i],dx=x-(back?0:summitX),dy=y-summitY
      let shore=distances[k]
      const point=chartPoint(back?2048+x:x,y)
      const lon=point.x*pi/1800,lat=point.y*pi/H
      const radius=Math.cos(lat),angle=back?lon+pi:lon
      const polar=flat||local?0:capBlend(radius)
      const across=(back?-x:x-2048)/step
      let px=radius*Math.sin(angle),pz=radius*Math.cos(angle)
      if(polar){
        // Slide the last rows onto parallel strips instead of collapsing
        // every column to a single vertex. Keep the chart outside the cap.
        const strip=smooth(clamp(1-radius/capRadius))
        px=lerp(px,across*.0017,strip)
        pz=lerp(pz,(back?-1:1)*radius,strip)
        shore=lerp(shore,capShore(px,pz,lat>0),polar)
      }
      if(shore < (polar?-22:-9*stride))continue
      // Measure the eastern arms relative to the tilted outlet. Its
      // centerline stays at v=0 for both the shader and the ship.
      const u=dx/160
      const west=smooth(clamp(.5-dx/(1+.55*Math.abs(dy))))
      const offset=dy-Math.max(0,dx)*outletGrade
      const grade=offset<0?lerp(eastGrade,northGrade,west):lerp(southGrade,westGrade,west)
      // Use equal scales on both banks of the outlet to keep it centered.
      const scale=lerp(1.9,grade,smooth(clamp(Math.abs(offset)/Math.max(1,dx))))
      const v=back?100+(y-1059)/100:offset*inletSlope/(160*scale)
      // Clip each inlet at its mouth. Otherwise the line reappears
      // where a second headland extends across the same bearing.
      const end=dy<0?lerp(summitY-inlet[1],summitY-north[1],west)
        :lerp(south[1]-summitY,westMouth[1]-summitY,west)
      const beyond=(Math.abs(dy)-end)/100
      const terrain=(y-1059)/130
      const bank=.24*smooth(clamp(shore/18))+.76*smooth(clamp((shore-8)/42))
      const [height,c]=cliff(u,terrain,v,bank,beyond)
      let ht=shore<0?shore*.001:height
      if(back){
        // Underwater cutaway and level foundation for Mary Geoise.
        const hollow=1-smooth(clamp((Math.hypot(lon-seam(27),lat-places[27].y*pi/H)-.065)/.046))
        const capital=1-smooth(clamp((Math.hypot(lon-seam(62),lat-places[62].y*pi/H)-.052)/.047))
        ht=lerp(ht,-.008,hollow)
        ht=lerp(ht,.109,capital)
      }
      indices[k]=p.length/3
      if(local)vertex(dx*passScale,ht*4.1,dy*passScale,c,u,v,ht,terrain,beyond)
      else if(flat)vertex(point.x,-point.y,ht*520,c,u,v,ht,terrain,beyond)
      else{
        if(ht>0)ht*=smooth(clamp(radius/.36))
        if(polar&&shore>0){
          // Blend heights, not noise coordinates, so the grain doesn't
          // reverse and bunch up as we cross the far meridian.
          const [peak,tint]=cliff(px*10,pz*10,100,bank,beyond)
          ht=lerp(ht,.67*peak,polar)
          c.lerp(tint,polar)
        }
        const pole=poles[Number(lat>0)]
        if(radius<1e-8&&back)indices[k]=pole.get(across)
        else{
          if(radius<1e-8)pole.set(across,indices[k])
          const py=polar?-Math.sign(lat)*Math.sqrt(1-px*px-pz*pz):-Math.sin(lat)
          const r=1+ht
          vertex(px*r,py*r,pz*r,c,u,v,ht,terrain,beyond,polar)
        }
      }
      if(i>start&&j){
        const a=indices[k-stride*(xs.length+1)],b=indices[k-stride],d=indices[k-stride*xs.length]
        if(a>=0&&b>=0&&d>=0)quad(a,b,indices[k],d)
      }
    }
    if(local){
      for(const row of [start,endRow])for(let j=stride;j<xs.length;j+=stride){
        const a=indices[row*xs.length+j-stride],b=indices[row*xs.length+j]
        if(a<0||b<0)continue
        const k=p.length/3
        for(const i of [a,b])vertex(p[3*i],-.09,p[3*i+2],base,rock[3*i],100,.045,rock[3*i+1],1)
        if(row===start)quad(a,b,k+1,k)
        else quad(a,k,k+1,b)
      }
    }
  }
  crossing(side)
  if(!flat&&!local)crossing(1)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  geo.setAttribute('rock',new T.Float32BufferAttribute(rock,3))
  geo.setAttribute('channel',new T.Float32BufferAttribute(channel,4));geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}
export function ridge(view,side=0,fine=false){return new T.Mesh(ridgeGeometry(view,side,fine),red)}

// Cut the actual triangles along the shader's East Blue and outlet axes.
// Stop at the first mouth, just as the fragment shader does.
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
        if(u<0||lerp(channel.getW(a),channel.getW(b),f)>1e-6||lerp(channel.getZ(a),channel.getZ(b),f)<0)continue
        const p=new T.Vector3().fromBufferAttribute(position,a)
          .lerp(new T.Vector3().fromBufferAttribute(position,b),f)
        points.push({p,u})
      }
    }
    return points.sort((a,b)=>a.u-b.u).map(({p})=>p)
  }
  const line=new T.CurvePath()
  const incoming=branch(true),outgoing=branch(false)
  const points=[...incoming].reverse().concat(outgoing)
  // Route dots on the globe need the same elevation as the ship. Both
  // eastern branches increase monotonically in longitude from the summit.
  const profile=path=>path.map(p=>({x:Math.atan2(p.x,p.z)*1800/pi,lift:p.length()-1}))
  const up=flat?[]:profile(incoming),down=flat?[]:profile(outgoing)
  function liftAt(x,inlet){
    const path=inlet?up:down
    if(!path.length||x>path.at(-1).x)return 0
    const i=path.findIndex(p=>p.x>=x)
    if(i===0)return path[0].lift
    const a=path[i-1],b=path[i]
    return lerp(a.lift,b.lift,(x-a.x)/(b.x-a.x))
  }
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
  return {at,heading,liftAt}
}
