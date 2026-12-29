import {emit} from '../effects.js'
import {Color,Float32BufferAttribute,Vector3} from 'three'
import {sides,shade,around,workshop} from '../shapes.js'
import {form,sweep,fist,ink,mix,brass} from './sculpt.js'

const mist=0xf5fbff
export function gearBody(p,c){
  const w=1.105,d=w*.663
  p.drum(c,0,5.853,0,.291,.319,.76)
  form(p,c,[[3.756,.423,.312],[3.974,.653,.413],[4.406,w*.769,d*.779],
    [4.826,w,d],[5.231,w*.99,d*.919],[5.509,w*.894,d*.714],[5.744,.347,.274],[5.76,.126,.118]],{segments:72})
  for(const s of sides){
    p.ball(c,s*w*.509,5.343,d*.243,w*.601,.436,d*.784).rotation.z=s*.144
    for(let j=0;j<3;j++)p.ball(shade(c,.929),s*.184,4.274+j*.243,.455+j*.095,.206,.158,.104)
    sweep(p,0x24316b,[[s*.122,5.751,-.061,.144],[s*.94,5.584,-.119,.333],
      [s*1.108,4.863,-.244,.242],[s*.717,3.853,-.241,.199],[s*1.042,3.292,-.329,0]])
  }
}

export function nightmareBlade(p,parts){
  const g=p.group('Shadow sword',.926,4.187,.769),q=parts(g)
  g.rotation.z=-.736
  q.rod(ink,[0,-.494,0],[0,.429,0],.074)
  for(let i=0;i<11;i++)q.ring(brass,0,-.418+i*.076,0,.073,.012,true)
  q.drum(brass,0,.442,0,.274,.261,.084)
  sweep(q,'silver',[[0,.47,0,.127,.056],[.073,1.586,0,.141,.051],[.057,2.77,0,.126,.04],[-.264,3.758,0,0,0]])
  q.line(ink,.02,[-.072,.491,0],[-.059,1.544,0],[-.071,2.739,0],[-.264,3.748,0])
}

// Paint the Haki reflections on the sculpt itself so they follow the
// knuckles in profile and survive the standard-material GLB export.
function lacquer(mesh,baseColor){
  const normals=mesh.geometry.attributes.normal
  const colors=[],n=new Vector3()
  const key=new Vector3(.26,.73,.63).normalize()
  const rim=new Vector3(.69,-.69,.2).normalize()
  const base=new Color(baseColor),paint=new Color()
  for(let i=0;i<normals.count;i++){
    n.fromBufferAttribute(normals,i).applyQuaternion(mesh.quaternion)
    const light=n.dot(key),warm=n.dot(rim)
    paint.copy(base)
    if(light>.99)paint.setHex(0xdcdcf4)
    else if(light>.95)paint.setHex(0x83819e)
    else if(light>.79)paint.setHex(0x403b57)
    else if(warm>.91)paint.setHex(0xa32a49)
    else if(warm>.71)paint.setHex(0x541931)
    colors.push(paint.r,paint.g,paint.b)
  }
  mesh.geometry.setAttribute('color',new Float32BufferAttribute(colors,3))
  mesh.material.vertexColors=true
}

