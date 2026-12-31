import {portrait} from './crew/portraits.js'
import {wardenPortrait} from './crew/wardens.js'
import {bluenoHair} from './crew/blueno.js'
import {makinoHead} from './crew/makino.js'
import {sweep} from './crew/sculpt.js'
import {castFace} from './crew/cast-face.js'
import {emperorPortrait} from './crew/emperors.js'
import {around,pi,shade,sides} from './shapes.js'

export function head(parent,d){
  if(d.basePose&&d.name==='Makino')return makinoHead(d.parts(parent),d)
  const {parts,has,hair,style,skin,accent,top}=d
  const p=parts(parent)
  const {ball,ring,rod,line,box,drum}=p
  if(d.emperor){
    emperorPortrait(p,d)
    hairdo(p,d)
    headwear(p,d.name==='Marshall D. Teach'?{...d,top:'ink'}:d)
    return
  }
  const skull=has('skull skullMask'), animal=has('bear reindeer cat dog lion rabbit sheep wolf mouse monkey goat jackal')&&d.name!=='Atlas'
  if(d.name==='Shaka'||d.name==='Edison'||d.name==='Emet'){
    const edison=d.name==='Edison', emet=d.name==='Emet'
    ball(emet?'olive':top,0,0,0,.722,.691,.628)
    ball('ink',0,-.015,.332,.709,.462,.368)
    for(const s of sides){
      ball('gold',s*.69,0,0,.122,.292,.283)
      ball('silver',s*.774,0,0,.068,.186,.19)
      if(edison){
        ring('white',s*.21,.014,.672,.093,.027)
        rod('cream',[s*.205,.452,0],[s*.52,1.193,0],.113,.16)
        ball('green',s*.52,1.193,0,.168,.27,.189).rotation.z=-s*.337
      }
      if(emet){
        line('gold',.129,[s*.44,.398,0],[s*.947,.577,0],[s*1.126,.921,.03])
        rod('gold',[s*1.126,.921,.03],[s*1.059,1.376,.116],.131,.004)
        ball('ice',s*.181,.089,.701,.054)
      }
    }
    if(edison)ball('yellow',0,-.237,.681,.314,.115,.06)
    else if(emet){
      for(let i=-3;i<=3;i++)box('silver',i*.123,-.203,.701-i*i*.014,.068,.294,.063)
    }else{
      ring('gold',-.138,0,.703,.129,.027).scale.x=.663
      box('gold',.112,0,.708,.051,.292,.031)
      rod('silver',[.635,.003,-.077],[.788,.983,-.098],.017)
      ball('red',.788,.983,-.098,.041)
    }
    return
  }
  if(d.name==='Killer'){
    hairdo(p,d)
    ball('sky',0,-.045,.076,.747,.807,.711)
    for(let i=-3;i<=3;i++){
      const x=i*.141,z=.791-.789*x*x
      line('navy',.028,[x,.584,z-.269],[x,.13,z-.019],[x,-.321,z-.06],[x,-.643,z-.25])
      for(let j=0;j<3;j++)ball('ink',x,.128-j*.142,z-.013,.039)
    }
    return
  }
  const face=skull?'cream':skin
  const sculpted=!skull&&!animal&&!has('shadow robot mask beak bird trunk')
  if(sculpted){
    castFace(p,d)
    if(style!=='bald'&&!['Gaimon','Blueno','Queen'].includes(d.name)&&!(d.basePose&&d.name==='Mr. 3'))hairline(p,d)
  }else ball(face,0,0,0,.679,.682,.624)
  if(!has('shadow')){
    for(const s of sides){
      ball(face,s*.646,-.136,0,.106,.157,.102)
      ball(shade(face),s*.666,-.139,.063,.058,.094,.044)
      if(has('triple')?s===1:has('earrings goldEars')){
        const n=has('triple')?3:1
        for(let i=0;i<n;i++){
          ring('gold',s*(.65+i*.038),-.313,.07-i*.047,.087,.018).rotation.y=s*.62
          ball('gold',s*(.65+i*.038),-.425,.07-i*.047,.028,.064,.028)
        }
      }
    }
    if(d.form!=='sulong')eyes(p,d,skull,sculpted)
    if(animal){
      const canine=has('dog wolf'),z=canine?.919:has('lion')?.847:.743
      ball('cream',0,-.278,.552,canine?.316:.284,.186,z-.552)
      ball(has('reindeer')?'blue':'ink',0,-.213,z,.094,.069,.056)
      for(const s of sides)line('ink',.012,[0,-.26,z],[s*.066,-.323,z-.009],[s*.128,-.297,z-.027])
    }else if(skull){
      ball('ink',0,-.224,.588,.043,.066,.023)
      ball('cream',0,-.45,.369,.35,.212,.14)
      line('ink',.012,[-.3,-.388,.446],[0,-.438,.519],[.3,-.388,.446])
      for(let i=-3;i<=3;i++)box('ink',i*.077,-.435,.51-.006*i*i,.012,.142,.014)
    }else{
      if(!sculpted)ball(face,0,-.17,.588,.055,.049,.054)
      if(has('clown')) ball('red',0,-.18,.647,.144)
      if(has('squareNose'))box(face,0,-.17,.9,.122,.132,.7)
      if(has('saw longNose')){
        rod(face,[0,-.17,.57],[0,-.135,1.26],.081,.052)
        ball(face,0,-.135,1.26,.051)
        if(has('saw'))for(let i=0;i<6;i++)drum(face,0,-.094,.71+.099*i,0,.052,.11)
      }
      if(has('beak bird'))rod(has('bird')?'yellow':'ink',[0,-.15,.55],[0,-.377,1.03],.151,.009)
      if(has('trunk'))line(face,.114,[0,-.16,.54],[0,-.52,.79],[.23,-.83,.81],[.32,-.7,.83])
      mouth(p,d,sculpted)
    }
    if(d.name!=='Jaygarcia Saturn'&&has('scars scarEye scar faceMark stitches')){
      const n=has('scars')?3:1
      for(let i=0;i<n;i++){
        const x=.22+(i-1)*.067
        line('wine',.016,[x+.101,.243,.516],[x+.04,.031,.58],[x-.025,-.18,.578],[x-.058,-.323,.528])
      }
    }
    if(has('stitch scarFace')){
      const x=has('stitch')?.268:0
      line('brown',.012,[x-.113,-.255,.587],[x,-.282,.581-x*.21],[x+.116,-.249,.577-x*.39])
      for(const a of [-.047,.047])line('brown',.011,[x+a,-.315,.574-x*(.241+a)],[x+a+.011,-.24,.592-x*(.235+a)])
      if(!x)for(const s of sides)line('wine',.013,[s*.11,-.25,.573],[s*.38,-.22,.479],[s*.56,-.18,.31])
    }
    if(has('whiskers')||!sculpted&&has('freckles blush'))for(const s of sides){
      if(has('blush'))ball('pink',s*.355,-.241,.471,.079,.031,.017).rotation.y=s*.56
      else for(let j=0;j<3;j++){
        const x=.274+j*.046
        if(has('whiskers'))rod('ink',[s*.19,-.28,.573],[s*.82,-.44+j*.111,.62],.009)
        else ball('brown',s*x,-.237+(j===1?.036:0),.534-j*.021,.014)
      }
    }
    if(d.name==='Gaimon'){
      for(const s of sides)sweep(p,0x342c2f,[[0,-.268,.634,.061],[s*.244,-.269,.644,.099],[s*.451,-.328,.593,.098],[s*.613,-.529,.443,.021]])
      for(let i=-6;i<=6;i++){
        const x=i*.101
        ball(0x342c2f,x,-.56+x*x*.78,.452-x*x*.76,.135,.323,.187)
        rod(0x342c2f,[x,-.659+x*x*.78,.49-x*x*.76],[x*.87,-.927+x*x*.913,.49-x*x*.76],.094,.005)
      }
    }else if(d.name!=='Blueno'&&has('beard goatee stubble')){
      if(has('stubble')){
        for(let i=-6;i<=6;i++)rod(shade(face,.31),[i*.068,-.516+i*i*.0035,.457-i*i*.0029],[i*.071,-.566+i*i*.0036,.416-i*i*.0029],.009)
      }else{
        const n=has('goatee')?1:4
        for(let i=-n;i<=n;i++){
          const x=i*.116
          ball(has('curl')?'ink':hair,x,-.542+x*x*.789,.351-x*x*.48,.114,has('goatee')?.113:.182+.076*Math.cos(i),.138).rotation.z=-x
        }
      }
    }
    if(d.name==='Zeff')for(const s of sides){
      for(let j=0;j<9;j++)ball(hair,s*(.42+.028*(j%2)),-.311-.103*j,.59,.071,.091,.066).rotation.z=j%2?.54:-.54
      drum('red',s*.431,-1.205,.59,.066,.066,.063)
    }
    if(d.name!=='Blueno'&&d.name!=='Gaimon'&&has('mustache beard crescent'))for(const s of sides){
      const c=has('crescent')?'white':hair
      const end=has('crescent')?[s*.95,.082,.52]:[s*.484,-.307,.46]
      line(c,.064,[0,-.296,.591],[s*.22,-.317,.595],end)
      rod(c,end,[end[0]*1.19,end[1]+.151,.505],.065,0)
    }
    if(has('smoke cigar')){
      const r=has('cigar')?.047:.02
      rod(has('cigar')?'brown':'white',[.113,-.343,.545],[.549,-.398,.86],r)
      ball('orange',.549,-.398,.86,r)
    }
    if(has('tusks'))for(const s of sides)rod('cream',[s*.221,-.434,.52],[s*.275,-.187,.645],.068,0)
    if(has('jaw metalJaw mask zipper')){
      ball(has('mask')?top:'silver',0,-.365,.332,.538,.275,.312)
      for(let i=-3;i<=3;i++)box('ink',i*.066,-.385,.645-.003*i*i,.025,.13,.017)
    }
  }else for(const s of sides)ring('red',s*.233,-.06,.573,.051,.016)

  hairdo(p,d)
  if(d.form!=='sulong'||has('rabbit'))headwear(p,d)
  signature(p,d)
  portraitDetails(p,d)
  wardenPortrait(p,d)
  portrait(p,d)
}

