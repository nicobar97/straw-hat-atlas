import {emit} from '../effects.js'
import {around,pi,sides} from '../shapes.js'
import {form,ink,sweep,surface} from './sculpt.js'

const red=0xcf2433,blue=0x16478a,steel=0x8795ad,gold=0xffbc28,white=0xf5f6ff

function studBand(p,y,r){
  p.drum(ink,0,y,0,r,r,.219)
  around(16,(x,z)=>p.ball(gold,x*r,y,z*r,.073))
}

function cannonArm(p,parts,s){
  const shoulder=p.group('Shoulder',s*2.22,4.59,0)
  shoulder.rotation.z=-s*.78
  const q=parts(shoulder)
  q.ball(red,0,0,0,.92)
  studBand(q,0,.928)
  // Project each star point onto the curved outer shoulder.
  for(let i=0;i<5;i++)surface(q,gold,6,8,(u,t)=>{
    const a=2*pi*i/5,r=.564*t,b=(u-.5)*.406*(1-t)
    const x=r*Math.sin(a)+b*Math.cos(a),z=r*Math.cos(a)-b*Math.sin(a)
    return [x,Math.sqrt(.928**2-x*x-z*z),z]
  },true)
  for(const y of [-.31,.31])q.ring(0x881624,0,y,0,.864,.018,true)
  const elbow=[s*2.75,3.04,.14]
  p.rod(steel,[s*2.32,4.12,0],elbow,.135,.29)
  p.rod(ink,[s*2.56,3.48,.08],[s*2.59,3.4,.09],.23)
  p.ball(ink,...elbow,.35)
  const arm=p.group('Gauntlet',...elbow),a=parts(arm)
  arm.rotation.order='ZXY'
  arm.rotation.z=s*.21
  arm.rotation.x=s<0?-.79:-.24
  a.drum(white,0,-.12,0,.27,.54,.42)
  a.drum(red,0,-.9,0,.59,.65,1.27)
  studBand(a,-.31,.62)
  studBand(a,-1.53,.677)
  const marking=a.group('Arm lettering',0,-.912,.616)
  marking.rotation.z=-pi/2
  stencil(parts(marking),'BF',0,0,0,.151,gold)
  a.drum(ink,0,-1.68,0,.45,.39,.2)
  a.box(blue,0,-2.05,0,.94,.71,.67)
  for(let i=-1.5;i<2;i++){
    const x=i*.233
    a.box(0x2264af,x,-2.04,.37,.212,.48,.225)
    a.box(blue,x,-2.36,.186,.212,.23,.49)
    a.box(0x103765,x,-2.29,-.13,.205,.28,.184)
  }
  a.box(blue,-s*.434,-1.98,.439,.284,.5,.32).rotation.z=s*.4
  a.rod(ink,[s*.46,-2.06,0],[s*.52,-2.06,0],.392)
  a.rod(steel,[s*.52,-2.06,0],[s*.56,-2.06,0],.334)
  a.rod(blue,[s*.56,-2.06,0],[s*.58,-2.06,0],.144)
}

function pirateBadge(p){
  p.rod(ink,[0,3.63,1.28],[0,3.63,1.59],.553)
  p.ring(0x363746,0,3.63,1.59,.48,.04)
  p.rod(gold,[0,3.63,1.59],[0,3.63,1.61],.425)
  for(const s of sides){
    p.rod(ink,[-s*.238,3.38,1.627],[s*.237,3.55,1.627],.023)
    for(const y of [3.38,3.55])p.ball(ink,s*.237,y,1.63,.042)
  }
  p.ball(ink,0,3.75,1.627,.192,.192,.027)
  p.box(ink,0,3.68,1.66,.594,.039,.037)
  p.box(red,0,3.81,1.661,.368,.042,.024)
  for(const s of sides)p.ball(gold,s*.08,3.727,1.659,.043,.046,.017)
  for(let i=-2;i<=2;i++)p.box(ink,i*.047,3.566,1.638,.036,.091,.032)
}

