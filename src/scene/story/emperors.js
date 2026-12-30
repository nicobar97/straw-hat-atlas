import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {construction,basic} from '../islands/construction.js'
import {onigashima} from '../islands/newWorld.js'
import {zou} from './zou.js'
import {wholeCake} from './whole-cake.js'
import {PI,cos,sin,cream,ink,wood,foam,sand,gold,red,ease,many,reachFor} from './stage.js'

// Isolate the same model parts used by the atlas, in their original
// coordinate system. The origin of the rig is the contact with the ground.
function miniature(api,id,name,build,origin=[0,0,0]){
  const rig=api.prop(name),parts=[]
  build(construction(id,true,rig,parts))
  const geometry=mergeGeometries(parts)
  geometry.translate(-origin[0],-origin[1],-origin[2])
  rig.add(new T.Mesh(geometry,basic))
  api.cleanup.push(()=>geometry.dispose())
  return rig
}

function landing(api){
  const {cast,on,drift,prop,ball}=api
  api.shade(0x130c31,.982)
  const capital=miniature(api,32,'Flower Capital',s=>{
    s.pagoda(.42,-.19,0,.96,6,cream,0x29354e)
    for(let i=0;i<15;i++){
      const x=1.13*sin(i*2.39),z=.53*cos(i*2.39)
      s.house(x,z,1.26+.622*s.rand(),0,i%3?ink:red,0xffd69a,-x*.21)
      if(i%3===0)s.tree(x+.14,z,1.86,0,0xff93ad)
    }
    for(const d of [-1,1]){
      s.drum(d*.198,0,.641,.028,.52,red)
      s.drum(d*.198,.395,.641,.034,.045,ink)
    }
    s.box(0,.442,.641,.611,.041,.087,red)
    s.box(0,.513,.641,.724,.054,.096,ink)
  })
  capital.position.set(1.569,-1.284,-1.127)
  capital.rotation.x=.242
  capital.scale.setScalar(1.442)
  api.floor(0x735c67,0x463d5b,-1.386,3.664)
  const skull=miniature(api,32,'Onigashima',onigashima,[.31,.543,.532])
  skull.scale.setScalar(3.715)
  const rider=cast('Kozuki Momonosuke',1.72,-1.41,-.453,.401,'dragon')
  const clouds=prop('Flame clouds')
  const vapor=many(44,i=>{
    const a=PI*i/22
    const f=ball(clouds,[0xfe7528,0xffce65,0xee5591][i%3],.816*cos(a),0,.511*sin(a),.218,.108,.16,.938)
    f.rotation.z=.466*sin(a)
    return f
  })
  drift({name:'Lanterns',x:1.716,y:-.88,z:-1.961,w:1.434,h:3.231,s:.064,n:39,thin:.718,colors:[gold,cream,0xff7339],rate:.783})
  drift({name:'Dust',x:-1.19,y:-1.42,w:1.051,h:1.251,s:.226,n:43,colors:[0xc18a6f,sand],start:.709,alpha:.52})
  on(t=>{
    const pull=ease(t,.06,.648),settle=ease(t,.344,.807),release=ease(t,.641,.899)
    skull.position.set(.085-1.345*pull,.17-.214*pull-1.283*settle+.056*sin(PI*release),-.357)
    skull.rotation.set(.111,.327-.184*pull,.105*(1-settle)*sin(t*12))
    clouds.position.copy(skull.position)
    clouds.position.y-=.107
    clouds.rotation.y=4.34*t
    clouds.scale.setScalar((.414+.67*ease(t,.016,.261))*(1-release))
    for(const [i,p] of vapor.entries())p.position.y=.118*sin(i+t*21)
    rider.rotation.set(.194,.073+t*.928,.431-.891*pull)
    rider.position.set(-1.6+1.273*sin(PI*pull)-1.073*release,-.561+.377*sin(PI*t)-.186*settle,1.028)
    rider.scale.setScalar(1-.349*release)
  })
}