// Local +Z follows the punch. The sleeve stretches up to the cuff while
// the inflated wrist and curled fingers travel together as one rigid fist.
function elephantGun(p,parts,a,jacket,bare){
  const axis=p.group('Elephant Gun',...a)
  axis.rotation.set(-.27,-1.06,-.18,'YXZ')
  const arm=parts(axis)
  const sleeve=parts(arm.group('Sleeve'))
  sweep(sleeve,jacket,[[0,0,-.17,.09],[0,0,0,.25],[0,-.035,.52,.192],
    [0,-.043,1.16,.181],[0,0,1.83,.21],[0,0,1.97,.206]],24)
  const wrist=arm.group('Armament',0,0,1.95)
  // Isolate the vertex-colored white material from the rest of the figure.
  const q=workshop()(wrist),shell=bare?jacket:0xffffff
  if(!bare)q.rod(shade(jacket,1.16),[0,0,-.15],[0,0,.018],.229,.234,32)
  if(!bare)q.ring(0x89132b,0,0,-.14,.229,.013)
  // Swell from the narrow cuff into the back of the hand.
  const palm=form(q,shell,[[0,.165],[.16,.22],[.46,.57,.53],[.89,.784,.708],
    [1.32,1.058,.824],[1.84,1.249,.91],[2.22,1.226,.876],
    [2.52,1.024,.67],[2.64,.01]],{segments:56})
  palm.rotation.x=Math.PI/2
  for(const [x,z,r] of [[.897,2.77,.361],[.286,2.844,.371],[-.335,2.753,.35],[-.892,2.564,.31]]){
    const y=r*2.7-.39
    const finger=sweep(q,shell,[[x*.68,.51,1.64,.202],[x*.94,y,2.19,r*.92],
      [x,y,z-.19,r],[x,.327,z,r],[x,-.243,z-.022,r*.962],
      [x,-.594,z-.226,r*.93],[x,-.65,z-.496,r*.824],[x,-.34,z-.733,.15]],32)
    if(!bare)lacquer(finger,0x242035)
  }
  const thumb=sweep(q,shell,[[.54,.038,1.253,.269],[.951,-.185,1.655,.421],
    [1.074,-.507,2.012,.447],[.957,-.78,2.549,.398],
    [.511,-.718,2.945,.349],[.166,-.652,2.955,.285],[-.019,-.64,2.915,.001]],32)
  if(bare)return
  lacquer(palm,0x191729)
  lacquer(thumb,0x272235)
}

// Keep the sculpt coordinates while giving each arm a local pivot.
export function shoulder(parent,parts,side,[x,y,z]){
  const pivot=parent.group(side<0?'Left shoulder':'Right shoulder',x,y,z)
  return parts(parts(pivot).group('Arm',-x,-y,-z))
}

// A foreshortened reach, with each finger bending independently toward the ship.
function giantArm(p,parts,s,c,white,a){
  const reach=s<0
  const elbow=reach?[-1.064,4.963,.897]:[1.374,5.201,-.343]
  const wrist=reach?[-1.265,4.358,1.913]:[1.615,5.997,.188]
  sweep(p,white,[[s*.357,5.402,0,.196],[...a,.263],
    [...mix(a,elbow,.51),.214],[...elbow,.225],[...mix(elbow,wrist,.233),.235]])
  p.rod(0xe4e5f5,mix(elbow,wrist,.178),mix(elbow,wrist,.265),.252,.243)
  sweep(p,c,[[...mix(elbow,wrist,.184),.167],[...mix(elbow,wrist,.506),.178],
    [...mix(elbow,wrist,.833),.141],[...wrist,.131],[...mix(elbow,wrist,1.083),.088]])
  const hand=p.group(reach?'Reaching hand':'Hand',...wrist)
  const q=parts(hand)
  if(reach){
    hand.rotation.set(-.59,-.18,-.147)
    openHand(q,c)
  }else{
    hand.rotation.set(.349,-2.283,-.184)
    hand.scale.setScalar(1.127)
    closedHand(q,c)
  }
}

// Round off the end along the last phalanx so no separate fingertip seam shows.
function digit(q,c,rows){
  const [x,y,z,r]=rows.at(-1)
  const dir=new Vector3(x,y,z).sub(new Vector3(...rows.at(-2))).normalize()
  const cap=[.45,.79,.96,1].map(t=>[x+dir.x*r*t,y+dir.y*r*t,z+dir.z*r*t,r*Math.sqrt(1-t*t)])
  sweep(q,c,[...rows,...cap],16)
}

