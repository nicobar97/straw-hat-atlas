import {form,sweep,stance,shoe,ink,sample} from './sculpt.js'
import {face} from './faces.js'
import {pi,sides} from '../shapes.js'

const skin=0xffd5bd,hair=0x14182b,rose=0xb3546c,pink=0xf5cace,jeans=0x80bddd,gold=0xd7b361,white=0xf6f2eb

function portrait(h,early){
  face(h,'Robin',skin,({pen,oval,fill})=>{
    for(const s of sides){
      fill(white,(u,t)=>[s*(.049+.226*u),.025+.027*u+.049*Math.sin(pi*u)*(2*t-1)],.014)
      oval(0x30213e,s*.157,.043,.046,.054,.021)
      oval(white,s*.147,.062,.012,.014,.026)
      pen(ink,.009,[[s*.048,.084],[s*.157,.128],[s*.239,.164]])
      pen(ink,.008,[[s*.064,.021],[s*.136,.086],[s*.254,.086],[s*.29,.11]],.03)
    }
    pen(0x563137,.007,[[-.073,-.293],[0,-.282],[.067,-.288]])
  })
  h.ball(hair,0,.328,-.011,.454,.317,.352)
  h.ball(hair,0,.189,-.163,.464,.463,.442)
  if(early)h.ball(hair,0,-.074,-.241,.459,.418,.307)
  else h.ball(hair,0,.461,-.467,.252,.26,.252)
  if(!early)sweep(h,hair,[[0,.465,-.512,.197],[-.198,.161,-.537,.272],[-.183,-.535,-.431,.246],[.116,-1.013,-.349,.122],[.181,-1.222,-.318,0]])
  for(const s of sides){
    h.ball(hair,s*.372,.218,.088,.083,.225,.147)
    sweep(h,hair,[[s*.023,.574,.147,.105],[s*.23,.469,.246,.117],[s*.391,.192,.162,.083],[s*.377,-.271,.183,.062],[s*.329,early?-.42:-.865,.229,0]])
    sweep(h,hair,[[s*.039,.481,.297,.068],[s*.124,.286,.381,.037],[s*.219,.153,.342,0]])
    h.line(0x811f32,.013,[s*.049,.101,.451],[s*.165,.108,.445],[s*.307,.086,.402],[s*.29,-.015,.412],[s*.185,-.036,.45],[s*.078,-.027,.453],[s*.049,.101,.451])
    h.line(0x811f32,.012,[s*.301,.076,.412],[s*.421,.069,.214],[s*.434,.042,-.011])
  }
  h.line(0x811f32,.014,[-.052,.067,.449],[0,.077,.467],[.052,.067,.449])
}

