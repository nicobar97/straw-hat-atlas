import {kaidoBase} from './kaido.js'
import {emperorBuggy} from './buggy.js'
import {emit} from '../effects.js'
import {head} from '../head.js'
import {chest} from './east-blue.js'
import {joint,stance,form,sweep,fist,shoe,sash,ink,tan,brass,mix} from './sculpt.js'
import {sides,shade} from '../shapes.js'

export const captains={
  'Charlotte Linlin':{width:1.55,leg:.646,scale:1.16,spread:.49},
  Buggy:{width:1.13,leg:.835,scale:.728,belt:0x713795,spread:.552,coat:0x6a2a75},
  'Marshall D. Teach':{width:1.55,leg:.649,scale:.873,belt:0xe79825,spread:.59,coat:ink},
  Kaido:{width:1.83,leg:.68,scale:.78,belt:0x633885,spread:.744},
  'Edward Newgate':{width:1.55,leg:.78,scale:.66,coat:'white',belt:0x594385,spread:.65}
}

export function mantle(p,c,trim,leg){
  const hem=3.81*(1-leg)+.319
  form(p,c,[[hem,1.58,.78,0,-.55,1.24],[hem+.29,1.53,.81,0,-.52,1.24],
    [3.77,1.21,.66,0,-.36,1.22],[5.19,.989,.53,0,-.12,1.04],
    [5.53,.871,.45,0,0,.79],[5.74,.417,.33,0,0,.72],[5.92,.454,.361,0,0,.81]],
    {folds:18,ripple:.057,segments:96})
  for(const s of sides){
    p.line(trim,.026,[s*1.49,hem,-.3],[s*1.14,3.77,-.13],[s*.86,5.19,.15],[s*.61,5.53,.32],[s*.33,5.92,.252])
    p.drum(brass,s*.78,5.536,0,.29,.315,.112)
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12,x=Math.sin(a),z=Math.cos(a)
      p.rod(brass,[s*.78+x*.293,5.51,z*.29],[s*.78+x*.349,5.257,z*.356],.024,.033)
    }
  }
}

function bisento(p,at){
  const g=p.group('Murakumogiri',...at) // shaft and blade share the grip pivot
  g.rotation.z=.116
  return g
}