function eyes({ball,line,ring,box,rod},d,skull,sculpted){
  if(d.basePose&&d.name==='Mr. 3')return
  const {has,style,slim,hair}=d
  const fierce=has('stern scarEye scars sword cape armor open')&&!has('grin')&&!slim
  for(const s of sides){
    const x=s*.252
    const lens=(c,z,w,h,depth)=>{const o=ball(c,x,-.058,z,w,h,depth);o.rotation.y=s*.36;return o}
    if(!sculpted){
      if(skull)lens('ink',.551,.182,.194,.079)
      else if(has('blind')||has('scarEye eyePatch')&&s===1){
        line('ink',.022,[s*.11,-.076,.618],[x,-.055,.592],[s*.39,-.073,.507])
        if(has('eyePatch'))lens('ink',.6,.18,.151,.064)
      }else{
        const height=fierce?.109:slim?.155:.145
        lens('white',.558,.157,height,.067)
        const r=slim?.096:has('grin')?.059:.078
        lens(slim?'brown':'ink',.615,r,height*.75,.034)
        lens('ink',.634,r*.72,height*.62,.025)
        ball('white',x-.028,-.013,.661,.023)
        if(slim||fierce||has('lashes')){
          line('ink',.016,[s*.111,fierce?.001:.013,.619],[x,height-.064,.609],[s*.413,.045,.507])
          if(slim)rod('ink',[s*.36,.038,.548],[s*.46,.094,.49],.023,0)
        }
      }
      const brow=style==='bald'?'ink':shade(hair,.36)
      line(brow,slim?.015:.023,[s*.104,fierce?.052:.132,.617],[x,fierce?.121:.172,.571],[s*.409,.143,.482])
      if(has('curl'))ring('ochre',s*.109,.133,.614,.048,.014)
    }
    if(d.name!=='Jabra'&&has('glasses specs shades scope')&&(!has('scope')||s===1)){
      ring(has('shades scope')?'gold':'ink',x,-.061,.691,.185,.021).rotation.y=s*.19
      if(has('shades scope'))lens('ink',.667,.193,.18,.063)
      line('gold',.016,[s*.437,-.06,.646],[s*.592,-.041,.36],[s*.683,-.027,0])
    }
  }
  if((d.name!=='Jabra'||d.look?.id==='cp0')&&has('glasses specs shades'))box(has('shades')?'gold':'ink',0,-.044,.719,.178,.028,.028)
  if(has('thirdEye')){ball('white',0,.228,.592,.121,.071,.04);ball('brown',0,.228,.627,.048)}
  if(has('visor')){ball('ink',0,-.049,.463,.607,.158,.246);box('sky',0,-.044,.714,.38,.027,.02)}
}

