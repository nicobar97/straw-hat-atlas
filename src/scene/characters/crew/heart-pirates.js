import {form,sweep,ink,brass} from './sculpt.js'
import {around,pi,sides} from '../shapes.js'

function emblem(p,c,x,y,z,r){
  p.ring(c,x,y,z,r,.082*r)
  for(const s of sides)p.ball(c,x+s*.36*r,y+.35*r,z,.101*r)
  p.line(c,.068*r,...Array.from({length:13},(_,i)=>[x+r*.838*Math.cos(i*pi/12),y-r*.647*Math.sin(i*pi/12),z]))
  for(let i=-2;i<=2;i++)p.rod(c,[x+i*r*.261,y-r*.497,z],[x+i*r*.332,y-.064*r,z],r*.026)
  p.rod(c,[x-.794*r,y,z],[x+.794*r,y,z],r*.047)
  around(4,(a,b)=>{
    p.rod(c,[x+a*r,y+b*r,z],[x+a*1.249*r,y+b*1.249*r,z],r*.052)
    p.rod(c,[x+(a*1.249+b*.241)*r,y+(b*1.249+a*.241)*r,z],[x+(a*1.249-b*.241)*r,y+(b*1.249-a*.241)*r,z],r*.052)
  })
}

export function lawFinish(p,q,d,legs,{left}){
  const id=d.look?.id,child=d.look?.has('child'),coat=id==='punk'||id==='rosa',robe=d.look?.has('robe')
  const color=id==='east'||id==='raid'?'yellow':coat?'black':robe?'navy':child?'white':0x203357
  if(coat||robe){
    form(p,color,[[1.157,.814,.581,0,-.041,.281],[2.811,.629,.459,0,0,.131],[3.849,.516,.427],[4.614,.476,.391],[5.387,.674,.412],[5.637,.427,.317]],{folds:12,ripple:.018})
    if(robe){
      for(const s of sides)p.line('silver',.037,[s*.253,5.592,.283],[s*.17,5.184,.419],[-s*.251,4.217,.36])
      for(let j=0;j<3;j++)for(const s of sides)p.star('white',s*.436,1.52+j*.412,.451,.114)
      p.drum('orange',0,3.911,0,.579,.581,.379,.797)
    }else{
      p.drum(ink,0,5.559,0,.694,.538,.475,.762)
      for(const s of sides)emblem(p,'yellow',s*.347,1.698,.503,.171)
      if(id==='rosa'){
        const letters=['111100100100111','111101101101111','110101110101101','010101111101101','111001010100111','111101101101111','101111111111101']
        letters.forEach((bits,i)=>{
          for(let j=0;j<15;j++)if(bits[j]==='1')p.box('white',(3-i)*.122+(1-j%3)*.033,5.111+(2-Math.floor(j/3))*.045,-.429+.011*(i-3)**2,.034,.046,.017)
        })
        emblem(p,'white',0,4.491,-.404,.247)
      }
    }
  }else{
    form(p,color,[[3.657,.487,.359],[3.812,.528,.386],[4.413,.446,.357],[5.236,.636,.392],[5.488,.594,.345],[5.634,.273,.241]])
    if(child){
      for(const s of sides){
        q.ball('white',s*.392,-.249,.534,.107,.076,.031)
        q.ball('white',s*.278,-.381,.567,.063,.071,.028)
      }
      p.line('gray',.024,[-.223,5.576,.276],[0,5.357,.394],[.223,5.576,.276])
    }else emblem(p,id==='east'||id==='raid'?ink:'yellow',0,4.979,.408,.339)
    if(id==='east')p.ball('yellow',0,5.393,-.311,.548,.423,.361)
    if(!id)around(23,(x,z,i)=>sweep(p,ink,[[x*.332,5.472,z*.244,.121],[x*.534,5.613,z*.399,.132],[x*.733,5.721+.109*(i%3),z*.542,0]]))
    if(id==='raid')form(p,ink,[[.472,1.241,.699,0,-.528,1.27],[4.261,.941,.513,0,-.31,1.28],[5.496,.861,.416,0,-.114,.913],[5.734,.436,.317,0,0,.776]],{folds:11,ripple:.033})
    if(!child)for(const s of sides)for(let i=0;i<16;i++){
      const y=2.297+i*.08
      legs.ball(0x263855,s*(.337-.009*i+.104*Math.sin(2.4*i)),y,.214,.042,.063,.029).rotation.z=i*.841
    }
  }
  if(id==='basket'){
    q.drum('ochre',0,.286,0,.684,1.011,1.759)
    for(let i=0;i<7;i++)q.ring('brown',0,-.493+.242*i,0,1.001-i*.044,.018,true)
    for(let i=-3;i<=3;i++)q.box(ink,i*.086,.042,.888,.034,.214,.037)
  }else{
    q.ball('white',0,.612,-.021,.806,.531,.796)
    q.ball('white',0,.327,.556,.747,.106,.661)
    around(18,(x,z,i)=>q.ball(ink,x*.771,.551+.113*(i%2),z*.771,.077,.113,.063))
    around(13,(x,z,i)=>q.ball(ink,x*.641,.892+.046*Math.sin(i),z*.641,.059,.073,.054))
  }
  if(child)return
  for(const s of sides){
    q.ring(brass,s*.651,-.259,.063,.066,.017)
    for(let i=0;i<4;i++)q.rod(ink,[s*i*.041,-.686,.446],[s*i*.04,-.89+i*.034,.482],.058,.002)
  }
  const sheath=0x203f41
  left.rod(sheath,[-1.331,.62,.497],[-.978,5.93,.486],.091)
  left.rod('wine',[-.978,5.93,.486],[-.898,7.21,.487],.071)
  for(let j=0;j<11;j++)left.drum(ink,-.97+.007*j,6+j*.11,.487,.079,.077,.032)
  around(14,(x,z)=>left.ball('cream',-.978+x*.281,5.929,.486+z*.274,.112))
  for(let j=0;j<7;j++){
    const y=.898+j*.557,x=-1.331+(y-.62)*.066
    left.box('white',x,y,.583,.132,.029,.017)
    left.box('white',x,y,.583,.027,.175,.017)
  }
}

