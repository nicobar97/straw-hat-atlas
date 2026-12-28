import * as T from 'three'
// Continuous water shading in world coordinates, shared by the globe and chart.
export function ocean(flat){
 return new T.Mesh(flat?new T.PlaneGeometry(3600,1550):new T.SphereGeometry(1,192,128),new T.ShaderMaterial({
   defines:flat?{PLANAR:1}:{},
   vertexShader:`
    varying vec3 localPos;
    varying vec3 norm;
    varying float zoom;
    void main(){
      zoom=1.-smoothstep(.07,.82,cameraPosition.z-1.);
      localPos=position;norm=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    varying vec3 localPos;
    varying vec3 norm;
    varying float zoom;
    float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float noise(vec2 p){
      vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
      return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
    }
    void main(){
    #ifdef PLANAR
      vec2 uv=vec2(localPos.x/3600.,localPos.y/1550.);
    #else
      vec3 a=normalize(localPos);
      vec2 uv=vec2(atan(a.x,a.z)*.15915494,asin(a.y)*.31830989);
    #endif
      vec2 p=uv*vec2(49.,30.);
      float n=.5*noise(p)+.25*noise(p*2.7)+.15*noise(p*6.)+.1*noise(p*16.);
      float belt=abs(abs(uv.y)-.179);
      float ripples=noise(p*vec2(3.,17.)+n*4.);
      float shimmer=smoothstep(.78,.97,ripples)*smoothstep(.48,.69,n);
      vec3 water=mix(vec3(.016,.16,.36),vec3(.027,.535,.735),n);
      water+=vec3(.0,.046,.069)*(1.-smoothstep(.13,.185,abs(uv.y)));
      water+=vec3(.01,.08,.102)*ripples+vec3(.22,.25,.23)*shimmer;
      vec2 grid=uv*vec2(60.,30.);
      vec2 line=abs(fract(grid+.5)-.5)/max(fwidth(grid),vec2(.0001));
      water+=vec3(.019,.053,.063)*(1.-zoom)*(1.-smoothstep(.0,.65,min(line.x,line.y)));
      float op=(1.-smoothstep(.008,.028,belt))*(.36+.56*n);
      water=mix(water,vec3(.1,.84,.83),op);
      water+=vec3(.32,.23,.22)*op*smoothstep(.66,.77,noise(p*vec2(1.4,28.)+n*2.2));
      float fres=1.-clamp(normalize(norm).z,0.,1.);
      float sun=dot(normalize(norm),normalize(vec3(-.43,.68,.67)));
      water*=.78+.36*max(sun,0.);
      water+=vec3(.12,.15,.13)*pow(max(0.,sun),14.);
      water+=vec3(.37,.58,.72)*pow(fres,3.);
      if(zoom>.001){
        float wave=noise(p*vec2(19.,164.)+noise(p*31.)*1.3);
        water+=zoom*vec3(.05,.13,.14)*smoothstep(.53,1.,wave);
        water+=zoom*vec3(.47,.51,.51)*smoothstep(.87,.97,wave);
        water=mix(water,vec3(.6,.81,.94),smoothstep(.64,.99,fres)*zoom);
      }
      gl_FragColor=vec4(water,1.);
    }`
 }))
}
