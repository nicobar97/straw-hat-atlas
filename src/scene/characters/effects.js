import {Vector3,InstancedBufferGeometry,InstancedBufferAttribute,Float32BufferAttribute,Mesh,ShaderMaterial} from 'three'
import {color} from './shapes.js'

// Keep emitters outside userData and the geometry tree. Neither exporting the
// figure nor measuring its bounds should require constructing a renderer.
const emitters=new WeakMap()
const types=['steam','fire','smoke','bolt','cloud','flake','spark','glint','dust']

export function emit(p,kind,x,y,z,width,height,tint,core=tint,target){
  if(!types.includes(kind))throw Error('Unknown effect '+kind)
  const node=p.parent
  if(!emitters.has(node))emitters.set(node,[])
  emitters.get(node).push({kind,x,y,z,width,height,tint,core,target})
}

export function effectSources(root){
  const result=[]
  root.traverse(node=>{
    const sources=emitters.get(node)
    if(sources)result.push({node,sources})
  })
  return result
}

// Billboards are positioned in the emitter's local frame and expanded in
// view space. Steam rises vertically even when the source leans forward.
const vertexShader=`
  attribute vec3 origin, tint, core;
  attribute vec4 destination;
  attribute vec4 spec;
  uniform float seconds;
  varying vec2 coord;
  varying vec3 edgeColor,innerColor;
  varying float kind,phase,fade;
  void main(){
    coord=position.xy;
    edgeColor=tint;
    innerColor=core;
    kind=spec.z;
    phase=spec.w;
    fade=1.;
    vec4 center=modelViewMatrix*vec4(origin,1.);
    float scale=length(modelViewMatrix[1].xyz);
    vec2 offset=coord*spec.xy;
    float t=seconds+phase;
    if(kind==0.){
      float age=fract(seconds*.49+phase);
      fade=sin(age*3.14159);
      offset.x*=.52+age;
      offset.x+=spec.x*(.78*sin(5.*age+phase)+.23*sin(12.*age+phase));
      offset.y=spec.y*(age+coord.y*.175);
    }else if(kind==1.){
      offset.x+=spec.x*.13*sin(t*4.);
      offset.y=(coord.y*.5+.5)*spec.y*(.87+.13*sin(6.*t));
    }else if(kind==2.){
      offset*=1.+.096*sin(2.*t);
      offset+=spec.xy*vec2(.21*sin(t*1.6),.26*sin(t*1.83));
    }else if(kind==3.){
      vec2 span=vec2(0.,-spec.y*scale);
      if(destination.w>0.)span=(modelViewMatrix*vec4(destination.xyz,1.)-center).xy;
      float along=(coord.y+1.)*.5;
      if(destination.w>0.)center.z=mix(center.z,(modelViewMatrix*vec4(destination.xyz,1.)).z,along);
      center.xy+=along*span;
      offset=vec2(span.y,-span.x)/max(.0001,length(span))*coord.x*spec.x;
    }else if(kind==4.){
      offset*=1.+.121*sin(3.*seconds+phase);
      offset.y+=spec.y*.19*sin(2.*seconds+phase);
    }else if(kind==7.){
      float pulse=.5+.5*sin(4.*seconds+phase);
      offset*=.61+.56*pulse;
      fade=.55+.45*pulse;
    }else if(kind==8.){
      if(destination.w>0.){
        float age=fract(seconds*1.64+phase);
        center=modelViewMatrix*vec4(origin+destination.xyz*age,1.);
        fade=sin(age*3.14159);
        offset=coord*spec.x*(.72+age);
      }else{
        float a=seconds*1.76+phase;
        center=modelViewMatrix*vec4(origin+vec3(spec.y*cos(a),.061*sin(a*2.),spec.y*sin(a)),1.);
        offset=coord*spec.x;
      }
    }else{
      float age=fract(seconds*.54+phase);
      fade=sin(age*3.14159);
      offset=coord*spec.x+vec2(.11*sin(t*2.),(kind==5.?-1.:1.)*age*spec.y);
    }
    center.xy+=scale*offset;
    gl_Position=projectionMatrix*center;
  }
`
const fragmentShader=`
  uniform float seconds;
  varying vec2 coord;
  varying vec3 edgeColor,innerColor;
  varying float kind,phase,fade;
  float noise1(float i,float seed){
    return fract(sin(i*47.13+seed)*4317.1)*2.-1.;
  }
  float ridge(float u,float seed){
    return mix(noise1(floor(u),seed),noise1(floor(u)+1.,seed),fract(u));
  }
  void main(){
    float t=seconds+phase;
    float h=coord.y*.5+.5;
    float d=length(coord);
    float alpha=0.;
    float light=1.-d;
    if(kind<.5){
      float x=coord.x+.21*sin(4.*coord.y-3.*t);
      d=length(vec2(x,coord.y));
      alpha=.54*(1.-smoothstep(.23,1.,d));
    }else if(kind<1.5){
      float x=coord.x+.21*h*sin(h*9.-t*6.)+.17*h*sin(14.*h-t*8.);
      float base=smoothstep(.0,.31,h);
      float glow=1.-length(vec2(x*1.16,(h-.36)*1.6));
      float taper=1.-h-abs(x)*(1.12+.18*sin(t*7.+h*17.));
      float heat=taper+.09*sin(x*11.+t*3.+4.*h);
      alpha=base*(.79*smoothstep(-.07,.108,heat)+.21*max(0.,glow));
      light=.86*smoothstep(.12,.44,heat)+.14*base;
    }else if(kind<2.5||(kind>3.5&&kind<4.5)){
      d+=.052*sin(coord.x*7.+t)*cos(coord.y*8.-t);
      alpha=kind<2.5?.73*(1.-smoothstep(.48,1.,d)):1.-smoothstep(.82,.98,d);
      light=smoothstep(-.68,.22,coord.y-.36*d);
    }else if(kind<3.5){
      float tick=seconds*6.+phase;
      float seed=floor(tick)*1.79+phase;
      float envelope=sin(3.14159*h);
      float x=envelope*(.51*ridge(h*5.,seed)+.18*ridge(h*12.,seed+7.)+.071*ridge(h*27.,seed+3.));
      float split=.28+.23*noise1(5.,seed);
      float u=clamp((h-split)*2.8,0.,1.);
      float fork=x+sign(sin(phase+2.))*(.58*u+.09*ridge(u*7.,seed)*sin(u*3.14159));
      float branch=abs(coord.x-fork)+.087*u;
      d=min(abs(coord.x-x),branch);
      float stroke=.038+.022*envelope;
      float aa=clamp(fwidth(d)*.62,.009,.085);
      light=1.-smoothstep(stroke-aa,stroke+aa,d);
      float glow=exp(-d*7.);
      alpha=min(1.,light+.87*glow)*(1.-.41*fract(tick))*(1.-smoothstep(.84,1.,h));
    }else if(kind>6.5&&kind<7.5){
      float ray=min(abs(coord.x),abs(coord.y));
      alpha=(1.-smoothstep(.0,.13,ray))*(1.-smoothstep(.11,1.,d))+.54*max(0.,1.-d*1.4);
      alpha=min(1.,alpha);
    }else if(kind>7.5){
      alpha=.78*(1.-smoothstep(.26,1.,d));
    }else{
      alpha=1.-smoothstep(.38,1.,d);
    }
    if(alpha*fade<.005)discard;
    gl_FragColor=vec4(mix(edgeColor,innerColor,clamp(light,0.,1.)),alpha*fade);
    #include <colorspace_fragment>
  }
`

