import {around,shade,sides} from '../shapes.js'
import {joint,brass,fair,fist,form,ink,limb,shoe,skin,strip,sweep,tan} from './sculpt.js'
import {portrait} from './portrait.js'

function anchor(p){
  p.ring('blue',0,2.663,.321,.054,.018)
  p.rod('blue',[0,2.61,.327],[0,2.302,.318],.022)
  p.rod('blue',[-.118,2.552,.327],[.118,2.552,.327],.018)
  for(const s of sides){
    p.line('blue',.023,[0,2.302,.318],[s*.154,2.352,.306],[s*.211,2.448,.278])
    p.rod('blue',[s*.143,2.427,.294],[s*.236,2.481,.277],.044,.002,4)
  }
}

function ironMask(q){
  q.ball(0x5e6676,0,.017,.031,.532,.613,.542)
  q.box(ink,0,-.071,.55,.679,.094,.049)
  for(const s of sides)q.ball('white',s*.165,-.078,.58,.051,.028,.009)
  for(let i=-2;i<=2;i++)q.box(ink,i*.066,-.318,.487-.009*i*i,.027,.123,.052)
  for(const y of [.182,-.132])q.drum('silver',0,y,0,.543,.541,.041,1.103)
  around(14,(x,z)=>q.ball(ink,x*.521,.191,z*.568,.027))
}

function goggles(q){
  for(const s of sides){
    q.ring(ink,s*.177,.239,.417,.146,.039)
    q.ball('teal',s*.177,.239,.414,.139,.142,.043)
    q.ball('white',s*.146,.294,.448,.057,.014,.013)
  }
  q.rod(ink,[-.099,.238,.417],[.099,.238,.417],.023)
}

