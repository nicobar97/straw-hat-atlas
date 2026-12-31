import {around,sides,pi} from '../shapes.js'
import {sweep,surface,ink,mix,form} from './sculpt.js'

export function wardenPortrait(p,{name,look,has,hair}){
  if(name==='King'&&has('mask')){
    p.ball(ink,0,.053,0,.739,.871,.749)
    p.drum(0x414056,0,.259,0,.781,.785,.118)
    for(const s of sides){
      p.ball('silver',s*.256,.008,.712,.196,.059,.028).rotation.z=s*.251
      p.ball(ink,s*.256,.007,.735,.155,.029,.023).rotation.z=s*.251
      p.rod(ink,[s*.604,.137,.116],[s*1.193,.266,.148],.172,0)
      p.line('gray',.02,[s*.121,.126,.749],[s*.103,-.279,.752],[s*.063,-.671,.571])
      for(let j=0;j<4;j++)p.ball('gray',s*.244,-.149-j*.092,.714-j*.027,.029)
    }
    for(let i=-1;i<=1;i++)p.rod(ink,[0,.662,i*.329],[0,1.254,i*.534],.171,0)
  }
  if(name==='Hannyabal'){
    const chief=look?.id==='chief'
    p.drum(chief?ink:'gold',0,.631,0,.719,.723,.224)
    if(chief){
      p.ball(ink,0,.847,0,.913,.364,.783)
      p.ball(ink,0,.543,.643,.674,.073,.514)
      p.star('gold',0,.804,.789,.238)
    }else{
      for(const s of sides)for(let j=0;j<9;j++)
        p.ball(j%2?'navy':'gold',s*(.712+.031*j),.543-j*.168,-.041,.209,.132,.404)
    }
    for(const s of sides)p.rod('white',[s*.218,-.413,.612],[s*.224,-.206,.701],.052,0)
  }
  if(name==='Queen'){
    p.ball(0x392340,0,-.372,.568,.201,.077,.052)
    for(let j=-2;j<=2;j++)p.box('white',j*.047,-.371,.619,.038,.057,.014)
    for(let i=0;i<15;i++)p.ball(hair,.129*Math.sin(i*2.59),.621-.177*i,-.69-.159*Math.sin(i*.227),.283,.238,.218)
    for(const s of sides){
      p.line(ink,.031,[s*.34,.063,.621],[s*.484,.484,.447],[s*.271,.779,.206],[0,.831,0])
      sweep(p,hair,[[0,-.238,.637,.043],[s*.213,-.33,.712,.077],[s*.296,-.728,.695,.063],[s*.324,-1.082,.616,.041]])
    }
  }
  if(name==='Loki'){
    p.ball(ink,0,.553,0,.887,.653,.868)
    p.drum('gray',0,.423,0,.903,.902,.186)
    for(let j=0;j<3;j++)p.drum(j===1?'silver':'white',0,.169-j*.115,0,.74,.743,.148).rotation.z=(j-1)*.077
    p.rod('gray',[0,.058,.735],[0,-.217,.812],.052,.128,5)
    p.rod(ink,[0,-.557,.424],[0,-1.247,.482],.168,0)
    for(const s of sides){
      sweep(p,ink,[[s*.637,.567,0,.217],[s*1.289,.781,0,.216],[s*1.781,1.346,0,.157],[s*1.922,2.139,0,0]])
      p.rod('silver',[s*1.114,.696,0],[s*1.276,.785,0],.241)
      for(let j=0;j<13;j++)p.ball(hair,s*(.689+.073*Math.sin(2.9*j)),.29-j*.176,.466+.023*j,.177,.169,.149)
    }
  }
}

