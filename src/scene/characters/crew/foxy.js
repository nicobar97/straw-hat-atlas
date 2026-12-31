import {form,sweep,joint,ink} from './sculpt.js'
import {face} from './faces.js'
import {sides,pi} from '../shapes.js'

const leather=0x8e552c,skin=0xecc096,fur=0xb06a98,wine=0x500d2e,pants=0xd98119,gold=0xd8ad4c

function foxHead(p,parts){
  const g=p.group('Portrait')
  g.scale.set(.854,1.261,.915)
  face(parts(g),'Zoro',skin,({pen,oval,fill})=>{
    for(const s of sides){
      const eyelid=(u,t)=>[s*(.047+.257*u),.031+.036*u+.051*Math.sin(pi*u)*t]
      fill(0xffefed,(u,t)=>eyelid(u,t*2-1),.012)
      oval(ink,s*.163,.051,.017,.024,.021)
      pen(0x875851,.011,[0,.33,.67,1].map(u=>eyelid(u,.278)),.027)
      pen(ink,.006,[0,.33,.67,1].map(u=>eyelid(u,1)),.029)
      for(let j=0;j<3;j++){
        const x=.081+j*.073
        fill(ink,(u,t)=>[s*(x+.079*u),.119+u*.026+.076*t*Math.sin(pi*u)],.019)
      }
      pen(ink,.019,[[0,-.126],[s*.079,-.069],[s*.166,-.147],[s*.243,-.064],[s*.331,-.097],[s*.367,.024]],.024)
      pen(0x854d4b,.005,[[s*.127,-.021],[s*.237,-.019],[s*.314,.008]])
    }
    const grid=(u,t)=>{
      const x=2*u-1
      return [.27*x,-.237-.079*x*x+.074*t]
    }
    fill('white',(u,t)=>grid(u,t*2-1),.012)
    for(const j of [-1,0,1])pen(ink,.005,[0,.25,.5,.75,1].map(u=>grid(u,j)),.019)
    for(let i=0;i<8;i++)pen(ink,.004,[grid(i/7,-1),grid(i/7,1)],.02)
    pen(0x78483c,.006,[[-.128,-.389],[0,-.351],[.128,-.389]])
    for(let i=-2;i<=2;i++)fill(ink,(u,t)=>[i*.068+.07*(u-.5),-.481+.013*Math.abs(i)+t*(.107-.024*Math.abs(i))*Math.sin(u*pi)],.017)
  })
  p.rod(0xb6435c,[0,-.029,.365],[0,.366,1.038],.079,.001)
  p.ball(0xc85970,0,-.016,.428,.071)
  p.ball(ink,0,.369,-.105,.381,.349,.341)
  p.ball(ink,0,.556,.036,.307,.223,.271)
  for(let i=0;i<7;i++){
    const x=(i-3)*.06
    p.rod(ink,[x,.563,.243],[x-.025,.417+.017*Math.sin(i),.284],.043,.006)
  }
  for(const s of sides){
    sweep(p,ink,[[s*.268,-.024,-.027,.073],[s*.341,.256,-.006,.104],[s*.219,.475,.031,.214],[s*.319,.862,.032,.162],[s*.514,1.263,.059,0]])
    p.ball(skin,s*.344,-.048,-.008,.061,.118,.074)
  }
}

