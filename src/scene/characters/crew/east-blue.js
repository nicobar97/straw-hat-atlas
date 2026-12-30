import {possessions,swordFinish} from '../../../data/treasures.js'
import {lookFor} from '../../../data/wardrobe.js'
import {goldenRifle} from './golden-rifle.js'
import {emit,hakiSparks} from '../effects.js'
import {gearByKey} from '../../../data/gear-shapes.js'
import {feral} from './feral.js'
import {technique,specialLeg,tired} from './techniques.js'
import {Vector3} from 'three'
import {boot,trimTorso} from './outfits.js'
import {fourthGear} from './fourth.js'
import {pumpingShin,shoulder,gearBody,gearArm,vapor,flameHair,joyHair,cloudMantle} from './gears.js'
import {pi,sides,shade,around} from '../shapes.js'
import {joint,stance,form,sweep,limb,fist,shoe,sash,trousers,strip,mix,ink,skin,tan,brass} from './sculpt.js'
import {portrait} from './portrait.js'

function strawHat(g,parts){
  const hat=parts(g).group('Straw hat',0,.282,0)
  hat.rotation.z=-.109
  hat.rotation.x=-.083
  const p=parts(hat),straw=0xe7ac51
  form(p,straw,[[-.024,.001],[-.016,.631],[.011,.854],[.034,.918],[.055,.926],[.07,.91],[.049,.835],[.034,.519],
    [.156,.512],[.267,.478],[.37,.412],[.451,.318],[.507,.207],[.536,.097],[.543,.001]],{segments:80})
  form(p,0xbd2027,[[.042,.527],[.094,.526],[.159,.52],[.196,.51]],{segments:80})
  p.ring(0x951f20,0,.052,0,.524,.008,true)
  p.ring(0xf5c675,0,.051,0,.922,.013,true)
  for(let i=0;i<8;i++){
    const r=.531+i*.049
    p.ring(shade(straw,.74),0,.031+.024*(i/8)**2,0,r,.005,true)
    p.ring(shade(straw,.68),0,-.015+.043*(i/8)**3,0,r,.004,true)
  }
  around(84,(x,z,i)=>{
    const y=.198+.018*Math.sin(i*9)
    p.rod(shade(straw,.603),[x*.506,y,z*.506],[x*.489+.016*z,y+.052,z*.489-.016*x],.004)
    p.rod(shade(straw,.758),[x*.765,.043,z*.765],[x*.91,.06,z*.91],.004)
  })
}

export function chest(p,c,w,scar){
  form(p,c,[[3.64,.329,.216],[4.042,.351,.239],[4.449,.36,.226],[4.838,.446,.264],[5.212,w,.309],[5.454,w,.287],[5.577,.357,.22],[5.75,.181,.158],[6.291,.158,.14]])
  const pen=shade(c,.416)
  for(const s of sides){
    p.line(pen,.007,[s*.021,5.079,.311],[s*.188,5.035,.304],[s*.428,5.095,.226])
    p.line(pen,.009,[s*.011,5.427,.303],[s*.119,5.469,.294],[s*.293,5.512,.23])
    for(let i=0;i<3;i++){
      const y=4.293+i*.216,z=.218+i*.016
      p.line(shade(c,.591),.006,[s*.027,y,z+.02],[s*.138,y-.02,z+.014],[s*.243,y+.023,z-.026])
    }
  }
  if(scar==='X')for(const s of sides){
    sweep(p,0xb85239,[[s*.358,5.471,.22,.006],[s*.244,5.311,.296,.045],[0,5.027,.325,.061],[-s*.16,4.812,.263,.043],[-s*.295,4.572,.212,.004]])
    for(let i=0;i<6;i++)p.rod(0x9c422f,[s*(.237-.082*i),5.24-.097*i,.332-i*.012],[s*(.164-.082*i),5.309-.097*i,.336-i*.012],.006)
  }
  if(scar==='slash'){
    const a=[-.317,5.507,.251],b=[.336,4.799,.242]
    p.line(0x834035,.019,a,[-.14,5.314,.317],[.08,5.106,.324],b)
    for(let j=0;j<12;j++){
      const [x,y]=mix(a,b,j/12),z=.259+.079*Math.sin(j/12*pi)
      p.rod(pen,[x-.034,y-.027,z],[x+.035,y+.031,z],.007)
    }
  }
}

