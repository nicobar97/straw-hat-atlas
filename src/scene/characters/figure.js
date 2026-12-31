import {clothing} from './crew/portraits.js'
import {duke} from './crew/dukes.js'
import {moria,pica} from './crew/grand-line.js'
import {bepoFace,bepoSuit} from './crew/heart-pirates.js'
import {tailoredUniform,uniformArm} from './crew/wardens.js'
import {bluenoSuit} from './crew/blueno.js'
import {tashigi} from './crew/tashigi.js'
import {ivankov} from './crew/ivankov.js'
import {magellan} from './crew/magellan.js'
import {monday} from './crew/monday.js'
import {igaram} from './crew/igaram.js'
import {kaku} from './crew/kaku.js'
import {foxy} from './crew/foxy.js'
import {brogy} from './crew/brogy.js'
import {dorryHead,dorryClothes} from './crew/dorry.js'
import {blouse,cradle} from './crew/makino.js'
import {baseFits,armPose} from './base-fits.js'
import {frame} from './anatomy.js'
import {joint,sweep,form,mix,sample,surface} from './crew/sculpt.js'
import {around,pi,shade,sides} from './shapes.js'
import {head} from './head.js'
import {equipment} from './props.js'

// Hem height above the ground and half-width, in tailoring units.
const capeCuts={
  Eris:[.32,1.14],Clapp:[.65,.85],
  'Vinsmoke Reiju':[.84,.93],'Vinsmoke Yonji':[.81,1.07],
  'Prince Grus':[.46,1.01],'Sweet Pea':[.28,1.12]
}

// Relaxed shoulder angles in degrees, in front-view order. The idle
// tracks are additive, so equipment and hands move together from here.
const restingArms={
  Viola:[4,21],Kaya:[10,4],'Kozuki Toki':[2,8],'Vinsmoke Sora':[18,5],
  Eris:[-4,17],Mozu:[16,-5],Caribou:[13,7],Brownbeard:[6,19],
  'Sweet Pea':[19,8],Aphelandra:[10,3],Ideo:[21,5],Sind:[14,8],
  'Prince Grus':[14,-4],Pekkori:[-4,18],Ramen:[3,17]
}

// Length of leg, shoulder width, waist, head scale.
export const builds={
  regular:[1.49,.918,.886,.512], slim:[1.59,.801,.731,.491], tall:[1.775,.914,.803,.501],
  strong:[1.405,1.187,.956,.524], round:[1.097,1.369,1.652,.636], giant:[1.327,1.682,1.343,.571],
  elder:[1.212,.948,.992,.575], kid:[.859,.748,.731,.744], tiny:[.596,.696,.683,.852]
}
function complexion({has,name,build,hair}){
  if(name==='Kuroobi')return 0xd5e1ec
  if(name==='Wyper')return 0xb77b5f
  if(has('shadow'))return 'ink'
  if(has('robot'))return 'silver'
  if(has('zombie vampire'))return 'lilac'
  if(name==='Little Oars Jr.')return 0xadb561
  if(has('redSkin'))return 'red'
  if(has('reindeer'))return 'tan'
  if(has('bear rabbit goat sheep')&&name!=='Atlas')return name==='Kumashi'?'tan':'white'
  if(has('cat dog lion wolf jackal'))return hair
  if(has('octo'))return 'pink'
  if(name==='Tom')return 'butter'
  if(name==='Big Pan')return 'tan'
  if(name==='Sasaki')return 'sand'
  if(has('fish shark saw'))return name==='Arlong'?'lilac':'sky'
  if(has('kappa'))return 'green'
  if(['Usopp','Yasopp','Marshall D. Teach','Kalgara','Mr. 1','Jozu','S-Hawk','S-Snake','S-Bear','S-Shark','King','Lucky Roux','Mr. 5','Miss Monday','Vergo','Urouge','Ideo','Mr. 4','Boo'].includes(name))return 'bronze'
  if(build==='slim'||build==='kid'||build==='elder')return 'peach'
  return ['strong','round','giant'].includes(build)?'clay':'skin'
}

