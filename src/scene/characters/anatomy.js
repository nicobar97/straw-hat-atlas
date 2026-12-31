import {around,shade,sides} from './shapes.js'
import {form,sweep,fist} from './crew/sculpt.js'
import {head} from './head.js'

// The pelvis and shoulders are independent. Changing height alone stretches
// the face, weapons and footwear on the old small and giant bodies.
const proportions={
  // Independent leg, shoulder, waist and portrait proportions keep
  // similar uniforms readable in silhouette without stretching faces.
  Shachi:[1.67,.993,.857,.491],Penguin:[1.414,1.022,.991,.527],
  'Jean Bart':[1.50,1.52,1.19,.47],Zambai:[1.346,1.24,.91,.548],
  Boo:[1.563,1.46,1.01,.481],Igaram:[1.247,1.275,1.188,.579],
  Kashii:[1.38,1.876,1.535,.538],Gerd:[1.875,1.427,1.097,.493],
  'Mr. 5':[1.39,1.03,.921,.487],Vito:[2.045,.956,.796,.47],
  Johnny:[1.76,1.01,.823,.448],Yosaku:[1.47,1.121,.891,.513],
  'Thalassa Lucas':[1.13,1.107,1.122,.558],'Aruyutayan V':[1.44,.893,.922,.563],
  Banchina:[1.48,.806,.764,.523],Bluegrass:[1.054,.891,.986,.62],
  Bluejam:[1.267,1.378,1.104,.539],Bulldog:[1.55,1.334,1.125,.48],
  'Charlotte Daifuku':[1.65,1.532,1.04,.472],Chew:[1.897,.965,.784,.496],
  Doll:[1.823,.926,.735,.46],Domino:[1.699,.776,.694,.47],
  Dosun:[1.237,1.495,1.175,.551],'Dr. Tsukimi':[.884,.832,.918,.688],
  'Figarland Shamrock':[1.898,1.29,.926,.45],Fukurou:[.87,1.412,1.839,.566],
  Fullbody:[1.637,1.247,.913,.493],Gyogyo:[1.314,1.497,1.125,.528],
  Hamburg:[1.075,1.318,1.079,.562],Harald:[1.561,1.916,1.422,.539],
  Hina:[1.845,.823,.714,.444],Kalgara:[1.795,1.466,.913,.463],
  Killingham:[1.851,1.135,.907,.493],Koza:[1.749,.948,.831,.46],
  Kumashi:[1.097,1.564,1.531,.735],Marguerite:[1.526,.87,.731,.498],
  Nako:[1.376,.911,.948,.539],
  Pekkori:[1.11,1.069,1.131,.598],Pickles:[1.347,1.506,1.041,.542],
  'Portgas D. Rouge':[1.691,.788,.773,.466],Pound:[.99,1.577,1.962,.574],
  Ririka:[1.473,.868,.857,.523],'Saint Jalmack':[1.277,1.318,1.453,.553],
  Shalria:[1.887,.796,.71,.452],'Shimotsuki Kozaburo':[1.401,1.077,.947,.509],
  Shoujou:[1.767,1.372,.985,.558],Shu:[1.713,1.072,.903,.496],
  Shura:[1.475,1.061,.948,.481],Spandine:[1.803,.992,.873,.457],
  Squard:[1.708,1.337,.937,.455],Stansen:[1.439,1.711,1.232,.611],
  Stelly:[1.365,.926,.924,.553],Toto:[1.294,.815,.86,.514],
  'Vice Admiral Tosa':[1.49,1.418,1.133,.463],'Vinsmoke Sora':[1.572,.736,.699,.504],
  Jerry:[2.315,1.027,.822,.456],'Terry Gilteo':[1.709,.927,.834,.48],
  Hack:[1.32,1.43,1.018,.49],Vergo:[1.79,1.25,.875,.462],
  'Don Krieg':[1.62,1.52,1.114,.43],Pearl:[1.14,1.487,1.36,.428],
  Kalifa:[2.11,.778,.722,.411],Jabra:[1.76,1.187,.839,.422],
  'Basil Hawkins':[1.94,.994,.793,.424],Killer:[1.82,1.33,.87,.434],
  'Capone Bege':[.935,1.48,1.793,.536],Kuroobi:[1.54,1.41,.917,.432],
  Satori:[.741,1.684,2.079,.41],Foxy:[1.18,1.04,1.16,.592],
  Wyper:[1.751,1.162,.891,.431],Paulie:[1.68,1.076,.923,.446],
  Spandam:[1.82,.991,.868,.449],Shakuyaku:[1.964,.79,.747,.409],
  'Mr. 3':[1.61,.91,.84,.454],'Jaygarcia Saturn':[1.17,1.39,1.58,.51],
  'Marcus Mars':[2.05,.975,.86,.432],'Topman Warcury':[1.2,1.53,1.71,.518],
  'Ethanbaron V. Nusjuro':[1.78,.98,.89,.451],'Shepherd Ju Peter':[1.71,1.25,1.03,.453],
  'Figarland Garling':[1.73,1.09,.92,.452],
  'Gecko Moria':[1.16,1.51,2.24,.49],Magellan:[1.47,1.63,1.48,.5],
  'Hody Jones':[1.59,1.44,1.04,.569],Jack:[1.34,1.95,1.47,.66],
  'Caesar Clown':[1.85,.89,.764,.54],Trebol:[1.013,1.49,1.84,.564],
  'Scratchmen Apoo':[1.99,.926,.826,.46],Neptune:[1.604,2.13,1.896,.776],
  'Charlotte Perospero':[2.05,.852,.714,.497],Bartolomeo:[1.67,1.104,.832,.518],
  'Charlotte Cracker':[1.67,1.293,.85,.474],'Who’s-Who':[1.689,1.317,.91,.521],
  'Sanjuan Wolf':[.997,1.831,2.035,.681],Wadatsumi:[.91,1.764,2.377,.744],
  'Black Maria':[2.141,1.183,.903,.593],Hyogoro:[.744,1.006,1.1,.618],
  'Charlotte Smoothie':[2.284,.942,.785,.478],Jozu:[1.282,1.916,1.525,.512],
  'Jaguar D. Saul':[1.654,1.58,1.452,.609],Killer:[1.637,1.362,.947,.491],
  'Basil Hawkins':[1.984,.948,.81,.452],Loki:[2.032,1.722,1.223,.547],
  'Dr. Kureha':[1.841,.744,.617,.476],King:[1.963,1.301,.926,.479],
  Queen:[1.102,1.675,1.998,.532],Ulti:[1.81,.807,.711,.516],
  'Capone Bege':[.916,1.281,1.571,.568],Pica:[1.471,2.035,1.382,.499],
  'Charlotte Pudding':[1.67,.788,.694,.499],Bepo:[1.159,1.175,1.227,.631]
}
export function frame(d,standard){
  if(d.name==='Miss Merry Christmas')return d.form==='base'?[.68,1.32,1.93,.621]:[.958,1.229,1.461,.696]
  const [leg,width,waist,size]=proportions[d.name]??standard
  if(d.has('barrel chestBox'))return [1.207,width,waist,size]
  if(d.form==='sulong')return [leg*1.126,width*1.158,waist*.956,size*1.043]
  if(d.form==='female')return [1.737,.895,.799,.511]
  if(d.form==='adult')return [1.81,1.14,.92,.491]
  if(d.form==='drained'||d.form==='revealed')return standard
  if(d.form==='disease')return d.name==='Shachi'?[1.812,.83,.72,.461]:[1.676,.811,.741,.489]
  if(d.form==='before')return [1.161,1.396,1.766,.627]
  if(proportions[d.name])return [leg,width,waist,size]
  const heavy=d.has('armor hammer axe fists'),fencer=d.has('sword spear trident'),young=d.build==='kid'||d.build==='tiny'
  return [leg*(young?.94:fencer?1.088:heavy?.974:1.034),width*(heavy?1.091:d.slim?.977:1.036),waist*(d.slim?.924:heavy?1.041:.964),size*(young?1.025:heavy?.92:.955)]
}