export function jacket(p,c,zoro=false){
  const w=zoro?.714:.599
  form(p,c,[[3.733,.481,.329,0,0,.849],[3.954,.447,.331,0,0,.749],[4.32,.427,.291,0,0,.837],
    [4.739,w*.814,.311,0,0,.728],[5.111,w,.361,0,0,.712],[5.442,w,.343,0,0,.622],
    [5.566,.465,.277,0,0,.658],[5.719,.219,.206,0,0,.867]],{folds:11,ripple:.033})
  for(const s of sides){
    const seam=[[s*.353,3.737,.223],[s*.316,4.344,.224],[s*.328,4.771,.241],[s*w*.658,5.131,.276],[s*w*.597,5.461,.283],[s*.175,5.712,.136]]
    p.line(shade(c),.019,...seam)
    if(s===-1)for(const [x,y,z] of seam.slice(1,5))p.ball(brass,x-.031,y,z,.037,.04,.031)
    if(!zoro)strip(p,shade(c,.76),seam,seam.map(([x,y,z])=>[x+s*.054,y+.022,z-.014]))
    if(zoro)strip(p,shade(c,.75),seam.slice(2),[[s*.415,4.801,.238],[s*.587,5.217,.233],[s*.474,5.548,.286],[s*.207,5.831,.161]])
  }
}

// Gear 3 recoil keeps the adult hat and loose clothes on a shortened frame.
function shrunkenLuffy(p,parts,look){
  const red=look?.top??0xb62521,shorts=look?.bottom??ink
  const head=portrait(p,parts,'Luffy',skin,[0,1.96,.128],1.22,'small',look)
  head.scale.x*=1.13
  head.scale.y*=.89
  head.rotation.set(.053,-.094,-.046)
  strawHat(head,parts)
  const hat=head.getObjectByName('Straw hat')
  hat.rotation.set(.028,0,.027)
  hat.scale.set(.981,1.28,1.047)
  hat.position.y=.185
  form(p,skin,[[1.19,.25,.19],[1.45,.309,.193],[1.59,.208,.16],[1.8,.14,.13]])
  form(p,red,[[.651,.436,.302],[.729,.437,.299],[1.17,.339,.244],[1.412,.36,.226,0,0,.21],
    [1.525,.285,.18,0,0,.68],[1.584,.192,.14,0,0,.81]],{folds:9,ripple:.032})
  p.line(shade(red,.55),.009,[0,.663,.31],[0,1.16,.253],[0,1.31,.24])
  for(let i=0;i<4;i++)p.ball(brass,-.031,.752+i*.149,.306-i*.018,.028)
  for(const s of sides){
    const z=-s*.139,x=s*.277
    shoe(p,parts,x,z,s,skin,'sandal',.86)
    limb(p,skin,[x,.14,z],[x,.53,z],[[0,.087],[.6,.096],[1,.105]])
    limb(p,shorts,[s*.173,.82,0],[x,.319,z],[[0,.179],[.37,.242],[.76,.217],[1,.199]])
    limb(p,'cream',[x,.293,z],[x,.392,z],[[0,.197],[.31,.223],[.82,.228],[1,.208]])
    if(look?.has('pocket'))p.box(shorts,x+s*.139,.548,z,.087,.148,.198)
    const hand=s>0?[.208,.688,.429]:[-.317,.733,-.314]
    sweep(p,skin,[[s*.258,1.412,0,.084],[s*.342,1.393,.014,.108],
      [s*.371,1.071,s*.159,.082],[...mix([s*.371,1.071,s*.159],hand,.64),.09],[...hand,.072]])
    fist(p,parts,hand,skin,1.07,-s*.275).scale.x*=-s
  }
}

