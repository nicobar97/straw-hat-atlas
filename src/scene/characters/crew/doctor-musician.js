import {livingBrook} from './flashbacks.js'
import {boot,headwear,mantle} from './outfits.js'
import {around,pi,sides,shade} from '../shapes.js'
import {joint,stance,form,sweep,limb,strip,shoe,mix,ink,brass} from './sculpt.js'

export {chopper} from './chopper.js'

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

export function brook(parent,parts,key,look){
  let [p,upper]=stance(parent,parts,3.94,0.845,1.089)
  const bone=look?.has('living')?0x9d6949:0xffefda,pants=look?.bottom??0xf46047,coat=look?.top??ink
  for(const s of sides){
    const x=s*1.096
    const a=[s*.147,3.966,.02],b=[s*.634,2.262,s*.112],end=[x,.227,0]
    sweep(p,pants,[[...a,.196],[...b,.121],[...end,.092]],20)
    if(look?.has('tech'))boot(p,x,0,coat)
    shoe(p,parts,x,0,s,ink,'shoe',.783)
    p.drum('gold',x,.266,0,.105,.099,.063)
    if(!look)for(let j=0;j<9;j++){
      const t=.082+j*.099, [x,y,z]=mix(a,end,t)
      const depth=.171-j*.008+s*.108*Math.sin(t*pi)
      around(5,(u,v)=>p.ball('cream',x+u*.046,y+v*.046,depth,.03,.037,.018))
      p.ball('yellow',x,y,depth+.012,.024)
    }
  }
  p=upper
  form(p,coat,[[3.816,.428,.227],[4.156,.335,.203],[4.538,.225,.161],[5.152,.379,.204],[5.509,.626,.233],[5.612,.236,.127]])
  p.rod(bone,[0,5.35,0],[0,6.324,0],.073)
  for(let i=0;i<6;i++)p.ball(bone,0,5.544+i*.108,0,.113,.067,.117)
  for(const s of sides){
    const a=[s*.515,5.391,0],b=s<0?[-.874,4.417,.401]:[1.024,4.715,.212],end=s<0?[-.132,4.111,.846]:[.906,5.482,.757]
    const p=s<0?joint(upper,parts,'Picking arm',...a):upper
    sweep(p,coat,[[...a,.145],[...b,.084],[...end,.078]])
    p.ball(bone,...end,.081,.128,.071)
    for(let j=0;j<4;j++){
      const [x,y,z]=end
      const dy=j*.051-.084
      p.line(bone,.018,[x,y+dy,z], [x-s*.11,y+dy+.021,z+.048],[x-s*.151,y+dy-.017,z+.062],[x-s*.193,y+dy-.039,z+.036])
    }
    upper.ball(look?.trim??0x41bdea,s*.112,5.471,.236,.186,.168,.083).rotation.z=s*.592
    if(!look)for(let i=0;i<28;i++){
      const a=i*2.4,t=i/27,x=s*(.38+.439*t),y=5.56-.286*t*t
      const dy=Math.cos(a),z=Math.sin(a)
      sweep(p,[0xffb52b,0xf39019,0xffcb43][i%3],[[x,y,0,.094],
        [x+s*.096,y+.19*dy,.191*z,.117],
        [x+s*.214,y+.317*dy-.048,.306*z,.064],
        [x+s*(.28+.058*z),y+.407*dy-.188*t,.389*z,0]])
    }
  }
  p=joint(upper,parts,'Portrait',0,6.35,.24)
  p.ball(ink,0,6.439,-.161,.729,.705,.576)
  for(let j=0;j<3;j++)around(22,(x,z,i)=>{
    if(z>.613&&j<2)return
    p.ball(shade(ink,1+(i%3)*.153),x*.586,6.081+j*.327+.046*(i%2),z*.399-.162,.183,.199,.196)
  })
  if(look?.has('living'))livingBrook(p)
  else{
  p.ball(bone,0,6.418,.239,.36,.359,.281)
  p.ball(bone,0,6.238,.345,.258,.147,.179)
  for(const s of sides){
    p.ball(bone,s*.236,6.244,.365,.071,.057,.063)
    p.ball(ink,s*.142,6.369,.493,.104,.129,.054)
    p.line(bone,.031,[s*.216,6.226,.391],[s*.182,5.849,.422],[s*.142,5.76,.461])
  }
  for(const s of sides)p.ball(ink,s*.018,6.217,.529,.025,.054,.018).rotation.z=s*.32
  p.line(ink,.008,[-.236,6.565,.416],[-.173,6.547,.465],[-.182,6.51,.478],[-.12,6.498,.502])
  for(let i=-3;i<=3;i++)for(const y of [5.792,6.112])p.box(bone,i*.048,y,.464-.003*i*i,.043,.058,.068)
  p.ball(bone,0,5.736,.421,.177,.054,.096)
  }
  if(look){
    const skull=p
    p=upper
    if(look.id==='raid')for(const s of sides)p.line('red',.049,[s*.329,5.391,.221],[0,4.921,.326],[-s*.318,4.478,.241])
    if(look.id==='rosa')for(const s of sides)for(let j=0;j<4;j++)p.ball(brass,s*.153,4.316+j*.222,.285,.051,.051,.029)
    mantle(p,look,5.495,.654,.334)
    const mount=skull.group('Headwear',0,6.441,-.041)
    mount.scale.setScalar(1.511)
    headwear(parts(mount),look)
    if(look.has('coat')||look.has('cold')){
      form(p,coat,[[1.54,1.063,.473,0,-.112,.456],[3.79,.511,.334,0,0,.331],[4.592,.264,.217,0,0,.206],[5.415,.566,.293,0,0,.443]],{folds:12,ripple:.044})
      for(const s of sides){
        const edge=[[s*.469,1.537,.329],[s*.171,3.779,.343],[s*.072,4.598,.242],[s*.25,5.406,.273]]
        p.line(look.has('bicolor')?'white':look.trim,.049,...edge)
        for(let i=0;i<5;i++)p.ball(brass,s*(.209-.024*i),3.637+i*.221,.318-i*.019,.035)
      }
      if(look.has('stripes'))for(let i=0;i<7;i++){
        const w=1.049-.087*i
        p.drum('white',0,1.692+.312*i,-.083,w,w+.027,.087,.519)
      }
    }
    if(look.has('ghost')){
      form(p,'white',[[1.04,1.07,.631],[3.541,.617,.337],[4.021,.441,.277]],{folds:18,ripple:.057})
      strip(skull,'white',[[-.315,6.603,.515],[0,6.976,.529]],[[.315,6.603,.515],[0,6.976,.528]])
    }else if(look.early||look.has('cold')||look.id==='zou'){
      const p=skull
      p.drum(ink,0,6.962,0,.903,.903,.084)
      p.drum(ink,0,7.355,0,.558,.462,.776)
      p.drum(look.trim,0,7.084,0,.496,.496,.133)
    }
    // Cane sword rests across both hands.
    p.rod('purple',[-1.431,2.411,.969],[1.121,5.823,.744],.042)
    p.ring('gold',1.171,5.873,.746,.104,.037)
    return
  }
  p.drum(ink,0,6.843,0,.871,.871,.061)
  p.drum('gold',0,6.864,0,.803,.785,.056)
  p.drum('gold',0,7.045,0,.454,.394,.364)
  around(10,(x,z)=>{p.rod(brass,[x*.37,7.172,z*.37],[x*.526,7.619,z*.526],.157,.006,5);p.ball('gold',x*.531,7.628,z*.531,.037)})
  for(const y of [6.921,7.045,7.167])p.ring(0xffdf77,0,y,0,.418+(y-7)*.127,.024,true)
  for(const s of sides){
    p.ring('red',s*.144,6.672,.48,.116,.032)
    p.ball('rose',s*.144,6.672,.479,.106,.104,.022)
  }
  around(10,(x,z,i)=>p.ball(i%2?'rose':'sky',x*.432,7.103,z*.432,.041,.054,.041))
  guitar(upper,parts)
}
