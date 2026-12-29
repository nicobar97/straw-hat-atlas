import {sweep,form,mix} from './crew/sculpt.js'
import {around,pi,shade,sides} from './shapes.js'
import {head} from './head.js'
import {equipment} from './props.js'

// Length of leg, shoulder width, waist, head scale.
export const builds={
  regular:[1.49,.918,.886,.512], slim:[1.59,.801,.731,.491], tall:[1.775,.914,.803,.501],
  strong:[1.405,1.187,.956,.524], round:[1.097,1.369,1.652,.636], giant:[1.327,1.682,1.343,.571],
  elder:[1.212,.948,.992,.575], kid:[.859,.748,.731,.744], tiny:[.596,.696,.683,.852]
}
function complexion({has,name,build,hair}){
  if(has('shadow'))return 'ink'
  if(has('robot'))return 'silver'
  if(has('zombie vampire'))return 'lilac'
  if(has('redSkin'))return 'red'
  if(has('reindeer'))return 'tan'
  if(has('bear rabbit goat sheep')&&name!=='Atlas')return name==='Kumashi'?'tan':'white'
  if(has('cat dog lion wolf jackal'))return hair
  if(has('octo'))return 'pink'
  if(has('fish shark saw'))return name==='Arlong'?'lilac':'sky'
  if(has('kappa'))return 'green'
  if(['Usopp','Yasopp','Marshall D. Teach','Wyper','Kalgara','Mr. 1','Jozu','S-Hawk','S-Snake','S-Bear','S-Shark','King','Lucky Roux','Mr. 5','Miss Monday','Vergo','Urouge','Ideo','Mr. 4','Boo'].includes(name))return 'bronze'
  if(build==='slim'||build==='kid'||build==='elder')return 'peach'
  return ['strong','round','giant'].includes(build)?'clay':'skin'
}