function mouth({ball,line,rod,ring},d,sculpted){
  const {has,accent}=d
  if(!sculpted){
    if(has('grin shark teeth vampire')){
      const smile=(c,r,y,z)=>line(c,r,[-.31,-.282,.485+z],[-.18,y+.023,.531+z],[0,y,.542+z],[.18,y+.023,.531+z],[.31,-.282,.485+z])
      smile('ink',.086,-.365,0)
      smile('white',.064,-.359,.036)
      if(has('shark vampire teeth'))for(let i=-3;i<=3;i++)rod('ink',[i*.075,-.407,.601],[i*.075+.031,-.316,.616],.009)
    }else{
      line(has('lips')?'rose':'brown',has('lips')?.036:.015,[-.137,-.339,.536],[0,has('stern')?-.31:has('smile sly')?-.405:-.37,.563],[.137,-.324,.55])
    }
  }
  if(has('tongue')&&d.name!=='Charlotte Perospero')ball('rose',0,-.54,.552,.099,.228,.077)
  if(has('pacifier'))ring(accent,0,-.445,.605,.083,.027)
}

// Fit the crown to the projected human face. The back hair and headwear
// share a smaller frame with the animal and mask builders.
function hairline(p,{hair,style,has,name}){
  const hat=has('straw cap top crossHat pirate helmet viking brim bucket spotted fedora wide hat cowboy')
  const parted=['long','part','bob','braid','mane','locs','tails'].includes(style)
  const short=['shag','crop','spikes','tuft','fox','hornsHair'].includes(style)
  const pulled=['slick','bun','pony','pompadour'].includes(style)
  const shamrock=name==='Figarland Shamrock'
  const part=style==='part'?-.24:style==='bob'?.15:0
  const wrapped=has('kerchief turban')
  if(!wrapped)p.ball(hair,0,.49,-.035,.728,.456,.725)
  for(const s of sides){
    const length=shamrock?1.18:style==='bob'?.56:parted&&style!=='part'?.84:.215
    // Temple locks curve past the cheek instead of ending on the brow.
    sweep(p,hair,[[s*.42,.552,.199,.15],[s*.592,.299,.309,.159],
      [s*.645,.032,.285,.108],[s*.637,-length*.61,.323,.082],
      [s*(parted?.72:.592),-length,.388,0]],10)
    if(shamrock){
      sweep(p,shade(hair,.84),[[s*.53,.512,.289,.115],[s*.616,.091,.438,.116],
        [s*.554,-.338,.535,.081],[s*.604,-.858,.754,.06],[s*.51,-1.223,.949,0]])
    }
    if(parted&&!wrapped){
      for(let j=0;j<2;j++){
        const x=part+s*.12
        sweep(p,j?shade(hair,1.18):hair,[[x,.655,.216,.124],[x,.637+j*.071,.451,.19],
          [part*.58+s*.363,.498+j*.103,.539-j*.067,.177],
          [s*.592,.27+j*.144,.415-j*.078,.129],[s*.682,.052+j*.094,.24,0]],10)
      }
    }
  }
  if(!wrapped&&(short||pulled||style==='sweep')){
    const count=style==='crop'?11:7
    for(let i=0;i<count;i++){
      const u=i/(count-1)*2-1,x=.507*u,z=.656-.194*u*u
      const tint=i%3===1?shade(hair,1.2):hair
      if(pulled){
        sweep(p,tint,[[x,.285+.083*Math.abs(u),z,.006],[x,.546,z-.086,.117],
          [x,.788-u*u*.153,.204,.137],[x,.67-u*u*.143,-.364,0]],9)
      }else if(style==='sweep'){
        sweep(p,tint,[[.27,.61,.298,.117],[.141+x*.37,.511,.611,.154],
          [x*.622-.21,.269+.132*u,.68+.071*u,.118],[x*.531-.37,-.115+.214*u,.689+.136*u,0]],10)
      }else{
        const y=(style==='crop'?.263:style==='shag'?.047:.155)+.054*Math.sin(i*4)
        const raised=style==='spikes'&&!hat
        sweep(p,tint,[[x*.78,.565,.242,.112],[x,.514,z-.083,.144],
          [x+.041,.362,z,.093],[x-.075,y,z+.04,0]],9)
        if(raised)p.rod(tint,[x,.526,.18],[x*1.336,.971+.161*Math.cos(i*4),-.167],.18,.002)
      }
    }
  }
  if(shamrock||style==='braid'){
    const x=shamrock?.713:-.74
    for(let i=0;i<10;i++){
      const dir=i%2?1:-1
      p.ball(dir===1?hair:shade(hair,.76),x+.031*dir,.12-.114*i,.424+.042*i,.082,.107,.079).rotation.z=dir*.55
    }
    p.drum('gold',x,-.983,.811,.075,.075,.08)
    p.rod(hair,[x,-.998,.816],[x*1.07,-1.27,.912],.087,0)
  }
}

