import {emit,hakiSparks} from './effects.js'
import {Box3,Vector3} from 'three'
import {workshop,sides,around,color} from './shapes.js'
import {giantScene} from './transform.js'
import {sweep,form,fist} from './crew/sculpt.js'
import {wings,clouds} from './beasts.js'

const elements={
  smoke:['white','silver'],gas:['violet','purple'],shinokuni:['white','lilac'],fire:['orange','yellow'],
  magma:['red','ink'],swamp:['brown','olive'],snow:['white','ice'],sand:['sand','ochre'],
  ice:['ice','sky'],light:['yellow','white'],soot:['ink','gray']
}
function flame(p,c,core,x,y,z,r){
  emit(p,'fire',x,y,z,r*1.35,r*4.63,c,core)
  emit(p,'spark',x+r*.23,y+r*2,z,r*.144,r*3.68,core)
}
function bolt(p,x,y,z,c){
  emit(p,'bolt',x,y,z,.243,.83,c,'white')
}
// Keep contact effects on the hand or weapon. Use the measured body
// for plumes that surround the entire figure.
function element(p,key,root,parts){
  const [c,d]=elements[key]
  const hands=root.getObjectsByProperty('name','Hand')
  if(key==='fire'){
    const pipe=parts(root.getObjectByName('Equipment'))
    for(let i=0;i<13;i++){
      const a=i*2.39
      flame(pipe,c,d,.094*Math.sin(a),-.13+i*.12,.1*Math.cos(a),.16+i*.007)
    }
    const palm=parts(hands.at(-1))
    around(12,(x,z,i)=>flame(palm,c,d,x*.19,-.15,z*.19,.18+.04*Math.sin(i)))
    return
  }
  if(key==='magma'){
    const hand=hands.at(-1)
    hand.scale.multiplyScalar(1.86)
    paint(hand,'red')
    const palm=parts(hand)
    around(11,(x,z,i)=>{
      const h=.03*Math.sin(i)
      palm.ball(i%2?'ink':'wine',x*.12,h,z*.12,.06,.11,.06)
      palm.line('orange',.012,[x*.15,h-.09,z*.15],[x*.19,h,z*.19],[x*.15,h+.07,z*.15])
      flame(palm,c,'orange',x*.16,h,z*.16,.09)
    })
    return
  }
  if(key==='light'){
    const palm=parts(hands.at(-1))
    emit(palm,'glint',0,.12,.26,.8,.8,c,d)
    around(7,(x,y)=>palm.rod('yellow',[0,.12,.26],[.67*x,.12+.67*y,.26],.028,0))
    for(let j=0;j<23;j++){
      const x=.38*Math.sin(j*2.4),z=.38*Math.cos(j*2.4)
      emit(p,'glint',x,-2.5+j*.1,z,.14,.2,c,d)
    }
    return
  }
  if(key==='smoke'||key==='gas'){
    const gas=key==='gas'
    for(const s of sides)for(let i=0;i<18;i++){
      const t=i/17,r=.22+.13*t
      const x=s*(.34+.23*Math.sin(t*7)+.21*t),z=.37*Math.cos(t*7)
      emit(p,'smoke',x,-.54-(gas?1.98:1.27)*t,z,r,r,d,c)
      if(gas)emit(p,'smoke',s*.34*t,-2.36,z,.44,.38,d,c)
      else emit(p,'smoke',s*(.34+.27*t),-.58+.68*t,-.32-.72*t,r*.79,r*.81,d,c)
    }
    const palm=parts(hands.at(-1))
    for(let i=0;i<12;i++)emit(palm,'smoke',.17*Math.sin(i),i*.07,.19*Math.cos(i),.24,.32,d,c)
    return
  }
  if(key==='sand'){
    for(let i=0;i<68;i++){
      const t=i/67,a=t*19,r=.48+.37*(1-t)**2
      const x=r*Math.sin(a),z=r*Math.cos(a)
      emit(p,'dust',x,-2.56+1.66*t,z,.109,.06,c,d)
      emit(p,'dust',x*1.2,-2.48+1.68*t,z*1.2,.046,.12,c,d)
    }
    const palm=parts(hands[0])
    around(13,(x,z,i)=>emit(palm,'dust',x*.23,.4*Math.sin(i),z*.23,.14,.21,c,d))
    return
  }
  if(key==='ice'){
    const legs=parts(root.getObjectByName('Lower body'))
    for(const s of sides)for(let i=0;i<11;i++){
      const t=i/10,x=s*(.533-.31*t),z=.062*Math.sin(t*Math.PI)
      const a=i*2.39
      legs.rod(i%3?c:d,[x,.28+3.31*t,z],[x+s*.43*Math.sin(a),.78+3.31*t,z+.46*Math.cos(a)],.151,0,5)
    }
    return
  }
  const wide=key==='shinokuni'?1.39:1
  for(let i=0;i<24;i++){
    const a=i*2.4,t=i/24,y=-2.41+t*1.69,r=wide*(.63-.29*Math.sin(t*3.14))
    const x=r*Math.sin(a),z=r*Math.cos(a)*(1-.73*t)-.21*t
    if(key==='shinokuni'||key==='soot'){
      const radius=(.281+.061*Math.cos(i))*wide
      emit(p,'smoke',x,y,z,radius,radius,d,c)
      if(key==='soot'&&i%5===0)for(const s of sides)p.ball(c,x*1.93+s*.18,y+.71,z,.241,.077,.146).rotation.z=s*.48
    }else p.ball(i%4?c:d,x,y,z,(.226+.062*Math.cos(i))*wide)
    if(key==='snow')emit(p,'flake',x*1.73,y+.87,z*1.73,.051,.77,c)
  }
  if(key==='swamp')p.ball(c,0,-2.61,0,1.66,.111,1.32)

}
export const animalBases=new Set(['anaconda','cobra','spider','gyuki'])
function legs(p,key){
  const hide={spider:'rose',gyuki:'ink',anaconda:'green',cobra:'orange'}[key]
  const wide=key==='spider'||key==='gyuki'
  form(p,hide,[[-1.64,wide?.87:.49,wide?.92:.48],[-1.31,wide?.73:.51,.58],[-1.07,.514,.423],[-.89,.438,.364]])
  form(p,'gold',[[-1.09,.541,.448],[-1.023,.512,.423]])
  if(key==='spider'||key==='gyuki'){
    const c=key==='spider'?'rose':'ink'
    p.ball(c,0,-1.86,0,1.04,.72,1.21)
    for(const s of sides){
      for(let i=0;i<4;i++){
        const z=1.36-i*.91,x=s*(2.27-Math.abs(z)*.32)
        sweep(p,c,[[s*.6,-1.83,z*.36,.18],[x,-1.03,z,.128],[x*1.29,-2.67,z*1.47,0]])
        p.ball('gold',x,-1.03,z,.139)
      }
      p.ball('yellow',s*.29,-1.76,1.14,.161,.096,.073)
      p.rod('cream',[s*.19,-1.92,1.11],[s*.14,-2.24,1.32],.087,0)
      if(key==='gyuki')p.rod('ink',[s*.24,.14,0],[s*.9,.84,0],.18,0)
    }
    if(key==='gyuki')clouds(p,'ink')
  }else{
    const c=key==='cobra'?'orange':'green'
    sweep(p,c,[[0,-.87,0,.44],[0,-1.64,.21,.51],[-1,-2.13,.58,.47],[-1.28,-2.18,-.34,.414],[.43,-2.27,-.78,.378],[1.33,-2.31,.24,.31],[.22,-2.29,1,.226],[-1.43,-2.36,1.11,0]])
    if(key==='cobra')for(const s of sides){
      p.ball(c,s*.56,-.39,-.44,.65,1.14,.19).rotation.z=-s*.32
      p.ball('wine',s*.85,-.16,-.266,.201,.411,.059)
    }
  }
}
function paint(root,c,filter=()=>true,exclude=null){
  // The workshop shares skin and fabric materials across the entire model.
  // Local power changes must leave the face and the other hand untouched.
  const painted=new Map()
  root.traverse(o=>{
    if(!o.isMesh||!filter(o.material.color))return
    if(exclude)for(let node=o;node;node=node.parent)if(node===exclude)return
    const base=o.material
    if(!painted.has(base)){
      const tint=base.clone()
      tint.onBeforeCompile=base.onBeforeCompile
      tint.color.copy(color(c))
      painted.set(base,tint)
    }
    o.material=painted.get(base)
  })
}