// Stroke lettering stays legible when exported without textures.
function stencil(p,label,x,y,z,size,c){
  const paths={
    B:[[0,0,0,2,.75,2,1,1.7,1,1.25,.74,1,0,1],[.74,1,1,.75,1,.25,.75,0,0,0]],
    F:[[0,0,0,2,1,2],[0,1,.88,1]],
    3:[[0,2,1,2,1,0,0,0],[0,1,1,1]],
    8:[[0,0,0,2,1,2,1,0,0,0],[0,1,1,1]]
  }
  for(const [i,ch] of [...label].entries())for(const path of paths[ch]){
    const point=j=>[x+(i*1.52+path[j]-1.26)*size,y+(path[j+1]-1)*size,z]
    for(let j=2;j<path.length;j+=2)p.rod(c,point(j-2),point(j),size*.128)
  }
}

export function generalFranky(p,parts){
  p.box(blue,0,4,-1.16,2.4,2.31,1.13)
  for(const y of [3.3,3.59,3.88,4.17])p.box(ink,0,y,-1.74,1.76,.11,.08)
  const sword=p.group('Franken sword',-.67,4.68,-1.79),blade=parts(sword)
  sword.rotation.z=.36
  blade.box(steel,0,-1.16,0,.36,2.32,.136)
  blade.box(gold,0,0,0,.96,.134,.292)
  blade.box(red,0,.78,0,.286,1.54,.242)
  blade.drum(gold,0,1.55,0,.18,.18,.108)
  for(let i=0;i<7;i++)blade.box(gold,0,.19+i*.197,0,.126,.126,.254).rotation.z=pi/4
  p.drum(red,0,2.42,0,1.35,1.16,.22)
  p.drum(ink,0,3.06,0,1.393,1.393,1.16)
  for(let i=0;i<15;i++)surface(p,gold,5,12,(u,t)=>{
    const a=2*pi*i/15+.203*u+.59*t
    return [1.4*Math.sin(a),2.57+t*.968,1.4*Math.cos(a)]
  },true)
  p.drum(white,0,4.24,0,1.31,1.36,1.2)
  p.drum(ink,0,3.66,0,1.42,1.42,.091)
  p.drum(white,0,4.85,0,1.363,1.363,.11)
  pirateBadge(p)
  p.box(white,.5,4.45,1.2,.575,.8,.25)
  stencil(p,'BF',.5,4.57,1.334,.124,red)
  const h=parts(p.group('Head',0,5.195,.394))
  h.drum(white,0,0,0,.32,.187,.617)
  h.drum(0x21a8ce,0,.292,0,.277,.327,.16)
  h.drum(ink,0,.032,0,.272,.261,.071)
  for(let i=0;i<5;i++)h.rod('silver',[0,.287,.21+i*.125],[0,.287,.38+i*.125],.206-.035*i,.147-.035*i)
  h.rod(ink,[0,.02,.253],[0,-.121,.347],.049,.021,5)
  for(const s of sides){
    h.ball(0x43f3ff,s*.127,.033,.247,.067,.024,.021)
    h.ball(gold,s*.299,.047,0,.071)
    p.box(red,s*.531,5,.02,.275,.692,1.102).rotation.z=s*.11
    p.box(white,s*.65,5.049,.605,.52,.591,.176)
    if(s===1)stencil(p,'38',.65,5.06,.699,.125,red)
    p.rod(ink,[s*1.07,4.57,0],[s*2.12,4.57,0],.29)
    for(let i=0;i<4;i++){
      const a=.87+.145*i,x=s*1.36*Math.sin(a),z=1.36*Math.cos(a)
      p.rod(steel,[x,3.88,z],[x,4.39,z],.081)
      for(const y of [3.88,4.39])p.ball(ink,x,y,z,.102)
    }
    cannonArm(p,parts,s)
    const knee=[s*.937,1.25,.094],ankle=[s*1.272,.291,.016]
    p.rod(red,[s*.61,2.42,0],ankle,.29,.118,6)
    p.rod(white,[s*.612,2.34,.056],knee,.277,.171,5)
    p.rod(white,knee,ankle,.181,.126,5)
    p.ball(red,...knee,.219)
    p.ball(blue,...ankle,.17)
    p.box(blue,ankle[0],.092,.06,.36,.184,.917)
    p.box(red,ankle[0],.179,.369,.366,.25,.494)
  }
}