export function luffy(parent,parts,gear='base',look){
  const golden=gear==='goldenrifle'
  const skyStrike=golden&&look?.id==='sky'
  if(golden)look??=lookFor('Monkey D. Luffy','look-sky')
  const shape=gearByKey.get(gear)
  const move=shape?.variant?gear:null
  if(move==='feral'||move==='feralbolt')return feral(parent,parts,move==='feralbolt')
  if(move){
    gear=shape.parent
    if(gear==='g4'&&!['partial','spent'].includes(move)){
      const style=['kingcobra','blackmamba'].includes(move)?'snakeman':'g4'
      return fourthGear(parent,parts,style,strawHat,look,move)
    }
  }
  if(gear==='small')return shrunkenLuffy(parent,parts,look)
  if(!move&&['g4','snakeman','tankman'].includes(gear))return fourthGear(parent,parts,gear,strawHat,look)
  const giant=gear==='giant'
  const fifth=gear==='g5'&&move!=='aged'||giant
  const crouch=gear==='g2'&&!move,third=golden||gear==='g3'||move&&!fifth,night=gear==='nightmare'
  const skin=gear==='g2'?0xf78e81:tired(move)?0xe5ab87:night?0x73aecb:0xffbd8f
  const oldSuit=move==='aged'&&look?.has('tech')
  const ratio=oldSuit?.605:move==='aged'?.394:move==='spent'?.481:giant?.824:crouch?.433:third?.651:night?.643:.765
  let [p,upper]=stance(parent,parts,3.89,ratio,1.116)
  const has=tag=>look?.has(tag)
  const vest=has('vest')||has('boxing')||has('cuffs')
  const red=fifth?0xfafaff:look?.top??0xc71929,blue=oldSuit?0xa71828:fifth?0xf1f1fc:look?.bottom??(night?0x36457b:0x3363bc)
  for(const s of sides){
    if(oldSuit){
      const x=s*.854,z=s*.352
      const suit=parts(p.group('Egghead suit'))
      const hip=[s*.194,3.911,0],knee=[s*.74,2.053,z+.25]
      sweep(suit,red,[[...hip,.276],[...mix(hip,knee,.42),.289],[...knee,.216],[x,1.127,z,.195],[x,.438,z,.166]])
      limb(suit,brass,hip,knee,[[.269,.302],[.331,.296]])
      const mount=p.group('Boot',x,0,z)
      mount.scale.y=1.48
      boot(parts(mount),0,0,'red',1.336)
      continue
    }
    if(move&&specialLeg(p,parts,move,s,skin,blue,ratio))continue
    const skip=fifth&&!giant&&s<0&&!['baseball','muscle','cymbal','goggles'].includes(move)
    const x=golden?(s<0?-2.48:.96):s*(giant?(s>0?.896:1.168):fifth?(skip?1.429:move?.813:.321):crouch?1.269:third?1.146:.834)
    const z=golden?(s<0?1.41:-1.52):giant?s*.853:skip?-.047:crouch?s*.792:third?s*.873:fifth?s*.222:0
    const knee=golden?(s<0?[-1.24,4.54,1.14]:[-.25,1.83,-.25]):giant?(s>0?[.902,2.067,1.174]:[-.682,2.089,-.379]):skip?[-1.075,3.551,1.039]:crouch?[s*1.013,s>0?3.527:1.482,z+.814]:third?[s*.953,s>0?2.51:1.82,z+.572]:[s*.642,2.117,z+.067]
    const ankle=[x,golden?(s<0?3.04:1.56):skip?2.185:.201,z]
    const leg=skin
    if(crouch)pumpingShin(p,skin,ankle,knee)
    else if(night)limb(p,leg,ankle,knee,[[0,.139],[.17,.132],[.473,.207],[.694,.226],[.878,.178],[1.09,.194]])
    else if(giant)limb(p,leg,ankle,knee,[[0,.127],[.186,.119],[.496,.158],[.707,.201],[.915,.164],[1.08,.175]])
    else limb(p,leg,ankle,knee,[[0,.106],[.207,.096],[.534,.134],[.731,.167],[.896,.145],[1.097,.157]])
    const foot=giant&&has('tech')?null:shoe(p,parts,x,z,s,leg,'sandal',giant?1.245:night?1.19:1)
    if(golden){
      foot.rotation.set(s<0?-.85:1.28,s<0?-.89:.25,s<0?-.33:.1)
      foot.position.set(...ankle).sub(new Vector3(0,.216,-.008).applyQuaternion(foot.quaternion))
      p.ball(skin,...knee,.17,.265,.17)
    }
    if(giant&&s<0&&foot)foot.rotation.y=-.615

    if(has('tech')||has('north')){
      const shoeMount=p.group('Boot',x,skip?1.968:0,z)
      if(skip)shoeMount.rotation.x=.964
      boot(parts(shoeMount),0,0,has('north')?'brown':'red',1.336)
    }
    if(has('pocket')){
      const [px,py,pz]=mix([s*.186,3.934,0],knee,.542)
      p.box(shade(blue,1.35),px+s*.271,py,pz,.138,.371,.342)
    }
    if(skip){
      foot.position.y=1.968
      foot.rotation.x=.964
    }
    if(crouch)foot.scale.y=1.57
    const hip=[s*.186,3.934,0]
    // Shape the cloth in a uniform frame so the crouch cannot flatten the roll.
    const frame=p.group('Shorts leg')
    frame.scale.y=1.116/ratio
    const cloth=parts(frame),local=([x,y,z])=>[x,y/frame.scale.y,z]
    const waist=local(hip),joint=local(knee)
    if(crouch||skip||night){
      const r=night?.193:.161
      cloth.ball(skin,...joint,r,r*1.09,r)
    }
    if(fifth)limb(cloth,blue,waist,joint,[[0,.274],[.206,.339],[.477,.353],[.712,.326],[.827,.376],[.951,.328],[1,.244]])
    else limb(cloth,blue,waist,joint,[[0,.267],[.146,.318],[.446,.298],[.659,.311],[.753,.299],[.826,.329],[.945,.332],[1,.284]])
    limb(cloth,'white',waist,joint,[[.856,.333],[.906,.365],[.989,.347],[1,.13]])
    const hem={east:.808,bark:.758,grove:.77,prison:.803,ford:.784}[look?.id]
    if(hem){
      limb(cloth,shade(blue,.69),waist,joint,[[hem,.317],[hem+.021,.327]])
      if(look.id==='grove'||look.id==='east')limb(cloth,shade(blue,1.31),waist,joint,[[hem-.052,.314],[hem-.023,.317]])
      if(look.id==='ford'||look.id==='prison'){
        const [x,y,z]=mix(waist,joint,.593)
        if(s===(look.id==='ford'?1:-1)){
          p.box(shade(blue,.75),x,y,z+.291,.266,.239,.038).rotation.z=s*.163
          p.line('cream',.012,[x-.117,y+.062,z+.318],[x,y+.018,z+.318],[x+.117,y+.062,z+.318])
        }
      }
    }
    const cuff=cloth.group('Shorts cuff',...mix(waist,joint,.951))
    const trim=parts(cuff)
    const axis=new Vector3(...waist).sub(new Vector3(...joint)).normalize()
    cuff.quaternion.setFromUnitVectors(new Vector3(0,1,0),axis)
    around(23,(x,z,i)=>{
      const r=.339+.008*Math.cos(i*5)
      trim.ball(i%3?'white':0xe1e5ec,x*r,.016*Math.sin(i*7),z*r,.054,.079+.013*Math.cos(i*9),.056)
    })
    for(let i=0;i<3;i++)p.line(shade(blue),.009,[s*.053,3.67-i*.087,.26],[s*.318,3.558-i*.11,.307],[s*.445,3.525-i*.114,.267])
  }
  form(p,blue,[[3.448,.01],[3.507,.278,.263],[3.694,.467,.329],[3.864,.468,.321],[3.906,.223,.201]])
  p=upper
  if(night)gearBody(p,skin)
  else{
    if(oldSuit){
      p.ball(red,0,3.911,0,.481,.328,.356)
      p.drum(skin,0,5.858,0,.164,.174,.47)
      form(p,red,[[5.382,.468,.376],[5.574,.55,.437],[5.737,.47,.379],[5.782,.321,.242]])
    }else chest(p,skin,.519,look?.early?null:'X')
    if(!has('boxing')&&!has('cuffs')){
      if(look&&!vest&&!has('cape')&&!fifth){
        form(p,red,[[3.71,.499,.36],[4.51,.435,.291],[5.16,.571,.355],[5.46,.578,.342],[5.68,.22,.186]])
      }else jacket(p,red)
      if(look)trimTorso(p,look)
    }
  }
  const solemn=look?.mood==='solemn'||look?.mood==='grief'
  const styling=solemn?look.mood:tired(move)?move:move==='partial'?'g3':giant?'g5':gear
  const face=portrait(p,parts,'Luffy',skin,[0,night?6.31:6.127,crouch?.155:.037],night?1.128:1.062,gear==='g5'&&fifth?'laugh':styling,look)
  face.rotation.y=giant?-.052:crouch?.295:third?-.658:0
  face.rotation.x=third?-.171:giant?.069:fifth?-.335:0
  face.rotation.z=giant?-.089:fifth?-.207:gear==='base'?-.051:0
  const backHat=solemn||golden||move==='aged'||['beasts','armor','boxing','gladiator','north','bandage','desert'].some(has)
  if(backHat){
    const depth=move==='aged'?.418:has('boxing')?.105:has('north')||has('beasts')?.57:has('armor')?.381:.249
    const back=p.group('Hat cord',0,move==='aged'?5.323:4.994,-depth)
    back.rotation.x=-pi/2
    strawHat(back,parts)
    for(const s of sides)p.line('brown',.019,[s*.426,5.38,-depth-.289],[s*.327,5.692,-.15],[s*.207,5.728,.053],[0,5.601,.277])
    if(has('boxing')){
      p.star(0x346284,0,5.206,.318,.174)
    }
  }else if(gear==='base'||crouch||gear==='g3'||move&&!fifth)strawHat(face,parts)
  else{
    const back=night?.631:.339
    const hat=p.group('Back strap',0,5.069,-back+.125)
    hat.rotation.x=-pi/2
    hat.scale.setScalar(.874)
    strawHat(hat,parts)
    for(const s of sides)p.line('brown',.024,[s*.426,5.38,-back-.122],[s*.327,5.692,-back*.472],[s*.207,5.728,.053],[0,5.601,.277])
    if(fifth)joyHair(parts(face))
    else flameHair(parts(face),styling)
  }
  if(fifth){
    form(p,0x8546ba,[[3.731,.482,.343],[3.798,.542,.387],[3.995,.507,.349],[4.157,.461,.328]],{folds:11,ripple:.034})
    for(let i=0;i<4;i++)p.line(0xb179e3,.014,[-.464,3.813+.056*i,.152],[-.186,3.782+.068*i,.351],[.153,3.838+.071*i,.358],[.457,3.966+.052*i,.167])
    p.ball(0x944cce,.472,3.967,.197,.15,.166,.144)
    for(const s of sides)sweep(p,s>0?0xa164d5:0x8144b4,[[.472,3.967,.19,.116,.057],[.797,3.761,.126,.153,.056],
      [1.124,3.444+s*.081,-.057,.162,.055],[1.437+s*.129,3.465+s*.225,-.364,.16,.056],[1.731+s*.154,3.702+s*.298,-.338,.093,.041]])
    if(move!=='silhouette')cloudMantle(p,giant)
  }else if(oldSuit)form(p,brass,[[3.855,.503,.358],[3.933,.495,.357]])
  else if(!look?.early)sash(p,night?0xffd75a:look?.trim??0xffc526,3.941,night?.767:.532,night?.549:.372)
  if(giant){
    for(const s of sides){
      strip(p,red,[[s*.213,5.699,.164],[s*.361,5.503,.263],[s*.404,5.184,.292]],
        [[s*.284,5.747,.13],[s*.481,5.558,.229],[s*.404,5.184,.294]])
    }
    const torso=face.parent
    torso.rotation.x=.187
    torso.position.y+=3.89*(1-Math.cos(.187))
    torso.position.z-=3.89*Math.sin(.187)
  }
  if(crouch){
    // Pivot the torso about the hips while keeping both soles grounded.
    const torso=face.parent
    torso.rotation.x=.737
    torso.position.y+=3.89*(1-Math.cos(.737))
    torso.position.z-=3.89*Math.sin(.737)
    face.rotation.x=-.681
  }
  if(golden){
    face.rotation.set(skyStrike?-.44:-.26,.87,.19)
    return goldenRifle(p,parts,skin,skyStrike)
  }
  if(move)return technique(p,parts,move,gear,face,skin,red,vest,look)
  if(gear!=='base'){
    for(const s of sides)gearArm(p,parts,gear,s,skin,red,vest)
    if(crouch)vapor(p,gear)
    return
  }
  for(const s of sides){
    const guard=s<0&&backHat&&!has('boxing')
    const a=[s*.508,5.36,0]
    const b=guard?[-1.084,4.819,.183]:s<0?[-1.126,5.729,.121]:[.969,4.544,.042]
    const end=guard?[-.862,5.382,.731]:s<0?[-.71,6.446,.348]:[.537,4.039,.327]
    p=shoulder(upper,parts,s,a)
    if(has('boxing')){
      p.ball('red',...end,.285,.323,.269)
      p.ball(0xc51e2d,end[0]-s*.188,end[1]-.061,end[2]+.082,.137,.172,.143)
      limb(p,0xa31728,b,end,[[.687,.201],[.827,.209]])
      limb(p,'white',b,end,[[.59,.189],[.831,.188]])
    }
    if(has('band')||has('cuffs'))limb(p,has('band')?ink:'silver',b,end,[[.674,.155],[.861,.143]])
    if(vest)limb(p,skin,a,b,[[-.13,.17],[0,.202],[.33,.151],[1.12,.141]])
    else sweep(p,red,[[s*.363,5.441,0,.178],[...a,.244],[...mix(a,b,.65),.176],[...b,.184],[...mix(b,end,.231),.197],[...mix(b,end,.369),.177]],24)
    if(!vest)limb(p,shade(red,1.171),b,end,[[.253,.187],[.319,.219],[.418,.207],[.441,.127]])
    limb(p,skin,b,end,[[vest?0:.392,.137],[.613,.131],[.871,.087],[1,.098]])
    if(has('boxing'))continue
    if(guard)fist(p,parts,end,skin,1.116,.362)
    else if(s===1)fist(p,parts,end,skin,1,-.619)
    else{
      p.ball(skin,...end,.116,.122,.115)
      for(let j=0;j<4;j++){
        const x=-.82+j*.049
        sweep(p,skin,[[x,6.461,.377,.036],[x+.012,6.553,.428,.03],[x+.089,6.619+.007*j,.435,.024],[x+.108,6.625,.4,.009]])
      }
      p.rod(skin,[-.682,6.439,.42],[-.584,6.514,.476],.051,.032)
    }
  }
}

