import {ink,gold,cream,oak,red,brass,sky,iron,sides} from './yard.js'
const {PI,sin,cos}=Math

const pink=0xf879ac,violet=0x853570,bone=0xf4db9d,teal=0x217577
// Hull, trim, canvas, rigging accent, batteries per side.
const plans={
  'moby-dick':[0x405e91,cream,cream,0x765084,7],
  'red-force':[0x902433,gold,cream,red,6],
  'queen-mama-chanter':[pink,cream,0xffe6aa,0xe04473,5],
  'big-top':[0xb4243d,gold,cream,red,4],
  'bezan-black':[ink,red,0xebe0c7,ink,4],
  'dreadnaught-sabre':[iron,gold,0xccb894,ink,8],
  'perfume-yuda':[red,gold,0xffedd5,0xc62051,3],
  'jewelry-margherita':[0xb66633,pink,0xffebbd,0x38afa9,0],
  'flying-dutchman':[0x23534f,0x829065,0x889c93,ink,5],
  mammoth:[0x504048,brass,ink,red,7],
  'great-eirik':[oak,gold,cream,red,0],
  'victoria-punk':[0xd75a24,ink,0x42343e,gold,5],
  'st-briss':[0x945032,bone,cream,teal,0],
  'oro-jackson':[0xa82023,gold,cream,red,6],
  'numancia-flamingo':[0x9d1533,pink,cream,0xe52e6f,4],
  'saber-of-xebec':[ink,brass,ink,0xb7212e,6]
}

