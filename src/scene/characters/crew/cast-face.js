import {face} from './faces.js'
import {ink} from './sculpt.js'
import {sides,shade} from '../shapes.js'

// Hair, earrings and hats use the older head coordinates. Keep the projected
// features together under a single transform inside that accessory frame.
export function castFace(p,d){
  const makino=d.name==='Makino'&&d.basePose
  const {parts,has,slim,build,skin,hair}=d
  const young=build==='kid'||build==='tiny',elder=build==='elder'
  const stern=has('stern sword armor open scarEye')&&!has('grin')&&!young
  const wide=build==='round'||build==='giant'
  const g=p.group('Portrait',0,-.018,.021)
  const angular=has('sword stern saber armor shark'),long=build==='tall'||has('longNose')
  g.scale.set(wide?1.718:slim?1.561:1.611,young?1.376:long?1.62:elder?1.512:1.466,angular?1.534:1.49)
  const q=parts(g)
  if(d.name==='Caesar Clown')return face(q,'Zoro',0xfffaf7,caesarPaint)
  face(q,slim?'Robin':young?'Luffy':'Zoro',skin,({pen,oval,fill,mouth})=>{
    const fold=shade(skin,.52)
    for(const s of sides){
      const h=makino?.081:young?.081:slim?.061:elder?.026:stern?.034:has('grin')?.055:.043
      const x=s*.175,y=young?-.048:-.031,tilt=stern?.078:slim?.032:elder?-.024:.012
      const lid=(u,t)=>[s*(.061+.228*u),y+tilt*(u-.5)+Math.sin(Math.PI*u)*h*t]
      if(has('blind')||has('scarEye eyePatch')&&s===1){
        pen(ink,.009,[0,.51,1].map(u=>lid(u,-.162)))
        if(has('eyePatch'))oval(ink,x,y,.113,.108,.021)
      }else{
        fill('white',(u,t)=>lid(u,t*2-1),.01)
        oval(ink,x,y,h*.654,h*.939,.013)
        oval(d.name==='Shirahoshi'?0x318abe:slim?'brown':shade(hair,.66),x,y,h*.472,h*.77,.016)
        oval(ink,x,y,h*.342,h*.631,.018)
        oval('white',x-.009,y+.011,h*.167,h*.168,.021)
        if(!young)pen(fold,.003,[.08,.35,.67,.95].map(u=>{const [a,b]=lid(u,1);return [a,b+.027]}),.009)
        pen(ink,slim?.012:.008,[0,.27,.54,.79,1].map(u=>lid(u,1)),.017)
        pen(fold,.004,[0,.33,.67,1].map(u=>lid(u,-1)),.013)
        if(slim||has('lashes'))for(let j=0;j<3;j++){
          const [a,b]=lid(.727+.091*j,1)
          pen(ink,.005,[[a,b],[a+s*.034,b+.03]])
        }
      }
      pen(shade(hair,.427),slim?.009:.015,[[s*.063,stern?.018:.078],[s*.194,.114],[s*.302,.096]])
      if(d.name==='Mr. 9'){
        const x=s*.212
        pen(ink,.009,[[x+.03,-.138],[x,-.151],[x-.027,-.13],[x,-.103],[x+.03,-.126],[x+.023,-.18],[x-.014,-.195]],.026)
        if(d.look)for(let j=0;j<7;j++)pen(0x753527,.006,[[s*(.026+j*.016),-.222-j*.006],[s*(.038+j*.016),-.242-j*.006]],.026)
      }
      if(elder)for(let j=0;j<2;j++)pen(fold,.004,[[s*.129,-.097-j*.027],[s*.234,-.107-j*.019],[s*.301,-.067-j*.014]])
      if(!makino&&has('blush'))oval('rose',s*.237,-.161,.046,.017,.007)
      if(has('freckles'))for(let j=0;j<3;j++)oval('brown',s*(.164+j*.043),-.158+.027*(j%2),.009,.008)
    }
    if(!young){
      pen(fold,.004,[[-.052,-.213],[-.032,-.202],[-.014,-.207]])
      pen(fold,.004,[[.014,-.207],[.033,-.202],[.051,-.213]])
      pen(fold,.004,[[-.053,mouth-.067],[0,mouth-.072],[.049,mouth-.066]])
    }
    if(d.name==='Jabra')pen(0x833632,.009,[[.254,.223],[.213,.097],[.175,-.038],[.142,-.189]],.029)
    if(d.name==='Jaygarcia Saturn'){
      pen(0x873d35,.012,[[.193,.284],[.17,.142],[.196,.017],[.252,-.136],[.27,-.211]],.024)
      for(const s of sides)pen(fold,.009,[[s*.069,.028],[s*.158,.056],[s*.311,.104]])
    }
    const smile=has('grin shark teeth vampire')
    if(d.name==='Gaimon'){
      for(const s of sides)pen(ink,.023,[[0,.003],[s*.144,.044],[s*.324,.171]],.028)
      oval(ink,0,mouth,.217,.067,.021)
      oval(0xc87e72,0,mouth,.174,.031,.029)
    }else if(d.name==='Blueno'){
      oval(0xa06254,0,mouth,.207,.067,.017)
      pen(ink,.011,[[-.217,mouth-.021],[0,mouth+.014],[.217,mouth-.021]],.026)
    }else if(d.basePose&&d.name==='Mr. 3'){
      pen(ink,.009,[[-.124,mouth-.021],[0,mouth+.014],[.124,mouth-.021]])
      pen(fold,.006,[[-.058,mouth-.044],[0,mouth-.031],[.058,mouth-.044]])
    }else if(makino)pen(ink,.005,[[-.067,mouth],[0,mouth+.014],[.067,mouth]])
    else if(smile){
      const arc=(u,t)=>{
        const x=u*2-1
        return [x*(has('shark vampire teeth')?.282:.236),mouth+.043+.066*x*x+t*(1-x*x)]
      }
      fill(ink,(u,t)=>arc(u,.122*t-.064))
      fill('white',(u,t)=>arc(u,.089*t-.046),.014)
      if(has('teeth vampire shark'))for(let j=1;j<10;j++)
        pen(ink,.005,[arc(j*.1-.042,.042),arc(j*.1,-.047),arc(j*.1+.042,.042)],.019)
    }else{
      const k=has('smile sly')?.041:stern?-.012:.012
      if(has('lips')||slim)oval('rose',0,mouth,.092,.017,.008)
      pen(ink,.006,[[-.128,mouth+k],[0,mouth],[.128,mouth+k]])
    }
  })
}