function bonney(api){
  const {cast,model,root,prop,on,drift}=api
  api.shade(0x28182f,.981)
  api.floor(0x806a7d,ink)
  model('Fabriophase',s=>{
    for(const d of [-1,1])for(let i=0;i<3;i++){
      const x=d*(1.576+.472*i),z=-1.751+s.random()*.37,h=.764+s.random()*1.067
      s.drum(x,-1.451,z,.384,.373,h,0x716981,14)
      s.drum(x,h-1.461,z,.462,.421,.069,0xffbd9f,14)
      s.drum(x,h-1.395,z,.409,.221,.291,0x886ca1,14)
      for(let j=0;j<3;j++)s.box(x,h-1.63-.172*j,z+.376,.292,.061,.041,0xc0eaff)
    }
    for(let j=0;j<24;j++){
      const x=s.random()*5.577-2.82
      s.drum(x,-1.326,-.407-s.random()*.893,.216,.147,.513*s.random(),0x655570,6)
    }
  })
  const father=cast('Bartholomew Kuma',3.263,-.756,.264,.703,'base','father')
  const child=cast('Jewelry Bonney',1.625,-1.823,-.476,.373,'child')
  child.position.z=.932
  const elder=cast('Jaygarcia Saturn',2.763,1.54,.038,-.379,'gyuki')
  elder.position.z=-.466
  const contact=prop('Strike',-.313,.541,.754,elder)
  const [shield,strike]=father.getObjectsByProperty('name','Shoulder').map(reachFor)
  const shoulder=prop('Embrace',.144,.146,-.161,child)
  const shock=api.ring(root,cream,.014)
  drift({name:'Sparks',n:32,x:.818,y:.019,z:.471,w:.667,h:1.442,start:.56,end:.876,s:.053,colors:[red,gold,cream]})
  on(t=>{
    const guard=ease(t,.027,.298),charge=ease(t,.384,.582),recoil=ease(t,.593,.865)
    father.position.set(-3.331+2.271*guard+.467*charge-.31*recoil,.261+.201*sin(guard*PI)-.127*guard,.111)
    father.rotation.set(.41*(1-charge),-.423+.789*charge-.161*recoil,.233*guard-.532*charge+.295*recoil)
    child.position.x=-.988-.681*guard
    child.rotation.z=.08-.362*guard
    elder.position.x=1.456-.294*guard+.742*recoil
    elder.rotation.z=.114-.307*sin(PI*recoil)
    elder.position.y=.025+.49*sin(PI*recoil)
    shield(shoulder,guard*(1-charge),1.2)
    strike(contact,charge*(1-recoil),1.47)
    shock.position.set(.837,.537,.894)
    shock.scale.setScalar(recoil*1.748)
    shock.visible=recoil>0&&recoil<1
    shock.material.opacity=1-recoil
  })
}