export function tailoredUniform(p,d,radius){
  const {name,look}=d
  if(name==='Queen'){
    for(let j=0;j<12;j++)surface(p,j%2?'white':ink,8,24,(u,v)=>{
      const y=-.034+.771*v,[,w,z]=radius(y),a=(u+j-.5)*pi/6
      return [(w+.009)*Math.sin(a),y,(z+.009)*Math.cos(a)]
    },true)
    for(const s of sides){
      p.line(ink,.048,[s*.318,.658,.337],[s*.319,.862,.249],[s*.251,.967,.015],[s*.302,.721,-.339])
      for(let i=0;i<2;i++)p.ring('gold',s*.317,.729+i*.062,.331,.038,.012)
    }
    p.line('brown',.009,[-.371,.889,.163],[-.246,.827,.289],[-.109,.738,.397])
    for(let j=0;j<6;j++)p.rod('brown',[-.327+j*.04,.831-j*.021,.254+.028*j],[-.298+j*.04,.867-j*.021,.245+.028*j],.007)
  }
  if(name==='King'||name==='Hannyabal'){
    const king=name==='King',chief=look?.id==='chief'
    for(const s of sides){
      p.line(king?'gray':'silver',.018,[s*.302,.946,.187],[s*.336,.816,.256],[s*.102,.613,.369])
      if(king){
        p.box('silver',s*.254,.842,.284,.15,.126,.024)
        p.star('wine',s*.254,.842,.303,.054)
      }
      for(let j=0;j<4;j++){
        const y=.183+j*.135,[,w,z]=radius(y)
        p.ball(chief?'white':'gold',s*.124,y,z*Math.sqrt(1-(.124/w)**2)+.014,.033)
      }
    }
    if(chief){
      for(const s of sides){
        p.rod(ink,[s*.234,.809,.064],[s*.576,1.167,-.154],.213,.131)
        p.line('silver',.013,[s*.131,.696,.393],[s*.411,.948,.219],[s*.611,1.206,-.07])
        for(let j=0;j<3;j++)p.ball('white',s*(.071+.149*j),.137,.404-.046*j,.034)
      }
    }
    if(!king)p.drum(chief?'wine':'gold',0,.887,0,.296,.261,.142)
  }
  if(name==='Loki'){
    for(const s of sides)for(let j=0;j<9;j++){
      const a=j*.083
      p.ring('gray',s*(.374-a*.493),.906-a,.183+.163*Math.sin(a*3.49),.066,.018).rotation.y=j%2*1.178
    }
    const [,w,z]=radius(.135)
    p.drum('brown',0,.135,0,w+.022,w+.051,.184,(z+.04)/(w+.022))
    form(p,0x443146,[[-.719,.641,.46,0,-.469,1.256],[-.436,.606,.463,0,-.346,1.13],[.459,.588,.438,0,-.222,1.234],[.984,.456,.291,0,-.114,.962]],{folds:12,ripple:.044})
    p.ball('gold',0,.144,z+.078,.138,.133,.043)
    for(const s of sides)p.ball(ink,s*.048,.161,z+.117,.03)
    for(let i=-1;i<=1;i++)p.rod('gold',[i*.045,.241,z+.082],[i*.076,.317,z+.082],.049,0)
  }
}

export function uniformArm(p,name,s,start,elbow,fist,r){
  if(name==='King'){
    p.ball(ink,...start,r*1.289)
    for(let j=0;j<4;j++){
      const [x,y,z]=start
      p.rod(ink,[x+s*j*.042,y+.067,z],[x+s*j*.081,y+.356-j*.026,z],.057,0)
    }
    for(const t of [.45,.65,.83]){
      p.rod('gray',mix(elbow,fist,t),mix(elbow,fist,t+.057),r*1.03)
      const [x,y,z]=mix(elbow,fist,t)
      around(8,(a,b)=>p.ball('silver',x+a*r,y,z+b*r,.018))
    }
  }else if(name==='Queen'){
    if(s===1){
      for(const t of [.21,.47,.74])p.rod('black',mix(elbow,fist,t),mix(elbow,fist,t+.104),r*1.49)
      p.rod('red',mix(elbow,fist,.842),fist,r*1.13)
    }else{
      const [x,y,z]=mix(start,elbow,.426)
      p.ball('navy',x,y,z+r,.067,.074,.016)
      for(const side of sides)p.rod('navy',[x,y,z+r],[x+side*.124,y+.113,z+r],.028,0)
    }
  }else if(name==='Loki'){
    for(let j=0;j<4;j++)p.rod('navy',mix(start,elbow,.247+j*.162),mix(start,elbow,.301+j*.162),r*1.095)
    p.rod(ink,mix(elbow,fist,.526),mix(elbow,fist,.9),r*1.116)
  }
}