function raidSuit(p,head){
  const q=workshop()(head)
  for(const s of sides){
    q.ball('red',s*.442,0,0,.088,.158,.15)
    q.ball('ink',s*.164,-.045,.394,.174,.071,.047).rotation.z=s*.163
    q.line('gold',.014,[s*.04,-.026,.447],[s*.191,.026,.441],[s*.389,.064,.209])
    p.drum('white',.102+s*.188,-2.28,0,.14,.133,.41)
    p.ball('red',.102+s*.188,-2.48,-.114,.11)
  }
  q.ball('ink',0,-.249,.306,.288,.137,.139)
  form(p,'ink',[[-2.44,1.043,.219,0,-.593],[-1.44,.76,.176,0,-.451],[-.515,.516,.171,0,-.249],[-.344,.229,.098,0,-.166]],{folds:12,ripple:.061})
  p.drum('yellow',0,-.342,0,.232,.311,.117,.86)
  // Follow the slope of the cloak so the numeral stays on its surface.
  const numeral=[[.202,-1.09],[.04,-.986],[-.151,-1.046],[-.216,-1.24],[.021,-1.41],[-.216,-1.59],[-.147,-1.811],[.055,-1.86],[.202,-1.749]]
  p.line('white',.046,...numeral.map(([x,y])=>[x,y,-.641+.192*(y+1.44)+.15*x*x]))
}
export function state(root,name,key){
  const parts=workshop()
  const head=root.getObjectByName('Head')??root.getObjectByName('Portrait')??root.getObjectByName('Reindeer')
  const bounds=new Box3().setFromObject(root,true)
  const center=head?.getWorldPosition(new Vector3())??new Vector3(0,bounds.max.y*.8,0)
  // Replacement lower bodies have no shoes from which to measure the floor.
  const unit=animalBases.has(key)?center.y/2.66:(center.y-bounds.min.y)/2.66
  const anchor=parts(root).group('Transformation',...center.toArray())
  anchor.scale.setScalar(unit)
  const p=parts(anchor)
  const {ball,rod,box,line,ring}=p
  if(key in elements){
    element(p,key,root,parts)
    if(key==='shinokuni'){
      paint(root,'purple',c=>c.b>.63&&c.r>.68,head.getObjectByName('Portrait'))
      head.scale.multiplyScalar(1.34)
      for(const s of sides){
        for(let j=0;j<7;j++){
          const x=s*(.69+.27*Math.sin(j/2)),y=-.36-j*.32
          emit(p,'smoke',x,y,-.21,.78,.85,'violet','purple')
          emit(p,'smoke',x*.91,y,.21,.39,.45,'purple','violet')
        }
        sweep(p,'ink',[[s*.27,.21,0,.117],[s*.55,.44,0,.09],[s*.68,.84,0,0]])
      }
    }
    if(key==='ice'||key==='light')paint(head,elements[key][0],c=>c.r>.54&&c.b<.54)
    return root
  }
  switch(key){
    case 'land':break
    case 'revealed':
      root.scale.x=.77
      head.rotation.x=.24
      head.position.z+=.17
      for(const s of sides)ball('olive',s*.34,-2.61,.12,.43,.105,.36)
      break
    case 'before':
      for(const s of sides)for(let i=0;i<3;i++)ball('brown',s*(.14+i*.046),-.083-.023*(i%2),.432-i*.019,.016)
      break
    case 'fangs':
      for(const s of sides){
        ball('ink',s*.164,-.016,.428,.121,.092,.057)
        ball('rose',s*.164,-.016,.481,.042)
        for(let i=0;i<3;i++)rod('white',[s*(.034+i*.062),-.145,.462],[s*(.04+i*.06),-.29+.021*i,.47],.044,0)
      }
      rod('sky',[0,-.87,-.21],[0,.04,-1.23],.36,0,4)
      break
    case 'invisible':case 'spectral':
      root.traverse(o=>{
        if(!o.isMesh)return
        o.material.transparent=true
        o.material.opacity=key==='spectral'?.45:o.material.metalness>.3?.41:.179
        o.material.depthWrite=false
      })
      if(key==='spectral'){
        root.rotation.z=.31
        for(let j=0;j<3;j++)ring('ice',0,-3+j*.104,0,.69-j*.136,.021,true)
      }
      break
    case 'heat':
      paint(root,'red',c=>c.r>.54&&c.b<.4)
      for(const hand of root.getObjectsByProperty('name','Hand')){
        paint(hand,'orange')
        flame(parts(hand),'orange','yellow',0,0,0,.139)
      }
      break
    case 'blaze':
      around(19,(a,b)=>flame(p,'orange','yellow',a*1.1,-1.24+b*.961,-.49,.246))
      break
    case 'rupture':ball('navy',0,-1.49,0,1.19,1.14,1.19);break
    case 'music':
      ball('red',0,-.88,.28,.48,.48,.18)
      ring('gold',0,-.88,.418,.433,.056)
      around(12,(x,y)=>ball('gold',x*.439,-.88+y*.439,.474,.033))
      for(let j=-2;j<=2;j++)box('white',-.61,-.87+.134*j,.24,.31,.117,.102)
      ball('cream',0,-.88,.431,.421,.421,.055)
      p.line('gold',.083,[.48,-.56,.07],[.76,-1.14,.28],[1.13,-1.18,.36],[1.27,-.67,.43])
      p.drum('gold',1.27,-.54,.43,.311,.091,.33)
      break
    case 'punk':{
      const skull=parts(p.group('Scrap skull',0,-1.099,.692))
      skull.ball('gray',0,.129,0,.942,.771,.684)
      skull.box('navy',0,-.514,.111,1.176,.603,.934)
      for(let i=-3;i<=3;i++){
        skull.box(i%2?'silver':'gray',i*.151,-.541,.589,.139,.321,.17)
        skull.box('silver',i*.154,-.307,.615,.134,.119,.133)
      }
      for(const s of sides){
        skull.ball('ink',s*.363,.093,.571,.234,.212,.117)
        skull.ball('red',s*.363,.093,.676,.09)
        skull.box('silver',s*.407,.254,.596,.643,.118,.165).rotation.z=s*.334
        skull.rod('ink',[s*.048,-.113,.675],[s*.076,-.251,.675],.029,.073)
        sweep(skull,'silver',[[s*.622,.486,.11,.203],[s*1.129,.827,.038,.142],[s*1.244,1.399,-.092,0]],8)
        const arm=parts(p.group('Scrap arm',s*1.637,-.738,.215))
        arm.ball('navy',0,0,0,.471)
        arm.ring('gold',0,0,.419,.289,.055)
        around(12,(x,y)=>arm.box('gray',x*.468,y*.468,0,.172,.181,.621).rotation.z=-Math.atan2(x,y))
        arm.rod('gray',[0,-.294,0],[s*.249,-.891,.227],.372,.427,8)
        for(let i=0;i<5;i++){
          arm.box(i%2?'silver':'brown',s*.179,-.509-i*.135,.198+i*.091,.935,.111,.612)
          arm.rod('silver',[s*.315,-.274,0],[s*(.59+i*.068),.437-i*.163,-.29],.059)
        }
        const grip=parts(arm.group('Steel fist',s*.161,-1.382,.737))
        grip.box('navy',0,0,0,.737,.609,.55)
        for(let i=-1.5;i<2;i++)grip.box('gray',i*.201,.043,.298,.188,.486,.259)
        grip.box('silver',-s*.283,-.201,.404,.362,.224,.198)
      }
      break
    }
    case 'wax':{
      form(p,'white',[[-1.99,.64,.42],[-1.31,.86,.598],[-.81,1.02,.566],[-.459,.518,.39]])
      for(const s of sides){
        ball('white',s*.97,-.66,-.061,.547)
        sweep(p,'white',[[s*.97,-.66,0,.379],[s*1.35,-1.28,.116,.324],[s*1.36,-1.62,.438,.458],[s*1.29,-1.84,.591,.306]])
        fist(p,parts,[s*1.29,-1.957,.647],'white',2.08,s*.28)
        ring('ice',s*.97,-.66,.374,.296,.063)
      }
      flame(p,'red','yellow',0,.61,0,.156)
      break
    }
    case 'berry':
      for(const part of [...root.children]){
        if(part===head||part===anchor)continue
        part.scale.multiplyScalar(.018)
      }
      for(let i=0;i<17;i++)ball(['white','navy','peach'][i%3],.91*Math.sin(i*2.4),-.49-i*.118,.68*Math.cos(i*2.4),.214)
      break
    case 'raid':raidSuit(p,head);break
    case 'wink':head.scale.multiplyScalar(2.19);head.position.y+=.48;break
    case 'hunger':case 'empowered':
      root.scale.set(key==='hunger'?.66:1.47,1.44,1.28)
      for(let i=-5;i<=5;i++)flame(p,'red','gold',i*.123,.304-i*i*.011,-.14,.196)
      if(key==='empowered')clouds(p,'red')
      if(key==='hunger')rod('ice',[.12,-.16,.41],[.12,-.61,.39],.031,.016)
      break
    case 'kitsune':
      for(let i=-4;i<=4;i++){
        const a=i*.473,x=2.23*Math.sin(a),y=2.23*Math.cos(a)-1.12
        sweep(p,'orange',[[0,-1.51,-.28,.144],[x*.57,y*.58-.51,-.77,.264],[x,y,-.78,.233]])
        sweep(p,'cream',[[x*.973,y-.027,-.78,.231],[x*1.112,y+.272*Math.cos(a),-.828,.191],[x*1.212,y+.614*Math.cos(a),-.962,0]])
      }
      for(const s of sides)rod('orange',[s*.31,.22,0],[s*.49,.78,0],.19,0)
      break
    case 'anaconda':case 'cobra':case 'spider':case 'gyuki':legs(p,key);break
    case 'hiyoko':case 'niwatori':
      ball(key==='hiyoko'?'yellow':'white',0,-1.18,0,.941,1.03,.82)
      rod('orange',[0,-.04,.29],[0,-.11,.94],.216,0)
      for(const s of sides)ball('cream',s*.81,-1.13,0,.358,.671,.44).rotation.z=s*.39
      if(key==='niwatori')for(let i=-2;i<=2;i++){
        ball('red',0,.51,.18*i,.141,.339,.146)
        ball('pine',i*.29,-.89,-1,.19,1.09,.24).rotation.x=-.59
      }
      else around(14,(a,b)=>rod('white',[a*.88,-1.61,b*.77],[a*.91,-1.18,b*.79],.194,0))
      break
    case 'inflate':
      form(p,'sky',[[-2.42,.621,.513],[-2.137,1.154,1.013],[-1.458,1.349,1.142],[-.81,1.216,.984],[-.527,.963,.707],[-.334,.434,.371]])
      ball('cream',0,-1.533,.514,1.074,.96,.714)
      for(const s of sides){
        sweep(p,'sky',[[s*.852,-.827,0,.366],[s*1.328,-.917,.171,.293],[s*1.524,-1.324,.421,.198]])
        fist(p,parts,[s*1.524,-1.383,.449],'sky',1.64,s*.387)
      }
      giantScene(parts(root),parts)
      break
    case 'asgard':
      head.position.y+=unit*.26
      rod('lilac',[0,-.52,0],[0,.24,0],.24,.148)
      form(p,'ink',[[-2.52,.62,.56],[-2.29,1.04,.87],[-1.54,1.19,.99],[-.81,1.24,.88],[-.49,.95,.66],[-.32,.19,.16]])
      for(const s of sides){
        sweep(p,'purple',[[s*.29,-.29,.34,.086],[s*.62,-.52,.68,.184],[s*.44,-1.14,.91,.099],[0,-1.62,1.03,0]])
        sweep(p,'ink',[[s*.76,-.55,0,.37],[s*1.37,-.86,0,.34],[s*1.55,-1.62,.39,.2]])
        fist(p,parts,[s*1.55,-1.68,.39],'white',1.68)
      }
      for(let i=0;i<3;i++)ball('gold',0,-1.67-i*.21,.98-i*.045,.048)
      break
    case 'hakuba':
      for(const s of sides)ball('ink',s*.158,-.028,.45,.128,.077,.059).rotation.z=s*.28
      line('ink',.037,[-.22,-.134,.431],[0,-.234,.461],[.22,-.134,.431])
      break
    case 'reversi':{
      const rocks=name==='Rocks D. Xebec',host=name==='Gunko',dorry=name==='Dorry'
      const span=host?.696:rocks?.92:1
      const wing=p.group('Wings',0,rocks?-.283:-.671,-.33)
      wing.scale.set(span,host?.85:rocks?1.2:1,span)
      wings(parts(wing),rocks?0x2c1925:host?0x2b1732:0x5c2348,true)
      const q=parts(head)
      for(const s of sides){
        if(!rocks){
          const tip=dorry?1.9:host?1.7:1.22
          sweep(q,'ink',[[s*.5,.33,0,.219],[s*1.08,.81,-.06,.16],[s*1.2,tip-.2,-.13,.07],[s*.86,tip+.12,-.03,0]]).name='Demon horn'
        }
        if(!host){
          for(let j=0;j<2;j++){
            const x=s*(.27+j*.1)
            q.rod('cream',[x,-.37,.61],[x*1.16,-.68+j*.06,.72],.068,0).name='Fang'
          }
        }
        if(rocks){
          emit(q,'fire',s*.25,-.12,.71,.29,.59,'red','gold')
          p.drum('gold',s*.48,-.305,-.06,.194,.204,.068)
          for(let j=0;j<12;j++){
            const angle=j*Math.PI/6,x=s*.48+.182*Math.sin(angle),z=-.06+.182*Math.cos(angle)
            p.rod('gold',[x,-.33,z],[x+s*.033,-.461,z],.016,.023)
          }
        }else if(!host){
          for(let j=0;j<6;j++){
            const x=s*(.06+j*.103)
            const length=dorry?2.2-j*.15:1.56-.06*j
            sweep(q,dorry?'brown':'orange',[[x,-.4,.48,.12],[x*1.3,-.82,.7,.13],[x*(dorry?.7:1.8),-length,1.06,0]])
          }
        }
      }
      if(!rocks){
        const x=host?1.27:1.71
        p.line('ink',.056,[0,-1.43,-.29],[x*.54,-1.97,-.74],[x,-1.3,-.56])
        p.rod('ink',[x,-1.3,-.56],[x+.06,-.94,-.54],.17,0)
      }
      if(host){
        const grip=parts(root.getObjectByName('Hand'))
        const trident=parts(grip.group('Trident'))
        trident.parent.rotation.z=.535
        trident.rod('ink',[0,-1.2,0],[0,1.7,0],.045)
        for(let j=-1;j<=1;j++){
          trident.line('ink',.042,[0,1.5,0],[j*.26,1.78,0],[j*.26,2.06,0])
          trident.rod('ink',[j*.26,2.06,0],[j*.26,j?2.36:2.52,0],.103,0)
          trident.rod('wine',[j*.26,2.067,.083],[j*.26,j?2.348:2.505,0],.035,0)
        }
      }
      break
    }
    case 'bat':case 'wings':case 'pegasus':
      wings(parts(p.group('Wings',0,key==='pegasus'?-.97:-.671,-.41)),key==='bat'?'purple':'white',key==='bat')
      break
    case 'ram':
      for(const s of sides)sweep(p,'tan',Array.from({length:26},(_,i)=>{
        const a=i*.32,r=.45-i*.016
        return [s*(.94+r*Math.cos(a)),-1.21+r*Math.sin(a),.31+i*.011,.133-i*.005]
      }))
      break
    case 'storm':
      paint(root,'navy',c=>c.getHex()===0xfff9ef||c.r>1)
      for(const s of sides)ball('yellow',s*.418,-.826,1.031,.137,.109,.066)
      for(let i=-1;i<=1;i++)bolt(p,i*.56,-1.98,.61,'yellow')
      break
    case 'saber':
      sweep(p,'silver',[[0,-1,0,.51,.161],[1.89,-.97,0,.59,.144],[3.62,-.54,0,.47,.136],[5,.49,0,0]])
      rod('brown',[-2.81,-1,0],[0,-1,0],.18)
      break

    case 'juice':case 'colossus':
      root.scale.setScalar(3)
      giantScene(parts(root),parts)
      break
    default:combat(root,p,key)
  }
  return root
}