export function captain(parent,d){
  if(d.name==='Kaido'&&d.basePose)return kaidoBase(parent,d)
  if(d.name==='Buggy'&&d.basePose&&!d.look)return emperorBuggy(parent,d)
  const {name,parts,bottom}=d
  const {width,leg,scale,coat,belt,spread}=captains[name]
  const [legs,p]=stance(parent,parts,3.81,leg,width)
  if(name==='Charlotte Linlin')return linlin(legs,p,d,width,scale)
  const buggy=name==='Buggy'
  const prison=buggy&&d.look?.id==='prison'
  const war=buggy&&d.look?.id==='war'
  const teach=name==='Marshall D. Teach'
  const kaido=name==='Kaido'
  const skin=teach?0xb6663e:kaido?0xc27a54:tan
  for(const s of sides){
    const x=s*spread,z=s*.16
    shoe(legs,parts,x,z,s,ink,'shoe',1.17)
    sweep(legs,ink,[[x,.154,z,.15],[x,.38,z,.161],[x,.949,z,.2],[x,1.25,z,.218],[x,1.3,z,.174]])
    if(prison){
      for(let i=0;i<8;i++){
        const point=t=>[s*(spread-.324*t),1.09+2.82*t,z*(1-t),.265+.046*t]
        sweep(legs,i%2?ink:'white',[point(i/8),point((i+1)/8)])
      }
      continue
    }
    sweep(legs,bottom,[[x,1.11,z,.17],[x,1.25,z,.271],[x,1.42,z,.249],[x*.87,1.99,z,.224],
      [s*.363,3.17,0,.334],[s*.236,3.69,0,.298],[s*.209,3.91,0,.222]],28)
    for(let i=0;i<3;i++)legs.line(shade(bottom),.014,[x-.15,1.34+i*.114,z+.2],[x,1.29+i*.117,z+.267],[x+.156,1.37+i*.092,z+.18])
  }
  chest(p,skin,.729,kaido?'X':'slash')
  if(kaido||name==='Edward Newgate'){
    for(const s of sides){
      p.ball(skin,s*.307,5.229,.229,.377,.241,.15).rotation.z=s*.103
      for(let j=0;j<3;j++)p.ball(skin,s*.157,4.899-j*.217,.224-j*.013,.172,.138,.08)
      p.line(shade(skin,.589),.012,[s*.093,5.008,.289],[s*.322,4.991,.258],[s*.574,5.066,.191])
    }
  }
  if(prison){
    p.ball(ink,0,3.728,0,.47,.242,.292)
    for(let i=0;i<8;i++){
      const row=t=>[3.77+t*.237,.56+.21*Math.sin(t*.34),.425]
      form(p,i%2?ink:'white',[row(i),row(i+1)])
    }
  }else if(buggy){
    for(let i=0;i<8;i++){
      const y=3.875+i*.213,w=.456+i*.041
      form(p,i%2?'white':'red',[[y,w,.355],[y+.214,w+.042,.355]])
    }
    form(p,'red',[[3.542,.632,.418,0,0,.632],[4.288,.631,.42,0,0,.644],[5.41,.844,.453,0,0,.634],[5.618,.529,.399,0,0,.596]])
    p.drum('purple',0,5.643,0,.383,.438,.194)
    for(const s of sides)for(let i=0;i<5;i++)p.ball(brass,s*(.415+i*.039),4.159+i*.289,.361,.039)
  }
  if(teach){
    form(p,skin,[[3.71,.548,.425],[4.055,.687,.559],[4.496,.748,.608],[5.16,.711,.458],[5.48,.64,.353],[5.68,.22,.187]])
    form(p,'red',[[3.657,.812,.663,0,0,.796],[4.355,.829,.677,0,0,.785],[5.13,.778,.531,0,0,.789],[5.56,.683,.443,0,0,.684]],{folds:12,ripple:.039})
    for(const s of sides)for(let i=0;i<5;i++)p.ball(brass,s*(.63-i*.028),4.09+i*.299,.446-i*.033,.044)
    for(let i=0;i<=22;i++){
      const a=i/22*Math.PI
      p.ball(i%4?'green':brass,.476*Math.cos(a),5.606-.614*Math.sin(a),.261+.271*Math.sin(a),.062)
    }
    for(let i=-1;i<=1;i++){
      const gun=p.group('Flintlock',i*.282,3.951,.682),q=parts(gun)
      gun.rotation.z=-i*.414
      q.rod('brown',[0,-.331,0],[0,.297,0],.061,.079)
      q.rod('silver',[0,-.49,.044],[0,.096,.044],.041)
      q.ring(brass,.07,.092,.03,.067,.017)
    }
  }
  if(!prison)sash(p,belt,3.923,teach?.829:.52,teach?.699:.368)
  if(kaido){
    for(let i=0;i<32;i++){
      const a=i*.202
      p.ball('cream',.532*Math.sin(a),3.953+.077*Math.sin(6*a),.418*Math.cos(a),.089,.123,.091)
      const x=Math.sin(a)*.874,z=Math.cos(a)*.305
      if(z>.11&&Math.abs(x)<.59)continue
      sweep(p,i%2?ink:0x332448,[[x*.64,5.63,z,.142],[x,5.43,z,.219],[x*1.14,5.078,z-.03,.149],[x*1.33,4.73-.186*(i%3),z-.225,0]])
    }
  }
  if(coat&&!prison)mantle(p,war?'white':coat,0xbd852e,leg)
  const body=p
  for(const s of sides){
    const p=joint(body,parts,'Shoulder',s*.46,5.387,0)
    const elbow=[s*(teach?1.104:1.024),4.62+s*.099,.116]
    const hand=buggy?[s*1.305,4.939+s*.414,.647]:teach?[s*1.249,4.114+s*.426,.677]:kaido&&s<0?[-1.11,4.98,.67]:s<0?[-1.28,4.78,.65]:[.955,3.716,.421]
    sweep(p,skin,[[s*.46,5.387,0,.212],[s*.699,5.31,0,.296],[s*.887,4.979,.04,.252],
      [...elbow,.179],[...mix(elbow,hand,.32),.222],[...mix(elbow,hand,.86),.128],[...hand,.104]],26)
    if(buggy){
      for(let j=0;j<3;j++)p.rod(j===1?(prison?ink:'red'):'white',mix([s*.61,5.35,0],elbow,j*.21),mix([s*.61,5.35,0],elbow,(j+1)*.21),.31-j*.02,.29-j*.02)
    }
    fist(p,parts,hand,buggy&&!prison?'white':skin,1.26,s*.16)
    if(kaido){
      const wrist=mix(elbow,hand,.74)
      p.rod(ink,mix(elbow,hand,.61),mix(elbow,hand,.88),.19,.176)
      for(let j=0;j<7;j++){
        const a=j*.898
        p.rod('silver',wrist,[wrist[0]+.241*Math.cos(a),wrist[1],wrist[2]+.242*Math.sin(a)],.102,0)
      }
      if(s>0)continue
      const club=p.group('Hassaikai',...hand),q=parts(club)
      club.rotation.z=.51
      club.rotation.x=-.39
      q.rod(ink,[0,-.498,0],[0,2.38,0],.062,.084)
      q.rod(ink,[0,.64,0],[0,2.44,0],.136,.206)
      q.ball(ink,0,2.44,0,.207)
      for(let i=0;i<7;i++)for(let j=0;j<8;j++){
        const a=j*.785+i*.403,y=.86+i*.246
        q.rod(0x696778,[0,y,0],[.332*Math.sin(a),y+.031,.332*Math.cos(a)],.119,0)
      }
    }else if(buggy){
      if(prison)continue
      for(let j=-1;j<=1;j++){
        const blade=p.group('Throwing knife',hand[0]+j*.112,hand[1],hand[2]+.086),q=parts(blade)
        blade.rotation.z=-j*.33
        q.rod(ink,[0,-.214,0],[0,.218,0],.039)
        q.drum(brass,0,.219,0,.086,.084,.032)
        sweep(q,'silver',[[0,.231,0,.052,.022],[0,.541,0,.07,.02],[0,.877,0,0,0]])
      }
    }else if(teach){
      for(let j=0;j<4;j++)p.ball(['gold','red','green','gold'][j],hand[0],hand[1]+.131-j*.096,hand[2]+.216,.049)
    }else if(s<0){
      const q=parts(bisento(p,hand))
      q.rod(0x592c25,[0,-3.87,0],[0,1.41,0],.053)
      for(const y of [-3.83,-.39,.39,1.38])q.drum(brass,0,y,0,.073,.073,.122)
      q.drum(brass,0,1.493,0,.184,.182,.059)
      sweep(q,'silver',[[0,1.51,0,.085,.043],[.018,1.98,0,.117,.037],[.012,2.54,0,.152,.04],[-.194,3.17,0,0,0]])
    }
  }
  const g=p.group('Head',0,6.214,.063)
  g.scale.set(scale/width,scale,scale/width)
  head(g,{...d,top:war?'white':buggy?0xe87924:d.top,skin,emperor:true,has:key=>!(prison&&key.split(' ').includes('pirate'))&&!(kaido&&key.startsWith('horns '))&&d.has(key)})
  if(prison){
    const q=parts(g)
    q.ball('blue',0,.41,-.134,.73,.61,.702)
    q.drum('white',0,.423,0,.768,.764,.235)
    for(let i=0;i<12;i++)q.ball('red',.762*Math.sin(i*Math.PI/6),.42,.763*Math.cos(i*Math.PI/6),.055)
  }
  if(war)for(const s of sides)parts(g).line('red',.036,[-.264,.704-s*.146,.778],[0,.704,.792],[.264,.704+s*.146,.778])
  if(kaido)for(const s of sides)sweep(parts(g),'cream',[[s*.611,.34,.087,.211],[s*1.04,.412,.12,.19],[s*1.45,.699,.072,.126],[s*1.619,1.31,-.166,0]])
}

