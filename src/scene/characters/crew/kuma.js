import {form,sweep,surface,joint,fist,shoe} from './sculpt.js'
import {sides,pi} from '../shapes.js'

// Base only. The father and Pacifista scenes have their own props and gestures.
export function standingKuma(root,{parts}){
  const black=0x1b1821,white=0xf5f2ee,pants=0xd4c9c5,skin=0xc08b70
  const p=parts(root.group('Upper body')),legs=parts(root.group('Lower body'))
  const sections=[[2.49,.77,.53],[2.65,.78,.55],[3.32,1.19,.783],[4.28,1.526,.912],
    [5.14,1.589,.891],[5.53,1.382,.762],[5.973,.667,.491],[6.152,.339,.309]]
  // Use the same elliptical cross sections for the cloth, print and zipper.
  function front(x,y,offset=.014){
    let i=1
    while(i<sections.length-1&&sections[i][0]<y)i++
    const [a,w,d]=sections[i-1],[b,v,r]=sections[i],t=(y-a)/(b-a)
    return [x,y,(d+t*(r-d))*Math.sqrt(Math.max(0,1-(x/(w+t*(v-w)))**2))+offset]
  }
  for(let i=1;i<sections.length;i++){
    const [a,w,d]=sections[i-1],[b,v,r]=sections[i]
    surface(p,black,72,2,(u,t)=>[(w+t*(v-w))*Math.sin(2*pi*u),a+t*(b-a),(d+t*(r-d))*Math.cos(2*pi*u)])
  }
  surface(p,white,88,5,(u,t)=>{
    const a=2*pi*u,r=.87+.345*t
    return front(r*Math.cos(a),4.37+r*Math.sin(a))
  })
  for(let i=0;i<3;i++){
    const a=2*pi*i/3
    surface(p,white,10,20,(u,t)=>{
      const x=.334*(u-.5),y=.48+.976*t
      return front(x*Math.cos(a)+y*Math.sin(a),4.37+y*Math.cos(a)-x*Math.sin(a))
    },true)
  }
  form(p,black,[[5.87,.493,.422],[6.32,.481,.392]])
  for(const s of sides){
    const x=s*.502
    shoe(legs,parts,x,0,s,0x42302e,'boot',.808)
    legs.drum(0x42302e,x,.234,0,.112,.095,.224)
    const cloth=sweep(legs,pants,[[x,.316,0,.108],[x,.573,0,.088],[s*.451,1.264,0,.16],[s*.378,1.901,0,.242],[s*.295,2.38,0,.352],[s*.278,2.623,0,.373]])
    const vertices=cloth.geometry.attributes.position
    // The first triangle connects the first two columns to the next row.
    // Miniatures have fewer rows and columns than the full-size mesh.
    const stride=cloth.geometry.index.getX(2),rows=vertices.count/stride
    for(let i=0;i<37;i++){
      const row=4+(i*17)%20,col=Math.floor((i*.38197%1)*(stride-1))
      const index=Math.round(row*(rows-1)/25)*stride+col
      legs.ball(black,vertices.getX(index),vertices.getY(index),vertices.getZ(index),.016+i%3*.008)
    }
    const arm=joint(p,parts,'Shoulder',s*1.17,5.32,0)
    sweep(arm,black,[[s*1.02,5.468,0,.216],[s*1.392,5.135,0,.402],[s*1.596,4.27,0,.323],
      [s*1.662,3.54,.023,.24],[s*1.685,2.596,.043,.109],[s*1.686,2.519,.043,.149]],28)
    arm.rod(skin,[s*1.685,2.55,.043],[s*1.68,2.206,.074],.083,.116)
    fist(arm,parts,[s*1.68,2.194,.079],skin,1.04,s*.067).scale.x*=-s
    for(let j=0;j<5;j++){
      const [x,y,z]=front(s*(j===0?.479:.223+j*.099),j===0?2.799:3.076-.032*(j-2.5)**2)
      p.ball(white,x,y,z,j?.047:.144,j?.053:.164,j?.03:.078)
    }
  }
  surface(p,white,12,24,(u,t)=>front(.226*(2*u-1),5.584+.564*t),true)
  p.box(white,0,6.194,.401,.367,.284,.033)
  for(const [color,r] of [[black,.03],[0xcabda3,.012]]){
    const points=Array.from({length:48},(_,i)=>front(0,2.5+i*.076,.04+(color===black?0:.022)))
    p.line(color,r,...points,[0,6.16,.445],[0,6.319,.448])
  }
  p.ball(black,0,6.488,-.169,.272,.272,.222)
  const h=parts(p.group('Head',0,6.514,0))
  form(h,skin,[[-.274,.13,.177],[-.181,.194,.211],[.014,.204,.223],[.21,.185,.193],[.262,0,0]])
  for(const s of sides){
    for(let i=0;i<22;i++){
      const t=i/21,a=2.39*i
      h.ball(0x161219,s*(.181+.339*t+.062*Math.cos(a)),.12-.468*t,.089*Math.sin(a)-.11,.104+.051*t)
    }
    h.ball(black,s*.086,.073,.202,.085,.044,.032)
    h.ball(white,s*.085,.084,.229,.054,.021,.012)
    h.ball(black,s*.164,.241,0,.061)
    h.ball(0x715048,s*.164,.241,.043,.032)
    h.rod(black,[s*.167,.025,.113],[s*.176,-.109,.112],.026,.004)
  }
  h.ball(black,0,.071,.228,.041,.016,.009)
  h.ball(skin,0,.006,.222,.035,.041,.034)
  h.line(black,.009,[-.063,-.067,.214],[0,-.055,.223],[.063,-.067,.214])
  h.ball(black,0,-.106,.215,.034,.02,.009)
  form(h,pants,[[.12,.231,.246],[.232,.177,.177],[.298,.091,.092],[.304,0,0]])
  h.ball(pants,0,.13,.119,.242,.029,.227)
  for(let i=0;i<23;i++){
    const t=i/23,a=2.39*i,r=.232-.108*t
    h.ball(black,r*Math.sin(a),.14+.134*t,r*Math.cos(a),.012)
  }
}
