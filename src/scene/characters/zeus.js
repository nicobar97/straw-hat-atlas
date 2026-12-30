import {SphereGeometry,Vector3} from 'three'
import {around,pi,sides} from './shapes.js'
import {surface,mix,fair} from './crew/sculpt.js'
import {emit} from './effects.js'

const ink=0x21172c,white=0xfffaf0,brass=0xffbb39

// A single billowing skin. The broad scallops around the silhouette break
// into smaller rolls underneath and on the back, leaving the face smooth.
function cloudSkin(p,storm){
  const lobes=[]
  around(11,(x,y,i)=>lobes.push([x*.864,y*.864,.04,.39+.045*Math.cos(4*i)]))
  around(8,(x,y,i)=>lobes.push([x*.64,y*.64,-.541,.41+.04*Math.sin(i)]))
  around(9,(x,y,i)=>lobes.push([x*.71,y*.71,.407,.346+.038*Math.sin(i*3)]))
  lobes.push([0,-.12,-.72,.55])
  function point(x,y,z,lift=0){
    // Intersect a ray from the center with each puff and blend the seams.
    let r=1
    for(const [a,b,c,radius] of lobes){
      const dot=x*a+y*b+z*c
      const d=radius*radius-a*a-b*b-c*c+dot*dot
      if(d<0)continue
      const reach=dot+Math.sqrt(d)
      const overlap=Math.max(0,.075-Math.abs(reach-r))
      r=Math.max(r,reach)+overlap*overlap/.3
    }
    r+=lift
    return [1.24*x*r,.96*y*r,.98*z*r]
  }
  surface(p,storm?0x464365:0xe7eeff,144,84,(u,v)=>{
    const a=2*pi*u,b=pi*(v-.5)
    return point(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b))
  })
  return (x,y,lift)=>point(x,y,Math.sqrt(1-x*x-y*y),lift)
}

// Draw closed, curved bands in the same surface coordinates as the cheeks.
// Each stroke follows the head in profile, even across a lobe.
function expression(p,at,storm){
  function band(color,x0,x1,lower,upper,lift){
    surface(p,color,36,6,(u,v)=>{
      const x=x0+(x1-x0)*u
      return at(x,lower(x)*(1-v)+upper(x)*v,lift)
    },true)
  }
  function stroke(color,width,points,lift=.016){
    p.line(color,width,...points.map(([x,y])=>at(x,y,lift)))
  }
  for(const s of sides){
    const lid=x=>storm?.073+.56*(Math.abs(x)-.096):.244+.214*(Math.abs(x)-.25)
    const bottom=x=>lid(x)-.179*Math.sqrt(Math.max(0,1-((Math.abs(x)-.26)/.166)**2))
    band(ink,s*.087,s*.433,x=>bottom(x)-.016,x=>lid(x)+.016,.009)
    band(storm?0xffdc58:white,s*.099,s*.421,bottom,lid,.017)
    p.ball(ink,...at(s*.227,lid(.227)-.071,.029),.031,.049,.022)
    stroke(ink,storm?.024:.016,[.075,.19,.33,.447].map(x=>[s*x,lid(x)]),.024)
    if(!storm){
      p.ball(0xff747f,...at(s*.54,.043,.016),.109,.079,.031).rotation.y=s*.48
      stroke(ink,.009,[[s*.113,.245],[s*.084,.287],[s*.087,.332]])
    }
  }
  p.ball(storm?0x656187:0xf2f4ff,...at(0,.044,.008),.091,.068,.07)
  const top=x=>-.162+.37*x*x
  const bottom=x=>-.535+1.86*x*x
  band(ink,-.5,.5,bottom,top,.013)
  band(0x671f39,-.471,.471,x=>bottom(x)+.021,x=>top(x)-.019,.021)
  band(0xff7482,-.26,.26,x=>bottom(x)+.024,x=>-.371-.21*x*x,.031)
  const edge=x=>top(x)-.115+.21*x*x
  band(white,-.429,.429,edge,x=>top(x)-.019,.034)
  for(const s of sides){
    for(let i=1;i<=3;i++){
      const x=s*i*.109
      stroke(0x7d6171,.005,[[x,top(x)-.019],[x*.985,edge(x)]],.039)
    }
  }
  if(storm)band(white,-.365,.365,x=>bottom(x)+.023,x=>bottom(x)+.082,.035)
}

function cap(p){
  const red=0xe52e43
  for(let i=0;i<8;i++){
    const panel=new SphereGeometry(1,p.miniature?4:12,p.miniature?6:14,i*pi/4,pi/4,0,pi/2)
    p.mesh(panel,i%2?white:red,0,0,0,.49,.43,.48)
  }
  p.drum(red,0,0,0,.493,.5,.058)
  p.ball(brass,0,.43,0,.076,.047,.076)
  p.ball(brass,0,-.015,.399,.464,.047,.394).rotation.x=-.114
  p.ball(0xffdb63,0,.004,.407,.447,.045,.379).rotation.x=-.114
}

