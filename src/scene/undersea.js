import * as T from 'three'
import {W} from '../data/chart.js'
import {journey} from '../data/places.js'
import {scenery,projectTerrain} from './scenery.js'

// Surface and submerged objects share the camera, island coordinates and
// ocean shader. Only light, the sea floor, the reef and Ryugu belong to
// this layer. Nothing at the summit of the Red Line can occlude the ship.
export const below=1

// Use the existing shell's normals so the rim follows the curved entrance
// in perspective and the foreshortened waterline in chart view.
const membrane=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`
    varying vec3 eye,normalView;
    void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      normalView=normalMatrix*normal;
      eye=isOrthographic?vec3(0.,0.,1.):-view.xyz;
      gl_Position=projectionMatrix*view;
    }`,
  fragmentShader:`
    varying vec3 eye,normalView;
    void main(){
      vec3 n=normalize(normalView);
      float facing=clamp(dot(n,normalize(eye)),0.,1.);
      float rim=pow(1.-facing,3.);
      float light=pow(max(0.,dot(n,normalize(vec3(-.69,.55,.49)))),55.);
      vec3 film=mix(vec3(.09,.76,.98),vec3(.78,.97,1.),rim+light*.56);
      gl_FragColor=vec4(film,.035+.87*rim+.42*light);
      #include <colorspace_fragment>
    }`
})
export function submergeIsland(model){
  model.traverse(node=>node.layers.enable(below))
  model.getObjectByName('Ryugu bubble').material=membrane
}

function reef(){
  const s=scenery(27163),p=journey[27]
  const stone=0x20345e,rim=0x365881
  // The rock opens out around the island. Keep the seabed passage clear
  // to the east, including the part on the other side of the chart seam.
  for(const d of [-1,1])for(let i=0;i<43;i++){
    const u=i*8-114,x=p.x+u
    const radius=7+6*s.random()
    const z=p.y+d*(46+9*Math.sin(i*.48)+27*Math.exp(-(u*u)/3000))+Math.max(-20,17-u*.24)
    const h=7+s.random()*(d<0?27:13)
    s.loft(x,z,[[-3,radius*1.38,stone],[h*.47,radius,stone],[h*.82,radius*.79,rim],[h,radius*.432,0x34637c]],8,i,.91,.46)
    for(let j=0;j<3;j++){
      const a=x+s.random()*9-4,b=z-d*(radius+6*s.random()),height=1.5+5*s.random()
      const c=s.pick([0x42c8cf,0xff9269,0xc876a8,0x98dcc8,0x6a99db])
      s.loft(a,b,[[-1,1.56,0x34476b],[height*.73,.76,c],[height,1.57,c],[height+.27,1.28,stone]],7,j,.96,.32)
    }
  }
  return s.geometry()
}

export function undersea(world,flat){
  let globe,chart,source
  const paint=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.93})
  return view=>{
    source??=reef()
    if(view.globe){
      if(globe)return
      globe=new T.Mesh(projectTerrain(source.clone(),false),paint)
      globe.layers.set(below)
      globe.name='Red Line submarine passage'
      world.add(globe)
    }else{
      if(!chart){
        chart=new T.Mesh(projectTerrain(source.clone(),true),paint)
        chart.layers.set(below)
        chart.name='Red Line submarine passage'
        flat.add(chart)
      }
      chart.position.set(W*Math.round((view.x-journey[27].x)/W)-view.x,view.y,0)
    }
  }
}
