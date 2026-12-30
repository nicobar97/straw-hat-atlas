import {rapids,passScale,summitPixel} from './rapids.js'
import {addRedLineSurf} from './red-line.js'
import {H} from '../data/chart.js'
import * as T from 'three'
import {time,swell,shelf,extraIslands,poolRadius} from './tide.js'

function waterMaterial(defines,map){
 const mat=new T.ShaderMaterial({
   defines,lights:true,
   uniforms:{mountainPool:{value:false},...T.UniformsUtils.clone(T.UniformsLib.lights),submerged:{value:0},clock:time,waves:{value:swell},depthMap:{value:map},extras:extraIslands},
   vertexShader:`
    #include <common>
    #include <shadowmap_pars_vertex>
    varying vec3 norm,eye;
    varying vec2 chartUV;
    #if !defined(PLANAR) && !defined(POOL)
      varying vec2 poleXZ;
    #endif
    varying float zoom;
    uniform float clock;
    void main(){
      zoom=1.-smoothstep(.1,1.2,cameraPosition.z-1.);
      chartUV=uv-.5;norm=normalMatrix*normal;
      vec3 p=position;
      #ifdef POOL
        chartUV=position.xy;
        zoom=1.;
      #elif !defined(PLANAR)
        poleXZ=position.xz;
        float height=.00046*sin(dot(p,vec3(68.,13.,-36.))+clock*1.21)
                     +.00032*sin(dot(p,vec3(22.,-86.,25.))-clock*1.53);
        p+=normal*height*zoom;
      #endif
      vec4 view=modelViewMatrix*vec4(p,1.);
      vec4 worldPosition=modelMatrix*vec4(p,1.);
      vec3 transformedNormal=norm;
      #include <shadowmap_vertex>
      eye=-view.xyz;gl_Position=projectionMatrix*view;
    }`,
   fragmentShader:`
    #include <common>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    varying vec3 norm,eye;
    varying vec2 chartUV;
    #if !defined(PLANAR) && !defined(POOL)
      varying vec2 poleXZ;
    #endif
    varying float zoom;
    uniform float clock,submerged;
    uniform vec4 extras;
    uniform sampler2D waves,depthMap;
    uniform bool mountainPool;
    ${rapids}
    // Crossfade samples rather than coordinates. Longitudes wrap at the
    // antimeridian, while the polar projection has no seam at all.
    vec2 p;
    float polar;
    vec4 wave(mat2 basis,vec2 offset){
      vec4 equator=texture2D(waves,basis*p+offset);
      #if !defined(PLANAR) && !defined(POOL)
        if(polar>0.){
          vec4 cap=texture2D(waves,basis*(poleXZ*1.27324)+offset);
          return mix(equator,cap,polar);
        }
      #endif
      return equator;
    }
    void main(){
    #ifdef POOL
      vec2 uv=chartUV*vec2(.014,.028);
      float shelf=texture2D(depthMap,chartUV/${2*poolRadius}+.5).r;
    #else
      vec2 uv=chartUV;
      vec2 depth=texture2D(depthMap,uv+.5).rg;
      float visible=extras.x;
      if(extras.w>0.){
        vec2 delta=uv-extras.yz;
        delta.x-=floor(delta.x+.5);
        #ifdef PLANAR
          vec2 offset=delta*vec2(3600.,${H});
        #else
          vec2 offset=delta*vec2(2.*cos(PI*extras.z),1.)*PI*536.;
        #endif
        visible=1.-smoothstep(1.35,2.25,length(offset)/extras.w);
      }
      float shelf=max(depth.r,depth.g*visible);
      #endif
      // Each wave layer makes a whole number of turns in longitude.
      // Keep coarse swells at atlas scale, resolving ripples as we approach.
      p=uv*vec2(8.,4.);
      polar=0.;
      #if !defined(PLANAR) && !defined(POOL)
        polar=1.-smoothstep(.34,.66,length(poleXZ));
      #endif
      float t=clock;
      vec4 undulation=wave(mat2(.5,.375,-.375,.5),vec2(.003,-.002)*t);
      vec2 drift=(undulation.rg-.5)*.069;
      vec4 swell=wave(mat2(1.375,-.25,.48,3.2),drift+vec2(-.017,.009)*t);
      vec4 crossSea=wave(mat2(0.,3.25,5.,0.),drift+vec2(.023,.011)*t);
      vec4 ripple=wave(mat2(6.,0.,0.,23.),crossSea.rg*.077+vec2(-.036,-.052)*t);
      vec2 slope=(swell.rg-.5)*.26+(crossSea.br-.5)*.16+(ripple.ag-.5)*mix(.055,.18,zoom);
      vec3 N=normalize(norm);
      vec3 viewDir=isOrthographic?vec3(0.,0.,1.):normalize(eye);
      vec3 sun=normalize(vec3(-.42,.61,.72));
      vec3 bump=normalize(N+vec3(slope,.0));
      float fres=pow(1.-clamp(dot(viewDir,bump),0.,1.),3.);
      float rim=1.-clamp(dot(N,viewDir),0.,1.);
      float scatter=clamp(.22+.40*undulation.b+.22*swell.a-.12*crossSea.r,0.,1.);
      vec3 water=mix(vec3(.008,.099,.272),vec3(.014,.434,.695),scatter);
      float belt=abs(abs(uv.y)-${212.5/2085});
      water+=vec3(.0,.072,.062)*(1.-smoothstep(.078,.085,abs(uv.y)));
      water+=vec3(.012,.049,.064)*(swell.g+mix(.5,ripple.y,zoom)-.86);
      // Wind roughens the outer shelf, while the inner edge follows the sand.
      float coast=1.12-1.28*shelf;
      float shoal=smoothstep(.04,.91,shelf+(drift.x*2.6+.12*(swell.r-.5))*(1.-shelf));
      vec3 lagoon=mix(vec3(.015,.64,.71),vec3(.17,.84,.77),swell.g);
      water=mix(water,lagoon,shoal*.93);
      water+=vec3(.08,.14,.12)*shoal*smoothstep(.85,1.3,swell.b+crossSea.g*.7);
      float band=1.-smoothstep(.012,.023,belt+.002*(swell.g-.5));
      vec4 tide=wave(mat2(1.625,0.,0.,22.),drift*4.+vec2(.026,.013)*t);
      water=mix(water,vec3(.09,.76,.83),band*(.41+.36*undulation.a));
      water+=vec3(.27,.19,.16)*band*smoothstep(.66,.93,tide.b);
      vec2 grid=uv*vec2(60.,30.);
      vec2 spacing=max(fwidth(grid),vec2(.0001));
      vec2 line=abs(fract(grid+.5)-.5)/spacing;
      vec2 ink=(1.-smoothstep(.0,1.1,line))*(1.-smoothstep(.18,.48,spacing));
      water+=vec3(.013,.041,.052)*(1.-zoom)*(1.-polar)*max(ink.x,ink.y);
      vec3 H=normalize(sun+viewDir);
      float sunDot=max(0.,dot(H,bump));
      float gloss=pow(sunDot,55.);
      float reflection=pow(sunDot,mix(165.,315.,zoom));
      water*=.79+.29*max(dot(N,sun),0.);
      water+=vec3(.125,.22,.21)*gloss+vec3(.47,.46,.39)*reflection;
      water+=vec3(.18,.34,.44)*fres;
      water+=vec3(.32,.54,.66)*pow(rim,3.6);
      float shadow=getShadowMask();
      float spray=ripple.g;
      if(zoom>.001){
        // Cross-waves refract light into a moving caustic network over the shallows.
        vec4 lace=wave(mat2(16.,0.,0.,24.),ripple.rg*.12+vec2(.03,-.036)*t);
        vec4 fleck=wave(mat2(22.,0.,0.,69.),slope*.21-vec2(.039,.071)*t);
        spray=mix(spray,lace.r*.42+fleck.g*.58,zoom);
        float caustic=1.-smoothstep(.008,.05,abs(lace.b-.46+.16*(fleck.r-.5)));
        water+=vec3(.22,.22,.15)*caustic*shoal*zoom*.46;
        float cap=smoothstep(.66,.86,(ripple.r*.65+swell.g*.35)+.14*(lace.a-.5));
        float glitter=smoothstep(.66,.93,fleck.g+.32*cap);
        water+=zoom*(.041*(lace.r-.5)+.019*(fleck.g-.5));
        water+=vec3(.52,.61,.62)*zoom*glitter*(cap+.08);
        water=mix(water,vec3(.57,.78,.91),smoothstep(.55,1.,rim)*zoom);
      }
      // Sand shows through the shallows. Breakers run in along contours,
      // collapsing into patchy foam at the wet edge of the beach.
      float wash=coast+.056*(swell.r-.5)+.046*(ripple.g-.5)+.043*(spray-.5);
      float sand=1.-smoothstep(.0,.27,wash);
      water=mix(water,vec3(.77,.90,.72),sand*(.59+.24*ripple.r));
      float phase=wash*36.+clock*2.35+crossSea.b*2.;
      float resolved=1.-smoothstep(1.,3.,fwidth(phase));
      float breaker=mix(.18,smoothstep(.64,1.,sin(phase)),resolved)*(1.-smoothstep(.04,.31,wash));
      float edge=min(.12,.5*fwidth(wash));
      float swash=1.-smoothstep(-edge,.065+.035*sin(phase)*resolved+edge,wash);
      float froth=smoothstep(.26,.73,.4*ripple.r+.2*crossSea.g+.4*spray);
      float foam=swash*(.53+.47*froth)+breaker*froth*.89;
      water=mix(water,vec3(.95,1.,.98),min(1.,foam));
      #ifdef POOL
        vec4 plume=mountainPool?riverMouth(${summitPixel}+vec2(chartUV.x,-chartUV.y)/${passScale},waves,clock):vec4(0.);
      #else
        vec4 plume=riverMouth((vec2(uv.x,-uv.y)+.5)*vec2(4096.,2085.),waves,clock);
      #endif
      water=mix(water,plume.rgb,plume.a);
      water*=mix(vec3(.49,.71,.79),vec3(1.),shadow);
      if(submerged>0.){
        float caustic=1.-smoothstep(.004,.064,abs(tide.r*.72+.28*crossSea.b-.5));
        vec3 floorLight=mix(vec3(.015,.083,.194),vec3(.039,.44,.53),.24*scatter+shoal*.74);
        floorLight+=vec3(.045,.17,.19)*caustic;
        water=mix(water,floorLight,submerged);
      }
      gl_FragColor=vec4(water,1.);
    }`
 })
 return mat
}

export function ocean(flat,models,surf){
 // Place the UV seam at the chart edge. Interpolated UVs keep texture
 // derivatives continuous within each triangle, even at the antimeridian.
 const geometry=flat?new T.PlaneGeometry(3600,H):new T.SphereGeometry(1,320,160).rotateY(-Math.PI/2)
 const depth=shelf(flat,models,surf)
 addRedLineSurf(depth.image,!flat)
 const mesh=new T.Mesh(geometry,waterMaterial(flat?{PLANAR:1}:{},depth))
 mesh.receiveShadow=true
 return mesh
}

export function poolSurface(){
 const mesh=new T.Mesh(new T.CircleGeometry(poolRadius,128),waterMaterial({POOL:1},null))
 mesh.rotation.x=-Math.PI/2
 mesh.receiveShadow=true
 return mesh
}