function katana(p,parts,at,angle,weapon,drawn,bite=false){
  const {color:c,guard}=weapon?swordFinish(weapon):{color:ink}
  const g=p.group('Katana',...at),q=parts(g)
  g.userData.weapon=weapon
  g.rotation.order='ZYX'
  g.rotation.z=angle
  g.rotation.x=drawn?.672:.59
  q.drum(bite?'white':'brown',0,.418,0,.071,.071,.822)
  for(let i=0;i<13;i++){
    q.drum(bite?0xccc6b8:c,0,.059+i*.057,0,.079,.079,bite?.014:.038).rotation.z=i%2?.28:-.28
  }
  for(const y of [.022,.81,-.141])q.drum(brass,0,y,0,.082,.084,.063)
  if(guard==='clover')around(3,(x,z)=>q.ball('gold',x*.115,0,z*.115,.14,.038,.14))
  else q.drum('gold',0,0,0,.209,.204,.059)
  q.drum('brown',0,.034,0,.179,.179,.015)
  around(9,(x,z)=>q.ball('gold',x*.151,.049,z*.151,.028))
  if(drawn){
    strip(q,guard==='black'?0x19152a:0x35384b,[[.087,0,0],[.112,-1.384,0],[.292,-3.117,0]],[[-.077,0,0],[-.019,-1.384,0],[.292,-3.117,0]])
    q.line('silver',.018,[-.077,0,0],[-.019,-1.384,0],[.292,-3.117,0])
  }else{
    sweep(q,c,[[0,0,0,.091],[.027,-1.45,0,.088],[.172,-2.841,0,.077],[.177,-2.907,0,.003]])
    for(let j=0;j<5;j++)q.drum(brass,0,-.184-j*.051,0,.094,.094,.016)
    q.ball('gold',.17,-2.844,0,.083,.087,.081)
  }
  return g
}