export function bepoFace(p,robe){
  p.ball('white',0,0,0,.759,.771,.684)
  for(const s of sides){
    p.ball('white',s*.557,.562,0,.213)
    p.ball('gray',s*.557,.562,.132,.126,.126,.074)
    p.ball(ink,s*.231,.016,.651,.044)
  }
  p.ball(ink,0,-.126,.683,.098,.067,.041)
  p.line(ink,.011,[0,-.152,.712],[0,-.281,.643])
  p.ball(ink,0,-.337,.611,.269,.093,.058)
  for(let i=-2;i<=2;i++)p.rod('white',[i*.091,-.298,.667],[i*.091,-.394,.672],.045,.002,4)
  if(robe){
    p.ball(ink,0,.849,-.131,.128,.281,.12)
    p.ball(ink,0,1.084,.038,.149,.106,.277)
  }
}

export function bepoSuit(p,robe,leg,height){
  if(robe){
    form(p,0xb97838,[[(-leg+.277)/height,.623,.493],[.113,.485,.394],[.668,.523,.441],[.883,.397,.328]])
    for(const s of sides){
      p.line('cream',.034,[s*.206,.978,.114],[s*.133,.713,.421],[-s*.202,.204,.374])
      for(let j=0;j<3;j++){
        const y=-.157*j
        p.ball('cream',s*.303,y,.379,.101,.039,.037)
        p.rod('cream',[s*.414,y,.363],[s*.369,y,.391],.053,0,3)
      }
    }
    p.drum('navy',0,.127,0,.52,.52,.184,.814)
  }else{
    p.drum('orange',0,.91,0,.424,.393,.198,.84)
    for(const s of sides)for(let i=0;i<3;i++){
      const x=s*(.157+.084*i)
      p.line('brown',.012,[x,.279,.377-i*.022],[x,.191,.339-i*.024],[x+s*.013,.137,.321-i*.024])
    }
    p.line('brown',.011,[-.096,.976,.353],[-.105,.643,.424],[-.103,.295,.397],[-.079,.011,.327])
    p.ball('brown',-.029,.914,.364,.033)
  }
  emblem(p,ink,.171,.633,.424,.115)
}