// Shorter limbs and a larger head relative to the body keep the young
// silhouettes distinct even when the gallery fits every figure to the frame.
export function childhood(p,parts,name,look){
  const who=name.split(' ').at(-1)
  const {top,bottom,trim,has}=look
  const swordsman=who==='Zoro',shipwright=who==='Franky',cook=who==='Sanji'
  const dress=has('dress'),gi=has('dojo'),luffy=who==='Luffy'
  const c=who==='Jinbe'?0x8bc4f3:who==='Nami'||who==='Robin'?fair:who==='Usopp'?0xd38c5d:swordsman?tan:skin
  const reach=shipwright?.499:cook?.274:.36
  for(const s of sides){
    const ankle=[s*reach,.164,0],hip=[s*.192,1.78,0],knee=[s*(reach-.051),.947,.064]
    limb(p,c,ankle,knee,[[0,.106],[.518,.121],[1.13,.124]])
    limb(p,bottom,hip,knee,[[0,.229],[.333,.223],[.881,.207],[.954,.196]])
    if(gi)limb(p,bottom,ankle,knee,[[.169,.179],[.92,.201],[1.238,.197]])
    shoe(p,parts,ankle[0],0,s,gi||luffy?c:trim,gi?'bare':luffy?'sandal':'shoe',.876)
    if(!gi&&!dress)limb(p,trim,hip,knee,[[.82,.219],[.89,.217]])
  }
  form(p,bottom,[[1.372,.198,.189],[1.594,.43,.294],[1.892,.419,.298]])
  p.drum(c,0,3.019,0,.162,.178,.427)
  form(p,top,[[dress?1.103:1.689,dress?.644:.478,dress?.447:.347],[1.904,.435,.323],[2.25,.408,.312],[2.677,.446,.317],[2.908,.424,.263],[3.001,.179,.159]],{folds:dress?16:9,ripple:.018})
  if(dress)p.drum(trim,0,1.153,0,.643,.666,.085,.697)
  const head=portrait(p,parts,who,c,[0,3.572,.019],1.29,'base',look)
  const q=parts(head),arms={}
  for(const s of sides){
    const a=[s*.426,2.814,0],b=[s*.621,2.241,.063]
    // Keep Robin's book tucked in, with the free hand near the cover.
    const reading=who==='Robin'&&s>0
    const end=reading?[.211,2.087,.519]:s<0&&has('book')?[-.318,2.134,.476]:[s*.618,1.706,.26]
    if(reading)b[2]=.235
    const arm=arms[s]=joint(p,parts,'Child shoulder',...a)
    sweep(arm,c,[[...a,.137],[...b,.121],[...end,.091]])
    limb(arm,top,a,b,[[-.151,.123],[.066,.188],[.548,.177],[.656,.189]])
    limb(arm,trim,a,b,[[.577,.191],[.664,.192]])
    fist(arm,parts,end,c,.814)
    if(gi){
      strip(p,trim,[[s*.122,2.99,.179],[s*.124,2.8,.312],[-s*.251,2.174,.292]],
        [[s*.229,2.953,.191],[s*.214,2.8,.284],[-s*.177,2.174,.315]])
    }
  }
  if(gi){
    p.drum(ink,0,2.043,0,.441,.449,.163,.769)
    for(const s of sides)p.rod(ink,[0,2.052,.343],[s*.142,1.692,.412],.052,.043)
  }
  if(swordsman)for(const s of sides){
    const h=arms[s].group('Practice sword',s*.619,1.706,.26),blade=parts(h)
    h.rotation.z=-s*.474
    h.rotation.x=.279
    blade.drum('cream',0,.024,0,.061,.061,.628)
    blade.drum('brown',0,.287,0,.137,.137,.054)
    blade.drum('sand',0,1.424,0,.045,.072,2.252)
    for(let i=0;i<5;i++)blade.drum(ink,0,.427+i*.427,0,.071,.071,.028)
  }
  if(luffy)anchor(p)
  if(has('book')){
    const book=arms[-1].group(who==='Robin'?'Archaeology':'Charts',-.113,2.309,.427)
    book.rotation.z=.139
    const cover=parts(book)
    cover.box('cream',0,0,0,.549,.681,.097)
    for(const z of [-.059,.059])cover.box(trim,0,0,z,.58,.711,.024)
    cover.box(brass,-.236,0,.076,.031,.715,.015)
    cover.ring(brass,.027,.076,.081,.121,.011)
    cover.star(brass,.027,.076,.082,.084)
  }
  if(cook){
    if(has('iron'))ironMask(q)
    else p.line('yellow',.034,[-.107,2.673,.318],[.086,2.68,.321],[.146,2.567,.311],[.006,2.49,.331],[.139,2.407,.31],[.096,2.279,.316],[-.117,2.28,.312])
  }
  if(who==='Usopp'){
    for(const s of sides)arms[-1].rod('brown',[-.618,1.931,.266],[-.618+s*.188,2.181,.399],.036)
    arms[-1].rod('brown',[-.618,1.498,.266],[-.618,1.932,.266],.043)
    arms[-1].line('cream',.011,[-.806,2.181,.399],[-.618,2.106,.394],[-.43,2.181,.399])
  }
  if(who==='Jinbe'){
    head.scale.x*=1.245
    for(const s of sides){
      q.rod(c,[s*.377,-.045,0],[s*.616,.043,.025],.118,.001)
      q.rod('white',[s*.172,-.279,.369],[s*.186,-.152,.428],.051,.002)
      q.line('cream',.042,[s*.131,.094,.395],[s*.248,.126,.343],[s*.364,.078,.204])
    }
    q.ball(c,0,-.139,.398,.113,.071,.089)
  }
  if(shipwright){
    goggles(q)
    arms[1].rod('brown',[.619,1.458,.26],[.619,2.073,.28],.057)
    arms[1].box('gray',.619,2.092,.279,.432,.188,.169)
    for(const s of sides)for(const y of [2.171,2.628]){
      p.rod('brown',[s*.246,y-.134,.273],[s*.224,y,.278],.016)
      for(let j=-2;j<=2;j++)p.rod('green',[s*.224,y,.278],[s*.224+j*.067,y+.116-.049*Math.abs(j),.318],.027,.001)
    }
  }
}

// Brook's afro and shades remain recognizable before his resurrection.
export function livingBrook(p){
  const c=0x9d6949
  form(p,c,[[5.726,.031,.042,0,.327],[5.819,.196,.183,0,.256],[6.104,.321,.247,0,.223],[6.39,.364,.312,0,.181],[6.706,.301,.256,0,.146],[6.776,.068,.071]])
  p.drum(c,0,5.776,.157,.157,.121,.541)
  for(const s of sides){
    p.ball(c,.346*s,6.238,.178,.074,.129,.072)
    p.ball(ink,.173*s,6.34,.476,.164,.109,.049)
    p.line('white',.009,[s*.182,6.396,.516],[s*.247,6.357,.514])
    p.line(ink,.019,[s*.302,6.342,.49],[s*.39,6.35,.138])
    sweep(p,ink,[[s*.319,6.483,.241,.077],[s*.311,6.188,.244,.079],[s*.253,6.049,.324,.028]])
  }
  p.rod(ink,[-.07,6.341,.499],[.07,6.341,.499],.019)
  p.rod(c,[0,6.294,.456],[0,6.153,.615],.041,.079)
  p.line(shade(c,.35),.019,[-.182,6.092,.452],[0,6.039,.491],[.172,6.091,.452])
}
