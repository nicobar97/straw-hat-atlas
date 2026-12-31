import {Raycaster,Vector3} from 'three'
import {emit} from '../effects.js'
import {sides} from '../shapes.js'
import {sweep,mix,ink,brass,tan} from './sculpt.js'

export const ace={
  width:1.13,leg:.82,spread:.65,shorts:true,bare:true,skin:tan,size:.704,turn:-.21,
  pose:[[-1.004,3.892,.45],[.914,4.177,.546]],
  baseHands:[[-.543,5.118,.483],[.952,3.246,.173]],
  firePose:[[-1.004,3.892,.45],[1.562,5.324,1.176]],
  marks({oval}){
    for(const s of sides)for(const [x,y] of [[.147,-.147],[.202,-.117],[.244,-.161],[.186,-.177]])
      oval(0x71412b,s*x,y,.012,.011,.014)
  },
  lettering(p,arm){
    const direction=new Vector3(-.74,0,-.673).normalize()
    // Fit the lettering to the outside of the left upper arm.
    const glyphs=[[[0,0],[.5,1],[1,0]],[[1,1],[0,1],[0,.5],[1,.5],[1,0],[0,0]],[[1,1],[0,1],[0,0],[1,0]],[[1,1],[0,1],[0,0],[1,0]]]
    for(const [j,points] of glyphs.entries()){
      function position([x,y]){
        const t=j+1-y
        const origin=new Vector3(.67+.055*t+(x-.5)*.077,5.32-.131*t,.021*t-(x-.5)*.083)
        const ray=new Raycaster(origin.addScaledVector(direction,-.31),direction)
        return ray.intersectObject(arm)[0].point.addScaledVector(direction,-.003).toArray()
      }
      function stroke(a,b){
        p.line(ink,.009,position(a),position(mix(a,b,.5)),position(b))
      }
      for(let i=1;i<points.length;i++)stroke(points[i-1],points[i])
      if(j===1){stroke([0,0],[1,1]);stroke([1,0],[0,1])}
      if(j===0||j===3)stroke([0,.4],[.6,.4])
    }
  },
  finish(p,q,d,legs,{right}){
    const fire=d.form==='fire'
    const hand=(d.basePose?ace.baseHands:fire?ace.firePose:ace.pose)[1]
    const elbow=[.932,4.52,hand[2]*.266]
    for(const s of sides){
      for(let j=d.basePose?2:0;j<5;j++)sweep(q,ink,[[s*(.203+.096*j),.421,.557-.092*j,.108],[s*(.31+.092*j),.082,.616-.081*j,.078],[s*(.218+.129*j),-.361-.067*j,.65-.117*j,0]])
      if(!d.basePose)sweep(legs,tan,[[s*.608,.75,0,.14],[s*.52,1.41,-.03,.2],[s*.4,2.08,0,.15]])
      if(!d.basePose)for(const y of [.54,.76])legs.drum('brown',s*.65,y,0,.19,.19,.06)
      p.line('brown',.016,[s*.32,5.74,0],[s*.43,5.48,.23],[0,5.06,.35])
    }
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16
      p.ball(0xa32a20,.34*Math.sin(a),5.59-.35*Math.cos(a),.07+.29*Math.cos(a),.061)
    }
    p.ball(ivory,0,5.06,.36,.112,.12,.03)
    for(const s of sides)p.ball(ink,s*.037,5.07,.39,.025)
    p.rod('red',[0,4.97,.36],[0,4.73,.34],.02,.06)
    if(d.basePose){
      p.ball(0x56506d,-.584,4.367,-.167,.375,.327,.279)
      p.line('silver',.052,[-.549,4.479,-.074],[-.493,4.682,.331],[-.543,5.118,.483],[-.399,5.59,.131],[-.414,5.36,-.28],[-.55,4.513,-.259])
      const blade=p.group('Sheath',.485,3.88,.275)
      blade.rotation.z=.274
      const q=d.parts(blade)
      q.drum(0x425937,0,-.478,0,.112,.084,.962)
      q.drum(0x574139,0,.191,0,.086,.091,.423)
      for(let j=0;j<5;j++)q.drum(brass,0,.407-j*.286,0,.113,.113,.039)
      legs.drum(0x365985,.564,2.519,0,.332,.342,.143)
      legs.box(0x41699a,.831,2.51,.167,.189,.364,.242)
      legs.box('silver',.684,2.516,.328,.144,.165,.035)
      p.box('silver',0,3.846,.382,.313,.207,.054).rotation.z=.21
      p.line('red',.017,[-.056,3.789,.416],[0,3.92,.416],[.061,3.79,.416])
      p.line('red',.012,[-.038,3.831,.417],[.039,3.831,.417])
      for(const s of sides)for(const x of [.211,.316])p.ball(brass,s*x,3.86,.373-x*x,.026)
      right.ball('silver',...mix(elbow,hand,.771),.167,.075,.161)
      right.ball('sky',.961,3.534,.307,.093,.092,.032)
    }else{
    p.box(brass,0,3.846,.382,.246,.191,.054)
    p.box('brown',.387,3.64,.302,.232,.36,.19)
    p.ball(brass,.391,3.716,.411,.043)
    }
    right.ball('orange',...elbow,.193,.19,.181)
    for(let j=0;j<6;j++)right.rod(j%2?'white':'red',mix(elbow,hand,.5+.04*j),mix(elbow,hand,.54+.04*j),.164)
    right.ball(brass,...mix(elbow,hand,.4),.19)
    const tattoo=0x493151
    // Crossbones and the curved moustache follow the back of the rib cage.
    const back=(x,y)=>[x,y,-(.24+.07*Math.min(1,(y-4.6)/.5))*Math.sqrt(1-(x/.61)**2)]
    for(const s of sides){
      p.line(tattoo,.031,back(-.28,5.06-s*.31),back(0,5.06),back(.28,5.06+s*.31))
      p.line(tattoo,.029,back(0,5),back(s*.15,4.98),back(s*.26,5.08))
      p.ball(tan,s*.05,5.17,-.33,.03,.03,.01)
    }
    p.ball(tattoo,0,5.15,-.304,.12,.12,.02)
    if(!fire)return
    for(const s of sides)for(let i=0;i<9;i++){
      const [x,y,z]=mix(elbow,hand,i/8)
      emit(right,'fire',x+s*.13,y-.19,z+.09,.31,.74+.4*Math.sin(i*3.6)**2,'orange','yellow')
      emit(right,'spark',x,y,z,.04,1.2,'yellow')
      emit(p,'fire',s*(.52+.14*Math.sin(i)),3.2+i*.15,.2*Math.cos(i),.21,.7,'orange','yellow')
    }
  }
}
const ivory=0xffe6bf