function zoroTorso(p,green,look,robe){
  chest(p,tan,.619,look?.id==='east'?null:'slash')
  if(robe||look.has('open'))jacket(p,green,true)
  else form(p,green,[[3.89,.499,.364],[4.592,.448,.297],[5.157,.652,.365],[5.451,.666,.354],[5.641,.349,.221],[5.693,.211,.183]])
  if(look)trimTorso(p,look,.648,.371)
  if(look?.id==='training')for(let j=0;j<5;j++){
    const s=j%2?1:-1,y=4.703+j*.17
    p.line('cream',.038,[-.464,y-.123*s,.235],[0,y,.371],[.464,y+.123*s,.259])
  }
  if(look?.id==='grove')form(p,look.trim,[[5.408,.665,.37],[5.49,.628,.345],[5.647,.36,.235]])
  form(p,0x597c34,[[4,.425,.324],[4.12,.484,.378],[4.555,.492,.372],[4.576,.404,.274]],{folds:28,ripple:.039})
}

export function zoro(parent,parts,key,look,stop=look?.stop??34){
  const [,second,third]=possessions('Roronoa Zoro',stop).swords.map(item=>item.name)
  let [p,upper]=stance(parent,parts,3.96,0.79,1.125)
  const green=look?.top??0x214b3a
  const robe=!look||look.has('robe')||look.has('kimono')
  const sleeve=look?.has('tank')?tan:green
  for(const s of sides){
    if(look?.has('tech'))boot(p,s*.768,0,green)
    shoe(p,parts,s*.768,0,s,ink)
    limb(p,ink,[s*.768,.19,0],[s*.5,2.21,0],[[0,.135],[.398,.139],[.477,.199],[.52,.184],[.57,.212],[1,.233]])
  }
  if(!robe){
    for(const s of sides)limb(p,ink,[s*.5,2.21,0],[s*.227,3.98,0],[[-.04,.245],[.59,.288],[1,.293]])
    form(p,ink,[[3.491,.361,.252],[3.761,.515,.344],[4.15,.473,.315]])
  }else{
  form(p,green,[[1.192,.993,.573],[1.29,.975,.569],[2.53,.723,.461],[3.46,.577,.396],[3.964,.475,.362],[4.325,.431,.329]],{folds:16,ripple:.056})
  p.line(shade(green),.018,[-.464,1.235,.519],[-.322,2.581,.43],[-.179,3.976,.348])
  for(let i=0;i<5;i++){
    const x=-.353+i*.036,y=1.891+i*.393,z=.494-.025*i
    p.line(brass,.027,[x-.071,y+.057,z],[x,y,z+.017],[x+.094,y+.009,z])
    p.ball(brass,x+.078,y+.012,z+.013,.044)
  }
  }
  p=upper
  if(key==='asura')return asura(p,parts,look,green,sleeve,robe,second,third)
  zoroTorso(p,green,look,robe)
  if(!look?.early)sash(p,look?.has('sash')?look.trim:0x872137,3.921,.579,.398)
  const shoulder=[-.595,5.353,0],elbow=[-1.171,5.057,0],hand=[-.796,6.014,.127]
  p=joint(upper,parts,'Sword shoulder',...shoulder)
  sweep(p,sleeve,[[...shoulder,.261],[...mix(shoulder,elbow,.614),.214],[...elbow,.206],[...mix(elbow,hand,.327),.205]],24)
  limb(p,tan,elbow,hand,[[.267,.154],[.436,.175],[.654,.146],[1,.093]])
  limb(p,sleeve,elbow,hand,[[.243,.211],[.321,.244],[.407,.229],[.418,.159]])
  katana(p,parts,[-.581,5.802,-.062],.886,stop>=5&&stop<7?'Wado Ichimonji':second,true)
  fist(p,parts,hand,tan,1.08,-.816)
  p=upper
  sweep(p,sleeve,[[.489,5.395,0,.217],[.658,5.318,0,.235],[.791,4.691,0,.176],[.766,4.528,0,.226],[.757,4.402,0,.201]])
  p.drum(ink,.729,5.048,0,.237,.235,.176)
  for(const j of sides)p.rod(ink,[.869,5.042,0],[1.228,5.016+.123*j,0],.111,.006)
  p.rod(tan,[.757,4.465,0],[.531,3.679,.255],.156,.091)
  fist(p,parts,[.535,3.569,.283],tan)
  if(stop<5||stop>=7)katana(p,parts,[-.463,3.938,.338],.654,'Wado Ichimonji')
  if(third||stop<5)katana(p,parts,[-.527,3.82,.383],1.012,third)
  portrait(p,parts,'Zoro',tan,[0,6.139,.021],1,key,look)
}