function linlin(legs,p,d,width,scale){
  const {parts}=d,skin=0xffbb95,rose=0xf574a5,body=p
  for(const s of sides){
    shoe(legs,parts,s*.49,0,s,0xa21c48,'heel',1.45)
    legs.rod(skin,[s*.49,.247,0],[s*.414,2.4,0],.156,.289)
    const p=joint(body,parts,'Shoulder',s*.634,5.239,0)
    const hand=[s*1.434,4.873+s*.609,.581]
    sweep(p,skin,[[s*.634,5.239,0,.312],[s*.863,5.12,.071,.283],[s*1.16,4.61,.192,.23],[s*1.272,4.71+s*.304,.417,.204],[...hand,.146]])
    fist(p,parts,hand,skin,1.51)
    p.ball(rose,s*.759,5.303,0,.356,.394,.407)
    if(s>0){
      const fire=p.group('Prometheus',hand[0],hand[1]+.521,hand[2]),q=parts(fire)
      q.ball('orange',0,0,0,.373,.53,.344)
      for(let i=-3;i<=3;i++){
        const x=i*.094
        emit(q,'fire',x,.105,.114,.159,.961-.136*Math.abs(i),'orange','yellow')
      }
      for(const j of sides)q.ball(ink,j*.113,.077,.329,.064,.043,.027).rotation.z=j*.41
      q.line(ink,.017,[-.14,-.098,.315],[0,-.191,.323],[.14,-.098,.315])
    }
  }
  const hungry=d.form==='hunger',empowered=d.form==='empowered'
  const dress=hungry?[[2.334,.888,.713],[2.5,.85,.67],[3.3,.724,.511],[4.07,.509,.414],[4.69,.694,.482],[5.22,.826,.638],[5.52,.715,.509],[5.69,.349,.32]]:
    [[2.334,1.368,1.032],[2.5,1.336,1.026],[3.3,1.248,.982],[4.07,empowered?1.218:1.137,.921],[4.69,.993,.789],[5.22,.91,.699],[5.52,.715,.509],[5.69,.349,.32]]
  form(p,rose,dress,{folds:18,ripple:.018,segments:96})
  for(let i=0;i<6;i++)for(let j=0;j<16;j++){
    const a=j*.393+i*.196,y=2.61+i*.488
    const k=dress.findIndex(r=>r[0]>=y),[h,w,r]=dress[k-1],b=dress[k],t=(y-h)/(b[0]-h)
    const x=(w+(b[1]-w)*t)*Math.sin(a),z=(r+(b[2]-r)*t)*Math.cos(a)
    p.ball(0xc42253,x,y,z,.101,.143,.044).rotation.y=a
  }
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24
    p.ball('cream',dress[0][1]*Math.sin(a),2.336,dress[0][2]*Math.cos(a),.12,.119,.104)
  }
  const g=p.group('Head',0,6.253,.175)
  g.scale.set(scale/width,scale,scale/width)
  head(g,{...d,skin,emperor:true})
}