export function foxy(p,{parts}){
  const legs=parts(p.group('Lower body'))
  const torso=parts(p.group('Jacket and arms'))
  form(legs,pants,[[.942,.474,.339],[1.13,.91,.523],[1.479,1.069,.614],[1.764,.968,.556],[1.913,.714,.464]])
  form(torso,skin,[[1.758,.649,.465],[2.074,.588,.429],[2.568,.477,.364],[2.889,.598,.359],[3.109,.364,.26],[3.579,.215,.194]])
  form(torso,wine,[[.523,1.437,.75,0,-.144,1.271],[1.388,1.255,.713,0,-.117,1.221],[2.619,.71,.536,0,0,.924],[3.042,.668,.462,0,0,.556],[3.206,.429,.342,0,0,.751]],{folds:18,ripple:.033})
  torso.ball(fur,0,3.588,-.322,.711,.586,.133)
  torso.drum(ink,0,1.926,0,.717,.834,.203,.668)
  torso.drum(pants,0,1.803,0,.914,.939,.128,.624)
  torso.line(0x955015,.017,[-.072,1.791,.586],[0,1.683,.607],[.044,1.448,.629])
  for(const s of sides){
    const x=s*.651
    sweep(legs,pants,[[s*.61,1.339,0,.261],[s*.892,.791,0,.132],[x,.398,.064,.088]])
    const foot=parts(legs.group('Foot',x,0,.067))
    foot.drum(ink,0,.283,0,.129,.117,.352)
    foot.ball(ink,s*.079,.124,.088,.202,.124,.211)
    sweep(foot,0x71452f,[[0,.048,.053,.041],[s*.236,.058,.094,.057],[s*.401,.138,.119,.081],[s*.46,.319,.126,0]])
    foot.ball(gold,0,.342,.114,.048)
    torso.line(0x865043,.009,[s*.196,2.263,.419],[s*.019,2.327,.437],[s*.012,2.477,.403])
    torso.line(0x865043,.008,[s*.049,2.236,.432],[s*.292,2.244,.387],[s*.446,2.303,.249])
    for(let j=0;j<3;j++){
      const x=s*(.624+.064*j),y=2.14-.177*j,z=.299+j*.065
      torso.ball(gold,x,y,z,.092,.098,.041)
      torso.ring(leather,x,y,z+.035,.056,.009)
    }
    torso.line(0x77411e,.023,[s*.164,3.124,.267],[s*.315,2.916,.363],[0,2.751,.386])
    torso.ball(gold,s*.264,2.901,.37,.09,.092,.032)
    torso.ball('wine',s*.264,2.901,.397,.039)
    sweep(torso,fur,[[s*.466,2.942,.231,.151],[s*.669,3.474,-.075,.164],[s*.514,3.915,-.339,.151],[0,4.104,-.392,.139]])
    sweep(torso,'white',[[s*.354,3.037,.193,.083],[s*.519,3.482,-.018,.113],[s*.412,3.821,-.263,.117],[0,3.991,-.321,.118]])
    const arm=joint(torso,parts,'Shoulder',s*.547,2.981,.015)
    const wrist=[s*1.268,3.354,.352]
    sweep(arm,wine,[[s*.487,2.939,.052,.203],[s*.883,2.642,.094,.184],[s*1.088,2.571,.171,.172],[...wrist,.203]])
    arm.ball(fur,...wrist,.25,.176,.24)
    for(let j=0;j<11;j++){
      const a=j*2*pi/11
      arm.ball(fur,wrist[0]+.214*Math.cos(a),wrist[1]+.067,wrist[2]+.187*Math.sin(a),.053,.091,.052)
    }
    const hand=parts(arm.group('Hand',s*1.286,3.536,.392))
    hand.ball(skin,0,0,0,.158,.205,.088)
    for(const j of sides)hand.rod(skin,[j*.108,.076,0],[j*.196,.419,.042],.046,.023)
    for(const j of sides)sweep(hand,skin,[[j*.046,.096,.029,.045],[j*.046,.153,.104,.041],[j*.044,.045,.147,.036]])
    hand.rod(skin,[-s*.116,-.047,.031],[s*.07,.04,.146],.06,.043)
  }
  torso.ball('white',0,2.737,.401,.163,.17,.041)
  torso.ring('blue',0,2.737,.448,.096,.018)
  torso.line('blue',.014,[-.139,2.802,.455],[.118,2.666,.455])
  for(let i=-2;i<=2;i++)torso.rod('white',[i*.048,2.621,.409],[i*.075,2.467,.427],.021)
  const h=p.group('Head',0,3.776,.046)
  h.rotation.y=-.209
  foxHead(parts(h),parts)
}