export function brookSoul(p,parts){
  const jade=0x16df88,light=0x98ffba,deep=0x034239,glint=0xd7ffdf
  const head=p.group('Head',0,3.54,.12),h=parts(head)
  head.rotation.z=-.106
  const skull=h.ball(light,0,.089,0,.735,.742,.653)
  const fire=h.ball(jade,0,.174,-.196,.847,.816,.69)
  // Carry the inner light over to standard glTF materials.
  for(const [mesh,color] of [[skull,0x52ff98],[fire,0x06e589]]){
    mesh.material.emissive.setHex(color)
    mesh.material.emissiveIntensity=.46
    mesh.material.onBeforeCompile=()=>{}
  }
  form(h,light,[[-.535,.32,.16,0,.394],[-.426,.392,.216,0,.37],
    [-.314,.508,.288,0,.279],[-.19,.542,.325,0,.268]])
  const seam=[[-.48,.455],[-.377,.415],[-.401,.326],[-.311,.299],[-.289,.22]]
  h.line(0x169f78,.013,...seam.map(([x,y])=>[x,y,.655*Math.sqrt(1-(x/.735)**2-((y-.089)/.742)**2)]))
  h.ball(deep,0,-.565,.438,.342,.148,.13)
  for(const s of sides){
    h.ball(light,s*.459,-.237,.366,.136,.101,.117)
    h.ball(deep,s*.276,.014,.59,.192,.245,.086).rotation.y=s*.37
    h.ball(deep,s*.034,-.288,.612,.044,.086,.025).rotation.z=s*.32
    sweep(h,light,[[s*.466,-.218,.286,.069],[s*.404,-.628,.365,.047],[s*.255,-.756,.464,.059]])
    for(let i=0;i<3;i++){
      const y=.16+i*.265
      sweep(h,jade,[[s*.543,y-.33,-.28,.222],[s*(.78-i*.053),y,-.198,.15],
        [s*(.91-i*.098),y+.289,-.106,.084],[s*(.87-i*.132),y+.49,-.13,0]])
    }
  }
  h.ball(light,0,-.746,.428,.326,.091,.143)
  for(let i=-3;i<=3;i++){
    const a=i*.267
    for(const row of sides){
      const y=-.574+row*(.076-.002*i*i)
      h.box(glint,.434*Math.sin(a),y,.128+.46*Math.cos(a),.103,.118,.098).rotation.y=a
    }
  }
  // Uneven, swept-back flames emerge from the cranium.
  for(let i=-2;i<=2;i++){
    const x=i*.221,y=1.48-.101*i*i+.14*Math.sin(i*4)
    sweep(h,jade,[[x,.47,-.24,.249],[x+.105,.81,-.217,.174],
      [x-.016,y-.276,-.283,.097],[x+.183,y,-.398,0]])
  }
  const trail=[[.96,0,-.31,0],[.202,.184,-.44,.051],[-.624,.449,-.241,.1],
    [-.84,.846,.067,.117],[-.404,1.203,.258,.139],[.533,1.729,.094,.175],
    [.618,2.184,-.153,.219],[.087,2.65,-.16,.267],[0,3.41,-.124,.447]]
  sweep(p,jade,trail,24)
  sweep(p,light,trail.map(([x,y,z,r],i)=>[x,y,z+.92*r,i===trail.length-1?0:r*.276]))
  for(const s of sides){
    emit(h,'fire',s*.955,-.234,0,.089,.51,jade,light)
    emit(h,'spark',s*.968,.042,0,.039,.717,light)
  }
}