export function figure(root,d){
  const {build,parts,has,accent,bottom,top}=d
  const [leg,width,waist,size]=builds[build]
  d.skin=complexion(d)
  const {skin}=d
  const base=parts(root)
  const upper=base.group('Jacket and arms',0,leg)
  const torso=base.group('Tailoring',0,leg)
  const height=build==='kid'||build==='tiny'?1:1.168
  upper.scale.y=torso.scale.y=height
  torso.scale.x=width
  const waistR=.334*waist/width
  const p=parts(torso)
  const {ball,box,profile,rod,drum,line}=p
  if(has('mermaid')){
    sweep(base,bottom,[[0,leg+.03,0,.311],[.04,leg*.674,.051,.297],[.116,.591,.11,.257],
      [.436,.267,0,.199],[.679,.195,-.41,.138],[.706,.187,-.641,.077]],28)
    for(const s of sides)sweep(base,bottom,[[.68,.199,-.455,.08],[.709+s*.138,.174,-.659,.152,.079],
      [.719+s*.294,.228,-.887,.168,.069],[.739+s*.463,.413,-1.166,0]])
    for(let i=0;i<5;i++){
      const t=(i+1)/6
      base.ring(accent,.116*t,leg+.03+(.591-leg-.03)*t,.11*t,.313-.052*t,.013,true).rotation.z=.125
    }
  }else if(has('barrel chestBox')){
    if(has('barrel'))base.drum('brown',0,.647,0,.813,.681,1.293)
    else base.box('brown',0,.641,0,1.62,1.282,1.004)
    for(const y of [.13,.886,1.18]){
      if(has('barrel'))base.drum('ink',0,y,0,.709+.107*y,.709+.107*y,.097)
      else base.box('gold',0,y,0,1.66,.092,1.046)
    }
    base.box('gold',0,1,.536,.243,.319,.055)
  }else{
    for(const s of sides){
      const x=s*waist*.194
      const end=has('robe dress')?x*.83:x+s*(has('grin open armor sword')?.178:.1)
      const r=waist*.153
      const short=has('shorts skirt sandals cyborg reindeer')
      const peg=has('peg')&&s===1
      const pantEnd=short||peg?leg*.434:.178
      if(short||peg)base.rod(peg?'brown':skin,[end,.098,0],[end,pantEnd+.042,0],peg?.056:r*.591,r*.737)
      const knee=(leg+pantEnd)*.5
      sweep(base,bottom,[[end,pantEnd,0,r*.868],[end,pantEnd+.071,0,r*.938],
        [end*.96,pantEnd+(leg-pantEnd)*.249,.026,r*.803],[(x+end)*.5,knee,.051,r*.846],
        [x,leg-.119,0,r*1.203],[x,leg+.082,0,r*1.121]],20)
      for(const j of sides)base.line(shade(bottom,.783),.008,
        [end+j*r*.71,pantEnd+.069,r*.61],[end,pantEnd+.118,r*.901],[end-j*r*.524,pantEnd+.142,r*.745])
      base.drum(has('shorts')?'cream':shade(bottom),end,pantEnd+.023,0,r*.986,r*.959,.105)
      if(peg)continue
      const foot=base.group('Foot',end,0,.043)
      foot.rotation.y=s*.153
      const f=parts(foot)
      const shoe=has('sandals')?skin:has('boots')?accent:'ink'
      f.ball('brown',0,.049,.043,r*1.082,.054,.277)
      f.ball(shoe,0,.123,.038,r*1.035,.112,.258)
      if(has('boots'))f.drum(shoe,0,leg*.232,0,r*1.12,r*.985,leg*.37)
      for(const side of sides){
        f.line(has('sandals')?'brown':shade(bottom,1.36),.022,
          [0,.205,.226],[side*r*.59,.231,.124],[side*r,.136,.036])
        if(has('sandals'))f.ball(skin,side*r*.42,.125,.253,.061,.061,.069)
      }
    }
  }
  const rib=build==='round'?.492:d.slim?.369:.447
  const hips=waistR+.023
  form(p,top,[[-.024,0,0],[-.019,hips,hips*.773],[.114,hips,hips*.773],
    [.334,waistR,waistR*.785],[.681,rib,.331],[.814,.439,.321],[.898,.371,.259],
    [.989,.155,.137],[.992,0,0]],{folds:12,ripple:top==='skin'?0:.017})
  drum(skin,0,1,0,.125,.153,.283)
  if(has('dress robe skirt coat')){
    const h=leg/height*(has('skirt')?.286:has('coat')?.516:.768)
    const c=has('skirt')?bottom:top
    profile(c,.81,[-h,0],[-h,.584],[-h+.078,.611],[-h*.452,.469],[.142,waistR+.01],[.142,0])
    drum(accent,0,-h+.065,0,.615,.591,.061,.814)
    around(14,(x,z)=>rod(shade(c,.78),[x*waistR,.062,z*waistR*.81],[x*.606,-h+.038,z*.493],.014,.028))
  }
  const open=has('open vest')
  if(open||has('suit')){
    const shirt=open?skin:'white'
    ball(shirt,0,.615,.281,open?.202:.159,open?.378:.322,.093)
    for(const s of sides){
      const x=open?.19:.141
      line(shade(top),.043,[s*.22,.91,.162],[s*x,.759,.323],[s*x*.935,.498,.343],[s*(open?.157:.013),.311,.308])
      if(has('suit'))rod(shade(top,1.54),[s*.216,.846,.237],[s*.066,.422,.35],.094,.019,4)
    }
    if(has('chest')){
      for(const s of sides)line('wine',.018,[s*.153,.749,.348],[0,.559,.38],[-s*.131,.412,.348])
    }
    if(has('triple')){
      line('brown',.014,[-.144,.754,.355],[0,.561,.38],[.13,.418,.354])
      for(let i=-2;i<=2;i++)rod('brown',[-.043*i-.025,.556+i*.058-.012,.378],[-.043*i+.023,.556+i*.058+.019,.378],.008)
    }
    if(has('suit')){ball(accent,0,.843,.366,.067);rod(accent,[0,.82,.368],[0,.518,.387],.034,.075,4)}
  }
  if(has('chest')&&top==='skin'){
    for(const s of sides){
      line('brown',.012,[s*.101,.763,.348],[s*.202,.693,.313],[s*.321,.694,.24])
      line('wine',.016,[s*.34,.866,.225],[s*.196,.777,.313],[s*.111,.579,.323])
    }
  }
  if(has('robe')&&!open)for(const s of sides)line(accent,.038,[s*.223,.939,.148],[s*.127,.738,.341],[-s*.178,.231,.291])
  if(has('stripes checks')){
    for(let i=0;i<5;i++){
      const y=.32+i*.118,r=.015+waistR+(.447-waistR)*Math.min(1,(y-.266)/.338)
      drum(accent,0,y,0,r+.007,r,.062,.77)
      if(has('checks'))around(12,(x,z)=>box(bottom,x*r,y,z*r*.768,.09,.089,.092))
    }
  }
  if(has('dots spots flowers stars hearts diamonds')&&!has('cyborg')){
    for(let i=0;i<3;i++)around(9,(x,z,j)=>{
      const y=.391+i*.199+j%2*.055,r=.018+waistR+(.447-waistR)*(.44+.28*i)
      if(has('stars'))p.star(accent,x*r,y,z*r*.774,.09)
      else if(has('flowers'))around(5,(a,b)=>ball(accent,x*r+a*.044,y+b*.044,z*r*.77,.032))
      else if(has('hearts'))for(const s of sides)ball(accent,x*r+s*.022,y,z*r*.766,.032,.055,.038).rotation.z=-s*.501
      else ball(accent,x*r,y,z*r*.768,.052)
    })
  }
  if(has('apron braces')){
    for(const s of sides)line(bottom,.046,[s*.311,.888,.14],[s*.237,.705,.313],[s*.159,.151,.285])
    if(has('apron')){
      const hem=-.532*leg/height
      form(p,bottom,[[hem,.522,.417],[hem+.047,.516,.411],[-.016,.387,.336],[.157,.371,.31]],{folds:14,ripple:.032})
      ball(bottom,0,.399,.261,.287,.409,.111)
      line(accent,.013,[-.226,.319,.336],[0,.261,.366],[.226,.319,.336])
    }
  }
  if(has('armor cyborg'))for(const s of sides){
    const c=has('cyborg')?'red':'gold'
    ball(c,s*.485,.835,0,.285,.271,.302)
    p.star('gold',s*.495,.84,.306,.129)
    drum('silver',s*.486,.812,0,.278,.278,.059)
  }
  if(has('marine cape cloak')){
    const c=has('marine')?'white':has('cloak')?'ink':accent
    const hem=(.173-leg)/height
    form(p,c,[[hem,.966,.54,0,-.496,1.173],[hem+.141,.939,.526,0,-.471,1.192],
      [.071,.739,.459,0,-.288,1.141],[.728,.618,.453,0,-.112,1.111],[.914,.513,.339,0,-.061,.687],
      [1.029,.208,.228,0,0,.612]],{folds:14,ripple:.054,segments:72})
    for(const s of sides){

      line('gold',.021,[s*.316,.914,.127],[s*.535,.629,.03],[s*.681,.071,-.084],[s*.883,hem,-.28])
      ball('gold',s*.396,.905,.129,.081)
      if(has('marine pirate')){
        drum('gold',s*.501,.936,0,.186,.202,.086)
        around(12,(x,z)=>rod('gold',[s*.502+x*.184,.915,z*.185],[s*.514+x*.217,.763,z*.211],.014))
      }
    }
  }
  if(has('fur boa'))around(27,(x,z,i)=>ball(i%2?has('boa')?accent:'cream':has('boa')?shade(accent):'white',x*.502,.932-z*.087,z*.269,.112,.141,.129))
  if(has('boa'))for(const s of sides)for(let i=0;i<14;i++){
    const x=s*(.462+.033*i),y=.88-.063*i,z=.128-.048*i
    ball(i%2?accent:shade(accent,1.3),x,y,z,.139,.341,.11).rotation.z=s*.529
  }
  if(has('scarf bow tie choker')){drum(accent,0,.934,0,.342,.298,.137,.86);for(const s of sides)ball(accent,s*.117,.823,.351,.069,.196,.054).rotation.z=s*(has('bow')?1.189:.519)}
  if(has('beads necklace pearls'))around(21,(x,z)=>ball(has('pearls')?'white':accent,x*.357,.861-.157*z,z*.383,.055))
  if(has('cross')){box('gold',0,.63,.403,.055,.327,.036);box('gold',0,.693,.404,.224,.059,.038)}
  if(has('emblem circles')){
    p.ring(accent,0,.582,.349,.178,.028)
    if(has('circles')||d.name==='Bepo'){
      ball(accent,0,.583,.349,.115,.115,.03)
      for(const s of sides)ball(top,s*.044,.61,.381,.021)
      line(top,.01,[-.085,.572,.387],[0,.523,.387],[.085,.572,.387])
      around(6,(x,z)=>rod(accent,[x*.17,.582+z*.17,.354],[x*.233,.582+z*.233,.354],.021))
    }else p.star(accent,0,.582,.359,.127)
  }
  if(has('rope'))around(22,(x,z,i)=>ball(i%2?'purple':'white',x*.478,.174,z*.363,.105))
  const belt=has('sash robe')?accent:'brown'
  drum(belt,0,.152,0,waistR+.034,waistR+.036,.167,.81)
  for(const y of [.096,.208])drum(shade(belt),0,y,0,waistR+.041,waistR+.041,.016,.817)
  if(has('sash')){
    ball(belt,-waistR,.15,.167,.116)
    for(let i=0;i<2;i++)rod(belt,[-waistR,.15,.166],[-waistR-.061-i*.163,-.527+i*.219,.277],.086,.047,5)
  }else{
    box('gold',0,.155,waistR*.839+.029,.168,.135,.054)
    box('brown',0,.155,waistR*.839+.059,.101,.078,.018)
  }
  for(const s of sides)for(let j=0;j<4;j++){
    const x=(open?.213:.146)*s
    if(top==='skin'||open&&s===1||has('stripes apron robe braces'))continue
    ball('gold',x,.339+.146*j,open?.315:.333-.031*(j-2)**2,.027)
  }
  for(const s of sides){
    if(s===1&&has('oneArm'))continue
    const a=parts(upper), arm=s*width
    const start=[arm*.383,.794,.011],elbow=[arm*.558,.472,.072]
    const raised=s===1&&has('stitch flame fists grin')&&!has('paws')
    const fist=raised?[arm*.618,.674,.412]:[arm*.598,.077,s===1?.338:.201]
    const bare=has('vest open sandals bracelet')||top==='skin'
    const mech=has('cyborg')||has('metalArm diamond')&&s===-1
    const r=width*.129
    const sleeve=bare?skin:top
    sweep(a,sleeve,[[...start,r*1.117],[...mix(start,elbow,.364),r*1.087],
      [...mix(start,elbow,.714),r*.962],[...elbow,r*.846]],18)
    a.ball(bare?skin:top,...start,r*1.113)
    a.ball(bare?skin:top,...elbow,r*.92)
    const cuff=mech?has('cyborg')?'red':'silver':bare?skin:top
    sweep(a,cuff,[[...elbow,r*(mech?1.332:.836)],[...mix(elbow,fist,.33),r*(mech?1.454:.959)],
      [...mix(elbow,fist,.81),r*(mech?1.283:.706)],[...fist,r*(mech?1.246:.609)]],18)
    if(has('cyborg'))a.star('sky',arm*.589,.389,.405,.137)
    if(!bare||mech||has('bracelet'))a.drum(mech?'silver':accent,fist[0],raised?.636:.153,fist[2]-.051,r*(mech?1.386:1),r*(mech?1.35:1),.072).rotation.x=raised?1.04:-.59
    const hand=a.group('Hand',...fist),f=parts(hand)
    if(has('hook')&&s===1){f.line('gold',.044,[0,0,0],[0,-.224,.216],[.157,-.213,.26],[.177,-.041,.235]);continue}
    const glove=mech?'silver':has('gloves fists paws')?accent:skin
    hand.scale.setScalar((mech||has('paws fists')?1.31:.821)*Math.sqrt(width))
    f.ball(glove,0,0,0,.119,.149,.124)
    for(let i=0;i<4;i++)f.ball(glove,-s*.032,.079-i*.058,.076,.078,.039,.061)
    f.ball(glove,-s*.084,.054,.073,.064,.074,.066)
    if(has('rings knuckles'))for(let i=0;i<3;i++)f.ring('gold',-.026*s,.073-i*.058,.114,.038,.012)
    if(has('spikes'))for(let i=0;i<4;i++)a.rod('silver',[arm*.435,.822,.016],[arm*(.528+i*.066),1.121-i*.108,.063],.073,0)
    if(has('paws')){f.ball('pink',0,0,.143,.071,.046,.017);for(const x of [-.062,0,.062])f.ball('pink',x,.064,.139,.026)}
    if(has('claws'))for(let i=-1;i<=1;i++)f.rod('silver',[.053*i,0,.081],[.102*i,-.063,.618],.026,0)
    if(has('six'))for(let i=0;i<2;i++){
      const end=[s*(1.131+i*.18),.664-i*.661,-.119]
      a.line(skin,.092,start,[s*.881,.92-i*.345,-.276],end)
      a.ball(skin,...end,.141)
    }
    if(has('tattoo')&&s===1){a.ring('navy',arm*.463,.655,.19,.068,.015);a.line('navy',.016,[arm*.449,.71,.188],[arm*.51,.771,.145],[arm*.42,.799,.15])}
    equipment(upper,s,fist,d)
  }
  const face=base.group('Head',0,leg+.968*height+.607*size,.017)
  face.scale.setScalar(size)
  head(face,d)
  if(has('threeHeads'))for(const s of sides){
    const side=face.clone()
    side.position.x=s*size*1.193
    side.rotation.y=s*.433
    side.scale.setScalar(size*.812)
    root.add(side)
  }
}
