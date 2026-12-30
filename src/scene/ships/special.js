import {sabaodyShips} from './sabaody.js'
import {ink,gold,cream,oak,red,brass,sky,iron,sides} from './yard.js'

const {sin,cos,PI}=Math
const teal=0x187577,yellow=0xffbd18,purple=0x593a75
function propeller(y,x,b,z,r){
  y.rod(iron,[x-.15,b,z],[x+.12,b,z],r*.14)
  for(let i=0;i<5;i++){
    const a=2*PI*i/5
    y.box(brass,x,b+.54*r*cos(a),z+.54*r*sin(a),.058,r*.91,r*.19,.28,a)
  }
  y.ball(gold,x+.11,b,z,r*.17)
}
function heartMark(y,x,b,z,r){
  const s=Math.sign(z)
  y.ring(ink,x,b,z,r,.026)
  y.ring(ink,x,b,z,r*.74,.016)
  y.curve(ink,[[x-r*.5,b,z],[x,b-r*.45,z],[x+r*.5,b,z]],.022)
  for(const t of sides){
    y.ball(ink,x+t*r*.29,b+r*.29,z+s*.01,.029)
    y.box(ink,x+t*r,b,z,.125,.065,.03)
    y.box(ink,x,b+t*r,z,.065,.125,.03)
  }
}
function polarTang(y){
  const {ball,rod,box,ring,port,curve}=y
  ball(0x85beb1,0,-.47,0,1.81,.61,.65)
  ball(yellow,0,-.32,0,1.84,.591,.66)
  box(yellow,.04,.205,0,2.24,.15,.68)
  box(iron,.04,.287,0,2.26,.027,.69)
  box(yellow,-.54,.59,0,.68,.59,.56)
  box(ink,-.54,.88,0,.74,.05,.6)
  box(yellow,-.54,.937,0,.78,.071,.64)
  for(const s of sides){
    for(let i=-1;i<=1;i++)port(-.54+i*.202,.747,s*.287,.071)
    for(let i=0;i<7;i++){
      const x=-1.24+i*.399,z=.656*Math.sqrt(1-(x/1.84)**2)
      if(i!==3)port(x,-.3,z*s,.088)
      rod(iron,[x*.88,.288,s*.336],[x*.88,.436,s*.336],.012)
    }
    rod(iron,[-1.09,.436,s*.336],[1.02,.436,s*.336],.014)
    rod(iron,[-.93,-.703,s*.503],[1.33,-.703,s*.503],.095)
    ring(gold,1.33,-.703,s*.503,.093,.017,'x')
    box(yellow,-1.45,-.411,s*.53,.495,.067,.9)
    heartMark(y,0,-.34,s*.671,.225)
  }
  for(const x of [-.7,-.42]){
    curve(iron,[[x,.96,0],[x,1.23,0],[x+.05,1.29,0],[x+.135,1.29,0]],.045)
    ball(sky,x+.14,1.29,0,.043)
  }
  box(yellow,-1.6,-.36,0,.34,1.32,.093,-.31)
  propeller(y,-1.94,-.41,0,.45)
  for(const s of sides)ball(cream,1.74,-.27,s*.19,.092)
  return [[.93,.176,.65,.3],[.388,.165,.548,.3],[.006,-.177,.47,.3],[-.766,.173,.43,.973],[-.352,.178,.565,.973],[.63,-.18,.48,.3]]
}
function coffin(y){
  const {rod,box,ball,ring}=y
  // Six-sided casket with a velvet lining and a gilded lip.
  const outline=[[-1.36,.41],[-.65,.68],[1.38,.29]]
  for(const s of sides){
    for(let i=1;i<outline.length;i++){
      const [x,z]=outline[i-1],[a,d]=outline[i]
      y.surface(ink,1,1,(u,v)=>[x+(a-x)*u,-.36*v,s*(z+(d-z)*u)*(1-.18*v)])
      y.surface(0x8e1335,1,1,(u,v)=>[x+(a-x)*u,0,s*(z+(d-z)*u)*v])
      y.surface(ink,1,1,(u,v)=>[x+(a-x)*u,-.36,s*(z+(d-z)*u)*v*.82])
      for(const b of [0,-.28])rod(gold,[x,b,s*z*(1+b*.5)],[a,b,s*d*(1+b*.5)],.033)
    }
    const [x,z]=outline[s+1]
    box(ink,x,-.18,0,.07,.36,2*z)
    rod(gold,[x,0,-z],[x,0,z],.033)
    rod(brass,[.53,0,s*.439],[.53,.39,s*.439],.036)
    rod(gold,[.53,.39,s*.439],[.53,.48,s*.439],.057,.128)
    rod(cream,[.53,.48,s*.439],[.53,.706,s*.439],.069)
    ball(0x46eda4,.53,.805,s*.439,.084,.144,.084)
    ball(cream,.579,.8,s*.455,.048,.083,.05)
  }
  box(ink,-.82,.94,0,.14,1.88,.18)
  box(ink,-.82,1.41,0,.15,.2,1.38)
  box(gold,-.738,1.41,0,.025,.048,1.39)
  box(gold,-.738,.94,0,.025,1.88,.048)
  ring(gold,-.734,1.41,0,.218,.025,'x')
  ball(red,-.712,1.41,0,.11)
  for(const s of sides){
    rod(brass,[-.65,-.147,s*.632],[1.365,-.147,s*.28],.022)
    for(let i=0;i<6;i++)ball(gold,-.603+i*.349,-.147,s*(.634-i*.06),.039)
    rod(gold,[-.824,1.406,s*.61],[-.824,1.406,s*.82],.102,0)
  }
  for(let i=0;i<11;i++)box(0x731329,-1.21+i*.218,.001,0,.017,.004,.52)
  return [[-.105,0,1.17,0,.94]]
}
function maxim(y){
  const {rod,ball,ring,box,curve}=y
  y.hull(0x644022,gold,{depth:1,beam:.78})
  for(const s of sides){
    for(let i=0;i<3;i++){
      const x=-1.27+i*.81
      rod(brass,[x,-.21,s*.44],[x,.25,s*1.03],.071)
      propeller(y,x,.25,s*1.03,.54)
    }
    for(let i=0;i<5;i++){
      const x=-1.26+i*.374
      curve(gold,[[x,-.68,s*.33],[x,-.34,s*.76],[x,.03,s*.731]],.045)
    }
    rod(gold,[-1.21,.08,s*.4],[-1.21,1.47,s*.4],.092)
    ring(gold,-1.21,1.49,s*.4,.116,.032,'y')
    ball(0xefb620,1.43,.31,s*.55,.157,.316,.145)
    ring(gold,1.45,-.025,s*.573,.133,.039,'x')
  }
  ball(gold,1.445,.267,0,.422,.637,.59)
  ball(0xfac23a,1.832,.22,0,.119,.23,.093)
  for(const s of sides){
    ball(ink,1.808,.395,s*.211,.047,.05,.136)
    box(brass,1.827,.493,s*.225,.078,.073,.378,0,-s*.2)
  }
  ball(ink,1.803,.013,0,.064,.086,.278)
  for(let i=-3;i<=3;i++)box(cream,1.872,.017,i*.062,.031,.083,.05)
  for(let i=-2;i<=2;i++)rod(gold,[1.459,.74,i*.171],[1.459,1.32-.09*Math.abs(i),i*.25],.087,.025)
  for(let i=0;i<4;i++)ring(gold,-.837,.12+i*.123,0,.354,.058,'y')
  ring(gold,-.72,1.22,0,.604,.051,'x')
  return [[.168,.147,.95]]
}
function mini(y){
  y.hull(cream,oak,{length:1.28,depth:.447,beam:.64,rail:false})
  y.ball(cream,1.26,.27,0,.387,.374,.363)
  y.ball(cream,1.52,.184,0,.235,.17,.242)
  for(const s of sides){
    y.ball(ink,1.516,.37,s*.191,.051)
    y.ring(brass,1.16,.362,s*.334,.18,.073)
    y.ball(oak,1.16,.362,s*.334,.102)
    y.box(red,-.36,.269,s*.557,1.21,.085,.081)
    for(let i=0;i<4;i++)y.rod(oak,[-.94+i*.384,0,s*.55],[-.94+i*.384,.26,s*.55],.024)
    y.ring(red,-.62,-.062,s*.614,.157,.036)
  }
  y.box(oak,-1.13,.14,0,.21,.286,.632)
  y.rod(iron,[-1.18,.15,0],[-1.41,-.36,0],.066)
  propeller(y,-1.42,-.35,0,.2)
  return [[.54,-.068,.871],[-.632,.096,.86],[-.032,.3,.566],[-.04,-.29,.76]]
}
function noah(y){
  y.hull(0x663827,0xb96e3e,{length:2,beam:.86,depth:1.08,rail:false})
  for(let i=0;i<3;i++){
    y.cabin(-.21,i*.35,2.38-i*.46,.26,1.17-i*.21,oak,0x56352e)
  }
  for(const s of sides){
    for(let i=0;i<9;i++){
      const x=-1.47+i*.346,z=s*(.87-.17*x*x)
      y.box(oak,x,-.29,z,.054,.609,.056)
    }
    for(const t of sides){
      const x=t*1.24,z=s*.68
      y.ring(iron,x,0,z,.175,.057)
      for(let j=0;j<7;j++){
        const a=x+t*.068*j,b=.11+j*.148,d=z+s*j*.094
        y.ring(j%2?iron:ink,a,b,d,.114,.034,j%2?'x':'z',.72)
      }
    }
    y.curve(oak,[[s*1.39,-.74,0],[s*1.91,.052,0],[s*1.793,.61,0],[s*1.56,.54,0]],.115)
  }
  return []
}
function castello(y){
  y.hull(0x70697b,cream,{depth:.8})
  y.cabin(-.878,0,1.21,.57,.938,0xa29589,iron)
  y.mast(-.64,2.16,1.52,cream,ink)
  for(const s of sides){
    y.box(ink,-.064,-.374,s*.598,2.62,.492,.283)
    for(let i=0;i<6;i++){
      const x=-1.16+i*.43
      y.ball(iron,x,-.365,s*.738,.2,.2,.052)
      y.ring(brass,x,-.365,s*.78,.14,.02)
      y.ball(gold,x,-.365,s*.79,.04)
    }
    for(let i=0;i<15;i++)for(const b of [-.63,-.134])y.box(iron,-1.29+i*.174,b,s*.62,.14,.056,.326)
  }
  for(const [x,z,b,r] of [[-1.34,.381,.96,.216],[-1.34,-.381,.96,.216],[1.462,0,.52,.36]]){
    y.rod(0x958882,[x,-.17,z],[x,b,z],r*.88,r,16)
    y.ring(cream,x,b,z,r,.043,'y')
    for(let i=0;i<8;i++)y.box(cream,x+r*cos(i*PI/4),b+.069,z+r*sin(i*PI/4),.095,.13,.095)
    for(const t of sides)y.rod(ink,[x,b-.2,z+t*.124],[x+r+.29,b-.2,z+t*.124],.089,.054)
  }
  return [[.768,.16,.609],[.092,.341,.566],[-.137,-.29,.57],[.582,-.283,.566],[.39,.38,.285]]
}
function baratie(y){
  // East Blue restaurant, before the floating annexes. The two yards
  // carry gathered yellow and cream canvas, leaving the dining room visible.
  const mint=0x70b997,rail=0x553751,roof=0xad462d
  y.hull(roof,oak,{length:1.92,beam:.79,depth:.63,rail:false})
  for(let i=0;i<2;i++){
    const w=1.05-i*.123,b=i*.489
    y.rod(mint,[-.445,b,0],[-.445,b+.43,0],w,w,32)
    y.rod(cream,[-.445,b+.43,0],[-.445,b+.49,0],w+.085,w+.081,32)
    const at=(a,h,r=w+.073)=>[-.445+r*cos(a),b+h,r*sin(a)]
    for(let j=0;j<20;j++){
      const a=PI*j/10,end=a+PI/10
      y.rod(rail,at(a,0),at(a,.16),.013)
      y.rod(rail,at(a,.16),at(end,.16),.013)
      for(const h of [.015,.146])y.rod(rail,at(a,h),at(end,.161-h),.008)
      if(j%2)continue
      const x=-.445+w*cos(a),z=w*sin(a)
      y.ball(gold,x,.231+b,z,.12,.17,.12)
      y.ball(0x356789,...at(a,.229,w+.047),.095,.148,.095)
      y.rod(cream,at(a,.086,w+.122),at(a,.376,w+.122),.009)
    }
  }
  y.box(mint,-.445,1.173,0,1.37,.404,1.08)
  y.box(mint,-.445,1.482,0,1.008,.245,1.08)
  y.box(roof,-.445,1.61,0,1.06,.062,1.173)
  y.box(iron,-.445,1.699,0,.24,.153,.213)
  for(const s of sides){
    y.box(roof,-.445+s*.601,1.453,0,.457,.065,1.179,-s*1.024)
    y.box(red,-.445,1.181,s*.543,.195,.386,.034)
    for(const k of sides)y.ball(0x38608e,-.445+k*.392,1.181,s*.54,.074,.131,.035)
    const x=-.283+s*1.286
    y.rod(teal,[x,0,0],[x,2.4,0],.049,.021)
    y.box(red,x+.138,2.314,0,.276,.153,.022)
    y.box(cream,x+.133,2.314,0,.112,.145,.024)
    for(const h of [1.451,2.061]){
      y.rod(oak,[x,h,-.971],[x,h,.971],.023)
      y.rod(oak,[x,h,0],[x,h+.075,0],.122,.145)
      for(let j=0;j<15;j++){
        const point=(u,v)=>{
          const a=(j+u)/15
          const drop=.223*Math.sqrt(Math.max(0,sin(PI*(a*3%1))))
          return [x+.088*sin(PI*v),h-drop*v,1.884*(a-.5)]
        }
        y.surface(j%2?cream:yellow,4,4,point)
      }
    }
    for(const k of sides){
      y.rod(ink,[x,1.997,0],[x,0,k*.46],.009)
      y.rod(ink,[x,1.419,0],[x,0,k*.202],.009)
    }
  }
  y.ball(cream,1.759,-.03,0,.589,.582,.555)
  y.ring(gold,2.257,-.066,0,.282,.076,'x',1.18)
  y.ball(ink,2.29,-.066,0,.067,.265,.316)
  for(const s of sides){
    y.ball(ink,1.967,.207,s*.456,.084)
    y.ball(cream,1.997,.236,s*.521,.022)
    y.ball(oak,-1.842,.158,s*.21,.336,.102,.226,-.847)
  }
  // The restaurant's marquee wraps the forward edge of the upper balcony.
  const letters=['111101110101111','010101111101101','110101110101101','010101111101101','111010010010010','111010010010111','111100110100111']
  for(let i=0;i<letters.length;i++){
    const a=(i-3)*.233+.894
    const x=-.445+1.069*cos(a),z=1.069*sin(a)
    y.ball(0x7d3120,x,.522,z,.156,.163,.147)
    for(let j=0;j<15;j++)if(letters[i][j]==='1'){
      const u=a+(1-j%3)*.038
      y.ball(cream,-.445+1.219*cos(u),.52+(2-Math.floor(j/3))*.04,1.219*sin(u),.026)
    }
  }
  return [[1.118,.342,.619],[.682,.537,.586],[.77,-.44,.561],[-.445,.781,.509,.98]]
}
function thriller(y){
  const wall=0x48354b
  y.rod(wall,[0,-.64,0],[0,-.03,0],1.27,1.73,48)
  y.rod(0x55624e,[0,-.033,0],[0,0,0],1.734,1.735,48)
  for(let i=0;i<44;i++){
    const a=i*PI/22,x=1.72*cos(a),z=1.72*sin(a)
    y.rod(i%2?wall:0x68465a,[x,-.33,z],[x,.16,z],.113)
    if(i%3===0)y.rod(ink,[x,.14,z],[x,.37,z],.085,0)
  }
  y.mast(-.86,2.85,2.38,0xcac0b9,purple,{low:1.56,torn:true})
  for(const [x,z,h,r] of [[-.58,0,1.71,.412],[-.14,.493,.897,.226],[-.16,-.53,1.17,.239],[-1.17,.61,.737,.21],[-1.028,-.74,.866,.24]]){
    y.rod(0x87748c,[x,0,z],[x,h,z],r,r*.83,12)
    y.rod(purple,[x,h,z],[x,h+.754,z],r*1.31,0)
    y.ball(gold,x,h+.745,z,.04)
    for(let i=0;i<8;i++)y.ball(0xffbf55,x+r*.91*cos(i*PI/4),h*.674,z+r*.91*sin(i*PI/4),.042,.103,.042)
  }
  y.ball(red,1.62,-.11,0,.34,.421,.699)
  y.ball(ink,1.848,-.116,0,.169,.292,.541)
  for(let i=-3;i<=3;i++)for(const s of sides)y.rod(cream,[1.956,-.116+s*.225,i*.128],[1.98,-.116+s*.074,i*.128],.06,0)
  return [[.72,.249,.959],[.327,.946,.617],[.74,-.494,.647],[.098,-.974,.594],[1.13,.685,.416]]
}
// Original cutaway-free concept. No exterior for the ancient weapon is asserted.
function pluton(y){
  y.hull(0x254652,brass,{length:1.94,beam:.835,depth:.93,guns:8,rail:false,keel:ink,wood:iron})
  y.cabin(-.936,0,1.19,.449,1.057,teal,ink)
  for(let i=0;i<4;i++){
    const b=.539+i*.187
    y.rod(i%2?brass:ink,[-.907,b,0],[-.907,b+.188,0],.489-.066*i,.442-.066*i,8)
  }
  y.ball(sky,-.907,1.26,0,.17)
  y.ring(gold,-.907,1.336,0,.322,.032,'x')
  y.ball(teal,.146,.119,0,.643,.554,.611)
  y.rod(iron,[.155,.326,0],[2.12,.326,0],.363,.247,16)
  for(let i=0;i<7;i++)y.ring(i%2?gold:ink,.566+i*.255,.326,0,.34-i*.014,.041,'x')
  y.ball(ink,2.121,.326,0,.039,.232,.232)
  y.ring(sky,2.155,.326,0,.148,.024,'x')
  for(const s of sides)for(let i=0;i<6;i++){
    const x=-1.38+i*.455
    y.rod(teal,[x,-.1,s*.641],[x-.34,.29,s*1.004],.183,.016,5)
    y.ball(sky,x,.023,s*.817,.058)
  }
  return []
}
export const specialShips={...sabaodyShips,
  'polar-tang':polarTang,'coffin-boat':coffin,maxim,'mini-merry-ii':mini,noah,
  'nostra-castello':castello,baratie,'thriller-bark':thriller,pluton
}
