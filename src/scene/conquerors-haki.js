import {
  Box3,BufferGeometry,Color,DoubleSide,Float32BufferAttribute,Group,Mesh,PlaneGeometry,
  ShaderMaterial,Vector2,Vector3
} from 'three'

// One unit tall, anchored at the feet. Add root to a scene, scale it to the
// subject's height and call update(elapsedSeconds, camera) before rendering.
// Pass null for a still pose. All resources are owned by this instance.
export function createConquerorsHaki({color=0xff1837,seed=19}={}){
  const root=new Group(),arcs=new Group()
  root.name='Conqueror’s Haki'
  root.add(arcs)
  const uniforms={seconds:{value:0},tint:{value:new Color(color)}}
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const signed=()=>random()*2-1
  function layer(parent,geometry,vertex,fragment){
    const material=new ShaderMaterial({
      uniforms,transparent:true,depthWrite:false,side:DoubleSide,forceSinglePass:true,
      vertexShader:`uniform float seconds; varying vec2 vUv;
        void main(){
          vUv=uv;
          vec3 p=position;
          ${vertex}
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,
      fragmentShader:`uniform float seconds; uniform vec3 tint; varying vec2 vUv;
        void main(){
          ${fragment}
          #include <colorspace_fragment>
        }`
    })
    const mesh=new Mesh(geometry,material)
    mesh.frustumCulled=false
    mesh.raycast=()=>{}
    parent.add(mesh)
    return mesh
  }

  // A soft corona behind the torso and twin, broken pressure waves on the ground.
  const corona=layer(arcs,new PlaneGeometry(1.55,1.08),'',`
    float r=length(vUv-.5)*2.;
    float pulse=.5+.5*cos(seconds*4.-r*5.);
    float a=pow(max(0.,1.-r*r),2.6)*(.32+.15*pulse);
    gl_FragColor=vec4(tint,a);
  `)
  corona.position.set(0,.52,-.32)
  const wave=layer(root,new PlaneGeometry(1.42,1.42),'',`
    vec2 p=vUv*2.-1.;
    float angle=atan(p.y,p.x);
    float t=fract(seconds*.63+.36);
    float r=length(p)+.009*sin(7.*angle+seconds*4.);
    float d=r-(.18+.8*t);
    float arc=smoothstep(-.8,.4,sin(angle*3.+t*7.)+.4*sin(angle*11.-seconds));
    float aa=max(.008,fwidth(r)*.5);
    float edge=1.-smoothstep(.0,.012+aa,abs(d));
    float echo=1.-smoothstep(.0,.006+aa,abs(d+.067));
    float a=(edge+.7*echo+.3*exp(-abs(d)*28.))*sin(t*3.14159)*(.25+.75*arc);
    gl_FragColor=vec4(mix(tint,vec3(1.,.51,.21),edge*.56),a);
  `)
  wave.rotation.x=-Math.PI/2
  wave.position.y=.008

  // Join tapered strips at the bisector of each bend. All branches and
  // detached embers share a single draw call. UV.x measures distance from
  // the ink core, UV.y encodes the pulse phase along the length of the bolt.
  const positions=[],uv=[],indices=[]
  function stroke(path,width,phase,spark=false){
    const base=positions.length/3
    path.forEach(([x,y,z],i)=>{
      const prev=path[Math.max(0,i-1)],next=path[Math.min(path.length-1,i+1)]
      const normal=new Vector2(prev[1]-next[1],next[0]-prev[0]).normalize()
      const u=i/(path.length-1)
      const w=width*(spark?Math.sin(u*Math.PI):(.04+1-u)*(.83+.34*random()))
      for(const side of [-1,1]){
        positions.push(x+side*normal.x*w,y+side*normal.y*w,z)
        uv.push(side,spark?20+phase:phase+u*1.65)
      }
      if(i){
        const j=base+i*2
        indices.push(j-2,j-1,j,j,j-1,j+1)
      }
    })
  }
  for(const side of [-1,1]){
    for(const [rise,reach] of [[.38,.42],[.12,.73],[-.26,.62],[-.45,.29]]){
      const phase=random()*6
      const path=[]
      const slope=rise+.07*signed(),bend=signed()*.09
      for(let i=0;i<=8;i++){
        const u=i/8
        const kink=(i%2?1:-1)*(.01+.036*random())+Math.sin(u*Math.PI)*bend
        const x=side*(.055+u*reach-kink*slope*1.5+.012*signed())
        const y=.535+slope*u+kink*reach*1.6
        const z=-.24+.32*u+.04*signed()
        path.push([x,y,z])
      }
      stroke(path,.06+random()*.027,phase)
      for(const j of rise===.12?[3,5]:[4]){
        const [x,y,z]=path[j],dy=(j===3?1:-1)*(.065+.09*random())
        const branch=[[x,y,z]]
        for(let i=1;i<=4;i++)
          branch.push([x+side*(i*.046+.019*signed()),y+dy*i/4+.023*signed(),z+i*.017])
        stroke(branch,.029,phase+j*1.65/8)
      }
    }
  }
  for(let i=0;i<64;i++){
    const a=random()*Math.PI*2,r=.23+random()*.46
    const x=Math.cos(a)*r,y=Math.sin(a)*r*.64,z=signed()*.22
    const length=.018+random()*.084
    stroke([0,.25,1].map(u=>[x*(1+u*length),.5+y*(1+u*length),z]),.002+random()*.005,random()*6,true)
  }
  const bolts=new BufferGeometry()
  bolts.setAttribute('position',new Float32BufferAttribute(positions,3))
  bolts.setAttribute('uv',new Float32BufferAttribute(uv,2))
  bolts.setIndex(indices)
  const discharge=layer(arcs,bolts,`
    vec2 delta=p.xy-vec2(0.,.52);
    float phase=uv.y-seconds*4.;
    if(uv.y>15.){
      p.xy+=delta*(.18*sin(phase)+.06);
    }else{
      p.xy+=vec2(sin(phase*1.7+uv.y*13.),cos(phase+uv.y*19.))*.016;
      p.xy+=delta*.06*sin(phase);
    }
  `,`
    float d=abs(vUv.x);
    float pulse=.5+.5*cos(vUv.y-seconds*4.);
    if(vUv.y>15.){
      gl_FragColor=vec4(mix(tint,vec3(1.,.65,.25),pulse),pulse*pulse);
    }else{
      float w=.28+.13*pulse;
      float aa=max(.01,fwidth(d)*.55);
      float ink=1.-smoothstep(w*.48-aa,w*.48+aa,d);
      float edge=1.-smoothstep(w-aa,w+aa,d);
      float glow=.7*pow(max(0.,1.-d),1.6);
      vec3 hot=mix(tint,vec3(1.,.37,.19),.35*pulse*edge);
      gl_FragColor=vec4(mix(hot,vec3(.006,.001,.012),ink),max(edge,glow)*(.64+.36*pulse));
    }
  `)
  discharge.renderOrder=2
  const eye=new Vector3()
  let anchor
  const offset=new Vector3()
  function follow(figure){
    // Use the rest pose once. Weapons, capes and attack meshes can be many
    // times larger than the body and must not pull the aura towards them.
    const bounds=new Box3().setFromObject(figure,true)
    const hip=figure.getObjectByName('Haki anchor')??figure.getObjectByName('Waist')
    anchor=hip??figure
    anchor.getWorldPosition(offset)
    const height=bounds.max.y-bounds.min.y
    const rise=offset.y-bounds.min.y
    if(!hip||rise<height*.05||rise>height*.85){
      offset.y=bounds.min.y+height*.535
    }
    root.scale.setScalar((offset.y-bounds.min.y)/.535)
    anchor.worldToLocal(offset)
  }
  function update(seconds,camera,aspect=1.6){
    if(anchor){
      anchor.localToWorld(root.position.copy(offset))
      root.parent?.worldToLocal(root.position)
      root.position.y-=root.scale.y*.535
    }
    uniforms.seconds.value=seconds??0
    if(camera){
      // Orthographic rays are parallel, even when the subject is off axis.
      if(camera.isOrthographicCamera)camera.getWorldDirection(eye).negate()
      else root.worldToLocal(camera.getWorldPosition(eye))
      arcs.rotation.y=Math.atan2(eye.x,eye.z)
    }
    arcs.scale.x=Math.min(1,aspect/1.6)
  }
  function dispose(){
    root.removeFromParent()
    for(const mesh of [wave,corona,discharge]){
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
  }
  return {root,follow,update,dispose}
}