export function birdBody(root,d){
  const {name,parts}=d,p=parts(root),harpy=name==='Monet'
  const h=harpy?1.79:1.074,c=harpy?'mint':'white'
  form(p,'white',harpy?[[1.54,.16],[1.76,.413,.303],[2.034,.254,.187],[2.541,.438,.319],[2.784,.34,.206],[3.13,.124]]:[[.724,.067],[1,.692,.618],[1.649,.92,.781],[2.28,.738,.512],[2.77,.425,.384],[3.021,.239]])
  const g=p.group('Head',0,harpy?3.215:3.09,.135),a=parts(g)
  if(harpy){
    g.scale.setScalar(.519)
    head(g,{...d,skin:'peach'})
    form(p,'green',[[1.564,.349,.27],[1.732,.424,.328],[1.874,.39,.295]],{folds:18,ripple:.046})
    p.line('gold',.021,[-.296,2.721,.126],[0,2.443,.332],[.296,2.721,.126])
  }else{
    a.ball('white',0,0,0,.605,.593,.581)
    sweep(a,'gold',[[0,-.074,.34,.292],[0,-.128,.801,.202],[0,-.197,1.128,.116],[0,-.329,1.228,0]])
    a.line('brown',.018,[-.166,-.218,.599],[0,-.236,1.124],[.166,-.218,.599])
    a.drum('ink',0,.809,0,.596,.474,.71)
    a.drum('ink',0,.502,0,.873,.862,.088)
    a.drum('red',0,.627,0,.51,.509,.143)
    form(p,'navy',[[.864,.877,.705,0,-.138,.55],[1.61,.989,.852,0,0,.43],[2.274,.823,.618,0,0,.493],[2.668,.496,.446,0,0,.201]],{folds:12,ripple:.036})
    for(let i=0;i<4;i++)p.ball('gold',0,1.289+i*.267,.793-.032*(i-1)**2,.048)
    p.ball('red',0,2.468,.618,.14)
  }
  for(const s of sides){
    if(!harpy){
      a.ball('white',s*.243,.113,.491,.181,.177,.081)
      a.ball('ink',s*.226,.109,.563,.043,.105,.032)
      a.rod('ink',[s*.079,.191,.548],[s*.414,.302,.395],.046,.029)
      p.ball('red',s*.223,2.48,.561,.247,.166,.117).rotation.z=s*.277
      for(let j=0;j<4;j++)a.rod('white',[s*.379,.177-j*.128,0],[s*.774,.396-j*.192,-.233],.162,0)
    }
    const x=s*(harpy?.357:.46)
    sweep(p,'gold',[[s*.212,h,.011,.158],[x,h*.679,.135,.112],[x,h*.346,-.124,.077],[x,.138,.051,.089]])
    for(let i=-1;i<=1;i++)sweep(p,'gold',[[x,.158,0,.083],[x+i*.118,.082,.296,.057],[x+i*.173,.031,.453,.019]])
    for(let i=0;i<13;i++){
      const t=i/12
      sweep(p,i%2?c:shade(c,.869),harpy?[[s*.311,2.606,0,.143],[s*.964,2.592-t*.479,-.148,.163],[s*(2.619-t*1.507),2.89-t*1.686,-.499,0]]:[[s*.581,2.239,-.169,.234],[s*(.868+t*.264),1.915,.227-t*.542,.242],[s*(.984+t*.482),.991+t*.71,-.049-t*.617,0]])
    }
  }
}