export function tashigi(parent,{parts,look}){
  const early=!!look,blue=0x244b85
  const [legs,p]=stance(parent,parts,3.911,1,1)
  for(const s of sides){
    const x=-s*.171,z=s*.282
    if(early){
      shoe(legs,parts,x,z,s,ink)
      sweep(legs,0x4574a0,[[x,.21,z,.162],[x*.5,1.173,z,.144],[s*.151,2.184,z,.149],[s*.234,3.164,z*.391,.219],[s*.225,3.846,0,.235]])
      continue
    }
    shoe(legs,parts,x,z,s,rose,'heel',.937)
    form(legs,rose,[[.147,.126,.144,x,z],[.416,.108,.128,x,z],[.501,.147,.154,x,z],[.665,.148,.161,x,z]])
    sweep(legs,skin,[[x,.592,z,.092],[x*.5,1.173,z,.115],[s*.054,1.616,z,.136]])
    sweep(legs,jeans,[[s*.041,1.437,z,.151],[s*.057,1.538,z,.172],[s*.151,2.184,z,.149],[s*.234,3.164,z*.391,.219],[s*.225,3.846,0,.235]])
  }
  const coat=[[1.372,1.448,.736,0,-.278,.958],[2.124,1.31,.711,0,-.216,.99],[4.916,.873,.515,0,-.153,1.079],[5.756,.652,.431,0,-.113,.864],[5.881,.242,.314,0,-.107,.712]]
  if(early){
    form(p,blue,[[3.85,.543,.368,0,0,.608],[4.49,.394,.326,0,0,.653],[5.2,.599,.511,0,0,.629],[5.59,.586,.388,0,0,.504],[5.752,.351,.295,0,0,.481]])
    for(let i=0;i<20;i++){
      const a=i*pi/10
      p.ball(white,.408*Math.sin(a),5.734-.128*Math.cos(a),.299*Math.cos(a),.132)
    }
  }else for(const [color,f] of [[0xb798a4,.973],[pink,1]]){
    const q=parts(p.group('Cloak'))
    q.parent.scale.set(f,1,f)
    form(q,color,coat,{folds:11,ripple:.031})
  }
  const blouse=[[3.651,.518,.346],[3.978,.473,.331],[4.449,.331,.257],[4.823,.382,.285],[5.197,.548,.459],[5.557,.53,.321],[5.728,.341,.273]]
  form(p,0x913d94,blouse)
  p.line(0x63245e,.008,...Array.from({length:29},(_,i)=>{
    const [y,,z]=sample(blouse,i/36)
    return [0,y,z+.004]
  }))
  for(let i=1;i<=5;i++){
    const [y,,z]=sample(blouse,i*.147)
    p.ball(0x672b64,0,y,z+.014,.021)
  }
  if(!early)for(const s of sides)for(let i=0;i<5;i++){
    const t=.586-i*.123
    const [y,w,r,,z,gap]=sample(coat,t),a=gap+.077
    const f=1+.031*Math.cos(11*s*a+t*1.35)
    p.ball(gold,s*w*Math.sin(a)*f,y,z+r*Math.cos(a)*f+.009,.046,.066,.03)
  }
  p.drum(skin,0,5.888,0,.147,.159,.56)
  sweep(p,skin,[[0,5.417,.387,.01],[0,5.633,.293,.156],[0,5.772,.161,.165]])
  for(const [a,t] of [[-.64,.17],[.36,.097],[.74,.206],[-.139,.362],[-.611,.601],[-.821,.68],[.367,.664],[.603,.731],[.746,.86]]){
    const [y,w,r]=sample(blouse,t),x=w*Math.sin(a),z=r*Math.cos(a)
    for(let i=0;i<5;i++){
      const b=2*pi*i/5
      p.ball(0xe1978c,x+.063*Math.sin(b),y+.061*Math.cos(b),z+.017-.054*Math.sin(a)*Math.sin(b),.042,.044,.024)
    }
    p.ball(gold,x,y,z+.04,.033)
  }
  if(!early)for(const s of sides){
    sweep(p,pink,[[s*.538,5.598,0,.174],[s*.839,5.298,-.092,.216],[s*1.268,4.399,-.162,.184],[s*1.553,3.722,-.104,.219]])
    p.ball(white,s*1.531,3.723,-.109,.241,.179,.235)
    p.ball(gold,s*.636,5.687,0,.326,.065,.285)
    for(let j=0;j<10;j++){
      const a=j*pi/9
      p.rod(gold,[s*(.636+.304*Math.cos(a)),5.678,.278*Math.sin(a)],[s*(.686+.326*Math.cos(a)),5.489,.309*Math.sin(a)],.038)
    }
    for(let j=0;j<9;j++)p.ball(white,s*(.168+.061*j),5.901-.021*j,-.119+.028*j,.129,.117,.137)
  }
  sweep(p,early?blue:skin,[[-.508,5.512,.057,.137],[-.742,4.949,.32,.11],[-.701,4.856,.506,.102],[-.417,5.816,.538,.075]])
  sweep(p,early?blue:skin,[[.51,5.537,0,.143],[.889,4.732,.162,.11],[.919,4.568,.231,.105],[.544,4.037,.389,.072]])
  p.ball(white,.561,4.053,.377,.126,.104,.101)
  p.ball(rose,.493,3.935,.361,.099,.149,.061)
  p.ball(white,-.429,5.814,.538,.121,.098,.107)
  sweep(p,rose,[[-.417,5.846,.531,.079],[-.387,6.061,.514,.092],[-.326,6.229,.486,.078]])
  for(let i=0;i<4;i++){
    p.rod(rose,[.433+i*.046,3.907,.381],[.392+i*.049,3.704+.022*i,.389],.026,.018)
    p.rod(rose,[-.389,6.13+i*.04,.509],[-.215,6.203+i*.024,.494],.027,.019)
  }
  const g=p.group('Shigure',-.549,3.982,.449),q=parts(g)
  g.rotation.z=.596
  q.drum(0x235245,0,.497,0,.058,.059,.986)
  q.box(gold,0,0,0,.448,.069,.272)
  q.drum(white,0,-1.452,0,.073,.064,2.902)
  for(let j=0;j<11;j++)q.ring(gold,0,-.188-.247*j,.067,.041,.013)
  for(let j=0;j<6;j++)q.box(white,0,.117+.148*j,.057,.051,.056,.009).rotation.z=.785
  for(const y of [.991,-2.899])q.drum(gold,0,y,0,.081,.081,.097)
  const h=p.group('Head',0,6.216,.114)
  h.scale.set(.831,.863,.843)
  portrait(parts(h),early)
}