export function sanji(parent,parts,key,look){
  let [p,upper]=stance(parent,parts,4.04,0.8,1.129)
  const suit=look?.top??0x14162d,shirt=look?.trim??0xdfac3e
  const kick=key==='diable'||key==='ifrit'
  // Keep the aura over the hips even when the striking foot swings above the head.
  upper.group('Haki anchor',0,4.04,0)
  if(kick)parent.parent.userData.motionMargin=key==='ifrit'?1.24:1.13
  const pants=look?.bottom??suit
  for(const s of sides){
    let leg=p
    if(kick&&s===1){
      const blue=key==='ifrit'
      const hip=p.group('Kick',.221,4.047,0)
      hip.rotation.set(blue?-.24:-.39,-.32,blue?2.16:1.28,'YZX')
      leg=parts(parts(hip).group('Striking leg',-.221,-4.047,0))
      if(blue)hakiSparks(leg,[.51,.25,.24],.43)
      for(let j=0;j<20;j++){
        const a=j*2.39,y=.041+j*.094
        const x=.509-.062*y+.154*Math.sin(a),z=.179*Math.cos(a)+(j<4?.236:.032)
        emit(leg,'fire',x,y,z,.287,blue?1.074:.716,blue?'sky':'red',blue?'ice':'yellow')
        if(blue&&j%4===0)emit(leg,'bolt',x,y,z,.211,.812,'sky','white',[x+.281,y+.41,z+.321])
      }
    }
    if(look?.has('tech'))boot(leg,s*.331+.179,0,suit,1.09)
    trousers(leg,parts,pants,{hip:4.047,spread:.331,slim:true,lean:.179,legs:[s]})
  }
  if(kick){
    const shift=upper.parent.position.y
    upper.parent.rotation.z=key==='ifrit'?.457:.173
    upper.parent.position.set(4.04*Math.sin(upper.parent.rotation.z),shift+4.04*(1-Math.cos(upper.parent.rotation.z)),0)
  }
  p=upper
  form(p,suit,[[3.628,.443,.291],[3.752,.45,.318],[4.212,.344,.236],[4.501,.338,.227],[5.226,.518,.302],[5.493,.591,.275],[5.592,.403,.206],[5.654,.144,.144]],{folds:8,ripple:.014})
  p.drum(skin,0,5.791,0,.145,.186,.455,.97)
  for(const s of sides){
    const a=[s*.506,5.389,0],b=s===1?[.909,4.495,-.156]:[-.651,4.51,.028],e=[s*.398,4.104,.198]
    const casual=look?.id==='sky'||look?.id==='grove'
    const serving=look?.mood==='serving'
    const sleeve=serving?joint(p,parts,'Serving arm',...a):p
    sleeve.ball(suit,...a,.182,.161,.181)
    if(casual){
      sweep(p,suit,[[...a,.182],[s*.585,5.191,.01,.154],[...b,.136]])
      limb(p,skin,b,e,[[0,.127],[.32,.154],[.942,.091]])
      limb(p,suit,b,e,[[-.073,.168],[.082,.182],[look.id==='sky'?.28:.17,.166]])
    }else sweep(sleeve,suit,[[...a,.182],[s*.585,5.191,.01,.154],[...b,.127],[...mix(b,e,.143),.158],[...mix(b,e,.827),.098]],24)
    if(!casual)limb(sleeve,shirt,b,e,[[.808,.102],[.901,.097]])
    if(serving)sleeve.group('Hand',...e)
    sleeve.ball(skin,...e,.092,.146,.069).rotation.z=-s*.473
    p.line(shade(suit,2.4),.017,[s*.421,4.191,.176],[s*.271,3.949,.247])
    for(let j=0;j<3;j++)p.ball('gold',s*(.147+j*.011),4.102+j*.343,.245+.013*j,.045,.045,.019)
    strip(p,shirt,[[s*.138,5.821,.137],[s*.274,5.497,.341],[0,4.971,.327]],[[0,5.561,.322],[0,5.361,.354],[0,4.971,.327]])
    strip(p,shade(suit,1.64),[[s*.237,5.588,.254],[s*.367,5.307,.253],[s*.101,4.871,.312]],[[s*.168,5.481,.352],[s*.128,5.275,.336],[s*.101,4.871,.312]])
  }
  p.rod(ink,[0,5.491,.389],[0,5.013,.334],.063,.036)
  if(look)trimTorso(p,look,.562,.341)
  if(look?.has('wedding'))p.ball('red',.287,5.245,.34,.087)
  if(look?.has('kimono')){
    form(p,suit,[[.985,.674,.465],[3.43,.524,.356],[4.18,.462,.313]],{folds:18,ripple:.033})
    form(p,shirt,[[.982,.688,.476],[1.113,.679,.468]],{folds:18,ripple:.033})
  }
  const pocket={baratie:1,train:2,lobby:3,bark:4}[look?.id]
  if(pocket){
    p.line(shade(suit,2),.024,[.219,5.106,.291],[.432,5.147,.193])
    for(let i=0;i<pocket;i++)p.ball(shirt,.253+i*.042,5.153+.012*i,.279-i*.019,.041,.067,.017).rotation.z=-i*.22
  }
  const face=portrait(p,parts,'Sanji',skin,[0,6.173,0],.974,key,look)
  face.rotation.z=kick?-.215:.092
}