export function emperors(kind,api){
  switch(kind){
    case 'raizo':case 'stone':case 'jack':return zou(kind,api)
    case 'lunch':case 'wedding':case 'mirror':return wholeCake(kind,api)
    case 'landing':return landing(api)
    case 'bonney':return bonney(api)
    case 'elbaf':return elbaf(api)
    default:throw Error('Unknown story '+kind)
  }
}
function elbaf(api){
  const {cast,island,ship,ball,torus,line,root,on,drift}=api
  api.shade(0x244370,.965)
  const tree=island(34,2,0,-1.69,-1.41)
  const snow=miniature(api,34,'Underworld',s=>{
    for(let i=0;i<34;i++){
      const a=i*PI/17,r=.332+.463*s.rand()
      const x=sin(a)*r,z=cos(a)*r
      s.ball(x,.168,z,.186,.035,.149,0xc0e2e8)
      if(i%3===0&&Math.abs(x)>.273)s.tree(x,z,.834,.169,foam,true)
    }
  })
  tree.add(snow)
  const prison=cast('Loki',.541,0,.443,.022)
  tree.add(prison)
  prison.position.z=.544
  for(const d of [-1,1])for(let i=0;i<13;i++){
    const u=i/12
    const link=torus(snow,i%2?0x4c5561:ink,d*(.033+.441*u),.436-.133*sin(u*PI),.64-.246*u,.031,.009)
    link.rotation.set(i%2?.942:0,d*.426,-d*.847*cos(PI*u),'YZX')
  }
  const town=miniature(api,34,'Sun World',s=>{
    for(let i=-2;i<=2;i++){
      const x=.252*i,z=.633-.062*i*i,h=.104+s.rand()*.129,y=1.094
      s.box(x,y+.5*h,z,.169,h,.141,0xa45b36)
      s.gable(x,y+h,z,.182,.098,.16,0xedc997,i%2?ink:0x803533)
      s.box(x,y+.044,z+.074,.046,.09,.013,wood)
      for(const d of [-1,1]){
        s.box(x+d*.059,y+.068,z+.073,.027,.039,.013,gold)
        s.beam([x+d*.082,y+h,z+.078],[x-d*.028,y+h+.143,z+.078],.009,cream)
        s.tree(x+d*.108,z,.48,y-.021)
      }
    }
  })
  tree.add(town)
  const giants=['Dorry','Brogy'].map((name,i)=>{
    const a=cast(name,.371,(i?1:-1)*.233,1.235,(i?-.37:.37))
    tree.add(a)
    a.position.z=.832
    return a
  })
  // The rainbow is a physical crossing to the villages on the lower boughs.
  const path=[[-1.261,.174,.259],[-.983,.391,.61],[-.835,.714,.91],[-.557,.978,.944],[-.297,1.051,.862]]
  const arch=[red,0xff9834,gold,0x68bb74,0x489cc4,0xa673dc].map((c,i)=>
    line(tree,c,.017,path.map(([x,y,z])=>[x,y+.027*i,z+.019*i])))
  const sunny=ship(34,.224,0,0,0)
  tree.add(sunny)
  // Keep the summit clouded. The chapter 1150 chart names the layer but
  // does not locate a settlement on it.
  const crown=miniature(api,34,'Heaven World',s=>{
    for(let i=0;i<48;i++){
      const a=2.399*i,r=.69*s.rand()
      const x=r*sin(a),z=r*cos(a),h=1.816+.116*(1-r)+.083*sin(a)
      s.tree(x,z,.49+s.rand()*.43,h,s.pick([0x4c9743,0x88af38,0xabc944,0x76ae58]))
    }
    for(const d of [-1,1]){
      s.bend([[d*.671,1.675,.058],[d*.598,1.847,.178],[d*.439,1.99,.233],[d*.289,2.088,.321]],.036,wood)
    }
  })
  tree.add(crown)
  const clouds=many(9,i=>{
    const cloud=miniature(api,34,'Mist',s=>{
      for(let j=0;j<9;j++){
        const w=.063+.095*s.rand()
        s.ball(.063*(j-4),.037*sin(j*2.39),.057*cos(j*2.39),1.24*w,.654*w,w,j%2?0xe4f6ff:0xfdfbee)
      }
    })
    crown.add(cloud)
    const a=2*PI*i/9
    cloud.position.set(sin(a)*1.071,1.819,.924*cos(a))
    cloud.rotation.y=a
    return cloud
  })
  const sun=ball(root,0xffdda3,1.948,1.397,-6.5,.562)
  const light=torus(root,0xffbc75,1.948,1.397,-6.57,.707,.016)
  const snowflakes=drift({name:'Snow',x:0,n:53,y:2.375,h:-4.168,w:3.88,z:2.429,s:.033,wind:.46,colors:[foam,cream],rate:2.2,end:.443})
  on(t=>{
    const near=ease(t,0,.156),middle=ease(t,.209,.486),top=ease(t,.571,.772),wide=ease(t,.772,.984)
    const size=1.761+2.328*near-.294*middle-.45*top-1.521*wide
    tree.scale.setScalar(size)
    tree.rotation.set(.138+.068*middle+.141*top-.226*wide,-.194+.603*t-.289*wide,0)
    const target=1.04-.667*near+.664*middle+.719*top-.644*wide
    tree.position.set(.13-.347*t,-target*size+.284,0)
    prison.rotation.z=.078*sin(PI*t*7)
    for(const [i,g] of giants.entries())g.rotation.y=(2*i-1)*(-.29+.508*sin(t*9))
    const pathCurve=arch[2].geometry.parameters.path
    const u=.875*ease(t,.136,.542)
    sunny.position.copy(pathCurve.getPointAt(u))
    sunny.position.y+=.084
    sunny.rotation.set(.131,-.578,.236*sin(PI*u))
    crown.rotation.y=.37*t
    for(const [i,c] of clouds.entries())c.position.y=1.756+.099*cos(i*4+t*6)
    sun.visible=light.visible=t>.352
    sun.position.y=light.position.y=-1.944+3.536*middle
    snowflakes.visible=t>.012&&middle<.936
  })
}
