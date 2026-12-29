import {ink,gold,cream,oak,red,brass,iron,sides} from './yard.js'

const navy=0x164787,straw=0xe6b65d,rose=0xef81ae
const {PI,sin,cos}=Math

function bowBattery(y,count,height){
  y.box(iron,1.49,height,0,.4,.32,count*.18+.1)
  for(let i=0;i<count;i++){
    const z=(i-(count-1)/2)*.18
    y.rod(iron,[1.58,height,z],[2.03,height,z],.086,.072)
    y.ring(brass,2.025,height,z,.076,.013,'x')
    y.ball(ink,2.034,height,z,.009,.057,.057)
  }
}

function warship(y,marine){
  const c=marine?navy:0x962631,cloth=marine?cream:0xc43e31
  y.hull(marine?cream:oak,c,{guns:marine?8:6,depth:.8,beam:.68,keel:marine?navy:ink})
  y.cabin(-1.16,0,.745,.48,.78,marine?cream:oak,c)
  y.cabin(-1.16,.574,.54,.265,.595,marine?cream:oak,c)
  y.mast(-1.22,2.05,1.15,cloth,c,{mark:'',low:1.16})
  y.mast(-.24,2.55,1.93,cloth,c,{mark:marine?'':'skull',low:1.02})
  y.mast(.89,1.94,1.21,cloth,c,{mark:marine?'':'skull',low:1.03})
  y.rod(ink,[-1.22,2.33,0],[-.24,2.85,0],.011)
  y.rod(ink,[-.24,2.85,0],[.89,2.19,0],.011)
  for(const s of sides){
    for(let i=0;i<3;i++){
      const x=-.93+i*.82
      y.box(c,x,.098,s*.574,.426,.201,.226)
      for(let j=-1;j<=1;j++){
        y.rod(iron,[x+.122*j,.124,s*.634],[x+.122*j,.124,s*.841],.052,.044)
        y.ring(gold,x+.122*j,.124,s*.836,.046,.008)
      }
    }
    if(marine){
      for(const [x,b,k] of [[.08,1.8,1],[1.21,1.48,.65]]){
        y.curve(navy,[[x,b,0],[x,b+.144*k,s*.26*k],[x,b+.141*k,s*.47*k],[x,b+.32*k,s*.61*k]],.048*k)
        y.rod(navy,[x,b+.02,s*.041*k],[x,b-.22*k,s*.113*k],.037*k)
      }
    }else{
      y.rod(cream,[.174,1.526,s*.32],[.174,2.115,-s*.32],.024)
      y.rod(gold,[1.22,.114,s*.326],[1.51,.64,s*.289],.074,0)
    }
  }
  bowBattery(y,marine?3:2,.149)
  if(marine){
    y.ring(gold,1.674,.426,0,.135,.022,'x')
    y.rod(navy,[1.674,.28,0],[1.674,.57,0],.026)
    y.rod(navy,[1.674,.42,-.104],[1.674,.42,.104],.026)
  }
  return marine?[[.413,.233,.76],[-.512,.236,.71]]:[[.413,.233,.76]]
}

function grudgeDolph(y){
  y.hull(oak,0x522036,{guns:5})
  y.cabin(-1.16,0,.76,.44,.74,oak,ink)
  y.mast(-.36,2.46,1.79,0xd1bb93,0x66294b,{torn:true})
  y.mast(-1.22,1.86,1.14,ink,brass,{mark:'',low:1.02})
  bowBattery(y,5,-.136)
  // Straw effigy bound with cord, nailed through the chest.
  y.ball(straw,1.54,.29,0,.2,.377,.215)
  y.ball(straw,1.54,.754,0,.229,.244,.248)
  for(const s of sides){
    y.rod(straw,[1.54,.43,0],[1.54,.58,s*.53],.105,.076)
    for(let i=0;i<3;i++)y.ring(oak,1.54,.533,s*(.317+i*.058),.099,.015)
    for(const t of sides)y.rod(ink,[1.76,.777+t*.041,s*.051],[1.735,.777-t*.041,s*.137],.014)
    for(let i=0;i<5;i++)y.rod(straw,[1.54,.559,s*.485],[1.55,.47+i*.056,s*.62],.026,.007)
  }
  for(let i=0;i<4;i++)y.ring(oak,1.54,.2+i*.05,0,.211,.012,'y')
  y.rod(iron,[1.13,.575,0],[2.047,.083,0],.041,.07)
  y.rod(ink,[2.01,.102,0],[2.075,.066,0],.13)
  return [[.407,.236,.751]]
}

