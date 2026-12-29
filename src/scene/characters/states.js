import {emit} from './effects.js'
import {Box3,Vector3} from 'three'
import {workshop,sides,around,color} from './shapes.js'
import {sweep} from './crew/sculpt.js'
import {hybrid,wings,clouds} from './beasts.js'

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
function element(p,key){
  const [c,d]=elements[key]
  const wide=key==='shinokuni'?1.39:1
  for(let i=0;i<34;i++){
    const a=i*2.4,t=i/34,y=-2.41+t*1.69,r=wide*(.63-.29*Math.sin(t*3.14))
    const x=r*Math.sin(a),z=r*Math.cos(a)
    if(key==='fire'||key==='magma'){
      // Keep the flame roots close to the legs and fan the tips out at the waist.
      const spread=.58+.49*t
      flame(p,c,key==='magma'?'orange':d,x*spread,y-.211,z*spread,.186+.052*Math.sin(i))
    }else if(['smoke','gas','shinokuni','soot'].includes(key)){
      const radius=(.39+.074*Math.cos(i))*wide
      emit(p,'smoke',x,y,z,radius,radius,d,c)
      if(key==='soot'&&i%5===0)for(const s of sides)p.ball(c,x*1.93+s*.18,y+.71,z,.241,.077,.146).rotation.z=s*.48
    }else if(key==='ice')p.rod(i%3?c:d,[x*.41,y,z*.41],[x*1.57,y+.49,z*1.63],.212,0,5)
    else if(key==='light'){
      emit(p,'glint',x,y,z,.26,.374,c,d)
      if(i%4===0)emit(p,'spark',x*1.5,y,z*1.5,.052,1,c,d)
    }else if(key==='sand'){
      for(let j=0;j<7;j++)emit(p,'dust',.153*Math.sin(i*.22),y,0,.191,r,i%3?c:d,c)
    }else p.ball(i%4?c:d,x,y,z,(.29+.082*Math.cos(i))*wide)
    if(key==='snow'||key==='sand')emit(p,'flake',x*1.73,y+.87,z*1.73,.051,.77,c)
  }
  if(key==='swamp')p.ball(c,0,-2.61,0,1.66,.111,1.32)
  if(key==='magma')p.ball('red',.92,-.75,.48,.534)
}
function monument(p,key){
  const island=key==='island'
  for(let i=0;i<35;i++){
    const a=i*2.4,x=Math.sin(a),z=Math.cos(a),r=.61+(i%5)*.11
    p.box(i%2?'gray':'silver',x*r,-1.89,z*r,.46,1.47+.62*Math.sin(i),.49).rotation.y=a
    if(island&&i%3===0)p.ball('green',x*r,-1.11+.31*Math.sin(i),z*r,.31)
    if(i%4===0){
      p.box('cream',x*1.53,-2.49,z*1.53,.23,.37,.22)
      p.drum('red',x*1.53,-2.24,z*1.53,0,.19,.176,1,4)
    }
  }
  for(const s of sides){
    p.box('gray',s*1.18,-.71,0,.74,1.49,.89).rotation.z=s*.38
    for(let i=-1;i<=1;i++)p.box('silver',s*1.48+i*.242,-1.31,.29,.232,.54,.66)
  }
}
function legs(p,key){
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
function paint(root,c,filter=()=>true){
  const seen=new Set()
  root.traverse(o=>{
    if(o.isMesh&&!seen.has(o.material)&&filter(o.material.color)){
      seen.add(o.material)
      o.material.color.copy(color(c))
    }
  })
}
function muscles(p,c,r=.44){
  for(const s of sides){
    p.ball(c,s*.39,-.69,.238,r,r*.79,r*.78)
    p.ball(c,s*.78,-.63,0,r,r,r)
    p.ball(c,s*.937,-1.12,.09,r*.84,r*1.23,r*.84)
    p.ball(c,s*.996,-1.53,.236,r*.81,r*.91,r*.81)
    for(let i=-1;i<=1;i++)p.ball(c,s*.99+i*.138,-1.66,.492,.093,.141,.132)
  }
}
function sanji(p,key){
  if(key==='raid'){
    for(const s of sides){
      p.ball('red',s*.317,0,0,.092,.125,.11)
      p.ball('ink',s*.36,-1.27,-.37,.611,1.24,.105).rotation.z=s*.275
      p.drum('white',.102+s*.188,-2.28,0,.14,.133,.41)
      p.ball('red',.102+s*.188,-2.48,-.114,.11)
    }
    p.ball('ink',0,-.071,.211,.242,.112,.119)
    p.ball('yellow',0,-.27,0,.436,.142,.333)
    p.line('white',.034,[.157,-1.16,-.536],[-.031,-1.07,-.536],[-.188,-1.23,-.536],[.021,-1.41,-.536],[-.188,-1.59,-.536],[-.031,-1.75,-.536],[.157,-1.66,-.536])
    return
  }
  const blue=key==='ifrit'
  for(let i=0;i<16;i++){
    const x=.287-.004*i+.107*Math.sin(i*2.4),z=.124*Math.cos(i*2.4)+(i<4?.117:.021)
    flame(p,blue?'sky':'red',blue?'ice':'yellow',x,-2.65+i*.046,z,.088)
    if(blue&&i%7===0)emit(p,'bolt',x,-1.86,z+.131,.151,.669,'sky','ice')
  }
}
export function state(root,name,key){
  const parts=workshop()
  const head=root.getObjectByName('Head')??root.getObjectByName('Portrait')??root.getObjectByName('Reindeer')
  const bounds=new Box3().setFromObject(root,true)
  const center=head?.getWorldPosition(new Vector3())??new Vector3(0,bounds.max.y*.8,0)
  const unit=(center.y-bounds.min.y)/2.66
  const anchor=parts(root).group('Transformation',...center.toArray())
  anchor.scale.setScalar(unit)
  const p=parts(anchor)
  const {ball,rod,box,line,ring}=p
  if(key in elements){
    element(p,key)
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
    case 'restored':
      muscles(p,'peach')
      root.scale.set(1.31,1.53,1.18)
      ball('peach',0,-1.23,0,.71,.64,.552)
      for(let i=-2;i<=2;i++)flame(p,'sky','ice',i*.123,.36,-.15,.146)
      break
    case 'drained':case 'disease':
      root.scale.x=key==='drained'?.61:.82
      root.scale.z=.75
      head.scale.x*=key==='drained'?1.28:1.04
      break
    case 'devil':
      anchor.position.y=5.61
      anchor.scale.setScalar(1.61)
      ball('red',0,0,0,.292,.377,.237)
      ball('yellow',-.114,.052,.222,.071,.042,.037)
      ball('ink',-.115,.052,.257,.018,.032,.011)
      for(const s of sides){
        sweep(p,'ink',[[s*.21,.19,0,.123],[s*.57,.41,0,.091],[s*.46,.72,0,.05],[s*.31,.61,0,0]])
        rod('red',[s*.24,-.58,0],[s*.52,-1.31,.27],.134,.084)
        for(let i=-1;i<=1;i++)rod('ink',[s*.52+i*.06,-1.31,.27],[s*.56+i*.089,-1.63,.37],.034,0)
      }
      for(let i=0;i<12;i++){
        const a=i*.359-2.68
        sweep(p,'white',[[0,.373,0,.154],[.342*Math.cos(a),.183,.307*Math.sin(a),.081],[.471*Math.cos(a),-.673,.13*Math.sin(a),0]])
      }
      break
    case 'invisible':case 'spectral':
      root.traverse(o=>{
        if(!o.isMesh)return
        o.material.transparent=true
        o.material.opacity=key==='spectral'?.45:.099
        o.material.depthWrite=false
      })
      if(key==='spectral'){
        root.rotation.z=.31
        for(let j=0;j<3;j++)ring('ice',0,-3+j*.104,0,.69-j*.136,.021,true)
      }
      break
    case 'heat':
      paint(root,'red',c=>c.r>.54&&c.b<.4)
      for(const s of sides){
        rod('orange',[s*.51,-.43,0],[s*.79,-1.34,.16],.159)
        ball('yellow',s*.79,-1.34,.16,.212)
      }
      break
    case 'blaze':
      around(19,(a,b)=>flame(p,'orange','yellow',a*1.1,-1.24+b*.961,-.49,.246))
      break
    case 'rupture':ball('navy',0,-1.49,0,1.19,1.14,1.19);break
    case 'music':
      ball('red',0,-.88,.28,.48,.48,.18)
      ring('gold',0,-.88,.418,.433,.056)
      ball('cream',0,-.88,.431,.421,.421,.055)
      p.line('gold',.083,[.48,-.56,.07],[.76,-1.14,.28],[1.13,-1.18,.36],[1.27,-.67,.43])
      p.drum('gold',1.27,-.54,.43,.311,.091,.33)
      break
    case 'punk':case 'wax':{
      const wax=key==='wax',c=wax?'white':'gray'
      box(c,0,-1.21,-.19,1.77,1.4,1.19)
      for(const s of sides){
        ball(c,s*1.16,-.59,-.19,.716)
        box(c,s*1.39,-1.19,.134,1.05,1.26,.938)
        for(let i=-2;i<=2;i++){
          box(wax?'ice':'navy',s*1.39+i*.18,-1.86,.241,.163,.464,.69)
          if(!wax)box(i%2?'brown':'silver',s*1.36,-1+i*.181,.64,1.16,.154,.172).rotation.z=i*.097
        }
        ring(wax?'ice':'gold',s*1.16,-.57,.412,.362,.069)
      }
      if(wax)flame(p,'red','yellow',0,.61,0,.156)
      else around(14,(a,b)=>box('silver',a*.54,-1.31+b*.54,.49,.181,.22,.21).rotation.z=-Math.atan2(a,b))
      break
    }
    case 'berry':
      for(const part of [...root.children]){
        if(part===head||part===anchor)continue
        part.scale.multiplyScalar(.018)
      }
      for(let i=0;i<17;i++)ball(['white','navy','peach'][i%3],.91*Math.sin(i*2.4),-.49-i*.118,.68*Math.cos(i*2.4),.214)
      break
    case 'hybrid':case 'awakened':
      if(name==='Kaku'){head.position.y+=.51;anchor.position.y+=.19}
      hybrid(p,name,key==='awakened');break
    case 'raid':case 'ifrit':case 'diable':sanji(p,key);break
    case 'adult':
      root.scale.set(1.18,1.76,1.16)
      head.scale.y*=.69
      for(const s of sides)ball('ink',s*.31,-.34,-.25,.25,.791,.258)
      break
    case 'female':
      head.scale.x*=.86
      root.scale.x=.83
      root.getObjectByName('Tailoring').scale.x*=.76
      ball(name==='Inazuma'?'orange':'wine',0,-1.42,0,.56,.379,.36)
      break
    case 'wink':head.scale.multiplyScalar(2.19);head.position.y+=.48;break
    case 'hunger':case 'empowered':
      root.scale.set(key==='hunger'?.66:1.47,1.44,1.28)
      for(let i=-5;i<=5;i++)flame(p,'red','gold',i*.123,.304-i*i*.011,-.14,.196)
      if(key==='empowered')clouds(p,'red')
      if(key==='hunger')rod('ice',[.12,-.16,.41],[.12,-.61,.39],.031,.016)
      break
    case 'amaru':case 'buddha':
      paint(root,key==='amaru'?'sky':'gold',c=>c.r+c.g+c.b>.21&&c.b<.8)
      muscles(p,key==='amaru'?'sky':'gold')
      ball(key==='amaru'?'sky':'gold',0,-1.26,0,.81,.82,.629)
      ring('gold',0,-.24,-.56,1.22,.065)
      around(10,(a,b)=>{
        if(key==='amaru'){
          ball('white',a*1.22,b*1.22-.24,-.56,.271,.271,.096)
          ring('ink',a*1.22,b*1.22-.24,-.467,.144,.04)
        }else rod('yellow',[a*1.24,b*1.24-.24,-.56],[a*1.55,b*1.55-.24,-.56],.061,0)
      })
      break
    case 'kitsune':
      for(let i=-4;i<=4;i++){
        const a=i*.473,x=2.23*Math.sin(a),y=2.23*Math.cos(a)-1.12
        sweep(p,'orange',[[0,-1.51,-.28,.144],[x*.57,y*.58-.51,-.77,.264],[x,y,-.78,.233]])
        rod('cream',[x,y,-.78],[x*1.21,y+.469*Math.cos(a),-.91],.239,0)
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
    case 'asgard':case 'inflate':
      ball(key==='inflate'?'peach':'ink',0,-1.38,0,1.51,1.31,1.26)
      if(key==='asgard')for(let i=-3;i<=3;i++)rod('wine',[i*.28,-1.72,1.131],[i*.27,-.716,1.106],.086,0)
      break
    case 'karma':case 'battle':case 'overdose':
      if(key==='overdose')around(18,(a,b,i)=>{
        const lift=.15*Math.cos(i*2.7)
        sweep(p,'white',[[a*.29,.24,b*.29,.141],[a*.46,.46+lift,b*.42,.105],[a*.57,.61+lift,b*.51-.23,0]])
      })
      muscles(p,key==='overdose'?({Daruma:'sky','Hody Jones':'ice',Hyouzou:'lilac',Zeo:'blue',Dosun:'sky','Ikaros Much':'rose'}[name]):key==='karma'?'bronze':'peach',key==='overdose'?.31:.46)
      break
    case 'hakuba':
      for(const s of sides)ball('ink',s*.158,-.028,.45,.128,.077,.059).rotation.z=s*.28
      line('ink',.037,[-.22,-.134,.431],[0,-.234,.461],[.22,-.134,.431])
      break
    case 'reversi':case 'bat':case 'wings':case 'pegasus':
      wings(parts(p.group('Wings',0,key==='pegasus'?-.97:-.671,-.41)),key==='wings'||key==='pegasus'?'white':'purple',key==='bat'||key==='reversi')
      if(key==='reversi'){
        for(const s of sides)sweep(p,'ink',[[s*.29,.22,0,.156],[s*.71,.62,0,.09],[s*.48,1.19,0,0]])
        line('ink',.056,[0,-1.43,-.29],[1,-1.97,-.74],[1.71,-1.3,-.56])
        rod('ink',[1.71,-1.3,-.56],[1.77,-.94,-.54],.17,0)
      }
      break
    case 'ram':
      for(const s of sides)for(let i=0;i<24;i++){
        const a=i*.32,r=.45-i*.016
        ball('tan',s*(.94+r*Math.cos(a)),-1.21+r*Math.sin(a),.31,.111-i*.003)
      }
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
    case 'island':case 'stone':monument(p,key);break
    case 'juice':case 'colossus':
      root.scale.setScalar(3)
      ball('sky',-.87,-2.61,.64,.59,.053,.46)
      ball('brown',-.87,-2.54,.64,.32,.107,.166)
      rod('brown',[-.87,-2.51,.64],[-.87,-2.06,.64],.023)
      ball('white',-.87,-2.26,.64,.171,.172,.051)
      break
    default:combat(root,p,key)
  }
  return root
}

function combat(root,p,key){
  const {rod,ball,box,ring}=p
  if(key==='haki'){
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
    for(let i=0;i<34;i++){
      const a=i*2.39
      p.drum(i%3?'ice':'sky',.66+.31*Math.sin(a),-.28-i*.043,.32*Math.cos(a)+.11,.023,.24,.39,1,5).rotation.z=a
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
    ball('red',0,1.13,-.58,.81,.81,.591)
    rod('red',[0,-2.61,-.77],[0,1.2,-.77],.39,.26)
    for(const s of sides){
      ball('wine',s*.29,1.16,-.036,.18,.225,.07)
      rod('red',[s*.44,1.43,-.58],[s*.86,2.24,-.58],.21,0)
      rod('red',[s*.14,.21,-.56],[s*1.36,-.19,-.71],.24)
      rod('red',[s*1.36,-.19,-.71],[s*1.73,-1.89,-.34],.204)
      for(let j=0;j<4;j++)p.line('red',.097,[0,-j*.31,-.68],[s*1.15,-j*.31-.24,-.48],[s*.58,-j*.31-.39,.12])
    }
    return
  }
  if(key==='biscuit'){
    ball('ochre',0,-1.2,0,.891,1.13,.77)
    ball('gray',0,.28,0,.71,.46,.58)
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
          rod(key==='mochi'?'white':'tan',[s*.33,-.87,-.33],[x,y,-.33],.161)
          ball('ink',x,y,-.33,.291)
          if(key==='biscuit'){
            box('gold',x,y+.24,-.33,.56,.091,.13)
            rod('silver',[x,y+.27,-.33],[x+s*.43,y+1.48,-.33],.156,0,4)
          }
        }
        break
      case 'forest':
        for(let i=0;i<7;i++){
          const x=s*(.87+i*.21),y=.36+Math.sin(i*.91)
          sweep(p,'brown',[[0,-2.61,0,.27],[s*.63,-1.16,-.29,.21],[x,y,-.48,.064]])
          ball(i%2?'pine':'green',x,y,-.46,.42,.34,.36)
          rod('brown',[0,-1.81,0],[x,-2.67,.67*Math.cos(i)],.21,.044)
        }
        break
      default:throw Error('Missing combat form '+key)
    }
  }
}