export function hairdo(p,d){
  const {ball,rod,drum,box}=p
  const {style,hair,has}=d
  if(d.name==='Gaimon'){
    ball(0x375d27,0,1.119,-.904,2.382,1.967,1.29)
    around(38,(x,z,i)=>ball(i%2?0x28451f:0x335427,x*2.031,1.127+z*1.606,-.894+.075*Math.sin(i*7),.399,.404,.728))
    ball('white',.374,.211,.534,.143,.111,.039).rotation.z=.246
    return
  }
  if(d.name==='Blueno')return bluenoHair(p,d.look)
  if(style==='bald'||d.name==='Queen')return
  if(d.basePose&&d.name==='Mr. 3'){
    ball(hair,0,.209,-.214,.704,.631,.591)
    for(const s of sides)sweep(p,hair,[[0,.764,.029,.074],[s*.451,.625,.102,.113],[s*.629,.333,.144,.122],[s*.606,-.108,.239,.027]])
    return
  }
  const long=['long','mane','locs','braid','pony','bob'].includes(style)
  const full=['afro','curls','mane'].includes(style)
  const hatted=has('straw cap top crossHat pirate helmet viking brim bucket spotted fedora wide hat cowboy')
  ball(hair,0,.241,-.102,.721,.548,.657)
  ball(hair,0,.032,-.239,.69,.661,.516)
  if(style==='candle')return
  if(style==='square')box(hair,0,.308,-.274,1.72,.88,.84)
  if(style==='flat')drum(hair,0,.61,-.02,.861,.619,.369)
  if(full){
    const r=style==='afro'?.829:hatted?.389:.604
    for(let i=0;i<3;i++)around(14,(x,z,j)=>{
      const a=r*(1-i*.11)
      if(z>.52&&(i===0||hatted))return
      ball(hair,x*a,.161+i*(hatted?.144:.215)+.04*(j%2),z*a-.19,.28+.03*Math.sin(j),.338,.295)
    })
  }
  around(26,(x,z,i)=>{
    const a=[x*.504,.48,z*.456]
    const b=[x*.686,(z>0?.025+.224*z:-.218)+.041*(i%3),z*.631]
    if(style==='spikes'||style==='shag'||style==='crop'){
      const k=style==='crop'?.075:.21
      const out=style==='spikes'?.19:.033
      b[0]+=x*out+.069
      b[1]-=k*(.55+.45*Math.sin(i*4))
      b[2]+=z*out
    }
    if(style==='part'||long||style==='sweep'){
      if(z>.81)return
      b[1]-=.171
    }
    rod(i%3?hair:shade(hair,1.24),a,b,.149,.006)
  })
  if(long){
    for(let i=-8;i<=8;i++){
      const a=i*.239
      if(style==='pony'&&Math.abs(i)>3)continue
      const x=Math.sin(a),z=-Math.cos(a)
      const l=style==='bob'?.518:d.name==='Figarland Shamrock'?1.852:1.324
      const length=l*(d.slim?1.31:style==='mane'?1.195:1)+.124*Math.cos(i*3)
      const wave=.116*Math.sin(i*2.39)
      sweep(p,i%3?hair:shade(hair,.841),[[x*.442,.529,z*.363,.157],[x*.651,.119,z*.588-.086,.191],
        [x*.712,-length*.31,z*.672-.147,.179],[x*(.821+wave),-length*.713,z*.704-.297,.141],
        [x*.984+wave,-length,z*.694-.383,0]])
      if(has('ombre'))rod('teal',[x*(.821+wave),-length*.713,z*.704-.297],[x*.984+wave,-length,z*.694-.383],.15,.006)
    }
    if(style==='braid')for(let j=0;j<7;j++)ball(hair,Math.sin(j*3.4)*.068,-.12-j*.21,-.831,.216-.016*j)
  }
  if(style==='tails')for(const s of sides){
    ball(hair,s*.735,.19,-.22,.29,.327,.278)
    ball(hair,s*.838,-.303,-.19,.233,.692,.198).rotation.z=s*.158
  }
  if(!hatted&&(style==='bun'||style==='pony'))ball(hair,0,.687,-.372,.32)
  if(style==='pompadour')ball(hair,0,.665,.361,.467,.271,.863)
  if(!hatted&&['crest','tuft','clover','moon'].includes(style)){
    for(let i=-2;i<=2;i++)ball(hair,style==='clover'?i*.24:i*.043,.759,.191*i,.146,.36,.176).rotation.z=-i*.29
  }
  if(style==='fox'||style==='hornsHair'||style==='spikes'&&!hatted)
    for(const s of sides)rod(hair,[s*.41,.423,0],[s*.765,1.002,-.145],.266,.006)
}

