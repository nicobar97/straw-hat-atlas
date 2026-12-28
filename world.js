import * as T from 'three'
export const W=3600,H=1550
export const wrap=x=>((x+1800)%3600+3600)%3600-1800
const tau=Math.PI*2
// A single equirectangular chart supplies both the globe and the planar view.
export function texture(source){
  const c=document.createElement('canvas'), g=c.getContext('2d')
  c.width=3600;c.height=1800
  g.drawImage(source,0,0,3600,1800)
  // The antipodal meridian continues the Red Line at Mary Geoise.
  for(let x of [0,3600]){
    g.save()
    g.beginPath()
    for(let i=0;i<2;i++) for(let j=0;j<=1800;j+=4){
      const y=i?1800-j:j
      g.lineTo(x+(i?1:-1)*(86+Math.sin(y*.052)*6+Math.sin(y*.16)*4+Math.sin(y*.81)*3),y)
    }
    g.clip()
    for(let k=0;k<4;k++){
      g.save();g.translate(x,k*450)
      g.beginPath();g.rect(-110,0,220,450);g.clip()
      if(k%2){g.translate(0,450);g.scale(1,-1)}
      g.drawImage(source,-1800,0,3600,1800)
      g.restore()
    }
    g.restore()
  }
  return c
}
export function makeWorld(canvas,map){
  if(!canvas.getContext('webgl2',{alpha:true,antialias:true}))return null
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0.01,10)
  camera.position.z=4
  const world=new T.Group()
  scene.add(world)
  const tex=new T.CanvasTexture(map)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
  const geom=new T.SphereGeometry(1,512,256)
  const pos=geom.attributes.position,uv=geom.attributes.uv
  const pixels=map.getContext('2d').getImageData(0,0,3600,1800).data
  // Build elevation from the warm-colored cliff faces. Keep the four waterways open.
  for(let i=0;i<pos.count;i++){
    const u=uv.getX(i),v=uv.getY(i),x=Math.floor(3600*u+3600)%3600,y=Math.min(1799,Math.floor(1800*(1-v)))
    const k=4*(3600*y+x),r=pixels[k],b=pixels[k+2]
    let h=Math.max(0,Math.min(1,(r-b)/85))*(.017+r*.000075)
    h*=1+Math.exp(-((x-1800)**2+(y-870)**2)/11000)*.92
    const a=1+h*Math.min(1,Math.sin(v*Math.PI)*8)
    pos.setXYZ(i,pos.getX(i)*a,pos.getY(i)*a,pos.getZ(i)*a)
  }
  geom.computeVertexNormals()
  const mat=new T.MeshStandardMaterial({map:tex,roughness:.82,metalness:0})
  mat.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 radial = normalize(vec3(-vViewPosition.xy, 4.-vViewPosition.z));
      float side = max(0.,1.-radial.z);
      outgoingLight = outgoingLight*(1.-.64*pow(side,1.6)) + vec3(.12,.58,.86)*pow(side,4.);
      #include <opaque_fragment>`)
  }
  const sphere=new T.Mesh(geom,mat)
  sphere.rotation.y=-Math.PI/2
  world.add(sphere)
  const light=new T.DirectionalLight(0xfff6df,2.55)
  light.position.set(-2,3,4)
  scene.add(light,new T.AmbientLight(0xc3e4ff,1.18))
  const halo=new T.Mesh(new T.SphereGeometry(1.055,128,64),new T.ShaderMaterial({
    side:T.BackSide,transparent:true,depthWrite:false,
    vertexShader:'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 n;void main(){float a=abs(normalize(n).z);gl_FragColor=vec4(.27,.79,1.,smoothstep(.0,.37,a)*.63);}'
  }))
  scene.add(halo)
  return {
    resize(w,h,dpr){renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)},
    draw(w,h,cx,cy,r,x,y){
      Object.assign(camera,{left:-cx/r,right:(w-cx)/r,top:cy/r,bottom:(cy-h)/r})
      camera.updateProjectionMatrix()
      world.rotation.set(-y*Math.PI/H,-x*tau/W,-.21,'ZXY')
      renderer.render(scene,camera)
    }
  }
}