function openHand(q,c){
  // The dorsum faces forward. A broad knuckle line tapers back into the wrist.
  form(q,c,[[-.407,0,0,0,.041],[-.377,.212,.088,0,.046],
    [-.318,.263,.114,0,.044],[-.204,.246,.136,.004,.031],
    [-.087,.173,.129,0,.018],[.012,.133,.123],[.08,.105,.094,0,-.037],[.113,0,0,0,-.052]])
  q.ball(c,.094,-.208,-.048,.128,.139,.079).rotation.z=-.49
  const fingers=[
    [-.188,-.313,.323,-.104,.056],
    [-.068,-.355,.411,-.044,.063],
    [.061,-.366,.457,.019,.066],
    [.189,-.339,.409,.098,.064]
  ]
  for(const [x,y,len,fan,r] of fingers){
    digit(q,c,[[x*.84,y+.094,.04,r*1.14],[x,y,.068,r*1.065],
      [x+fan*.62,y-len*.45,.072,r*.96],[x+fan*.91,y-len*.77,.021,r*.879],
      [x+fan,y-len,-.069,r*.758]])
  }
  digit(q,c,[[.089,-.119,-.01,.102],[.213,-.199,-.029,.095],
    [.309,-.286,-.071,.078],[.368,-.383,-.101,.069],[.377,-.483,-.16,.057]])
}

function closedHand(q,c){
  form(q,c,[[-.113,0,0],[-.069,.119,.108],[.024,.15,.139],
    [.153,.217,.151,0,.016],[.281,.246,.144,0,.037],
    [.351,.212,.118,0,.05],[.394,.117,.088,0,.048],[.405,0,0,0,.036]])
  // Curl each finger toward the palm, stepping down toward the little finger.
  for(let i=0;i<4;i++){
    const x=(1.5-i)*.117,h=[.337,.354,.334,.291][i],r=[.068,.068,.064,.057][i]
    digit(q,c,[[x*.72,.153,.083,r*1.21],[x*.96,h-.063,.13,r*1.08],
      [x,h,.055,r*1.077],[x,h-.017,-.057,r],
      [x*.974,h-.106,-.125,r*.948],[x*.876,h-.188,-.095,r*.829]])
  }
  digit(q,c,[[.087,.051,.003,.097],[.179,.116,-.039,.094],
    [.233,.189,-.117,.08],[.167,.248,-.186,.071],[.031,.221,-.205,.061]])
}

export function gearArm(p,parts,gear,s,c,jacket,bare){
  const night=gear==='nightmare'
  const a=[s*(night?1.054:.508),5.354,0]
  if(gear==='g3'&&s<0)return elephantGun(p,parts,a,bare?c:jacket,bare)
  p=shoulder(p,parts,s,a)
  if(gear==='giant')return giantArm(p,parts,s,c,jacket,a)
  if(night&&s>0)nightmareBlade(p,parts)
  let b=[s*.973,4.664,.074],end=[s*.719,4.106,.394]
  if(gear==='g2'){
    b=s<0?[-.884,4.308,.79]:[.839,4.579,.244]
    end=s<0?[-1.064,3.669,1.641]:[.437,5.313,.633]
  }else if(gear==='g3'){
    b=[1.193,4.997,-.62]
    end=[1.177,4.632,.014]
  }else if(night){
    b=[s*1.418,4.537,.193]
    end=s<0?[-1.467,3.654,.633]:[.926,4.187,.769]
  }else if(gear==='g5'){
    b=s<0?[-1.147,5.704,.115]:[1.213,5.193,.012]
    end=s<0?[-.511,6.382,.472]:[1.646,4.528,-.073]
  }
  if(bare)sweep(p,c,[[s*.387,5.39,0,.157],[...a,.194],[...b,.134],[...mix(b,end,.24),.135]])
  else if(!night){
    sweep(p,jacket,[[s*.358,5.437,0,.183],[...a,.244],[...mix(a,b,.61),.18],[...b,.183],[...mix(b,end,.176),.196]])
    p.rod(shade(jacket,1.12),mix(b,end,.122),mix(b,end,.255),.213,.201)
  }else{
    sweep(p,c,[[s*.37,5.39,0,.257],[...a,.467],[...mix(a,b,.446),.469],[...b,.322]])
  }
  const r=night?.335:.141
  const path=[[...mix(b,end,night?0:.191),night?r*.8:.147]]
  path.push([...mix(b,end,.671),r],[...end,r*.78])
  sweep(p,c,path,26)
  if(gear==='g5'&&s<0){
    p.ball(c,...end,.141,.131,.099)
    for(let i=0;i<4;i++){
      const y=6.362+i*.052,x=-.483+i*.018
      sweep(p,c,[[x,y,.491,.044],[x+.154,y+.057,.543,.037],
        [x+.256,y+.043,.568,.032],[x+.327-i*.012,y+.017,.541,.019]])
    }
    sweep(p,c,[[-.492,6.343,.491,.053],[-.388,6.263,.536,.047],[-.31,6.259,.516,.022]])
  }else fist(p,parts,end,c,night?1.957:1.083,-s*.397)
}