export function ironGiant(root,d){
  const p=d.parts(root),rust=0x9a6636,steel=0x435467
  form(p,steel,[[1.064,.42],[1.258,.913,.592],[2.19,1.178,.837],[2.689,.984,.728],[2.91,.51,.48]])
  for(let j=0;j<4;j++)p.drum(j%2?rust:'ink',0,1.15+j*.128,0,.994,.96,.091,.702)
  const g=p.group('Head',0,3.126,.079)
  g.scale.setScalar(.827)
  head(g,d)
  p.ring(rust,0,2.163,.816,.404,.066)
  p.drum('ink',0,2.163,.802,.379,.38,.107).rotation.x=Math.PI/2
  for(const s of sides){
    const x=s*.631
    p.box(steel,x,.204,.169,.839,.409,1.148)
    p.drum('ink',x,.772,0,.321,.352,.921)
    p.drum(steel,x,.59,0,.396,.437,.609)
    p.ball(rust,x,.909,.279,.319,.318,.142)
    p.ball(rust,s*1.266,2.442,0,.592,.537,.627)
    p.rod('ink',[s*1.21,2.324,0],[s*1.817,1.361,.217],.271)
    p.drum(steel,s*1.769,1.364,.217,.42,.49,.933)
    for(let j=0;j<3;j++)p.drum(rust,s*1.769,1.026+j*.321,.217,.497-.029*j,.5-.029*j,.074)
    fist(p,d.parts,[s*1.769,.741,.281],steel,2.036).scale.x*=-s
    around(10,(x,z)=>p.ball('gold',s*1.266+x*.551,2.427,z*.581,.066))
  }
}