export function headwear({ball,box,rod,line,drum,ring,profile,star},d){
  const {has,accent,top,hair,skin}=d
  if(has('wheel')){
    ring('brown',0,.742,0,.313,.051)
    around(8,(x,z)=>rod('brown',[0,.742,0],[x*.454,.742+z*.454,0],.028))
  }
  if(has('chestnut'))ball('brown',0,.739,0,.218,.206,.201)
  if(has('beetle'))for(const s of sides)rod('ink',[s*.096,.507,0],[s*.541,1.194,.126],.211,.002)
  if(has('propeller'))for(const s of sides)ball('silver',s*.392,.799,0,.41,.068,.084)
  if(has('penguin')){ball('white',0,.692,.583,.232,.186,.12);ball('orange',0,.617,.72,.119,.052,.082)}
  if(has('snakeHair'))for(const s of sides)for(let i=0;i<3;i++){
    const x=s*(.841+.099*i),y=.71-.291*i
    line(hair,.086,[0,.578,0],[x*.829,y-.176,-.229],[x,y,0])
    ball(hair,x,y,.098,.124,.119,.167)
    ball('yellow',x,y+.034,.246,.033)
  }
  if(has('straw cowboy')){
    const c=has('straw')?'sand':'orange'
    profile(c,1,[.39,0],[.386,.826],[.403,1.056],[.439,1.126],[.476,1.126],[.433,.818],[.455,.727],[.691,.659],[.844,.555],[.91,.34],[.928,0])
    drum(has('straw')?'red':'brown',0,.556,0,.694,.748,.17)
    for(let i=0;i<5;i++)ring(shade(c,.78),0,.387+i*.009,0,.861+i*.058,.008,true)
    around(66,(x,z,i)=>rod(shade(c,i%2?.79:1.13),[x*.934,.405,z*.934],[x*1.092,.424,z*1.092],.008))
    if(has('cowboy'))for(const s of sides){
      ball('sky',s*.133,.583,.706,.117,.117,.035)
      for(const j of sides)ball('ink',s*.133+j*.039,.611,.74,.015)
      line('ink',.009,[s*.133-.047,.56,.742],[s*.133,.556+.029*s,.742],[s*.133+.047,.56,.742])
    }
  }
  if(has('cap bucket spotted crossHat top hat brim fedora wide chef wizard bonnet')){
    const c=has('pinwheel')?'cream':has('chef spotted')?'white':has('crossHat')?'sky':has('top wide fedora')?'ink':top
    const radius=has('wide wizard')?1.237:has('brim hat')?1.01:.825
    const h=has('chef top wizard')?.72:.417
    drum(c,0,.408+h/2,0,has('wizard')?0:has('top chef')?.778:.625,.738,h)
    if(!has('wizard'))ball(c,0,.401+h,0,.624,has('top')?.039:.156,.63)
    if(has('chef'))around(9,(x,z)=>ball(c,x*.563,1.13,z*.563,.267))
    if(has('cap'))ball(has('pinwheel')?'olive':accent,0,.354,.572,.643,.056,.526)
    else drum(has('crossHat')?'rose':c,0,.416,0,radius,radius*.98,.095)
    drum(has('pinwheel')?'pine':has('crossHat')?'pink':accent,0,.522,0,.729,.747,.121)
    if(has('spotted'))around(14,(x,z,i)=>ball('ink',x*.709,.562+.069*(i%3),z*.709,.072))
    if(has('crossHat nurse')){
      ball('pink',0,.664,.676,.282,.263,.083)
      for(const s of sides)box('white',0,.685,.754,.352,.091,.022).rotation.z=s*pi/4
    }else if(has('cap'))star('gold',0,.683,.681,.119)
  }
  if(has('pirate')){
    ball(top,0,.65,0,.786,.386,.664)
    for(const s of sides){
      ball(top,s*.462,.638,.35,.686,.229,.39).rotation.z=s*.277
      line('gold',.038,[0,.458,.738],[s*.652,.53,.651],[s*1.086,.806,.45])
    }
    ball('white',0,.739,.673,.167,.155,.067)
    box('white',0,.612,.692,.167,.119,.052)
    for(const s of sides)ball('ink',s*.067,.729,.738,.045)
  }
  if(has('band kerchief headband turban')){
    const c=has('turban')?'cream':accent
    for(let i=0;i<(has('turban')?4:1);i++)drum(c,0,.318+i*.13,0,.725-i*.025,.752-i*.025,.195).rotation.z=i%2?.09:-.06
    if(has('kerchief'))ball(c,0,.451,-.028,.727,d.emperor?.393:.472,.692)
  }
  if(d.name!=='Loki'&&has('viking helmet')){
    ball('silver',0,.406,0,.767,.516,.745)
    drum('gold',0,.397,0,.782,.78,.142)
    around(15,(x,z)=>ball('silver',x*.781,.396,z*.781,.029))
  }
  if(d.name!=='Loki'&&d.form!=='reversi'&&has('horns viking goat reindeer sheep')){
    for(const s of sides){
      const c=has('reindeer')?'brown':'cream'
      line(c,.091,[s*.541,.485,0],[s*.882,.609,0],[s*1.002,.849,0])
      rod(c,[s*1.002,.849,0],[s*.984,1.164,-.083],.094,.004)
      if(has('reindeer'))for(let i=0;i<2;i++)
        rod(c,[s*(.821+i*.16),.58+i*.21,0],[s*(1.16+i*.18),.745+i*.17,.054],.066,.018)
    }
  }
  if(d.name==='Shirahoshi'){
    drum('gold',0,.803,0,.491,.492,.086)
    around(12,(x,z)=>ball('gold',x*.492,.862,z*.492,.058))
    for(const s of sides)line(hair,.068,[0,.823,0],[s*.409,1.29,-.16],[s*.518,1.541,-.171],[s*.308,1.504,-.152],[0,.881,0])
  }else if(has('crown royal spire')){
    const c=has('spire')?'ink':'gold'
    drum(c,0,.765,0,.505,.465,.202)
    around(8,(x,z,i)=>{
      const h=has('spire')?1.144:.231+i%2*.094
      rod(c,[x*.426,.799,z*.426],[x*.586,.799+h,z*.586],.183,.016)
      ball(c,x*.586,.8+h,z*.586,.047)
      ball('red',x*.504,.772,z*.504,.063)
    })
  }
  if(has('bear bearEars reindeer rabbit cat jackal dog mouse wolf lion monkey phones')){
    for(const s of sides){
      const long=has('rabbit'), pointed=has('cat jackal wolf'), round=has('bear bearEars mouse monkey')
      const c=has('phones')?'gold':has('bearEars')?'white':skin
      if(pointed)rod(c,[s*.481,.418,0],[s*.66,.971,0],.252,.003)
      else{
        const y=long?.912:round?.497:.032
        const h=long?.641:round?.197:.342
        ball(c,s*.676,y,0,.199,h,.133).rotation.z=-s*.252
        ball(has('phones')?accent:'pink',s*.676,y,.075,.119,h*.766,.072).rotation.z=-s*.252
      }
    }
  }
  if(has('goggles shadesUp sleepMask maskUp')){
    ring('brown',0,.349,0,.721,.052,true)
    for(const s of sides){
      ring('gold',s*.236,.369,.723,.177,.034)
      ball('navy',s*.236,.369,.723,.176,.164,.062)
      ball('ice',s*.236-.047,.419,.772,.049,.021,.017).rotation.z=.62
    }
  }
  if(has('clown'))for(const s of sides)ball('rose',s*.375,-.24,.461,.086,.04,.031)
  if(has('hood veil'))ball(top,0,.067,-.354,.82,.836,.641)
  if(has('apple')){ball('red',0,.723,0,.412,.153,.411);rod('brown',[0,.747,0],[.061,1.069,0],.048)}
  if(has('pinwheel')){
    rod('silver',[0,.83,0],[0,1.31,0],.025)
    around(4,(x,y,i)=>{
      const blade=ball(i%2?'yellow':'red',x*.16,1.31+y*.16,.046,.09,.18,.029)
      blade.rotation.z=.42-i*pi/2
      blade.rotation.y=.35
    })
    ball('gold',0,1.31,.062,.058)
  }else if(has('spikeHead antenna')){
    rod('silver',[0,.618,0],[0,1.14,0],.131,.02)
    ball(accent,0,1.155,0,.082)
  }
  if(has('petals')){
    // Crocus has a bald crown with long lilac locks flaring behind the ears.
    for(const s of sides){
      for(let i=0;i<6;i++){
        const y=.5-i*.139
        const root=[s*.465,y,-.19],bend=[s*.771,y-.078,-.23]
        rod('lilac',root,bend,.136,.154)
        ball('lilac',...bend,.155)
        rod('lilac',bend,[s*(1.025+.044*(i%2)),y-.197,-.252],.153,.005)
      }
      ball('white',s*.34,-.279,.599,.366,.081,.082).rotation.z=s*.054
    }
    for(let i=0;i<2;i++)ball('silver',0,-.629-i*.309,.612,.162-i*.05,.209,.154)
  }else if(has('plume pins flower')){
    const c=has('plume')?'white':'rose'
    around(6,(x,z)=>ball(c,.55+x*.138,.383+z*.138,.474,.074,.073,.051))
    ball('gold',.55,.383,.504,.077)
    if(has('plume pins'))for(let i=0;i<3;i++)rod(c,[.55,.383,.31],[.953+i*.112,1.237-i*.135,0],.093,.006)
  }
  if(has('bubble')){
    const dome=ball('ice',0,.026,0,1.024)
    dome.name='Air bubble'
    dome.material=dome.material.clone()
    Object.assign(dome.material,{transparent:true,opacity:.175,depthWrite:false})
    ring('gold',0,-.741,0,.702,.069,true)
  }
}