function combat(root,p,key){
  const {rod,ball,box,ring}=p
  if(key==='haki'){
    root.traverse(node=>{
      if(node.name==='Hand')hakiSparks({parent:node},[0,0,0],.28,7)
    })
    paint(root,0x20182e,c=>c.r>.36&&c.r>c.g*1.35&&c.g>c.b)
    return
  }
  if(key==='spring'){
    const hip=root.getObjectByName('Tailoring').position.y
    for(const node of root.children){
      if(node.isMesh){
        node.scale.y*=.19
        node.position.y=hip*.81+node.position.y*.19
      }
      if(node.name==='Foot'){
        const q=workshop()(node)
        for(let i=0;i<100;i++)q.ball('silver',.15*Math.sin(i*.39),.11+i*hip*.0084,.15*Math.cos(i*.39),.048)
      }
    }
    return
  }
  if(key==='chop'){
    const upper=root.getObjectByName('Upper body')
    upper.position.y+=1.69
    upper.position.x+=.75
    upper.rotation.y=.33
    root.getObjectByName('Head').position.y+=1.06
    return
  }
  if(key==='diamond'){
    const arm=root.getObjectsByProperty('name','Hand').at(-1)
    if(arm){
      const gem=workshop()(arm)
      paint(arm,'ice')
      gem.drum('ice',0,.324,0,.248,.199,.431,1,6)
      gem.drum('sky',0,.655,0,.163,.248,.237,1,6)
      gem.drum('sky',0,-.015,0,.206,.148,.269,1,6)
    }
    return
  }
  if(key==='weapon'){
    rod('gray',[.51,-.71,0],[.96,-1,1.56],.232,.189)
    for(let i=0;i<4;i++)ring('ink',.96-i*.033,-1+i*.014,1.56-i*.119,.193,.037)
    ball('ink',.96,-1,1.57,.14,.14,.056)
    return
  }
  if(key==='spike'){
    for(let j=0;j<3;j++)around(12,(a,b)=>rod('silver',[a*.33,-.57-j*.33,b*.33],[a*1.39,-.07-j*.58,b*1.39],.117,0))
    return
  }
  if(key==='venom'){
    const poison=0x932bbc,shadow=0x461465,crimson=0xde2857
    form(p,poison,[[.48,.29,.25,0,-.48],[.61,.39,.36,0,-.46],[.92,.56,.45,0,-.49],[1.26,.78,.58,0,-.54],[1.64,.661,.511,0,-.59],[1.91,0,0,0,-.63]])
    for(const s of sides){
      sweep(p,shadow,[[s*.064,1.241,.052,.059],[s*.39,1.437,.018,.112],[s*.661,1.513,-.272,0]])
      rod(shadow,[s*.053,.961,.017],[s*.089,1.057,.017],.039,0)
    }
    for(let i=-3;i<=3;i++){
      box(shadow,i*.113,.763,-.096,.112,.265,.17)
      rod(crimson,[i*.113,.898,.015],[i*.113,.69,.012],.049,0)
    }
    for(let i=0;i<9;i++)ball(shadow,0,.28-.26*i,-.37,.154,.106,.129)
    sweep(p,poison,[[0,-2.65,-.77,.57],[0,-2.21,-.84,.319],[0,-1.34,-.99,.186],[0,.01,-.72,.217],[0,1.2,-.77,.24]])
    ball(shadow,0,-2.582,-.74,.705,.078,.622)
    for(const s of sides){
      ball(shadow,s*.29,1.16,-.036,.18,.225,.07)
      rod(crimson,[s*.44,1.43,-.58],[s*.86,2.24,-.58],.21,0)
      ball('yellow',s*.259,1.154,.031,.067,.129,.027)
      sweep(p,poison,[[s*.14,.21,-.56,.271],[s*1.292,-.199,-.71,.324],[s*1.52,-.941,-.592,.179],[s*1.717,-1.54,-.411,.263],[s*1.73,-1.802,-.34,.173]])
      fist(p,workshop(),[s*1.73,-1.902,-.34],shadow,1.59,s*.147)
      for(let j=0;j<4;j++)p.line(poison,.097,[0,-j*.31,-.68],[s*1.15,-j*.31-.24,-.48],[s*.58,-j*.31-.39,.12])
    }
    return
  }
  if(key==='biscuit'){
    form(p,'ochre',[[-2.243,.572,.451],[-1.71,.762,.676],[-1.329,.691,.613],[-.728,.976,.746],[-.341,.683,.536],[-.164,.42,.393]])
    for(let i=0;i<3;i++)p.drum('brown',0,-1.63+i*.138,0,.766,.771,.055,.89)
    around(16,(x,y)=>ball('gold',-.83+.657*x,-1.23+.657*y,1.082,.041))
    ball('tan',0,.029,.136,.486,.418,.464)
    p.drum('gray',0,.411,0,.431,.599,.367,.969,12)
    p.drum('gold',0,.224,0,.622,.621,.086)
    for(const s of sides){
      ball('white',s*.184,.072,.556,.128,.071,.032)
      ball('ink',s*.156,.069,.589,.044)
      rod('brown',[s*.047,.105,.609],[s*.388,.194,.488],.036,.051)
      sweep(p,'cream',[[s*.429,.363,0,.131],[s*.691,.517,0,.084],[s*.739,.884,0,0]])
    }
    ball('ochre',0,-.064,.584,.109,.096,.091)
    for(let j=-3;j<=3;j++)rod('brown',[j*.081,-.13,.44],[j*.11,-.93+.043*j*j,.86],.141,.053)
    ball('tan',-.83,-1.23,.97,.79,.79,.134)
    ring('brown',-.83,-1.23,1.03,.718,.066)
    p.star('gold',-.83,-1.23,1.11,.41)
  }
  for(const s of sides){
    switch(key){
      case 'blade':
        rod('silver',[s*.51,-.62,.11],[s*1.18,-2.26,.57],.183,0,4)
        for(let j=-1;j<=1;j++)rod('silver',[s*.67+j*.066,-1.43,.231],[s*.86+j*.091,-1.89,.59],.046,0,4)
        break
      case 'straw':
        for(let i=0;i<16;i++){
          sweep(p,i%2?'sand':'ochre',[[s*.21,.19,-.23,.092],[s*(.87+.28*Math.sin(i)),.36-i*.069,-.46,.079],[s*(1.12+.31*Math.sin(i)),-1.44,.24,.059],[s*(1.43+.32*Math.sin(i)),-2.04,.42,0]])
        }
        break
      case 'biscuit':case 'mochi':
        for(let i=-1;i<=1;i++){
          const x=s*(1.76-i*i*.36),y=-.91+i*1.06
          const armor=key==='biscuit'
          sweep(p,armor?'tan':'white',[[s*.33,-.87,-.33,.217],[s*.881,y*.71-.242,-.56,.183],[x*.87,y-.114,-.411,.228],[x,y,-.33,.152]])
          fist(p,workshop(),[x,y,-.33],'ink',1.57,-s*.349)
          if(armor){
            rod('brown',[x,y-.411,-.33],[x,y+.296,-.33],.048)
            box('gold',x,y+.29,-.33,.56,.091,.13)
            rod('silver',[x,y+.27,-.33],[x+s*.43,y+1.48,-.33],.156,0,4)
          }
        }
        break
      case 'forest':
        for(let i=0;i<7;i++){
          const x=s*(.87+i*.21),y=.36+Math.sin(i*.91)
          sweep(p,'brown',[[0,-2.424,0,.246],[s*.63,-1.16,-.29,.21],[x,y,-.48,.064]])
          ball(i%2?'pine':'green',x,y,-.46,.42,.34,.36)
          rod('brown',[0,-1.81,0],[x,-2.611,.67*Math.cos(i)],.21,.044)
        }
        break
      default:throw Error('Missing combat form '+key)
    }
  }
}