// A single instanced draw per anchor, regardless of the number of wisps.
function batch(sources,clock){
  const geometry=new InstancedBufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
  geometry.setIndex([0,1,2,0,2,3])
  geometry.instanceCount=sources.length
  function attribute(name,size,values){
    geometry.setAttribute(name,new InstancedBufferAttribute(new Float32Array(sources.flatMap(values)),size))
  }
  attribute('destination',4,e=>e.target?[...e.target,1]:[0,0,0,0])
  attribute('origin',3,({x,y,z})=>[x,y,z])
  attribute('spec',4,({width,height,kind},i)=>[width,height,types.indexOf(kind),i*2.399963])
  for(const key of ['tint','core'])attribute(key,3,e=>color(e[key]).toArray())
  const material=new ShaderMaterial({vertexShader,fragmentShader,uniforms:{seconds:clock},
    depthWrite:false,transparent:true,toneMapped:false})
  const mesh=new Mesh(geometry,material)
  mesh.name='Atmospheric FX'
  mesh.frustumCulled=false
  mesh.matrixAutoUpdate=false
  return mesh
}

export function mountEffects(scene,figure){
  const clock={value:0}
  const layers=effectSources(figure).map(({node,sources})=>{
    const mesh=batch(sources,clock)
    scene.add(mesh)
    return {node,mesh,sources}
  })
  function update(seconds){
    clock.value=seconds??0
    for(const {node,mesh} of layers){
      node.updateWorldMatrix(true,false)
      mesh.matrix.copy(node.matrixWorld)
      mesh.matrixWorldNeedsUpdate=true
    }
  }
  // Reserve room for wide plumes on narrow screens without moving the orbit
  // target or using transient particle positions to measure the figure.
  function width(center,camera){
    let extent=0
    const point=new Vector3(),rotation=camera?.quaternion.clone().invert()
    for(const {mesh,sources} of layers){
      const scale=mesh.matrix.getMaxScaleOnAxis()
      for(const source of sources){
        const {x,y,z,kind,width,height}=source
        point.set(x,y,z).applyMatrix4(mesh.matrix).sub(center)
        const offset=rotation?Math.abs(point.applyQuaternion(rotation).x):Math.hypot(point.x,point.z)
        const radius=kind==='dust'?width+height:width
        extent=Math.max(extent,offset+radius*scale)
      }
    }
    return extent*2
  }
  update(0)
  return {update,width,dispose(){
    for(const {mesh} of layers){
      mesh.removeFromParent()
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    layers.length=0
  }}
}