// Work in the accessory frame so the crest, masks and side locks follow the jaw.
function signature(p,d){
  const {name,hair,skin}=d
  if(name==='Charlotte Perospero'){
    p.drum('purple',0,1.176,0,.81,.77,.193)
    around(12,(x,z,i)=>p.ball(i%2?'yellow':'pink',x*.738,1.315,z*.738,.134,.217,.132))
    sweep(p,'rose',[[0,-.441,.621,.119],[.051,-.777,.848,.11],[.28,-1.052,.885,.076],[.408,-.934,.84,.025]])
    p.rod(skin,[0,-.146,.557],[0,-.25,1.06],.085,.024)
  }
  if(name==='Bartolomeo')for(let j=-4;j<=4;j++){
    const z=j*.139
    sweep(p,'green',[[0,.44,z*.78,.184],[0,1.065-j*j*.017,z,.204],[0,1.72-j*j*.042,z-.356,0]])
  }
  if(name==='Neptune')for(let j=-6;j<=6;j++){
    const x=j*.089
    sweep(p,hair,[[x,-.537+.61*x*x,.282,.146],[x*1.173,-.862,.536,.154],[x*1.524,-1.485+j*j*.013,.672,.125],[x*1.621,-1.813+j*j*.021,.619,0]])
  }
  if(name==='Who’s-Who'){
    p.ball('red',0,.35,.023,.752,.652,.688)
    for(const s of sides){
      p.rod('red',[s*.408,.701,.018],[s*.788,1.208,-.101],.229,0)
      p.ball('ink',s*.251,-.044,.667,.201,.102,.049).rotation.z=s*.283
      p.ball('white',s*.235,-.044,.709,.096,.033,.014).rotation.z=s*.283
      p.rod('cream',[s*.469,-.185,.49],[s*.569,-.758,.772],.093,0)
    }
  }
  if(name==='Chaka'){
    p.drum('gold',0,.427,0,.74,.743,.122)
    for(const s of sides)p.rod('navy',[s*.424,.465,0],[s*.571,1.209,-.094],.203,0)
  }
  if(name==='Jabra'){
    for(const s of sides){
      sweep(p,hair,[[s*.362,.568,.069,.118],[s*.748,.893,.018,.116],[s*1.059,.478,-.011,0]])
      if(d.look?.id==='cp0')p.ball(0x872741,s*.252,-.038,.724,.218,.088,.034).rotation.z=s*.308
    }
    sweep(p,'ink',[[0,-.566,.497,.104],[0,-.79,.723,.061],[0,-1.019,.867,0]])
    for(const s of sides)p.line('ink',.023,[0,-.277,.656],[s*.381,-.329,.613],[s*.691,-.247,.469])
  }
  if(name==='Jack')for(const s of sides)sweep(p,'cream',[[s*.466,-.572,.201,.153],[s*1.027,-.853,.664,.162],[s*1.463,-.597,.968,.122],[s*1.652,.418,1.039,0]])
  if(name==='Gecko Moria'){
    for(let i=-5;i<=5;i++)p.rod('wine',[i*.091,.441,.067],[i*.136,1.337-.023*i*i,-.268],.156,0)
    for(let i=0;i<6;i++)p.rod('ink',[-.072,-.693-i*.091,.436],[.067,-.734-i*.091,.437],.017)
  }
  if(name==='Caesar Clown'||name==='Charlotte Brûlée'||name==='Hody Jones'){
    const c=name==='Hody Jones'&&d.form!=='overdose'?'white':hair
    for(const s of sides)for(let i=0;i<8;i++){
      const x=.498+.085*i
      sweep(p,i%2?c:shade(c,.78),[[s*.474,.468-i*.099,-.168,.181],[s*x,.816-i*.213,-.376,.224],
        [s*(x+.152),.54-i*.261,-.42,.156],[s*(x+.347),.691-i*.263,-.092,0]])
    }
  }
  if(name==='Foxy'||name==='Magellan')for(const s of sides){
    sweep(p,'ink',[[s*.224,.474,0,.259],[s*.574,.844,-.061,.259],[s*.966,1.498,-.128,0]])
    if(name==='Magellan')p.rod(skin,[0,-.15,.502],[0,-.361,1.171],.126,.04)
  }
  if(name==='Trebol'&&d.form!=='revealed'){
    p.rod(skin,[0,-.129,.582],[0,-.462,.941],.091,.066)
    p.ball(d.top,0,-.622,.981,.062,.197,.058)
  }
  if(name==='Hyogoro'&&d.form!=='restored')for(let i=-2;i<=2;i++)
    sweep(p,'sky',[[i*.193,.444,0,.196],[i*.208,.977,.14,.181],[i*.213,1.457-.061*i*i,-.346,0]])
}

