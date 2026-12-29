import {around,pi,sides,shade} from '../shapes.js'
import {stance,form,sweep,limb,strip,shoe,mix,ink,brass} from './sculpt.js'

export function chopper(p,parts){
  const fur=0xedb776,hoof=0x5c4336,pink=0xe84666,aqua=0x21a8d1
  const head=parts(p.group('Reindeer',0,2.369,.037))
  head.ball(fur,0,0,0,.842,.765,.753)
  head.ball(fur,0,-.196,.024,.816,.637,.702)
  for(const s of sides){
    head.ball(fur,s*.872,.041,.279,.367,.112,.156).rotation.z=s*.372
    head.ball(0xc78252,s*.935,.047,.367,.249,.069,.081).rotation.z=s*.374
    head.ball(ink,s*.346,-.041,.682,.158,.158,.054).rotation.y=s*.387
    head.ball('white',s*.346,-.041,.691,.143,.143,.053).rotation.y=s*.387
    head.ball(ink,s*.341,-.041,.713,.111,.111,.047).rotation.y=s*.387
    head.ball('white',s*.313,.014,.757,.021)
    head.line(hoof,.014,[s*.219,.146,.714],[s*.333,.176,.683],[s*.438,.156,.619])
    for(let i=0;i<3;i++)head.rod('rose',[s*(.355+i*.053),-.271,.609-.022*i],[s*(.382+i*.053),-.211,.621-.022*i],.008)
    for(let i=0;i<6;i++)head.rod(hoof,[s*(.09+i*.051),-.704+i*.013,.469],[s*(.11+i*.052),-.665+i*.013,.479],.005)
  }
  head.ball(0x0864c5,0,-.148,.758,.119,.078,.092)
  head.ball('ice',-.031,-.127,.841,.026,.008,.009)
  head.ball(0x642732,0,-.413,.649,.153,.213,.072)
  head.ball(0xff7c84,0,-.488,.702,.122,.114,.041)
  head.line(ink,.012,[-.212,-.227,.688],[0,-.282,.751],[.212,-.227,.688])
  // A soft blue helmet fits over the old pink top hat.
  head.ball(aqua,0,.547,-.161,1.048,.834,.94)
  head.drum(pink,0,.431,0,.831,.879,.319)
  head.ball(pink,0,.257,.388,.856,.086,.687)
  head.ball(0xfb7592,0,.712,.746,.526,.499,.154).rotation.x=-.255
  for(const s of sides){
    const stroke=head.box('white',0,.729,.948,.667,.128,.037)
    stroke.rotation.set(.185,0,s*pi/4)
    head.ball(aqua,s*.812,-.063,-.174,.222,.561,.402).rotation.z=-s*.326
    for(let j=0;j<3;j++){
      const a=.815+.242*j
      head.ball('white',s*Math.sin(a)*1.031,.574,Math.cos(a)*.936-.133,.062,.071,.071)
    }
    const bark=0x99572d
    sweep(head,bark,[[s*.806,.388,0,.102],[s*1.126,.428,.03,.127],[s*1.368,.688,.022,.132],[s*1.413,.967,0,.09],[s*1.388,1.049,0,.001]])
    for(let i=0;i<2;i++){
      const x=1.179+i*.134,y=.456+i*.179
      sweep(head,bark,[[s*x,y,.021,.104],[s*(x+.31),y+.061,.026,.083],[s*(x+.401),y+.216,.04,.055],[s*(x+.398),y+.261,.038,.002]])
    }
    if(s===1)head.rod('silver',[.99,.396,.014],[1.079,.407,.013],.141,.142)
  }
  p.ball('blue',0,1.021,-.389,.526,.548,.316)
  form(p,'white',[[.606,.434,.316],[.859,.457,.339],[1.179,.369,.306],[1.514,.308,.227],[1.687,.22,.21]])
  for(let i=-5;i<=5;i++){
    const a=i*.557
    const edge=t=>[[Math.sin(t)*.436,.616,Math.cos(t)*.326],[Math.sin(t)*.464,.863,Math.cos(t)*.354],[Math.sin(t)*.38,1.193,Math.cos(t)*.313],[Math.sin(t)*.311,1.551,Math.cos(t)*.238]]
    strip(p,'yellow',edge(a-.13),edge(a+.13))
  }
  p.drum('white',0,.719,0,.465,.454,.085,.782)
  p.ball('orange',0,.532,0,.475,.265,.353)
  for(const s of sides){
    const foot=[s*.294,.086,s*.114]
    p.rod(fur,foot,[s*.234,.433,0],.09,.126)
    p.ball('orange',s*.234,.423,0,.231,.193,.292)
    const end=s===-1?[-.835,1.613,.508]:[.633,.753,.13]
    p.rod(fur,[s*.269,1.321,.013],end,.097,.113)
    p.line('blue',.031,[s*.309,1.446,-.218],[s*.263,1.302,.234],[s*.365,.904,.206],[s*.478,.93,-.083])
    for(const j of sides){
      p.ball(hoof,foot[0]+j*.063,foot[1],foot[2],.062,.096,.137)
      p.ball(hoof,end[0]+j*.064,end[1],end[2]+.057,.069,.084,.144).rotation.y=j*.302
    }
  }
}