// Keep the greasepaint on the facial surface, clear of the ears and neck.
function caesarPaint({pen,oval,fill,mouth}){
  for(const s of sides){
    const lid=(u,t)=>[s*(.057+.251*u),-.046+.105*(u-.5)+Math.sin(Math.PI*u)*t]
    fill(0x302538,(u,t)=>lid(u,.161*t-.089),.009)
    fill('white',(u,t)=>lid(u,.093*t-.04),.012)
    oval(ink,s*.181,-.041,.051,.056,.014)
    oval(0xf6be26,s*.181,-.041,.038,.045,.017)
    oval(ink,s*.181,-.041,.018,.024,.021)
    pen(ink,.009,[[s*.039,-.026],[s*.165,.081],[s*.299,.153]])
    pen(0x766274,.005,[[s*.034,-.094],[s*.025,-.187]])
  }
  const grin=(u,t)=>{
    const x=2*u-1
    return [.267*x,mouth+.014+.119*x*x+t*(1-x*x)]
  }
  fill(0x614279,(u,t)=>grin(u,.182*t-.093),.009)
  fill(0x301c32,(u,t)=>grin(u,.156*t-.08),.012)
  fill('white',(u,t)=>grin(u,.048*t+.012),.016)
  fill('white',(u,t)=>grin(u,.033*t-.069),.016)
  fill(0xd17e99,(u,t)=>grin(.25+.5*u,-.035+.035*t*Math.sin(Math.PI*u)),.017)
  for(const u of [.2,.35,.5,.65,.8])pen(ink,.002,[grin(u,.012),grin(u,.06)],.019)
}
