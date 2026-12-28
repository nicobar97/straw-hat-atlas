import * as T from 'three'
import {time} from './tide.js'

const {sin,cos,PI}=Math
const TAU=2*PI
const white=new T.MeshStandardMaterial({color:0xffffff,side:T.DoubleSide})
const snow=new T.MeshBasicMaterial({color:0xf2fbff})
const petals=new T.MeshStandardMaterial({color:0xff9ec9,side:T.DoubleSide})
const ember=new T.MeshBasicMaterial({color:0xffac35})
const bubble=new T.MeshPhysicalMaterial({color:0x9feefc,transparent:true,opacity:.43,roughness:.08,depthWrite:false,clearcoat:1})
const light=new T.MeshBasicMaterial({color:0xffed9b,transparent:true,opacity:.19,depthWrite:false,blending:T.AdditiveBlending})
const foam=new T.MeshBasicMaterial({color:0xc2fbff,transparent:true,opacity:.72,depthWrite:false})
const weather=new Map([[12,snow],[40,snow],[49,snow],[54,snow],[58,snow],[32,petals],[53,petals],[59,petals],[28,ember],[21,bubble],[27,bubble]])
function wing(side){
  const g=new T.BufferGeometry()
  const positions=[0,0,0, .48,.18,-.21, .94,.035,-.44, .45,.075,.15, 0,0,.19]
  for(let i=0;i<positions.length;i+=3)positions[i]*=side
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setIndex([0,1,3,1,2,3,0,3,4]);g.computeVertexNormals()
  return new T.Mesh(g,white)
}

// One instanced draw per particle family, independent of the number of flakes or bubbles.
export function addLife(model,id){
  const weatherMat=weather.get(id)
  if(weatherMat){
    const geometry=weatherMat===petals?new T.SphereGeometry(1,6,4).scale(1,.17,.5):new T.SphereGeometry(1,8,6)
    const weatherSystem=new T.InstancedMesh(geometry,weatherMat,weatherMat===bubble?24:105)
    weatherSystem.userData.life='weather';weatherSystem.frustumCulled=false
    model.add(weatherSystem)
  }
  if(id===27){
    const school=new T.Group()
    school.userData.life='fish'
    for(let i=0;i<9;i++){
      const fish=new T.Group()
      const body=new T.Mesh(new T.SphereGeometry(1,12,8).scale(.065,.033,.019),white)
      const tail=new T.Mesh(new T.ConeGeometry(.032,.046,4).rotateZ(-PI/2),white)
      tail.position.x=-.072
      fish.add(body,tail);school.add(fish)
    }
    model.add(school)
  }
  if(id===9){
    const cone=new T.ConeGeometry(.19,1.44,24,1,true)
    cone.translate(0,-.72,0);cone.rotateZ(PI/2)
    const beam=new T.Mesh(cone,light);beam.position.set(-.2,1.012,0);beam.userData.life='beacon'
    model.add(beam)
  }
  if(![8,15,20,21,27,28,40,54,60,61].includes(id)){
    const birds=new T.Group()
    birds.userData.life='gulls'
    for(let i=0;i<3;i++){
      const bird=new T.Group()
      bird.add(wing(1),wing(-1))
      bird.scale.setScalar(.078+i*.014);birds.add(bird)
    }
    model.add(birds)
  }
  if(![8,15,16,21,27,30,54,57,61,62].includes(id)){
    const waves=new T.InstancedMesh(new T.TorusGeometry(1,.006,4,32,.41),foam,12)
    waves.userData.life='wavelets';waves.frustumCulled=false
    model.add(waves)
  }
}
const temp=new T.Object3D()
export function animateModel(model){
  const t=time.value
  for(const node of model.children){
    const {motion,life}=node.userData
    if(motion){
      const {x,y,z,rate,kind}=motion
      const phase=t*1.72+x*5+z
      if(kind==='mill')node.rotation.z=-rate*t-.062*sin(.63*t+x)
      if(kind==='boat'){
        node.position.y=y+rate*(.023*sin(phase)+.01*sin(phase*1.89))
        node.rotation.z=.049*sin(phase*.83);node.rotation.x=.032*cos(phase)
      }
      if(kind==='trunk')node.rotation.set(.072*sin(t*.71),0,.19*sin(t*.94))
      if(kind==='smoke'){
        const f=(t*.33+rate)%1
        node.position.set(x+f*f*.38,y+f*.713,z+.041*sin(f*6))
        node.scale.setScalar(.22+1.23*sin(f*PI))
      }
    }
    if(life==='fish')node.children.forEach((fish,i)=>{
      const a=.48*t+i*.19,r=1.077+.098*sin(i*7.9)
      fish.position.set(r*cos(a),.38+.139*sin(i*8.15)+.09*sin(t*1.14+i),r*sin(a))
      fish.rotation.y=-a-PI/2+.11*sin(t*8+i)
      fish.children[1].rotation.y=.52*sin(t*12+i)
    })
    if(life==='beacon')node.rotation.y=t*.83
    if(life==='gulls')node.children.forEach((gull,i)=>{
      const a=t*(.365+.019*i)+i*.47
      const r=1.1+.12*i
      gull.position.set(r*cos(a),.73+.16*i+.094*sin(a*3+i),r*sin(a))
      gull.rotation.set(0,-a,.196*sin(a*2),'YXZ')
      const flap=.085+.46*sin(t*8.83+i*1.57)*Math.max(0,sin(t*1.73+i))
      gull.children[0].rotation.z=flap
      gull.children[1].rotation.z=-flap
    })
    if(life==='weather'||life==='wavelets'){
      const mat=node.material
      for(let j=0;j<node.count;j++){
        const a=j*2.399963,rand=(j*31.1771)%1
        const f=(j*.618033+t*(.15+.09*rand))%1
        const radius=Math.sqrt((j*.29427)%1)
        const s=(.006+rand*.008)*Math.min(1,10*f,9*(1-f))
        temp.rotation.set(f*15,a,f*12)
        temp.scale.setScalar(s)
        if(life==='wavelets'){
          const q=1.321-.244*f
          temp.position.set(0,.026+.007*sin(a+t*1.4),0)
          temp.rotation.set(-PI/2,0,a+.047*t)
          temp.scale.set(q,q*.925,.06+.33*sin(f*PI))
        }else if(mat===bubble){
          temp.position.set(.9*cos(a)+.11*sin(t+j),1.85*f,.9*sin(a))
          temp.scale.setScalar(s*5)
        }else if(mat===ember){
          temp.position.set(-.409+.26*cos(a)*f+.14*f*f,.79+1.14*f,sin(a)*.177*f)
        }else{
          temp.position.set(cos(a)*radius*1.06+.16*sin(a+f*6),1.84*(1-f),sin(a)*radius+.082*cos(f*8))
          if(mat===petals)temp.scale.multiplyScalar(1.7)
        }
        temp.updateMatrix();node.setMatrixAt(j,temp.matrix)
      }
      node.instanceMatrix.needsUpdate=true
    }
  }
}
export function disposeModel(obj){
  obj.traverse(o=>{if(o.isInstancedMesh)o.dispose();o.geometry?.dispose()})
}