export function vapor(p,gear){
  for(const s of sides){
    if(gear==='g2'){
      for(let j=0;j<3;j++){
        const x=s*(.496+j*.267),y=3.63+j*.393,z=.494-j*.169
        for(let i=0;i<8;i++)emit(p,'steam',x,y,z,.173+j*.032,2.13+j*.16,'ice',mist)
      }
      continue
    }
    const w=1.469
    const radius=gear==='g5'?.159:.118
    const knots=[]
    for(let i=0;i<=24;i++){
      const t=i/24,a=t*2.39
      knots.push([s*w*Math.sin(a),5.54+.812*Math.sin(1.47*a),-.694+.565*(1-Math.cos(a)),radius*(1+.217*Math.sin(6*a))])
    }
    const [x,y,z]=knots.at(-1)
    for(let i=1;i<=16;i++){
      const t=i/16,a=t*5.413,r=.316*(1-t*.886)
      knots.push([x+s*(r*Math.cos(a)-.316),y-r*Math.sin(a),z+.23*t,radius*(1-t**2)])
    }
    for(const [x,y,z,r] of knots)emit(p,'cloud',x,y,z,r*1.35,r*1.29,0xc0d3eb,mist)
  }
}

export function flameHair(q,gear){
  const white=gear==='g5'
  const color=white?mist:ink
  // Offset layers around the crown so the locks have volume in profile.
  around(19,(x,z,i)=>{
    const y=(white?.799:.759)+.116*Math.sin(i*7.39)
    const w=white?.499:.694
    const bend=white?.157*Math.sin(i*2.731):x*.066
    if(white){
      const offset=.097*Math.sin(i*2.337)
      sweep(q,i%3?mist:0xe6eafa,[[x*.264,.211,z*.215,.142],[x*.419,.437,z*.354,.158],
        [x*w+bend,y*.761,z*.413-.089,.149],[x*.359+offset,y*.94,z*.372-.107,.098],
        [x*.398+.151,y+.091,z*.321-.146,.049],[x*.473+.19,y+.162,z*.347-.168,0]])
      return
    }
    sweep(q,i%3?color:shade(color,white?.929:1.56),[
      [x*.269,.144,z*.244,.144],[x*.418,.367,z*.37-.031,.133],
      [x*w*.879,y*.716,z*.391-.101,.131],[x*w+bend,y*.95,z*.381-.191,white?.073:.048],
      [x*w+(white?-.03:x*.196),y+.103,z*.362-.304,0]])
  })
  if(white)for(const s of sides){
    sweep(q,mist,[[s*.204,.332,.284,.111],[s*.386,.458,.261,.137],
      [s*.541,.339,.173,.086],[s*.623,.431,.139,.043],[s*.567,.526,.139,0]])
  }
}