export function sailingShip(y,key){
  const {hull,cabin,ball,rod,curve,ring,box,port,mast,skull}=y
  const [color,trim,cloth,accent,guns]=plans[key]
  const long=key==='great-eirik',wreck=key==='flying-dutchman'||key==='dreadnaught-sabre'
  const candy=key==='queen-mama-chanter',circus=key==='big-top',briss=key==='st-briss'
  const giant=key==='moby-dick'||key==='mammoth'
  const dark=key==='saber-of-xebec'
  hull(color,trim,{guns,depth:long?.39:giant?.87:.68,keel:dark?iron:oak})
  if(!long)cabin(-1.16,0,.72,.44,.77,color,accent)
  const h=long?1.95:candy?2.36:giant?2.52:wreck?2.01:2.22
  const striped=long||circus||candy||key==='jewelry-margherita'
  const mark=briss||long?'sun':key==='numancia-flamingo'||key==='moby-dick'||dark?'':'skull'
  mast(-.28,h,long?2.05:1.75,cloth,accent,{mark,stripes:striped?7:0,torn:wreck,low:long?.94:.92})
  if(!long){
    mast(-1.19,h-.38,1.14,cloth,accent,{low:1.05,mark:'',torn:wreck,stripes:striped?5:0})
    rod(ink,[-1.19,h-.09,0],[-.28,h+.24,0],.011)
  }
  if(giant||briss||dark||key==='oro-jackson'){
    mast(.89,h-.51,1.12,cloth,accent,{low:1.04,mark:'',stripes:dark?3:0})
    rod(ink,[-.28,h+.25,0],[.89,h-.24,0],.012)
  }
  if(wreck){
    for(const s of sides){
      const points=[[-1.49,.545,s*.394],[-1.057,.128,s*.587],[-.34,.12,s*.589]]
      curve(ink,points,.023)
      for(let i=0;i<4;i++)box(0x5e4937,-.85+i*.236,-.23,s*.559,.069,.323,.039,.41)
    }
  }
  if(!long&&!candy){
    for(const s of sides){
      if(!guns&&!briss)for(let i=0;i<3;i++)port(-1.14+i*.2,-.18,.54*s,.052)
      rod(oak,[-1.49,.54,s*.32],[-1.49,.71,s*.32],.024)
      ball(gold,-1.49,.75,s*.32,.055)
    }
  }
  // Distinct device on the main canvas. Its forward bulge peaks at x=.02.
  const center=(h+.92)/2+.05
  if(key==='oro-jackson'){
    for(const s of sides)curve(ink,[[.146,center-.034,0],[.16,center-.19,s*.216],[.117,center-.103,s*.398],[.09,center+.04,s*.435]],.043)
  }
  if(key==='bezan-black'){
    for(const s of sides)rod(ink,[.063,center+.175,s*.134],[.049,center+.411,s*.268],.102,0)
    ball(red,.187,center-.061,0,.048)
  }
  if(circus||candy){
    ball(red,.17,center-.04,0,.082)
    for(const s of sides)for(let i=0;i<3;i++)ball(candy?pink:0x256ed0,.092,center+.051*i,s*.254,.069)
    if(candy)box(gold,.071,center+.287,0,.05,.106,.375)
  }
  if(key==='perfume-yuda'){
    for(let i=0;i<9;i++){
      const a=i*PI*2/9
      curve(red,[[.065,center+.226*cos(a),.226*sin(a)],[.065,center+.36*cos(a+.136),.36*sin(a+.136)],[.07,center+.463*cos(a),.463*sin(a)]],.029)
      ball(red,.07,center+.463*cos(a),.463*sin(a),.053)
    }
  }
  if(key==='mammoth'||key==='victoria-punk'){
    for(const s of sides)curve(cream,[[.117,center+.076,s*.175],[.094,center+.086,s*.362],[.086,center+.376,s*.5]],.042)
  }
  if(key==='jewelry-margherita'){
    ring(pink,.071,center,0,.375,.047,'x')
    for(let i=0;i<12;i++)ball(i%2?red:cream,.102,center+.372*cos(i*PI/6),.372*sin(i*PI/6),.038)
  }
  function eyes(x,b,z,r=.067){
    for(const s of sides){
      ball(cream,x,b,s*z,r,r*1.12,r)
      ball(ink,x+r*.55,b,s*(z+.018),r*.64,r*.8,r*.62)
      ball(cream,x+r,b+r*.38,s*(z+.027),r*.2)
    }
  }
  function snout(c,x,b,w){
    ball(c,x,b,0,w,.34,.36)
    eyes(x+w*.68,b+.08,.225)
  }
  function horns(x,b,c){
    for(const s of sides){
      curve(c,[[x,b,s*.2],[x-.12,b+.18,s*.39],[x-.28,b+.35,s*.47]],.07)
      rod(c,[x-.28,b+.35,s*.47],[x-.53,b+.47,s*.49],.073,0)
    }
  }
  function dragon(x,b,c){
    snout(c,x,b,.34)
    ball(c,x+.29,b-.05,0,.28,.155,.245)
    ball(ink,x+.28,b-.155,0,.26,.055,.22)
    ball(trim,x+.24,b-.22,0,.27,.055,.22)
    horns(x,b+.09,gold)
    for(const s of sides){
      ball(ink,x+.49,b+.025,s*.11,.044,.024,.036)
      for(let i=0;i<4;i++)rod(cream,[x+.1+i*.105,b-.09,s*.198],[x+.13+i*.105,b-.21,s*.19],.04,0)
      curve(gold,[[x+.48,b-.02,s*.16],[x+.26,b-.01,s*.38],[x-.19,b+.18,s*.46],[x-.34,b+.33,s*.4]],.023)
    }
    for(let i=0;i<4;i++)rod(gold,[x-i*.12,b+.21,0],[x-.17-i*.12,b+.46-i*.053,0],.09,0)
  }
  function sweet(x,b,z,r){
    rod(0xcb763d,[x,b,z],[x,b+r*1.9,z],.018,r*.79)
    for(let i=0;i<3;i++)ball([pink,cream,0x8be4c1][i],x,b+(1.95+i*.65)*r,z,r*(1-i*.15))
    ball(red,x,b+3.98*r,z,r*.34)
  }
  switch(key){
    case 'moby-dick':
      for(const s of sides){
        for(let i=0;i<8;i++){
          const x=-1.24+i*.264
          ball(cream,x,-.533,s*(.415-.077*x*x),.144,.146,.08)
        }
      }
      ball(0x7394bc,1.39,-.15,0,.86,.63,.625)
      ball(cream,1.44,-.315,0,.84,.49,.617)
      for(const s of sides){
        ball(ink,1.73,.038,.53*s,.07)
        ball(cream,1.76,.062,.56*s,.02)
        curve(ink,[[1.58,-.06,s*.56],[2,-.14,s*.456],[2.277,-.23,0]],.02)
        for(let i=0;i<5;i++){
          const a=.27+i*.21
          curve(0xc59365,[[1.44+.84*Math.cos(a),-.25,.617*s*Math.sin(a)],[1.44+.78*Math.cos(a),-.51,.57*s*Math.sin(a)],[1.44+.49*Math.cos(a),-.715,.36*s*Math.sin(a)]],.012)
        }
        ball(0x6688ac,.91,-.44,.58*s,.44,.12,.15,.4)
      }
      skull(.03,1.77,0,1.54,ink)
      curve(0x94609c,[[.15,1.86,-.37],[.15,1.69,-.21],[.15,1.68,.21],[.15,1.86,.37]],.048)
      break
    case 'red-force':
      dragon(1.63,.18,red)
      for(const s of sides)for(let i=0;i<6;i++){
        const x=-1.05+i*.385
        ball(red,x,.04,s*.587,.15,.15,.03)
        ring(gold,x,.04,s*.608,.139,.014)
        ball(gold,x,.04,s*.625,.041)
      }
      for(let i=-1;i<=1;i++)rod(red,[.15,1.88,i*.062-.15],[.15,1.46,i*.062+.045],.017)
      break
    case 'queen-mama-chanter':
      snout(0xffc7aa,1.61,.12,.42)
      ball(red,2.01,.14,0,.106)
      curve(red,[[1.96,.07,-.19],[2.01,-.035,0],[1.96,.07,.19]],.027)
      ball(violet,1.61,.415,0,.42,.18,.55)
      rod(gold,[1.61,.46,0],[1.61,.69,0],.18,.24)
      for(let i=0;i<8;i++){
        const z=.2*Math.sin(i*Math.PI/4),x=1.61+.2*Math.cos(i*Math.PI/4)
        rod(gold,[x,.66,z],[x,.84,z],.076,0)
        ball(red,x,.83,z,.035)
      }
      for(const s of sides){
        for(let i=0;i<14;i++)ball(cream,-1.3+i*.178,.085,s*.557,.105,.087,.09)
        sweet(-1.4,.51,s*.35,.14)
        sweet(1.26,.04,s*.29,.118)
      }
      for(const [x,b] of [[-.28,h],[-1.19,h-.38]])sweet(x,b,0,.145)
      break
    case 'big-top':
      snout(cream,1.56,.11,.33)
      ball(red,1.91,.145,0,.15)
      for(const s of sides)for(let i=0;i<4;i++)ball(0x298ed2,1.43,.04+i*.089,s*.32,.119)
      rod(red,[1.56,.39,0],[1.56,.85,0],.255,0)
      ball(gold,1.56,.85,0,.076)
      for(let i=0;i<12;i++){
        const a=i*PI/6
        rod(i%2?red:cream,[-1.16+.355*cos(a),.53,.357*sin(a)],[-1.16,.986,0],.109,.016)
      }
      ball(gold,-1.16,.986,0,.063)
      for(const s of sides)for(let i=0;i<9;i++)ball(i%2?red:cream,-1.21+i*.24,.115,s*.543,.134,.113,.064)
      break
    case 'bezan-black':
      snout(ink,1.57,.14,.36)
      for(const s of sides){
        rod(ink,[1.54,.35,s*.21],[1.5,.71,s*.29],.17,0)
        ball(cream,1.866,.07,s*.096,.092)
        for(let i=0;i<3;i++){
          rod(cream,[1.84,.077,s*.15],[1.75,.012+i*.058,s*.49],.01,.005)
          rod(bone,[1.24-i*.158,.08,s*.4],[1.41-i*.16,-.285,s*.55],.066,0)
        }
      }
      ball(pink,1.963,.127,0,.051)
      curve(ink,[[-1.48,0,0],[-1.99,.1,0],[-2.06,.68,0],[-1.84,.56,0]],.069)
      break
    case 'dreadnaught-sabre':
      ball(iron,1.53,.014,0,.35,.365,.4)
      skull(1.87,.03,0,1.44,gold)
      for(const s of sides){
        for(let i=0;i<6;i++)rod(iron,[1.16-i*.21,.1,s*.512],[1.24-i*.21,.25,s*.66],.062,0)
        rod(gold,[1.52,.23,s*.28],[1.27,.68,s*.49],.12,0)
        for(let i=0;i<3;i++)box(oak,-.6+i*.21,-.19,.607*s,.105,.43,.04,-.47)
      }
      break
    case 'perfume-yuda':
      for(const s of sides){
        const body=[[.99,-.27,s*.49],[1.37,-.43,s*.76],[1.78,-.19,s*.76],[1.95,.38,s*.68],[2.23,.54,s*.6]]
        curve(0x71bc86,body,.143)
        for(let i=0;i<4;i++)ring(gold,1.94,.09+.075*i,s*.69,.144,.019,'y')
        ball(0x71bc86,2.24,.54,s*.6,.29,.16,.18)
        ball(cream,2.29,.456,s*.6,.256,.1,.16)
        for(const t of sides){
          ball(ink,2.34,.59,s*.6+t*.14,.041)
          rod(red,[2.08,.54,s*.6+t*.09],[1.89,.8,s*.6+t*.26],.1,0)
        }
        curve(gold,[[1.16,.09,s*.42],[1.53,.02,s*.6],[1.89,.31,s*.68]],.019)
      }
      skull(1.65,.12,0,.98)
      break
    case 'jewelry-margherita':
      ball(0xf0af5c,1.51,.02,0,.49,.32,.41)
      ring(pink,1.86,.025,0,.224,.103,'x')
      for(const s of sides)for(let i=0;i<9;i++){
        const x=-1.18+i*.254
        ball(0xf6b45e,x,-.13,s*.55,.156,.23,.087)
        ball(i%2?cream:pink,x,.055,s*.552,.154,.139,.096)
        ball(red,x,.18,s*.54,.043)
      }
      break
    case 'flying-dutchman':
      skull(1.58,.11,0,1.28,bone)
      for(const s of sides){
        for(let i=0;i<7;i++){
          const x=-1.3+i*.39
          curve(0x406549,[[x,.14,s*.55],[x+.1,-.2,s*.64],[x-.05,-.36-i%3*.12,s*.6]],.026)
        }
        curve(iron,[[1.31,-.04,.39*s],[1.54,-.54,.51*s],[1.91,-.29,.43*s]],.042)
      }
      rod(oak,[1.27,-.12,0],[2.19,.63,0],.067,.026)
      break
    case 'mammoth':
      snout(0x735042,1.55,.085,.425)
      curve(0x886553,[[1.88,.12,0],[2,-.39,0],[2.2,-.57,0],[2.32,-.34,0]],.122)
      for(const s of sides){
        ball(0x684338,1.41,.09,s*.356,.23,.33,.13)
        curve(bone,[[1.74,-.08,s*.22],[2,-.28,s*.38],[2.32,-.19,s*.425]],.078)
        rod(bone,[2.32,-.19,s*.425],[2.52,.12,s*.39],.08,0)
      }
      for(let i=0;i<7;i++)rod(0x503635,[1.55,.34,(i-3)*.07],[1.82,.26,(i-3)*.07],.081,0)
      break
    case 'great-eirik':
      for(const s of sides){
        curve(oak,[[1.22*s,-.22,0],[1.69*s,.09,0],[1.8*s,.52,0],[1.99*s,.63,0]],.102)
        for(let i=0;i<10;i++){
          const x=-1.29+i*.265,z=s*(.64-.15*x*x)
          ball(i%2?red:teal,x,.022,z,.134,.134,.038)
          ring(gold,x,.022,z+.027*s,.127,.015)
          ball(brass,x,.022,z+.048*s,.055)
          rod(oak,[x+.06,.05,z],[x-.26,-.32,z+s*.73],.021,.034)
          ball(0xad6132,x-.26,-.32,z+s*.73,.076,.057,.168)
        }
      }
      dragon(1.9,.61,teal)
      break
    case 'victoria-punk':
      snout(gold,1.58,.14,.33)
      box(gold,1.963,.123,0,.56,.235,.462,-.17)
      box(ink,1.96,-.061,0,.51,.097,.402)
      box(bone,1.93,-.169,0,.57,.082,.423)
      for(const s of sides){
        ball(ink,1.71,.23,s*.278,.128,.09,.062,.32)
        for(let i=0;i<6;i++){
          rod(bone,[1.76+i*.085,.054-i*.012,s*.213],[1.79+i*.085,-.106,s*.213],.044,0)
          const x=-1.04+i*.36
          curve(bone,[[x,.08,s*.54],[x+.14,-.27,s*.667],[x+.15,-.57,s*.37],[x+.06,-.66,s*.06]],.051)
        }
      }
      horns(1.52,.27,bone)
      break
    case 'st-briss':
      rod(oak,[1.1,-.09,0],[2.23,.42,0],.079,.024)
      for(const s of sides)for(let i=0;i<7;i++)port(-1.1+i*.324,-.192,s*(.58-.116*(-1.1+i*.324)**2))
      ring(gold,1.57,0,0,.17,.041,'x')
      break
    case 'oro-jackson':
      for(const s of sides){
        curve(gold,[[1.08,-.28,s*.41],[1.68,-.08,s*.25],[1.91,.44,s*.23],[1.64,.52,s*.26],[1.62,.35,s*.24]],.084)
        curve(gold,[[1.56,.01,s*.3],[1.32,.19,s*.42],[1.29,.4,s*.37]],.049)
      }
      for(const s of sides){
        curve(gold,[[-1.59,.41,s*.36],[-1.24,.75,s*.39],[-.93,.56,s*.39]],.036)
        for(let i=0;i<8;i++)ball(gold,-1.28+i*.286,.14,s*.53,.034)
      }
      ball(cream,-.789,.61,0,.324,.469,.32)
      for(let i=0;i<7;i++)ball(0xdd7370,-.789+.28*Math.cos(i),.54+.15*Math.sin(i*3),.28*Math.sin(i),.079)
      break
    case 'numancia-flamingo':
      curve(pink,[[1.27,-.19,0],[1.72,.1,0],[1.6,.69,0],[1.79,1.04,0]],.12)
      ball(pink,1.83,1.05,0,.25,.212,.233)
      ball(cream,2.046,1.028,0,.21,.115,.15,-.23)
      ball(ink,2.18,.932,0,.113,.084,.119,-.81)
      for(const s of sides){
        ball(ink,1.953,1.126,s*.15,.116,.063,.055,.34)
        for(let i=0;i<7;i++)ball(i%2?pink:0xff9ec7,1.19-i*.182,-.056,s*.55,.31,.093,.076,-.5)
      }
      ring(red,.033,1.62,0,.33,.034,'x')
      curve(ink,[[.052,1.61,-.215],[.052,1.467,0],[.052,1.61,.215]],.021)
      for(const s of sides)ball(ink,.042,1.743,s*.113,.032,.066,.027)
      rod(red,[.09,1.878,-.214],[.09,1.36,.214],.029)
      break
    case 'saber-of-xebec':
      for(const s of sides){
        for(const b of [-.47,-.21]){
          rod(oak,[-1.68,b,s*.65],[1.69,b,s*.65],.137)
          for(const x of [-1.4,-.78,.74,1.4])ring(iron,x,b,s*.65,.142,.023,'x')
          for(const r of [.045,.092])ring(brass,1.692,b,s*.65,r,.007,'x')
        }
      }
      for(let i=-1;i<=1;i++){
        skull(.052,1.61-.08*Math.abs(i),i*.339,.88)
        skull(1.64,.065,i*.28,.756)
      }
      break
  }
  if(briss){
    // Anonymous expedition sailors, since the atlas has no named Briss crew.
    for(const [x,z] of [[.52,.23],[-.65,.31],[.091,-.31]]){
      for(const s of sides){
        rod(ink,[x,.025,z+s*.063],[x,.183,z+s*.04],.036)
        rod(teal,[x,.307,z+s*.084],[x+.05,.19,z+s*.122],.041)
        ball(0xc87c50,x+.051,.186,z+s*.12,.036)
      }
      rod(teal,[x,.159,z],[x,.322,z],.085,.106)
      ring(gold,x,.205,z,.086,.011,'y')
      ball(0xe4a372,x,.399,z,.087)
      for(const s of sides)ball(ink,x+.078,.403,z+.032*s,.011)
      ball(cream,x,.472,z,.118,.049,.119)
      ring(teal,x,.462,z,.097,.015,'y')
    }
  }
  const lead=giant||candy?.84:.68
  if(circus||key==='red-force'||key==='perfume-yuda')return [[.618,.26,lead],[.065,.353,.579],[-.65,.32,.577],[.854,-.218,.628]]
  if(giant||key==='oro-jackson')return [[.48,.3,lead],[-.019,.31,.565],[-.65,.3,.565],[-1.22,.221,.58,.53]]
  return long?[[.76,.18,.94],[-.97,.18,.96],[.41,-.31,.64],[-.81,-.31,.62]]:
    [[.55,.29,lead],[.015,.35,.59],[-.64,.302,.565],[1.06,-.154,.57,.001,1.05],[-1.276,.229,.477,.53]]
}
