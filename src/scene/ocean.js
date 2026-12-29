import {H} from '../data/chart.js'
import * as T from 'three'
import {time,swell,shelf,extraIslands,poolRadius} from './tide.js'

import coastlines from '../data/coastlines.json' with {type:'json'}

// Simplified shoreline coordinates measured on XADS181’s four Blues.
// Rasterize once for both projections. The red channel marks dry land,
// green marks beach and blue marks shallow water around the contour.
let land
function chartLand(){
  if(land)return land
  const canvas=document.createElement('canvas')
  canvas.width=2048
  canvas.height=1043
  const ctx=canvas.getContext('2d')
  ctx.scale(canvas.width/4096,canvas.height/2085)
  ctx.lineJoin='round'
  ctx.beginPath()
  for(const ring of coastlines){
    ctx.moveTo((ring.at(-2)+ring[0])/2,(ring.at(-1)+ring[1])/2)
    for(let i=0;i<ring.length;i+=2){
      const j=(i+2)%ring.length
      ctx.quadraticCurveTo(ring[i],ring[i+1],(ring[i]+ring[j])/2,(ring[i+1]+ring[j+1])/2)
    }
    ctx.closePath()
  }
  ctx.strokeStyle='#0000ff'
  ctx.lineWidth=15
  ctx.stroke()
  ctx.strokeStyle='#00ff00'
  ctx.lineWidth=6
  ctx.stroke()
  ctx.fillStyle='#ff0000'
  ctx.fill()
  land=new T.CanvasTexture(canvas)
  return land
}