export function zeus(p,parts,storm){
  const body=parts(p.group('Zeus cloud',0,1.19,0))
  const at=cloudSkin(body,storm)
  expression(body,at,storm)
  const hat=body.group('Striped cap',-.105,1.062,-.023)
  hat.rotation.set(-.087,.39,.118)
  hat.scale.setScalar(1.13)
  cap(parts(hat))
  if(storm)for(const s of sides){
    emit(body,'bolt',s*.69,-.88,.18,.38,1.12,brass,white)
    emit(body,'bolt',s*1.27,-.28,.05,.22,.71,brass,white)
  }
}

// Nami's transformed Clima-Tact keeps Zeus's face on a rounded, studded head.
function mace(p){
  const iron=0x34304e
  p.ball(iron,0,0,0,1)
  expression(p,(x,y,lift)=>[x*(1+lift),y*(1+lift),Math.sqrt(1-x*x-y*y)*(1+lift)],true)
  function spike(x,y,z){
    const point=r=>[x*r,y*r,z*r]
    p.rod(0x767394,point(.928),point(1.026),.216,.178)
    p.rod(iron,point(1.016),point(1.475),.169,.007)
  }
  around(9,(x,y)=>spike(x,y,0))
  around(6,(x,y)=>spike(x*.72,y*.72,-.694))
  spike(0,0,-1)
}

// A tapered main fork with shorter offshoots. The same discharge fits
// both the full storm study and the smaller cloud above Nami's shoulder.
export function discharge(p,[x,y,z],length,width){
  function branch(points,r){
    for(let i=1;i<points.length;i++){
      const end=r*(1-i/points.length)
      p.rod(0xffde53,points[i-1],points[i],end+r/points.length,i===points.length-1?.003:end,7)
      if(i<points.length-1)p.ball(0xffed85,...points[i],end)
    }
  }
  const at=(a,b,c)=>[x+a*width,y-b*length,z+c]
  const elbow=at(.74,.26,.12),knee=at(1.02,.52,.33)
  branch([at(.29,0,0),elbow,at(.26,.205,.23),knee,at(.48,.45,.36),
    at(1.23,.75,.49),at(.91,.712,.51),at(1.56,1,.65)],.139)
  branch([elbow,at(1.42,.32,.19),at(1.18,.34,.28),at(1.87,.46,.35)],.057)
  branch([knee,at(.15,.64,.41),at(.54,.62,.48),at(.11,.79,.61)],.055)
  const fork=at(-.34,.38,.26)
  branch([at(-.44,0,0),at(-.1,.18,.09),at(-.62,.136,.17),fork,
    at(-.81,.324,.36),at(-.45,.617,.49),at(-.96,.55,.51),at(-.28,.906,.69)],.106)
  branch([fork,at(.23,.48,.28),at(-.06,.48,.4),at(.13,.625,.55)],.047)
}

export function climaTact(p,parts,point,weapon,hands){
  // The regular navigator pose has extended fingers at the temple.
  // Replace only the high hand and align the curled fingers to the shaft.
  const raised=hands.reduce((highest,g)=>point(g)[1]>point(highest)[1]?g:highest)
  const wrist=point(raised)
  raised.removeFromParent()
  const hand=[wrist[0]+.018,wrist[1]+.077,wrist[2]+.061]
  const tip=weapon?[3.28,4.07,1.32]:[1.82,6.42,.51]
  const at=t=>mix(hand,tip,t)
  const grip=p.group('Clima-Tact grip',...hand)
  grip.quaternion.setFromUnitVectors(new Vector3(0,1,0),new Vector3(...tip).sub(new Vector3(...hand)).normalize())
  const fingers=parts(grip)
  fingers.ball(fair,0,0,-.045,.102,.127,.069)
  for(let i=0;i<4;i++)fingers.ball(fair,.014,i*.056-.083,.056,.084,.034,.052)
  fingers.ball(fair,-.071,.026,.067,.041,.09,.04).rotation.z=.42
  p.rod(0x1ba5bc,at(-.09),tip,.057,.078)
  p.ball(brass,...at(-.09),.073)
  for(const t of [.09,.14,.67,.72])p.rod(brass,at(t),at(t+.027),.091)
  if(weapon){
    const head=p.group('Spiked mace head',...tip)
    head.rotation.y=-.19
    mace(parts(head))
  }else{
    const cloud=p.group('Clima-Tact cloud',2.03,5.69,.49)
    cloud.scale.setScalar(.79)
    zeus(parts(cloud),parts,true)
    discharge(p,[2.03,6.14,.53],5.97,.83)
  }
}