export function figure(root,d){
  if(d.name==='Inuarashi'||d.name==='Nekomamushi')return duke(root,d)
  if(d.name==='Gecko Moria')return moria(root,d)
  if(d.name==='Pica')return pica(root,d)
  if((d.basePose||d.look)&&d.name==='Tashigi')return tashigi(d.parts(root),d)
  if(d.basePose&&d.name==='Emporio Ivankov')return ivankov(d.parts(root),d)
  if(d.basePose&&d.name==='Magellan')return magellan(d.parts(root),d)
  if(d.basePose&&d.name==='Miss Monday')return monday(d.parts(root),d)
  if(d.basePose&&d.name==='Igaram')return igaram(root,d)
  if((d.basePose||d.look)&&d.name==='Kaku')return kaku(root,d)
  if(d.basePose&&d.name==='Foxy')return foxy(d.parts(root),d)
  if(d.basePose&&d.name==='Brogy')return brogy(root,d)
  const dorry=d.basePose&&d.name==='Dorry'
  if(dorry)d={...d,top:'skin'}
  const galdino=d.basePose&&d.name==='Mr. 3'
  const makino=d.basePose&&d.name==='Makino'
  if(makino)d={...d,top:blouse,hair:0x203218}
  const bear=d.name==='Bepo',yukata=bear&&d.look?.id==='wano'
  if(yukata)d={...d,top:'ochre',bottom:'ochre'}
  const king=d.name==='King',queen=d.name==='Queen',loki=d.name==='Loki'
  const chief=d.name==='Hannyabal'&&d.look?.id==='chief'
  if(chief)d={...d,build:'round',bottom:'black'}
  if(queen||loki)d={...d,top:'skin'}
  if(loki)d={...d,hair:0xe9b657,bottom:'ink'}
  const agent=d.name==='Jabra'&&d.look?.id==='cp0'
  if(agent)d={...d,top:'white',bottom:'white',accent:'white'}
  const blueno=d.name==='Blueno'
  if(blueno&&d.look)d={...d,top:d.look.top,bottom:d.look.bottom}
  const princess=d.name==='Shirahoshi'
  if(princess)d={...d,top:'skin',bottom:0xee8e88,hair:0xffb5ad}
  const {build,parts,has,accent,bottom,top}=d
  const fit=d.basePose?baseFits[d.name]:undefined
  const standard=frame(d,builds[build])
  const [leg,width,waist,size]=chief?[1.076,1.764,1.922,.492]:fit?standard.map((value,i)=>value*fit[i]/100):standard
  const spread=fit?.[6]??0
  d.skin=complexion(d)
  const {skin,name}=d
  const ryuma=d.basePose&&name==='Ryuma'
  const merry=name==='Miss Merry Christmas'&&d.form==='base'
  const broad=build==='round'||build==='giant',combat=has('axe sword trident fists hammer spear')
  const longArm=name==='Scratchmen Apoo',beast=d.form==='sulong'
  const feminine=d.slim||d.form==='female'
  const reach=longArm?.273:combat?.113:broad?.105:.061
  const base=parts(root)
  const upper=base.group('Jacket and arms',0,leg)
  const torso=base.group('Tailoring',0,leg)
  const height=queen?1.671:chief?1.494:merry?1.38:name==='Hyogoro'?.919:build==='kid'||build==='tiny'?1:build==='giant'?1.381:1.199
  upper.scale.y=torso.scale.y=height
  torso.scale.x=width
  const waistR=.334*waist/width
  const p=parts(torso)
  const {ball,box,profile,rod,drum,line}=p
  if(has('chestBox')){
    // The rim sits under Gaimon's beard. Only his arms and feet emerge.
    const iron=0x494447
    for(let i=0;i<5;i++){
      const y=.306+i*.186
      base.box(i%2?0x825c40:0x906846,0,y,0,1.421+i*.039,.182,.932)
      for(const side of sides)base.line('brown',.007,[side*.211,y-.045,.469],[side*.376,y-.019,.469],[side*.59,y-.033,.469])
    }
    for(const y of [.253,1.163]){
      base.box(iron,0,y,0,y<1?1.491:1.689,.131,1.014)
      for(let j=-4;j<=4;j++)base.ball(0x302e31,j*.156,y,.511,.022)
    }
    for(const s of sides){
      base.box(iron,s*.706,.715,0,.112,1.014,.996).rotation.z=-s*.093
      base.ball(skin,s*.454,.131,.122,.281,.131,.357)
      for(let j=0;j<5;j++)base.ball(skin,s*(.317+j*.091),.067,.442-j*.012,.065,.067,.093)
      base.ball(skin,s*.726,1.252,.384,.156,.123,.157)
      for(let j=0;j<4;j++)base.ball(skin,s*(.625+j*.065),1.187,.509,.047,.107-j*.009,.059).rotation.z=-s*.217
    }
    base.box(iron,0,.998,.526,.32,.373,.063)
    base.ball('ink',0,1.047,.564,.048)
    base.box('ink',0,.972,.564,.053,.116,.018)
    base.ball(top,0,1.227,0,.639,.198,.427)
    const face=base.group('Head',0,1.728,.083)
    face.scale.setScalar(.81)
    head(face,d)
    return
  }
  if(has('mermaid')){
    sweep(base,bottom,[[0,leg+.03,0,.311],[.04,leg*.674,.051,.297],[.116,.591,.11,.257],
      [.436,.267,0,.199],[.679,.195,-.41,.138],[.706,.187,-.641,.077]],28)
    for(const s of sides)sweep(base,bottom,[[.68,.199,-.455,.08],[.709+s*.138,.174,-.659,.152,.079],
      [.719+s*.294,.228,-.887,.168,.069],[.739+s*.463,.413,-1.166,0]])
    if(princess){
      for(let j=0;j<12;j++){
        const t=(j+.5)/12,y=leg+.03+(.591-leg-.03)*t,r=.309-.052*t
        around(14,(x,z,i)=>{
          const a=(i+j%2*.5)*pi/7
          base.ball(j%6<2?0xc04548:j%2?0xf49c91:0xf7a99a,.116*t+r*Math.sin(a),y,.11*t+r*Math.cos(a),.081,.089,.024).rotation.y=a
        })
      }
      for(const s of sides){
        sweep(p,'white',[[s*.179,.947,-.106,.037],[s*.617,1.269,-.347,.086],[s*.846,1.482,-.338,.101],[s*.716,1.621,-.293,.098],[s*.314,1.512,-.202,.061]])
        for(let i=0;i<4;i++)sweep(p,d.hair,[[s*(.239+.026*i),1.558,-.186,.133],[s*(.391+.023*i),1.041,-.249,.137],[s*(.332+.048*i),.723,-.271,.136],[s*(.449+.049*i),.337,-.232,.119],[s*(.419+.043*i),-.043,-.196,.107],[s*.62,-.226,-.169,0]])
      }
      around(19,(x,z)=>ball('white',x*.411,.033-.062*z,z*.328,.055))
    }else for(let i=0;i<5;i++){
      const t=(i+1)/6
      base.ring(accent,.116*t,leg+.03+(.591-leg-.03)*t,.11*t,.313-.052*t,.013,true).rotation.z=.125
    }
  }else if(has('barrel')){
    base.drum('brown',0,.647,0,.813,.681,1.293)
    for(const y of [.13,.886,1.18])base.drum('ink',0,y,0,.709+.107*y,.709+.107*y,.097)
    base.box('gold',0,1,.536,.243,.319,.055)
  }else if(!d.animalBase){
    for(const s of sides){
      const x=s*waist*.194
      const legParts=d.kick&&s===1?joint(base,parts,'Kicking hip',x,leg,0):base
      const step=combat||beast?.232:has('grin open armor')?.181:feminine?.036:.121
      const end=merry?s*.593:(has('robe dress')?x*.76:x+s*step)+s*spread/100
      const r=waist*(broad?.167:.158)
      const short=has('shorts skirt sandals cyborg reindeer')
      const peg=has('peg')&&s===1
      const pantEnd=name==='Kalifa'?leg*.79:short||peg?leg*.434:.178
      if(short||peg)legParts.rod(peg?'brown':skin,[end,.098,0],[end,pantEnd+.042,0],peg?.056:r*.591,r*.737)
      const knee=(leg+pantEnd)*.52
      sweep(legParts,bottom,[[end,pantEnd,0,r*.868],[end,pantEnd+.071,0,r*.938],
        [end*.96,pantEnd+(leg-pantEnd)*.249,.026,r*.803],[(x+end)*.49,knee,.096,r*.821],[(x+end)*.48,knee+.071,.082,r*.991],
        [x,leg-.119,0,r*1.203],[x,leg+.082,0,r*1.121]],20)
      for(const j of sides)legParts.line(shade(bottom,.783),.008,
        [end+j*r*.71,pantEnd+.069,r*.61],[end,pantEnd+.118,r*.901],[end-j*r*.524,pantEnd+.142,r*.745])
      legParts.drum(has('shorts')?'cream':shade(bottom),end,pantEnd+.023,0,r*.986,r*.959,.105)
      if(peg)continue
      const foot=legParts.group('Foot',end,0,.043)
      foot.rotation.y=s*(combat?.319:.184)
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
  const rib=broad?.494:feminine?.398:combat?.478:.447
  const hips=merry?.59:waistR+(feminine?.091:.028)
  const belly=broad?waistR*1.14:feminine?waistR*.896:waistR
  const panels=[[-.077,0,0],[-.046,hips,hips*.773],[.092,hips,hips*.773],
    [.219,waistR,waistR*.785],[.419,belly,broad?belly*.88:belly*.77],[.681,rib,broad?.414:feminine?.358:.331],
    [.824,.446,.317],[.907,.362,.244],[.989,.153,.143],[.994,0,0]]
  form(p,top==='skin'?skin:top,panels,{folds:14,ripple:top==='skin'?0:.017})
  function radius(y){
    let lo=0,hi=1
    for(let i=0;i<12;i++){
      const t=(lo+hi)/2
      if(sample(panels,t)[0]<y)lo=t
      else hi=t
    }
    return sample(panels,(lo+hi)/2)
  }
  if(princess)for(let j=0;j<6;j++){
    const y=.462+j*.073,[,w,z]=radius(y)
    drum(0xf8d877,0,y,0,w+.011,w+.012,.082,z/w)
    for(const s of sides)ball(0xffedac,s*(.064+.025*j),y,z-.009*j,.062,.056,.042)
  }
  if(!has('robe apron open suit armor cyborg')&&top!=='skin'){
    for(const s of sides){
      const path=[.241,.346,.49,.647,.791,.878].map(y=>{
        const [,w,d]=radius(y)
        return [s*w*.792,y,d*.629]
      })
      line(shade(top,.78),.009,...path)
    }
    form(p,shade(top,.764),[[.912,.331,.24],[.948,.273,.197],[.974,.198,.17],[.994,.178,.152]])
  }
  if(name==='Caesar Clown'||name==='Trebol'){
    const gas=name==='Caesar Clown'
    const clearance=d.basePose&&!gas?.159:.079
    const edge=(clearance-leg)/height
    form(p,gas?'white':top,[[edge,.978,.678],[edge+.279,.955,.686],[.174,.708,.547],[.777,.656,.468],[.942,.327,.258]],{folds:11,ripple:.059,distort:([x,y,z],a,t)=>[x,y+(1-t)**3*.172*(1+Math.sin(7*a)),z]})
    for(let j=0;j<14;j++){
      const a=j*2.399
      ball(gas?'lilac':top,.906*Math.sin(a),edge+.226+.164*Math.cos(3*a),.636*Math.cos(a),.123,.202,.123)
    }
  }
  drum(skin,0,1,0,.125,.153,.283)
  if(!d.animalBase&&has('dress robe skirt coat')){
    const h=leg/height*(has('skirt')?.286:has('coat')?.516:.768)
    const c=has('skirt')?bottom:top
    form(p,c,[[-h,.589,.477],[-h+.071,.61,.489],[-h*.53,.512,.383],[-.046,hips+.012,hips*.794],[.146,waistR+.031,waistR*.85]],{folds:16,ripple:.038})
    drum(accent,0,-h+.065,0,.615,.591,.061,.814)
    around(14,(x,z)=>rod(shade(c,.78),[x*waistR,.062,z*waistR*.81],[x*.606,-h+.038,z*.493],.014,.028))
  }
  if(name==='Crocus'){
    for(const s of sides){
      p.ring('gold',s*.115,.738,.385,.098,.019)
      ball('ink',s*.115,.738,.385,.094,.094,.032)
      line('brown',.017,[s*.208,.759,.382],[s*.263,.906,.232],[s*.13,.986,.036])
    }
    box('gold',0,.738,.392,.052,.022,.023)
  }
  if(name==='Figarland Shamrock'){
    form(p,'ink',[[.808,.47,.334],[.966,.323,.258],[1.105,.368,.343,0,-.076,.64]])
    for(const s of sides){
      line('gold',.014,[s*.243,1.093,.204],[s*.191,.876,.295],[s*.081,.738,.35],[s*.069,.431,.323],[s*.072,.233,.268])
      for(let j=0;j<3;j++)ball('gold',s*.136,.588-.126*j,.338-.024*j,.024)
    }
    // Two overlapping folds, with a deeper dip on his sword side.
    for(let i=0;i<2;i++){
      const y=.602+i*.094
      form(p,i?accent:shade(accent,.72),[[y,.724,.421],[y+.08,.761,.457],[y+.187,.578,.398],[y+.231,.391,.331]],
        {folds:7,ripple:.025,distort:([x,h,z])=>[x,h+.128*x-.085*z,z]})
    }
  }
  const open=!galdino&&has('open vest')
  if(agent){
    for(let i=0;i<5;i++){
      const y=.413+i*.107,[,,z]=radius(y)
      rod('wine',[-.081,y,z+.013],[.081,y,z+.013],.016)
      ball('wine',0,y,z+.026,.028)
    }
    for(const s of sides)rod('white',[s*.248,.878,.139],[s*.333,1.137,-.022],.132,.081)
  }else if(blueno)bluenoSuit(p,d.look,leg,height)
  else if(open||has('suit')){
    const shirt=open?skin:'white'
    ball(shirt,0,.615,broad&&has('council')?.334:.281,open?.202:.159,open?.378:.322,.093)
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
    if(has('suit')){const z=broad&&has('council')?.424:.366;ball(accent,0,.843,z,.067);rod(accent,[0,.82,z],[0,.518,z+.021],.034,.075,4)}
  }
  if(has('chest')&&top==='skin'){
    for(const s of sides){
      line('brown',.012,[s*.101,.763,.348],[s*.202,.693,.313],[s*.321,.694,.24])
      line('wine',.016,[s*.34,.866,.225],[s*.196,.777,.313],[s*.111,.579,.323])
    }
  }
  if(has('robe')&&!open)for(const s of sides)line(has('council')?'silver':accent,.038,[s*.223,.939,.148],[s*.127,.738,.341],[-s*.178,.231,.291])
  tailoredUniform(p,d,radius)
  clothing(p,d,radius)
  if(!queen&&has('stripes checks')){
    for(let i=0;i<5;i++){
      const y=.32+i*.118,[,rw,depth]=radius(y),r=rw+.012
      form(p,accent,[-.032,0,.032].map(dy=>{const [h,w,z]=radius(y+dy);return [h,w+.012,z+.012]}))
      if(has('checks'))around(12,(x,z)=>box(bottom,x*r,y,z*depth,.09,.089,.092))
    }
  }
  if(name==='Vasco Shot'){
    // Fit the harlequin panels to the same belly as the coat.
    for(let i=0;i<4;i++)for(let j=0;j<12;j++){
      const a=(j+i%2*.5)*pi/6
      surface(p,'gold',8,8,(u,v)=>{
        const t=v*2-1,y=.263+i*.153+.153*t
        const [,w,d]=radius(y),angle=a+(u-.5)*pi/6*(1-Math.abs(t))
        return [(w+.012)*Math.sin(angle),y,(d+.012)*Math.cos(angle)]
      },true)
    }
  }else if(has('dots spots flowers stars hearts diamonds')&&!has('cyborg')){
    for(let i=0;i<3;i++)around(9,(x,z,j)=>{
      const y=.391+i*.199+j%2*.055,[,r,depth]=radius(y)
      if(has('stars'))p.star(accent,x*r,y,z*depth,.09)
      else if(has('flowers'))around(5,(a,b)=>ball(accent,x*r+a*.044,y+b*.044,z*depth,.032))
      else if(has('hearts'))for(const s of sides)ball(accent,x*r+s*.022,y,z*depth,.032,.055,.038).rotation.z=-s*.501
      else ball(accent,x*r,y,z*depth,.052,.052,.019).rotation.y=Math.atan2(x,z)
    })
  }
  if(makino)cradle(parts(upper),parts,skin)
  else if(has('apron braces')){
    for(const s of sides)line(bottom,.046,[s*.311,.888,.14],[s*.237,.705,.313],[s*.159,.151,.285])
    if(has('apron')){
      const hem=-.532*leg/height
      form(p,bottom,[[hem,.522,.417],[hem+.047,.516,.411],[-.016,.387,.336],[.157,.371,.31]],{folds:14,ripple:.032})
      ball(bottom,0,.399,.261,.287,.409,.111)
      line(accent,.013,[-.226,.319,.336],[0,.261,.366],[.226,.319,.336])
    }
  }
  if(has('armor cyborg'))for(const s of sides){
    const c=has('cyborg')?'red':name==='Pearl'?'silver':name==='Road'?top:['Jozu','Gan Fall','Magellan'].includes(name)?accent:'gold'
    ball(c,s*.485,.835,0,.285,.271,.302)
    p.star('gold',s*.495,.84,.306,.129)
    drum('silver',s*.486,.812,0,.278,.278,.059)
  }
  if(name==='Paulie'){
    ball('sun',0,.583,.302,.227,.362,.086)
    for(const r of [.054,.131])p.ring('white',0,.589,.388,r,.021)
  }
  if(name==='Pearl'){
    for(const s of sides){
      ball('silver',0,.431,s*.274,.564,.539,.191)
      for(const r of [.194,.517])p.ring('ink',0,.431,s*(r>.4?.355:.466),r,.019).scale.y=.951
      ball('ice',0,.431,s*.463,.155,.175,.094)
      around(6,(x,y)=>ball('ink',x*.414,.431+y*.397,s*.414,.022))
    }
  }
  if(name==='Don Krieg'){
    for(const s of sides){
      line('ink',.038,[s*.206,.887,.234],[s*.269,.686,.275],[s*.178,.453,.234],[s*.173,.189,.208])
      for(let j=0;j<3;j++)line('ink',.024,[s*(.312+j*.113),.902,.269],[s*(.352+j*.128),.827,.298],[s*(.373+j*.134),.699,.24])
    }
  }
  if(name==='Capone Bege'){
    for(const s of sides)for(let j=1;j<=6;j++){
      const a=s*j*.446
      line('silver',.006,...[.066,.197,.364,.508,.684,.826,.906].map(y=>{
        const [,w,d]=radius(y)
        return [(w+.009)*Math.sin(a),y,(d+.009)*Math.cos(a)]
      }))
    }
  }
  if(name==='Satori')for(let j=0;j<6;j++){
    const y=.183+j*.128,[,,z]=radius(y)
    p.ring('gold',.075,y,z+.016,.061,.018)
  }
  if(has('council')&&d.look?.id!=='council'){
    const mantle={
      'Jaygarcia Saturn':0x80695f,'Marcus Mars':0x8196bc,'Topman Warcury':0xbcb59d,
      'Ethanbaron V. Nusjuro':0xb9d2a6,'Shepherd Ju Peter':0x636270
    }[name]
    const hem=(.28-leg)/height
    form(p,mantle,[[hem,.94,.58,0,-.48,1.26],[hem+.12,.93,.58,0,-.47,1.27],
      [.36,.743,.5,0,-.21,1.28],[.88,.59,.395,0,-.05,1.04],[1.04,.335,.28,0,0,.68],
      [1.13,.395,.326,0,-.036,.702]],{folds:12,ripple:.035})
    for(const s of sides){
      sweep(p,mantle,[[s*.46,.85,-.06,.143],[s*.644,.486,-.211,.148],[s*.803,.076,-.286,.177]])
      if(name==='Shepherd Ju Peter'){
        rod('white',[s*.217,.915,.202],[s*.13,.68,.362],.113,.008,4)
        line(skin,.053,[s*.113,.916,.173],[s*.052,.791,.327],[0,.675,.347])
      }
    }
  }
  if(name==='Figarland Garling'){
    form(p,'navy',[[-1.126,.651,.432],[-.673,.57,.361],[.17,.348,.277],[.348,.339,.267]],{folds:18,ripple:.023})
    for(let i=0;i<3;i++)drum('red',0,.894+i*.041,0,.316,.341,.079,.87)
  }
  if(galdino){
    for(let i=0;i<5;i++){
      const y=.401+i*.078,z=radius(y)[2]+.021
      ball('white',0,y,z,.144,.051,.041)
      ball('gold',.116,y,z+.03,.016)
    }
    for(const s of sides){
      for(const u of [.185,.347]){
        const stripe=[.044,.186,.33,.51,.685,.81,.903].map(y=>{
          const [,w,d]=radius(y)
          return [s*u*w/.447,y,d*Math.sqrt(1-(u/.447)**2)]
        })
        line('blue',.053,...stripe)
      }
      rod('blue',[s*.176,.913,.018],[s*.244,1.049,.011],.098,.097)
      ball(0x9a225a,s*.089,.803,.359,.098,.061,.036)
      line('white',.022,[s*.142,.876,.31],[s*.193,.937,.226],[s*.233,1.059,.063])
    }
    ball('wine',0,.803,.372,.042)
  }else if(name==='Mr. 3'){
    for(const s of sides){
      for(const u of [.14,.325]){
        const stripe=[.044,.186,.33,.51,.685,.81,.903].map(y=>{
          const [,w,d]=radius(y)
          return [s*u*w/.447,y,d*Math.sqrt(1-(u/.447)**2)]
        })
        line('blue',.042,...stripe)
      }
      rod('blue',[s*.164,.901,.089],[s*.224,1.123,.042],.12,.148)
      ball('wine',s*.093,.816,.344,.111,.078,.043)
    }
    ball('gold',0,.812,.385,.048)
    for(let i=0;i<3;i++)ball('white',0,.746-i*.074,.359,.116-i*.019,.071,.047)
  }
  if(agent||has('marine cape cloak')){
    const c=has('marine')?'white':has('cloak')?'ink':accent
    const cut=capeCuts[name]
    const [ground,flare]=cut??[.173,.966]
    const hem=(ground-leg)/height
    const cloth=cut?joint(p,parts,'Cape lining',0,.92,0):p
    form(cloth,c,[[hem,flare,.54,0,-.496,1.173],[hem+.141,flare-.027,.526,0,-.471,1.192],
      [.071,.739,.459,0,-.288,1.141],[.728,.618,.453,0,-.112,1.111],[.914,.513,.339,0,-.061,.687],
      [1.029,.208,.228,0,0,.612]],{folds:14,ripple:.054,segments:72})
    for(const s of sides){

      cloth.line('gold',.021,[s*.316,.914,.127],[s*.535,.629,.03],[s*.681,.071,-.084],[s*(cut?flare*.914:.883),hem,-.28])
      ball('gold',s*.396,.905,.129,.081)
      if(has('marine pirate')){
        drum('gold',s*.501,.936,0,.186,.202,.086)
        around(12,(x,z)=>rod('gold',[s*.502+x*.184,.915,z*.185],[s*.514+x*.217,.763,z*.211],.014))
      }
    }
  }
  if(dorry)dorryClothes(p)
  else if(has('fur boa'))around(32,(x,z,i)=>{
    const c=has('boa')||['Cindry','Byron'].includes(name)?accent:name==='Jack'?'brown':name==='Charlotte Cracker'?'wine':'cream'
    const y=.941-z*.101+.018*Math.sin(i*17)
    const radius=.093+.023*Math.sin(i*7)
    ball(i%3?c:shade(c,.84),x*.483,y,z*.274,radius,.126,.118)
    rod(c,[x*.48,y,z*.27],[x*.552,y-.152-.048*Math.sin(i),z*.336],.077,.002)
  })
  if(has('boa'))for(const s of sides)for(let i=0;i<14;i++){
    const x=s*(.462+.033*i),y=.88-.063*i,z=.128-.048*i
    ball(i%2?accent:shade(accent,1.3),x,y,z,.139,.341,.11).rotation.z=s*.529
  }
  if(merry){
    drum(accent,0,.934,0,.342,.298,.137,.86)
    for(let i=0;i<3;i++){
      const y=.86-i*.091,z=radius(y)[2]+.036
      const w=.074+i*.027
      form(p,accent,[[y-.066,w,.04,0,z+.032],[y+.06,w*.47,.041,0,z-.036]])
      for(const s of sides)ball('wine',s*w*.49,y-.024,z+.052,.017)
    }
  }else if(ryuma){
    form(p,'navy',[[.761,.372,.374],[.897,.518,.451],[1.013,.39,.417],[1.111,.337,.329]],{folds:6,ripple:.043})
    sweep(p,'navy',[[.202,.934,.313,.12],[.239,.61,.341,.096],[.301,.301,.359,.088],[.59,.099,.302,.073],[.754,-.134,.179,.023]])
  }else if(!galdino&&has('scarf bow tie choker')){drum(accent,0,.934,0,.342,.298,.137,.86);for(const s of sides)ball(accent,s*.117,.823,.351,.069,.196,.054).rotation.z=s*(has('bow')?1.189:.519)}
  if(!princess&&has('beads necklace pearls'))around(21,(x,z)=>ball(name==='Vasco Shot'?'blue':has('pearls')?'white':accent,x*.357,.861-.157*z,z*(name==='Vasco Shot'?.44:.383),.055))
  if(has('cross')){box('gold',0,.63,.403,.055,.327,.036);box('gold',0,.693,.404,.224,.059,.038)}
  if(bear)bepoSuit(p,yukata,leg,height)
  else if(has('emblem circles')){
    const emblem=parts(p.group('Chest emblem',0,0,radius(.582)[2]-.327))
    emblem.ring(accent,0,.582,.349,.178,.028)
    if(has('circles')||d.name==='Bepo'){
      emblem.ball(accent,0,.583,.349,.115,.115,.03)
      for(const s of sides)emblem.ball(top,s*.044,.61,.381,.021)
      emblem.line(top,.01,[-.085,.572,.387],[0,.523,.387],[.085,.572,.387])
      around(6,(x,z)=>emblem.rod(accent,[x*.17,.582+z*.17,.354],[x*.233,.582+z*.233,.354],.021))
    }else emblem.star(accent,0,.582,.359,.127)
  }
  if(has('rope'))around(22,(x,z,i)=>ball(i%2?'purple':'white',x*.478,.174,z*.363,.105))
  if(!bear&&!king&&!queen&&!loki&&!chief&&!agent&&!merry&&!dorry&&!princess&&!blueno){
    const belt=name==='Figarland Shamrock'?'wine':has('council')&&!has('robe')?top:has('sash robe')?accent:'brown'
    drum(belt,0,.152,0,waistR+.034,waistR+.036,.167,.81)
    for(const y of [.096,.208])drum(shade(belt),0,y,0,waistR+.041,waistR+.041,.016,.817)
    if(has('sash')){
      ball(belt,-waistR,.15,.167,.116)
      for(let i=0;i<2;i++)rod(belt,[-waistR,.15,.166],[-waistR-.061-i*.163,-.527+i*.219,.277],.086,.047,5)
    }else if(!has('council')){
      box('gold',0,.155,waistR*.839+.029,.168,.135,.054)
      box('brown',0,.155,waistR*.839+.059,.101,.078,.018)
    }
  }
  for(const s of sides)for(let j=0;j<4;j++){
    const x=(open?.213:.146)*s
    if(bear||king||name==='Hannyabal'||agent||blueno||merry||['Killer','Mr. 3','Kalifa','Shakuyaku','Camie','Satori'].includes(name)||top==='skin'||open&&s===1||has('stripes apron robe braces'))continue
    const y=.339+.146*j,[,w,z]=radius(y)
    if(!['Caesar Clown','Trebol'].includes(name))ball('gold',x,y,open?.315:z*Math.sqrt(1-(x/w)**2)+.011,.023)
  }
  for(const s of sides){
    if(makino||s===1&&has('oneArm'))continue
    const arm=s*width
    const start=[arm*.383,.794,.011]
    const a=joint(parts(upper),parts,'Shoulder',...start)
    const side=s<0?0:1
    const pose=chief||king&&has('mask')?[[s*.674,.483,.14],[-s*.256,.551+s*.077,.471]]:
      agent?[[s*.571,.427,.106],[-s*.231,.604+s*.074,.461]]:
      princess?[[s*.451,.442,.193],[s*.213,.069,.392]]:
      d.basePose&&armPose(name,side,width,waist,Math.max(.35,belly*.88))
    const rest=pose?0:fit?.[4+side]??restingArms[name]?.[side]
    if(rest)a.parent.parent.rotation.z=s*rest*pi/180
    const elbow=pose?pose[0]:merry?[s*.817,s===1?.558:.514,.087]:[arm*(.528+reach),longArm?.246:.462+s*.063,combat?.154:-.051]
    const raised=s===1&&(beast||has('stitch flame fists grin'))&&!has('paws')
    const fist=pose?pose[1]:merry?(s===1?[.596,.913,.353]:[-1.01,.229,.194]):raised?[arm*.703,.71,.481]:[arm*(.512+reach),longArm?-.612:.087+s*.056,s===1?.363:.246]
    const bare=top==='skin'||(has('vest open sandals bracelet')&&!has('council')&&!['Paulie','Foxy','Jabra'].includes(name))
    const mech=has('cyborg')||has('metalArm diamond')&&s===(queen?1:-1)
    const r=width*(beast?.167:feminine?.107:combat?.145:.13)
    const sleeve=bare?skin:top
    sweep(a,sleeve,[[...start,r*1.117],[...mix(start,elbow,.364),r*1.087],
      [...mix(start,elbow,.714),r*.962],[...elbow,r*.846]],18)
    a.ball(bare?skin:top,...start,r*1.113)
    a.ball(bare?skin:top,...elbow,r*.92)
    const cuff=mech?has('cyborg')?'red':'silver':bare?skin:top
    sweep(a,cuff,[[...elbow,r*(mech?1.332:.836)],[...mix(elbow,fist,.33),r*(mech?1.454:.959)],
      [...mix(elbow,fist,.81),r*(mech?1.283:.706)],[...fist,r*(mech?1.246:.609)]],18)
    uniformArm(a,name,s,start,elbow,fist,r)
    if(ryuma){
      const hem=mix(elbow,fist,.85)
      sweep(a,'white',[[...start,.142],[...elbow,.179],[...hem,.234]])
      a.rod('ink',mix(elbow,fist,.77),hem,.236,.241)
      for(let j=-2;j<=2;j++){
        const [x,y,z]=hem
        a.rod('white',[x+j*.077,y+.067,z+.132],[x+j*.088,y-.119+.033*(j%2),z+.129],.059,0)
      }
    }
    if(has('cyborg'))a.star('sky',arm*.589,.389,.405,.137)
    if(chief){
      a.rod('white',mix(start,elbow,.261),mix(start,elbow,.647),r*1.126)
      a.rod('ink',mix(elbow,fist,.51),fist,r*1.13)
    }else if(!bare||mech||has('bracelet')){
      a.rod(mech?'silver':accent,mix(elbow,fist,.718),mix(elbow,fist,.842),r*(mech?1.38:.83),r*(mech?1.35:.793))
      a.rod(shade(cuff),mix(elbow,fist,.678),mix(elbow,fist,.713),r*(mech?1.39:.859))
    }
    if(longArm){
      const joint=mix(elbow,fist,.481)
      a.ball(skin,...joint,r)
      a.rod('gold',joint,mix(elbow,fist,.564),r*1.037)
    }
    const hand=a.group('Hand',...fist),f=parts(hand)
    if(pose)hand.rotation.z=Math.atan2(fist[0]-elbow[0],elbow[1]-fist[1])
    if(galdino&&s<0){
      const cup=parts(a.group('Teacup',fist[0]+.163,fist[1]+.021,fist[2]+.067))
      cup.profile(0x573a73,1,[-.098,0],[-.098,.074],[-.078,.071],[-.04,.116],[.066,.136],[.066,.123],[.038,.117],[.038,0])
      cup.drum('brown',0,.044,0,.119,.119,.006)
      cup.ring('gold',0,.068,0,.132,.009,true)
      cup.ring('gold',-.151,0,0,.054,.013)
    }
    if(galdino&&s>0){
      const at=mix(elbow,fist,.746)
      a.ball('teal',...at,.099,.098,.096)
      a.ball('silver',at[0],at[1],at[2]+.083,.062,.059,.023)
    }
    if(has('hook')&&s===1){f.line('gold',.044,[0,0,0],[0,-.224,.216],[.157,-.213,.26],[.177,-.041,.235]);continue}
    if(blueno&&d.look?.id==='bar')for(let j=0;j<4;j++){
      const [x,y,z]=mix(start,elbow,j*.276)
      a.ball('yellow',x,y,z+r*(1.042-j*.064),.049,.049,.024)
      a.ball('yellow',x+s*r,y,z,.024,.049,.049)
    }
    const glove=bear?'white':king||loki||chief?'black':queen&&mech?'red':blueno&&d.look?.id!=='bar'?'black':name==='Figarland Shamrock'?'wine':mech?'silver':has('gloves fists paws')?accent:skin
    hand.scale.setScalar((mech||has('paws fists')?1.31:.821)*Math.sqrt(width))
    f.ball(glove,0,0,0,.119,.149,.124)
    for(let i=0;i<4;i++){
      const taper=1-.065*i
      f.ball(glove,-s*(.026+i*.006),.081-i*.056,.08-.009*(i-1)**2,.082*taper,.04*taper,.063*taper)
    }
    f.ball(glove,-s*.104,.047,.126,.055,.086,.051).rotation.z=s*.666
    if(beast)for(let j=-1;j<=1;j++)f.rod('cream',[j*.081,-.074,.095],[j*.11,-.236,.207],.039,0)
    if(has('rings knuckles'))for(let i=0;i<3;i++)f.ring('gold',-.026*s,.073-i*.058,.114,.038,.012)
    if(has('spikes'))for(let i=0;i<4;i++)a.rod('silver',[arm*.435,.822,.016],[arm*(.528+i*.066),1.121-i*.108,.063],.073,0)
    if(!bear&&has('paws')){f.ball('pink',0,0,.143,.071,.046,.017);for(const x of [-.062,0,.062])f.ball('pink',x,.064,.139,.026)}
    if(has('claws'))for(let i=-1;i<=1;i++)f.rod('silver',[.053*i,0,.081],[.102*i,-.063,.618],.026,0)
    if(d.basePose&&name==='Ikaros Much'){
      // Anchor the extra sleeves to the ribs independently of the spear arm.
      for(let j=0;j<3;j++){
        const end=[s*(1.06+j*.075),1.273-j*.407,-.12]
        const mid=[s*.822,.967-j*.267,-.271]
        const armStart=[s*.32,.824-j*.122,-.096]
        sweep(p,top,[[...armStart,.109],[...mid,.081],[...end,.097]])
        p.rod(accent,mix(mid,end,.79),mix(mid,end,.88),.104)
        p.ball('cream',...end,.132,.115,.126)
        for(let i=0;i<4;i++)p.ball('cream',end[0]+s*.052,end[1]+.072-.048*i,end[2]+.066,.062,.032,.066)
      }
    }
    if(has('six'))for(let i=0;i<2;i++){
      const end=[s*(1.131+i*.18),.664-i*.661,-.119]
      a.line(skin,.092,start,[s*.881,.92-i*.345,-.276],end)
      parts(a.group('Octopus hand',...end)).ball(skin,0,0,0,.141)
    }
    if(has('tattoo')&&s===1){a.ring('navy',arm*.463,.655,.19,.068,.015);a.line('navy',.016,[arm*.449,.71,.188],[arm*.51,.771,.145],[arm*.42,.799,.15])}
    if(name==='Killer'){
      f.drum('navy',0,.153,0,.208,.207,.406)
      f.rod('ink',[0,.12,0],[s*.276,.12,0],.065)
      f.drum('silver',s*.273,.12,0,.098,.098,.127).rotation.z=Math.PI/2
      for(const sign of sides)sweep(f,'silver',[[s*.291,.12,0,.071],
        [s*.309,.12+sign*.22,sign*.134,.097],[s*.289,.12+sign*.481,sign*.134,.058],
        [s*.273,.12+sign*.694,-sign*.105,0]])
    }else equipment(upper,s,fist,d,a.parent)
  }
  const face=base.group('Head',0,leg+.968*height+.607*size,.017)
  face.scale.setScalar(size)
  face.rotation.y=has('sword spear')?-.159:has('grin')?.098:0
  face.rotation.z=makino?.216:d.slim?.054:0
  if(blueno){face.scale.x*=.805;face.scale.y*=1.169;face.position.y+=.129}
  if(galdino){face.scale.x*=.809;face.scale.y*=1.078;face.position.y+=.076}
  if(makino)face.position.y+=.112
  if(ryuma){
    face.position.z=.113
    face.position.y-=.058
    face.rotation.x=.279
  }
  if(name==='Raizo'){face.scale.multiplyScalar(1.61);face.position.y+=.286;face.position.z+=.119}
  if(name==='Wapol'){face.scale.multiplyScalar(1.17);face.position.y+=.117}
  if(loki)face.position.y+=.171
  if(name==='Hyogoro')face.position.z+=.128
  if(dorry){
    face.position.y+=.109
    face.rotation.y=0
    dorryHead(parts(face),d)
  }
  else if(bear)bepoFace(parts(face),yukata)
  else head(face,d)
  if(has('threeHeads'))for(const s of sides){
    const side=face.clone()
    side.position.x=s*size*1.193
    side.rotation.y=s*.433
    side.scale.setScalar(size*.812)
    root.add(side)
  }
}