function stayTune(y){
  y.hull(0x9b5432,gold,{length:1.44,beam:.686,depth:.55})
  y.cabin(-.967,0,.692,.381,.824,oak,rose)
  y.mast(-.27,2.034,1.642,rose,0x8c214f)
  y.mast(-1.045,1.59,1.092,cream,rose,{mark:'',stripes:5,low:.866})
  y.curve(brass,[[1.23,-.16,0],[1.59,.08,0],[1.29,.43,0],[1.53,.614,0]],.112)
  // Flared brass bell with an open, shaded throat.
  for(const inside of [false,true]){
    y.surface(inside?0xaf5d20:gold,32,12,(u,v)=>{
      const r=.103+.418*v**2-(inside?.026:0)
      return [1.43+.64*v,.6+.206*v+r*cos(u*PI*2),r*sin(u*PI*2)]
    })
  }
  y.ring(gold,2.07,.806,0,.52,.039,'x')
  y.ball(ink,1.479,.615,0,.023,.099,.099)
  for(const s of sides){
    for(let i=0;i<11;i++){
      const x=-1.05+i*.194,z=s*(.694-.186*x*x)
      y.box(cream,x,-.157,z,.176,.24,.046)
      if(i%4!==2)y.box(ink,x+.084,-.113,z+.037*s,.073,.157,.046)
    }
    y.ball(ink,.117,1.517,s*.271,.067,.154,.07)
  }
  return [[.457,.271,.67]]
}

function hanjomaru(y){
  y.hull(0xeeb329,red,{guns:4,keel:0x783717})
  y.cabin(-1.15,0,.729,.492,.814,red,ink)
  y.mast(-.329,2.31,1.785,cream,red)
  y.mast(-1.184,1.915,1.121,cream,ink,{stripes:5,mark:'',low:1.022})
  y.ball(cream,1.57,.246,0,.311,.374,.365)
  y.ball(ink,1.836,.131,0,.074,.133,.249)
  for(let i=-2;i<=2;i++)y.rod(gold,[1.905,.203,i*.076],[1.91,.039,i*.076],.044,0)
  for(const s of sides){
    y.rod(gold,[1.55,.461,s*.162],[1.64,.916,s*.256],.111,0)
    y.ball(red,1.824,.356,s*.149,.049,.067,.09)
    y.ball(ink,1.868,.354,s*.149,.023)
    y.rod(ink,[1.866,.386,s*.05],[1.81,.507,s*.256],.038)
    y.rod(oak,[1.304,-.096,-s*.354],[1.304,.891,s*.544],.031)
    y.rod(iron,[1.304,.868,s*.528],[1.304,1.18,s*.74],.08,0)
    for(let i=0;i<7;i++){
      const b=.084+i*.046
      y.rod(cream,[1.42,b,s*.211],[1.099,b+.048*i,s*(.74+i*.052)],.08,.017)
    }
    y.rod(red,[-1.42,.552,s*.283],[-1.42,.929,s*.283],.029)
  }
  y.box(ink,-1.42,.934,0,.082,.081,.906)
  return [[.449,.214,.821]]
}

export const sabaodyShips={
  'marine-battleship':y=>warship(y,true),'liberal-hind':y=>warship(y,false),
  'grudge-dolph':grudgeDolph,'stay-tune':stayTune,hanjomaru
}