// All three apparitions pivot at the same belt. Build complete upper bodies
// before posing their arms so every shoulder stays on its own rib cage.
function asura(p,parts,look,green,sleeve,robe,second,third){
  const belt=3.96
  for(const side of [0,-1,1]){
    const pivot=p.group('Asura torso',side*.159,belt,side?-.143:.164)
    pivot.rotation.set(side?-.143:.253,side*1.72,-side*.39,'ZXY')
    const body=parts(pivot).group('Torso',0,-belt,0)
    const q=parts(body)
    zoroTorso(q,green,look,robe)
    const head=portrait(q,parts,'Zoro',tan,[0,6.139,.021],1,'asura',look)
    head.quaternion.copy(pivot.quaternion).invert()
    head.rotateY(side*1.18)
    head.rotateX(side?.04:.16)
    const mouth=parts(head)
    const dir=side||1
    const bite=mouth.group('Bite',0,-.322,.379)
    bite.rotation.z=side?-side*.41:.095
    bite.rotation.y=side?-side*.48:-.12
    const wado=katana(parts(bite),parts,[dir*.387,0,0],dir*pi/2,'Wado Ichimonji',true,true)
    wado.rotation.x=0
    bite.scale.set(1,.741,.741)
    const inverse=pivot.quaternion.clone().invert()
    const local=point=>new Vector3(...point).sub(pivot.position)
        .applyQuaternion(inverse).sub(body.position).toArray()
    // Use the common stance coordinates to keep the nine blades separated.
    for(const s of sides){
      const outer=side===-s
      const x=side||s
      const elbow=!side?s<0?[-.035,5.024,1.022]:[.67,4.647,.757]:outer?[x*1.156,4.68,.189]:[x*1.163,5.883,-.977]
      const hand=!side?s<0?[.758,5.437,1.263]:[-.163,4.11,1.043]:outer?[x*2.068,4.484,.527]:[x*1.787,x<0?6.019:6.514,-.719]
      const angle=!side?s<0?2.798:-1.67:outer?x*2.636:x*1.378
      const bent=local(elbow),grip=local(hand)
      const start=[s*.539,5.352,0]
      const arm=parts(q.group('Asura arm'))
      sweep(arm,sleeve,[[...start,.259],[...mix(start,bent,.417),.227],[...bent,.182],[...mix(bent,grip,.297),.203]])
      limb(arm,sleeve,bent,grip,[[.171,.207],[.255,.239],[.335,.221],[.36,.137]])
      limb(arm,tan,bent,grip,[[.279,.144],[.463,.168],[.721,.133],[1,.099]])
      const mount=arm.group('Sword grip',...grip)
      mount.quaternion.copy(inverse)
      mount.rotateY(x*(outer?-.39:side?.493:-.18))
      const held=parts(mount)
      const wrap=s<0?second:third
      const blade=katana(held,parts,[.395*Math.sin(angle),-.395*Math.cos(angle),0],angle,wrap,true)
      blade.rotation.x=0
      fist(held,parts,[0,0,0],tan,1.103,angle)
    }
  }
  sash(p,look?.early?0x597c34:0x872137,3.951,.647,.446)
}
