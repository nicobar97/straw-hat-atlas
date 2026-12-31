import {form,sweep,stance,shoe,fist,ink,surface,sample} from './sculpt.js'
import {face} from './faces.js'
import {pi,sides} from '../shapes.js'

const skin=0xe0ad87,red=0xb53356,hair=0x6e192e,metal=0x414158,white=0xf5f2e7,leather=0x302529

function scarf(p){
  for(let i=0;i<5;i++){
    const r=1.34-i*.171,y=6.522+i*.139
    const tip=(a,h)=>[Math.sin(a)*(r+h),y-.225*Math.cos(a)+.045*Math.sin(7*a),Math.cos(a)*(.528+.237*r+h)]
    const c=i%2?ink:white
    surface(p,c,84,12,(u,v)=>{
      const [x,b,z]=tip(u*2*pi,.125*Math.cos(v*2*pi))
      return [x,b+.136*Math.sin(v*2*pi),z]
    })
    for(let j=0;j<42;j++){
      const a=pi*(j*2+.37*i)/42
      const [x,b,z]=tip(a+.105,.174+.046*Math.sin(13*a))
      p.rod(c,tip(a,.079),[x,b+.153+.062*Math.cos(17*a),z],.101,0,5)
    }
  }
}

export function katakuri(parent,{parts}){
  const [legs,p]=stance(parent,parts,4.83,1,1)
  for(const s of sides){
    const x=s*.651
    shoe(legs,parts,x,0,s,ink,'heel',1.25)
    form(legs,ink,[[.207,.128,.145,x],[.901,.134,.152,x],[1.874,.214,.232,s*.592],[2.717,.233,.251,s*.548],[3.544,.264,.284,s*.483],[4.326,.352,.341,s*.356],[4.896,.34,.32,s*.317]])
    for(const [y,w,n] of [[.391,.181,x],[1.87,.267,s*.592],[2.758,.293,s*.548]]){
      legs.drum(metal,n,y,0,w,w,.222)
      for(let j=0;j<9;j++){
        const a=j*2*pi/9
        legs.rod(metal,[n+w*Math.sin(a),y,w*Math.cos(a)],[n+(w+.142)*Math.sin(a),y+.048,(w+.142)*Math.cos(a)],.064,0,5)
      }
    }
    if(s>0){
      legs.ball(red,.545,2.77,.171,.312,.351,.159)
      for(const k of sides)legs.box(white,.545,2.77,.327,.122,.672,.028).rotation.z=k*.773
      for(let j=0;j<4;j++){
        const y=3.213+.252*j
        legs.drum(metal,.512-j*.037,y,0,.298+.024*j,.31+.017*j,.106).rotation.z=j===1?-.399:.364
        for(let k=-1;k<=1;k++)legs.ball('silver',.512-j*.037+k*.17,y+k*.061,.318+.016*j-.049*k*k,.028)
      }
    }else legs.rod(metal,[x,2.751,0],[-1.064,2.751,0],.166,0)
    sweep(p,skin,[[s*.966,6.531,0,.31],[s*1.092,6.08,.054,.244],[s*1.193,5.531,.082,.169],[s*1.224,5.306,.092,.211],[s*1.282,4.699,.13,.117]])
    p.drum(leather,s*1.282,4.718,.13,.182,.183,.134)
    fist(p,parts,[s*1.285,4.47,.137],leather,1.31).scale.x*=-s
    if(s>0){
      p.drum(metal,1.223,5.323,.084,.257,.26,.193)
      for(let j=0;j<7;j++){
        const a=j*2*pi/7
        p.rod(metal,[1.223+.224*Math.sin(a),5.331,.084+.224*Math.cos(a)],[1.223+.453*Math.sin(a),5.3,.084+.453*Math.cos(a)],.107,0)
      }
      for(const y of [6.179,6.387])p.drum(red,1.065,y,.038,.303,.302,.145).rotation.z=.265
      p.ball(red,1.149,6.004,.289,.158,.138,.034)
      for(const k of sides)p.ball(skin,1.149+k*.069,6.02,.323,.044,.032,.011)
      for(let j=-1;j<=1;j++)p.box(red,1.15+j*.06,5.873,.272,.032,.132,.022)
    }
  }
  const body=[[4.747,.661,.35],[5.131,.583,.346],[5.68,.707,.407],[6.084,.923,.505],[6.351,1.014,.463],[6.612,.753,.342]]
  form(p,skin,body)
  form(p,ink,body.map(([y,w,r],i)=>[y,w+.031,r+.027,0,0,1.01-.047*i]))
  for(const start of [.223,.479,.736]){
    surface(p,red,6,36,(u,v)=>{
      const [y,w,r]=sample(body,v)
      return [w*Math.sin(start+.148*u),y,r*Math.cos(start+.148*u)+.007]
    },true)
  }
  for(const s of sides)for(let i=0;i<4;i++){
    const [y,w,r]=sample(body,.184+i*.148)
    p.line(0x986047,.009,[s*.034,y+.084,r],[s*w*.302,y,r*.964],[s*w*.59,y+.061,r*.834])
  }
  p.drum(ink,0,4.822,0,.689,.69,.205).scale.z=.582
  for(let j=-5;j<=5;j++)p.ball('silver',.687*Math.sin(.253*j),4.817,.406*Math.cos(.253*j),.046)
  p.ring(white,0,4.821,.421,.172,.037)
  p.ball(white,0,4.821,.436,.116,.118,.043)
  for(const s of sides)p.ball(ink,s*.05,4.838,.478,.032,.037,.01)
  const h=parts(p.group('Head',0,7.127,.067))
  h.parent.scale.setScalar(.797)
  face(h,'Zoro',skin,({pen,oval,fill})=>{
    for(const s of sides){
      oval(0x65392f,s*.159,.055,.137,.076,.012)
      fill(white,(u,t)=>[s*(.057+.211*u),.012+.075*u+.038*Math.sin(pi*u)*(2*t-1)],.024)
      oval(red,s*.151,.049,.024,.029,.035)
      oval(ink,s*.151,.049,.011,.018,.042)
      pen(ink,.017,[[s*.028,.085],[s*.175,.182],[s*.283,.258]],.028)
    }
  })
  h.ball(hair,0,.351,-.071,.432,.281,.445)
  for(let i=0;i<28;i++){
    const a=pi*i/14
    h.rod(hair,[.345*Math.sin(a),.344,.331*Math.cos(a)-.053],[.466*Math.sin(a),.598+.063*Math.sin(9*a),.45*Math.cos(a)-.127],.137,0,5)
  }
  for(const s of sides)h.ball(hair,s*.367,.19,-.104,.087,.211,.228)
  scarf(p)
  p.rod(0x522228,[-1.775,2.344,1.203],[-.483,8.096,-1.673],.052,.052)
  p.ball('gold',-1.773,2.346,1.203,.126)
  for(let j=-1;j<=1;j++)sweep(p,metal,[[-1.776,2.337,1.206,.079],[-1.849+j*.264,2.041,1.354,.105],[-2.116+j*.34,.974+Math.abs(j)*.205,1.891,0]])
}