function waterMaterial(defines,map){
 const mat=new T.ShaderMaterial({
   defines,lights:true,
   uniforms:{landMap:{value:defines.POOL?null:chartLand()},...T.UniformsUtils.clone(T.UniformsLib.lights),submerged:{value:0},clock:time,waves:{value:swell},depthMap:{value:map},extras:extraIslands},
   vertexShader:`
    #include <common>
    #include <shadowmap_pars_vertex>
    varying vec3 localPos,norm,eye;
    varying float zoom;
    uniform float clock;
    void main(){
      zoom=1.-smoothstep(.1,1.2,cameraPosition.z-1.);
      localPos=position;norm=normalMatrix*normal;
      vec3 p=position;
      #ifdef POOL
        zoom=1.;
      #elif !defined(PLANAR)
        float height=.00063*sin(dot(p,vec3(127.,21.,-72.))+clock*1.56)
                     +.00047*sin(dot(p,vec3(32.,-181.,39.))-clock*1.98);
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
    varying vec3 localPos,norm,eye;
    varying float zoom;
    uniform float clock,submerged;
    uniform vec4 extras;
    uniform sampler2D waves,depthMap,landMap;
    void main(){
    #ifdef POOL
      vec2 uv=localPos.xy*vec2(.014,.028);
      float shelf=texture2D(depthMap,localPos.xy/${2*poolRadius}+.5).r;
    #elif defined(PLANAR)
      vec2 uv=vec2(localPos.x/3600.,localPos.y/${H});
    #else
      vec3 a=normalize(localPos);
      vec2 uv=vec2(atan(a.x,a.z)*.15915494,asin(a.y)*.31830989);
    #endif
      #ifndef POOL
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
      vec2 p=uv*vec2(8.,4.);
      float t=clock;
      vec4 undulation=texture2D(waves,p*.94+vec2(.003,-.002)*t);
      vec2 drift=(undulation.rg-.5)*.069;
      vec4 swell=texture2D(waves,p*vec2(1.7,3.8)+drift+vec2(-.017,.009)*t);
      vec4 crossSea=texture2D(waves,p.yx*vec2(6.,3.7)+drift+vec2(.023,.011)*t);
      vec4 ripple=texture2D(waves,p*vec2(6.,23.)+crossSea.rg*.077+vec2(-.036,-.052)*t);
      vec2 slope=(swell.rg-.5)*.42+(crossSea.br-.5)*.25+(ripple.ag-.5)*.23;
      vec3 N=normalize(norm);
      vec3 viewDir=isOrthographic?vec3(0.,0.,1.):normalize(eye);
      vec3 sun=normalize(vec3(-.42,.61,.72));
      vec3 bump=normalize(N+vec3(slope,.0));
      float fres=pow(1.-clamp(dot(viewDir,bump),0.,1.),3.);
      float rim=1.-clamp(dot(N,viewDir),0.,1.);
      float scatter=clamp(.17+.55*undulation.b+.35*swell.a-.24*crossSea.r,0.,1.);
      vec3 water=mix(vec3(.008,.099,.272),vec3(.014,.434,.695),scatter);
      float belt=abs(abs(uv.y)-${212.5/2085});
      water+=vec3(.0,.072,.062)*(1.-smoothstep(.078,.085,abs(uv.y)));
      water+=vec3(.016,.071,.091)*(swell.g+ripple.y-.86);
      // Wind roughens the outer shelf, while the inner edge follows the sand.
      float coast=1.12-1.28*shelf;
      float shoal=smoothstep(.04,.91,shelf+(drift.x*2.6+.12*(swell.r-.5))*(1.-shelf));
      vec3 lagoon=mix(vec3(.015,.64,.71),vec3(.17,.84,.77),swell.g);
      water=mix(water,lagoon,shoal*.93);
      water+=vec3(.08,.14,.12)*shoal*smoothstep(.85,1.3,swell.b+crossSea.g*.7);
      float band=1.-smoothstep(.015,.02,belt+.002*(swell.g-.5));
      vec4 tide=texture2D(waves,p*vec2(1.6,22.)+drift*4.+vec2(.026,.013)*t);
      water=mix(water,vec3(.09,.76,.83),band*(.41+.36*undulation.a));
      water+=vec3(.46,.29,.26)*band*smoothstep(.66,.93,tide.b);
      vec2 grid=uv*vec2(60.,30.);
      vec2 line=abs(fract(grid+.5)-.5)/max(fwidth(grid),vec2(.0001));
      water+=vec3(.019,.063,.071)*(1.-zoom)*(1.-smoothstep(.0,.8,min(line.x,line.y)));
      vec3 H=normalize(sun+viewDir);
      float sunDot=max(0.,dot(H,bump));
      float gloss=pow(sunDot,72.);
      float reflection=pow(sunDot,470.);
      water*=.79+.29*max(dot(N,sun),0.);
      water+=vec3(.125,.22,.21)*gloss+vec3(.85,.78,.62)*reflection;
      water+=vec3(.18,.34,.44)*fres;
      water+=vec3(.32,.54,.66)*pow(rim,3.6);
      float shadow=getShadowMask();
      float spray=ripple.g;
      if(zoom>.001){
        // Cross-waves refract light into a moving caustic network over the shallows.
        vec4 lace=texture2D(waves,p*vec2(16.,24.)+ripple.rg*.12+vec2(.03,-.036)*t);
        vec4 fleck=texture2D(waves,p*vec2(22.,69.)+slope*.21-vec2(.039,.071)*t);
        spray=mix(spray,lace.r*.42+fleck.g*.58,zoom);
        float caustic=1.-smoothstep(.008,.05,abs(lace.b-.46+.16*(fleck.r-.5)));
        water+=vec3(.22,.22,.15)*caustic*shoal*zoom*.46;
        float cap=smoothstep(.66,.86,(ripple.r*.65+swell.g*.35)+.14*(lace.a-.5));
        float glitter=smoothstep(.66,.93,fleck.g+.32*cap);
        water+=zoom*(.041*(lace.r-.5)+.019*(fleck.g-.5));
        water+=vec3(.72,.81,.82)*zoom*glitter*(cap+.08);
        water=mix(water,vec3(.57,.78,.91),smoothstep(.55,1.,rim)*zoom);
      }
      // Sand shows through the shallows. Breakers run in along contours,
      // collapsing into patchy foam at the wet edge of the beach.
      float wash=coast+.056*(swell.r-.5)+.046*(ripple.g-.5)+.043*(spray-.5);
      float sand=1.-smoothstep(.0,.27,wash);
      water=mix(water,vec3(.77,.90,.72),sand*(.59+.24*ripple.r));
      float phase=wash*36.+clock*2.35+crossSea.b*2.;
      float breaker=smoothstep(.64,1.,sin(phase))*(1.-smoothstep(.04,.31,wash));
      float swash=1.-smoothstep(.0,.065+.035*sin(phase),wash);
      float froth=smoothstep(.26,.73,.4*ripple.r+.2*crossSea.g+.4*spray);
      float foam=swash*(.53+.47*froth)+breaker*froth*.89;
      water=mix(water,vec3(.95,1.,.98),min(1.,foam));
      #ifndef POOL
        // At inspection distance the physical terrain and surf take over.
        vec3 atlas=texture2D(landMap,uv+.5).rgb;
        float relief=texture2D(waves,uv*vec2(34.,17.)).g;
        vec3 forest=mix(vec3(.063,.215,.126),vec3(.25,.414,.173),.62*relief+.38*crossSea.r);
        vec3 coastColor=atlas.r*forest+atlas.g*vec3(.68,.62,.34)+atlas.b*vec3(.06,.62,.68);
        float coverage=dot(atlas,vec3(1.));
        float strength=.94*(1.-zoom)*(1.-smoothstep(.05,.46,shelf));
        water=water*(1.-coverage*strength)+coastColor*strength;
      #endif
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

export function ocean(flat,models){
 const geometry=flat?new T.PlaneGeometry(3600,H):new T.SphereGeometry(1,384,224)
 const mesh=new T.Mesh(geometry,waterMaterial(flat?{PLANAR:1}:{},shelf(flat,models)))
 mesh.receiveShadow=true
 return mesh
}

export function poolSurface(){
 const mesh=new T.Mesh(new T.CircleGeometry(poolRadius,128),waterMaterial({POOL:1},null))
 mesh.rotation.x=-Math.PI/2
 mesh.receiveShadow=true
 return mesh
}