function guitar(p,parts){
  const g=p.group('Shark guitar',0,4.24,.631),q=parts(g)
  g.rotation.z=-.66
  const jade=0x39ad81
  form(q,jade,[[-.787,.009,.009,-.491],[-.44,.245,.114,-.244],[-.143,.454,.126], [.168,.338,.126],[.543,.391,.114],[.859,.02,.01,.256]])
  q.rod(jade,[-.321,.046,0],[-.64,.639,0],.179,.003)
  q.box(0x36895c,0,1.44,.018,.197,2.417,.122)
  q.box('cream',0,1.44,.079,.157,2.394,.021)
  for(let i=0;i<23;i++)q.box('silver',0,.648+i*.084,.103,.182,.014,.014)
  q.ball(jade,.072,2.859,0,.165,.427,.081).rotation.z=-.31
  for(let i=0;i<6;i++){
    const x=(i-2.5)*.021
    q.rod('white',[x,-.317,.165],[x,2.77,.122],.004)
    q.ball('gold',-.113+i*.019,2.709+i*.079,0,.047)
  }
  q.box('silver',0,-.27,.14,.278,.069,.041)
  q.ring('silver',0,.188,.132,.144,.028)
  q.ball(ink,0,.188,.131,.127,.127,.017)
  q.ball('white',-.261,-.213,.136,.061,.071,.018)
  q.ball(ink,-.261,-.213,.151,.039,.037,.011)
}

export function brook(parent,parts){
  let [p,upper]=stance(parent,parts,3.94,0.845,1.089)
  const bone=0xffefda,pants=0xf46047
  for(const s of sides){
    const x=s*1.096
    const a=[s*.147,3.966,.02],b=[s*.634,2.262,s*.112],end=[x,.227,0]
    sweep(p,pants,[[...a,.196],[...b,.121],[...end,.092]],20)
    shoe(p,parts,x,0,s,ink,'shoe',.783)
    p.drum('gold',x,.266,0,.105,.099,.063)
    for(let j=0;j<9;j++){
      const t=.082+j*.099, [x,y,z]=mix(a,end,t)
      const depth=.171-j*.008+s*.108*Math.sin(t*pi)
      around(5,(u,v)=>p.ball('cream',x+u*.046,y+v*.046,depth,.03,.037,.018))
      p.ball('yellow',x,y,depth+.012,.024)
    }
  }
  p=upper
  form(p,ink,[[3.816,.428,.227],[4.156,.335,.203],[4.538,.225,.161],[5.152,.379,.204],[5.509,.626,.233],[5.612,.236,.127]])
  p.rod(bone,[0,5.35,0],[0,6.324,0],.073)
  for(let i=0;i<6;i++)p.ball(bone,0,5.544+i*.108,0,.113,.067,.117)
  for(const s of sides){
    const a=[s*.515,5.391,0],b=s<0?[-.874,4.417,.401]:[1.024,4.715,.212],end=s<0?[-.132,4.111,.846]:[.906,5.482,.757]
    sweep(p,ink,[[...a,.145],[...b,.084],[...end,.078]])
    p.ball(bone,...end,.081,.128,.071)
    for(let j=0;j<4;j++){
      const [x,y,z]=end
      const dy=j*.051-.084
      p.line(bone,.018,[x,y+dy,z], [x-s*.11,y+dy+.021,z+.048],[x-s*.151,y+dy-.017,z+.062],[x-s*.193,y+dy-.039,z+.036])
    }
    p.ball(0x41bdea,s*.112,5.471,.236,.186,.168,.083).rotation.z=s*.592
    for(let i=0;i<20;i++){
      const a=i*pi*.1,x=s*(.516+.243*Math.sin(a)),y=5.476+.238*Math.cos(a)
      sweep(p,i%2?0xf9aa33:0xe6781a,[[s*.33,5.501,-.099,.091],[x,y,.161,.119],[x*1.381,y+.243*Math.cos(a),.253,.074],[x*1.451,y+.329*Math.cos(a+.531),.238,.002]])
    }
  }
  p.ball(ink,0,6.439,-.161,.729,.705,.576)
  for(let j=0;j<3;j++)around(22,(x,z,i)=>{
    if(z>.613&&j<2)return
    p.ball(shade(ink,1+(i%3)*.153),x*.586,6.081+j*.327+.046*(i%2),z*.399-.162,.183,.199,.196)
  })
  p.ball(bone,0,6.418,.239,.36,.359,.281)
  p.ball(bone,0,6.238,.345,.258,.147,.179)
  for(const s of sides){
    p.ball(ink,s*.142,6.369,.493,.104,.129,.054)
    p.line(bone,.031,[s*.216,6.226,.391],[s*.182,5.849,.422],[s*.142,5.76,.461])
  }
  p.ball(ink,0,6.217,.529,.041,.062,.02)
  for(let i=-3;i<=3;i++)for(const y of [5.792,6.112])p.box(bone,i*.048,y,.464-.003*i*i,.043,.058,.068)
  p.ball(bone,0,5.736,.421,.177,.054,.096)
  p.drum('gold',0,6.864,0,.803,.785,.056)
  p.drum('gold',0,7.045,0,.454,.394,.364)
  around(10,(x,z)=>{p.rod(brass,[x*.37,7.172,z*.37],[x*.526,7.619,z*.526],.157,.006,5);p.ball('gold',x*.531,7.628,z*.531,.037)})
  for(const y of [6.921,7.045,7.167])p.ring(0xffdf77,0,y,0,.418+(y-7)*.127,.024,true)
  for(const s of sides){
    p.ring('red',s*.144,6.672,.48,.116,.032)
    p.ball('rose',s*.144,6.672,.479,.106,.104,.022)
  }
  guitar(p,parts)
}