function portraitDetails(p,{name,hair,basePose}){
  const {ball,line,drum,rod}=p
  if(name==='Pearl'){
    ball('silver',0,.539,0,.739,.442,.695)
    ball('ice',0,.759,.518,.207)
    p.ring('ink',0,.759,.643,.183,.022)
  }
  if(name==='Mr. 3'){
    line(hair,.061,[0,.714,0],[.052,.896,0],[.089,1.012,0])
    sweep(p,hair,[[-.542,1.628,0,0],[-.186,1.986,0,.085],[.316,1.956,0,.084],
      [.457,1.698,0,.084],[.278,1.487,0,.089],[-.152,1.452,0,.074]])
    sweep(p,hair,[[-.152,1.452,0,.074],[.333,1.386,0,.093],[.477,1.104,0,.105],
      [.267,.927,0,.084],[-.245,.97,0,.064],[-.796,1.009,0,0]])
    for(const s of sides){
      if(basePose){
        const rim=p.ring('ink',s*.257,-.061,.644,.198,.018)
        rim.scale.y=.475
        rim.rotation.y=s*.28
        ball(0x356780,s*.257,-.061,.644,.198,.087,.031).rotation.y=s*.28
        line('silver',.017,[0,-.041,.735],[s*.448,-.023,.598],[s*.678,.016,.005])
        continue
      }
      ball(0x356780,s*.257,-.061,.675,.198,.087,.031).rotation.z=s*.121
      line('silver',.017,[0,-.041,.707],[s*.448,-.023,.702],[s*.678,.016,.005])
    }
    ball(hair,-.152,1.452,0,.103)
  }
  if(name==='Jaygarcia Saturn'){
    drum('ink',0,.631,0,.576,.702,.411,.953)
    ball('white',0,-.034,-.381,.694,.679,.498)
    ball('white',0,-.586,.342,.601,.426,.418)
    for(const s of sides){
      for(let i=0;i<5;i++){
        const z=.278-i*.214
        sweep(p,'white',[[s*.496,.501,z,.157],[s*.641,.074,z,.186],
          [s*(.886+i*.023),-.267,z,.168],[s*.976,-.486,z,.136],[s*.852,-.52,z,.027]])
      }
      for(let j=0;j<5;j++){
        const y=.472-j*.206,x=s*(.592+j*.067),z=.392-j*.033
        ball('white',x,y,z,.196,.134,.203)
        ball(0xb7bac4,x,y,z+.179,.104,.081,.033)
        ball('white',x,y,z+.195,.069,.048,.029)
      }
      ball('white',s*.243,-.329,.646,.349,.144,.158).rotation.z=s*.24
    }
  }
  if(name==='Topman Warcury'||name==='Marcus Mars'){
    const mars=name==='Marcus Mars'
    for(const s of sides){
      const tip=mars?[[s*.373,-.698,.711,.113],[s*.348,-1.364,.674,0]]:
        [[s*.827,-.327,.637,.133],[s*1.056,-.176,.58,.087],[s*1.083,.076,.524,0]]
      sweep(p,'white',[[0,-.328,.646,.086],[s*.333,-.399,.711,.156],...tip])
    }
    if(mars)for(let i=-2;i<=2;i++)
      sweep(p,'white',[[i*.185,-.443,.385,.157],[i*.147,-.812,.514,.152],[i*.13,-1.62+i*i*.133,.472,0]])
  }
  if(name==='Shepherd Ju Peter')for(let i=-7;i<=7;i++){
    const x=i*.076
    rod(hair,[x,-.575+x*x,.473-x*x*.68],[x,-.696+x*x,.456-x*x*.68],.061,.019)
  }
  if(name==='Figarland Garling')for(const s of sides){
    sweep(p,hair,[[0,s*.31,-.23,.55],[0,s*.956,.237,.422],[0,s*1.221,1.04,.228],[0,s*.913,1.925,0]])
    ball(hair,s*.56,-.188,-.16,.135,.471,.354)
    rod(hair,[s*.391,-.056,-.174],[s*1.202,.383,-.454],.224,0)
  }
}
