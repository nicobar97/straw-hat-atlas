import {pi,shade,sides} from '../shapes.js'
import {surface,sample,sweep,ink} from './sculpt.js'

// Eyelids, irises and lip shapes follow the sculpt. Get height along the same
// cubic used for the head so a smile cannot detach from the cheek in profile.
export function face(q,who,c,features,gear,early,child){
  const luffy=who==='Luffy'&&!features,robin=who==='Robin',nami=who==='Nami'
  const zoro=who==='Zoro',sanji=who==='Sanji',angular=zoro||sanji
  const guided=zoro||robin
  const usopp=who==='Usopp',navigator=nami&&!features
  const jaw=sanji?.292:who==='Luffy'?.275:.263
  const laughing=luffy&&gear==='laugh'
  if(laughing)gear='g5'
  const combat=luffy&&gear&&gear!=='base'&&gear!=='g5'
  const fullness=gear==='aged'?-.032:child||gear==='small'?.047:combat?0:early?.028:.019
  // Measure from the bare skull. Glasses, hair and portrait tilt do not
  // participate in these local coordinates.
  const crown=.56,chin=-.501
  const level=fraction=>crown-(crown-chin)*fraction
  const eyeLine=level(.5),noseBase=level(.75)
  // The drawings place the lip seam above the final eighth guide.
  const mouth=level(robin ? .832 : .824)
  const tip=navigator ? -.19 : sanji ? -.193 : guided ? noseBase+.035 : -.158
  const lower=usopp?[
    [-.536,0,0,.261],[-.516,.093,.119,.177],[-.462,.177,.208,.122],
    [-.377,.271,.293,.074],[-.26,.337,.353,.036],[-.136,.376,.39,.015],[-.035,.388,.402,.008]
  ]:navigator?[
    [-.489,0,0,.296],[-.478,.058,.079,.226],[-.441,.127,.148,.181],
    [-.372,.218,.236,.123],[-.267,.312,.324,.064],[-.162,.365,.373,.026],[-.052,.389,.395,.009]
  ]:guided?[
    [chin,0,0,.307],[-.482,zoro?.107:.068,.102,.227],
    [-.422,zoro?.216:.159,.176,.165],[-.359,zoro?.298:.224,.233,.126],
    [-.278,zoro?.344:.29,.295,.08],[noseBase,zoro?.353:.312,.315,.067],
    [-.123,zoro?.376:.365,.369,.021],[-.055,.389,.395,.009]
  ]:luffy?[
    // Round the mandibular arc into the cheek instead of ending in a wedge.
    [-.472,0,0,.228],[-.463,.079,.084,.195],
    [-.433,.148+fullness*.31,.159,.162],[-.384,.222+fullness*.67,.235,.117],
    [-.312,.296+fullness,.311,.063],[-.222,.351+fullness,.365,.027],
    [-.136,.385+fullness*.74,.394,.012],[-.043,.399+fullness*.46,.404,.006]
  ]:[[-.501,0,0,.227],[-.486,.091,.101,.159],[-.426,.17,.183,.124],
    [-.338,jaw,.291,.065],[-.193,.363,.369,.021],[-.055,.389,.395,.009]]
  const rows=[...lower,
    [.134,luffy?.412:.398,luffy?.414:.401,.003],[.286,luffy?.385:.38,.376,0],[.447,.283,.293,-.015],[.538,.108,.122,-.036],[crown,0,0,-.041]]
  function depth(x,y,w,d,z){
    const u=Math.min(.99999,Math.abs(x)/Math.max(w,.00001))
    const smile=luffy?.021*Math.exp(-((y+.181)**2)/.008)*Math.sin(pi*u)**2:0
    const cheek=z+d*Math.sqrt(1-u*u)*(1+(luffy?.203:.267)*u*u)+smile
    // An angular anime nose with a shallow bridge and a narrow, blended tip.
    const a=usopp?0:zoro?.097:robin?.087:sanji?.097:navigator?.062:nami?.054:luffy?.075:.063
    const bridge=Math.max(0,1-Math.abs(y-tip)/(y>tip?.237:.038))
    const radius=angular ? .076 : robin ? .068 : .052
    const r=radius*(guided ? .78+.22*bridge : .57+.43*bridge)
    return cheek+a*bridge*Math.max(0,1-Math.abs(x)/r)**(guided?1.24:1.56)
  }
  const skinSurface=surface(q,c,144,106,(u,t)=>{
    const [y,w,d,z]=sample(rows,t),x=w*Math.sin(u*2*pi)
    return [x,y,Math.cos(u*2*pi)<0?z+Math.cos(u*2*pi)*d:depth(x,y,w,d,z)]
  })
  if(guided||usopp||navigator||sanji)skinSurface.name='Face surface'
  const cache=new Map()
  function project(x,y,lift=.005){
    if(!cache.has(y)){
      let lo=0,hi=1
      for(let i=0;i<15;i++){
        const mid=(lo+hi)/2
        if(sample(rows,mid)[0]<y)lo=mid
        else hi=mid
      }
      cache.set(y,sample(rows,(lo+hi)/2))
    }
    const [,w,d,z]=cache.get(y)
    return [x,y,depth(x,y,w,d,z)+lift]
  }
  function fill(color,fn,offset=.007){
    surface(q,color,36,9,(u,t)=>project(...fn(u,t),offset),true)
  }
  function oval(color,x,y,w,h,off){
    fill(color,(u,t)=>[x+w*Math.cos(u*pi),y+h*Math.sin(u*pi)*(2*t-1)],off)
  }
  function pen(color,r,pts,off=.012){
    const knots=[]
    for(let i=0;i<13;i++){
      const [x,y]=sample(pts,i/12)
      knots.push([...project(x,y,off),r*(.2+.8*Math.sin(i*pi/12)**.54)])
    }
    sweep(q,color,knots,7)
  }
  if(features)return features({pen,oval,fill,project,eyeLine,noseBase,mouth})
  if(guided){
    guidedFace(q,c,zoro,{pen,oval,fill},{eyeLine,noseBase,tip,mouth},early,child)
    return
  }
  if(sanji){
    cookFace(q,c,{project,pen,oval,fill},early,child)
    return
  }
  for(const s of sides){
    const mirror=pts=>pts.map(([x,y])=>[x*s,y])
    if(luffy){
      const mask=['g4','snakeman','tankman'].includes(gear)
      if(gear==='aged'||gear==='spent'){
        const aged=gear==='aged'
        oval(shade(c,.63),s*.169,-.064,.133,.066,.007)
        if(aged){
          oval(ink,s*.163,-.053,.118,.053,.012)
          oval('white',s*.163,-.06,.112,.032,.017)
          oval(ink,s*.159,-.065,.032,.026,.021)
          oval('white',s*.147,-.053,.009,.009,.024)
          pen('white',.022,mirror([[.038,.071],[.123,.038],[.189,.016],[.312,.026]]),.021)
        }else pen(ink,.014,mirror([[.062,-.051],[.151,-.079],[.243,-.067],[.285,-.029]]),.021)
        if(!aged)pen(ink,.012,mirror([[.056,.066],[.136,.032],[.23,.023],[.287,.038]]),.017)
        if(aged){
          for(let j=0;j<3;j++){
            const y=-.093-j*.027
            pen(shade(c,.42),.006,mirror([[.08,y],[.145,y-.018],[.241,y+.007]]),.013)
            pen(shade(c,.54),.005,mirror([[.032,.094+.028*j],[.141,.089+.028*j],[.24,.104+.028*j]]))
          }
          pen(shade(c,.36),.007,mirror([[.087,-.177],[.166,-.226],[.189,-.296],[.173,-.322]]))
        }
      }else if(gear==='small'){
        oval(0xa26245,s*.174,-.058,.151,.093,.007)
        oval(ink,s*.174,-.044,.138,.071,.011)
        oval('white',s*.174,-.043,.13,.062,.015)
        oval(ink,s*.163,-.043,.019,.027,.02)
        pen(ink,.014,mirror([[.039,.091],[.146,.05],[.265,.032],[.311,.018]]),.021)
        pen(shade(c,.51),.005,mirror([[.059,-.106],[.153,-.131],[.264,-.117]]),.016)
      }else if(combat){
        const lid=(u,t)=>{
          const curve=Math.sin(pi*u)**.83
          return [s*(.047+.254*u),-.076+.106*u+curve*(.128*t-.087)]
        }
        if(mask){
          // Swept kabuki paint wraps the lower lid and tapers at the temple.
          fill(ink,(u,t)=>{
            const outer=Math.sin(pi*u)**.61
            return [s*(.034+.31*u),-.061+.137*u+outer*(-.148+.227*t)]
          },.007)
          pen(ink,.017,mirror([[.189,-.132],[.263,-.104],[.314,-.047],[.349,.052]]),.011)
        }
        fill('white',lid,.014)
        const eye=gear==='snakeman'?.139:.152
        if(mask)oval(0xb31632,s*eye,-.047,.031,.034,.018)
        oval(ink,s*eye,-.047,mask?.018:.024,mask?.023:.028,.022)
        pen(ink,.015,[0,.28,.61,1].map(u=>lid(u,1)),.021)
        pen(ink,.019,mirror([[.022,-.047],[.108,.027],[.252,.108],[.327,.133]]),.021)
        pen(ink,.006,mirror([[.063,-.107],[.159,-.146],[.272,-.084]]),.017)
        pen(shade(c,.43),.005,mirror([[.019,-.034],[.038,.017],[.078,.047]]))
      }else{
        const fifth=gear==='g5',x=s*.17
        const y=fifth?-.043:-.039
        if(laughing){
          pen(ink,.015,mirror([[.062,-.064],[.122,-.031],[.214,-.018],[.293,-.046]]),.016)
          pen(0x8c4236,.005,mirror([[.101,-.071],[.175,-.054],[.242,-.058]]))
          pen(ink,.006,mirror([[.254,-.037],[.298,-.021],[.325,.004]]))
        }else{
          oval(ink,x,y,.109,.103,.006)
          oval(0xfffcf6,x,y,.103,.097,.009)
          if(fifth){
            oval(0x872141,s*.164,y,.057,.058,.013)
            oval(0xef496b,s*.164,y,.049,.051,.016)
          }
          oval(ink,s*.164,y,fifth?.028:.022,fifth?.03:.024,.019)
        }
        const brow=fifth?[[.041,.069],[.112,.108],[.212,.12],[.267,.087],[.23,.066],[.216,.084]]:[[.055,.067],[.137,.095],[.218,.108],[.289,.091]]
        if(fifth)pen(0x706188,.021,mirror(brow),.012)
        pen(fifth?'white':ink,fifth?.014:.008,mirror(brow),.021)
      }
    }else{
      const top=[[.071,-.059],[.112,.003],[.178,.026],[.244,.018],[.293,-.013]]
      const bottom=[[.071,-.059],[.112,-.096],[.178,-.112],[.244,-.094],[.293,-.013]]
      fill(0xfffdfb,(u,t)=>{
        const [x,y]=sample(top,u)
        return [s*x,y+(sample(bottom,u)[1]-y)*t]
      },.004)
      const x=s*.175,y=-.044
      oval(ink,x,y,.058,.067,.006)
      oval(0x96471f,x,y-.003,.047,.058,.008)
      oval(0xd58639,x,y-.036,.031,.019,.01)
      oval(ink,x,y+.009,.032,.046,.012)
      oval('white',x-.016,y+.029,.016,.017,.014)
      oval('cream',x+.019,y-.035,.007,.006,.014)
      pen(ink,.009,mirror(top),.015)
      pen(0x5c3029,.003,mirror(bottom.slice(1)),.009)
      for(let i=0;i<3;i++){
        const [x,y]=sample(top,.702+i*.114)
        pen(ink,.005,mirror([[x,y],[x+.013,y+.009],[x+.021,y+.029-i*.003]]),.013)
      }
      pen(0x995738,.003,mirror([[.108,.033],[.174,.054],[.256,.039]]),.006)
      pen(0x833615,.0055,mirror([[.068,.087],[.141,.112],[.218,.113],[.298,.084]]),.007)
    }
    if(luffy){
      q.ball(c,s*.404,-.113,.001,.085,.127,.067).rotation.z=-s*.328
      q.line(shade(c,.51),.007,[s*.411,-.124,.069],[s*.446,-.063,.059],[s*.439,-.133,.06],[s*.391,-.209,.057])
    }else if(nami){
      q.ball('white',s*.373,-.193,.126,.031)
      q.rod('gold',[s*.373,-.199,.126],[s*.369,-.268,.156],.01,.018)
    }
  }
  if(nami){
    pen(0x99503b,.0035,[[-.002,-.141],[-.016,-.182],[-.009,-.203]],.004)
    oval(0x9b593e,.02,-.209,.006,.003,.004)
    const smile=(u,t)=>{
      const x=u*2-1
      return [.122*x,-.276+.013*x-(1-x*x)*(.015+.067*t)]
    }
    fill(0x632633,smile,.004)
    fill(0xfffaf3,(u,t)=>smile(.036+.928*u,.061+.348*t),.006)
    fill(0xe98882,(u,t)=>smile(.19+.62*u,.83+Math.sin(pi*u)*(.29*t-.187)),.008)
    return
  }
  pen(0x754738,.004,[[.008,-.086],[-.004,-.109],[-.027,tip],[-.012,tip-.017]],.007)
  oval(0x944e38,.026,tip-.015,.007,.004,.009)
  if(luffy&&['g5','base','nightmare'].includes(gear)){
    const grin=(u,t)=>{
      const x=u*2-1
      const laugh=gear==='g5'
      if(laughing)return [.294*x,-.179+.014*x-(1-x*x)*.024-.237*Math.sin(pi*u)**.77*t]
      const span=laugh?.283:gear==='nightmare'?.263:.279
      const curve=1-x*x
      return [span*x,-.188-.004*x-curve*(.046+(laugh?.175:.136)*t)]
    }
    fill(ink,grin)
    if(gear==='g5'){
      fill(0x612333,(u,t)=>grin(u,.049+.89*t),.01)
      fill('white',(u,t)=>grin(u,.047+(laughing?.243:.327)*t),.015)
      fill('white',(u,t)=>grin(u,.807+.128*t),.015)
      fill(0xf47987,(u,t)=>grin(.155+.69*u,.799-(1-t)*.218*Math.sin(pi*u)),.017)
    }else{
      fill('white',(u,t)=>grin(.009+.982*u,.074+.819*t),.01)
      pen(ink,.004,Array.from({length:15},(_,j)=>grin(.035+j*.066,.42)),.014)
    }
  }else if(gear==='g3'||gear==='g4'||gear==='tankman'||gear==='snakeman'){
    const shout=gear==='g3'||gear==='g4',tight=gear==='tankman'
    const lip=(u,t)=>{
      const x=u*2-1
      const curve=Math.sin(pi*u)**.69
      return [(tight?.136:.213)*x,-.296+.065*curve-(shout?.163:tight?.041:.083)*curve*t]
    }
    fill(ink,lip)
    fill('cream',(u,t)=>lip(u,.094+t*(shout?.239:.766)),.012)
    if(shout)fill(0xe4666b,(u,t)=>lip(.181+.638*u,.726+t*.176),.013)
    if(!shout)pen(ink,.004,Array.from({length:13},(_,j)=>lip(j/12,.473)),.019)
    else fill('white',(u,t)=>lip(u,.856+.073*t),.016)
  }else if(luffy&&gear==='aged'){
    const lip=(u,t)=>[(u-.5)*.436,-.354+Math.sin(pi*u)**.64*(.145-.117*t)]
    fill(ink,lip)
    fill('cream',(u,t)=>lip(u,.067+.169*t),.013)
    pen(0x9c5343,.01,[[-.216,-.354],[-.145,-.311],[.006,-.332],[.206,-.354]],.014)
    const tongue=q.group('Tongue',.037,-.295,.358)
    const muscle=sweep(q,0xe47276,[[0,0,0,.051,.035],[.061,-.012,.077,.064,.043],
      [.098,-.101,.126,.069,.043],[.107,-.216,.143,.056,.039],[.101,-.252,.132,0]])
    tongue.add(muscle)
  }else if(luffy&&gear==='grief'){
    oval(ink,0,-.254,.096,.073,.011)
    oval(0xa04352,0,-.279,.069,.026,.02)
    for(const d of sides)pen(0x9fe5fa,.014,[[.207*d,-.116],[.208*d,-.184],[.165*d,-.262]])
  }else if(luffy&&gear==='spent'){
    oval(ink,0,-.268,.133,.052,.014)
    oval(0x9b5051,0,-.288,.081,.017,.024)
    pen(shade(c,.49),.006,[[-.079,-.34],[0,-.355],[.069,-.332]])
  }else if(luffy&&gear==='small'){
    oval(ink,0,-.272,.122,.034,.01)
    oval(0xf6d8bd,0,-.276,.098,.017,.015)
    pen(shade(c,.59),.005,[[-.048,-.339],[0,-.333],[.056,-.338]])
  }else if(luffy){
    pen(ink,.008,[[-.146,-.272],[-.077,-.254],[.046,-.258],[.146,-.277]])
  }else{
    pen(0x532a21,.0065,[[-.207,-.232],[-.111,-.266],[.014,-.274],[.121,-.265],[.186,-.246]])
    pen(shade(c,.51),.004,[[-.061,-.313],[0,-.32],[.052,-.311]])
  }
  if(luffy){
    pen(0x6b3225,.006,[[.113,-.153],[.188,-.164],[.257,-.146],[.302,-.115]])
    for(const [x,y] of [[.166,-.162],[.246,-.149]])pen(0x6b3225,.005,[[x+.005,y-.019],[x-.006,y+.019]])
  }
}

function cookFace(q,c,{project,pen,oval,fill},early,child){
  const fold=shade(c,.42)
  for(const s of sides){
    q.ball(c,s*.388,-.096,.007,.084,.144,.069).rotation.z=-s*.237
    q.line(fold,.008,[s*.39,-.156,.069],[s*.431,-.066,.062],[s*.395,-.062,.07])
    if(s===1){
      const top=[[.074,-.063],[.153,-.014],[.228,-.006],[.313,-.014]]
      const bottom=[[.074,-.063],[.153,-.096],[.228,-.083],[.313,-.014]]
      fill(0xfffdf9,(u,t)=>{
        const [x,y]=sample(top,u)
        return [s*x,y+(sample(bottom,u)[1]-y)*t]
      })
      const x=.176,y=-.053
      oval(ink,x,y,.032,.041,.012)
      oval(0x39435b,x,y+.002,.024,.036,.014)
      oval(ink,x,y,.012,.021,.017)
      oval('white',x-.006,y+.01,.004,.005,.021)
      pen(ink,.0085,top,.019)
      pen(ink,.0048,bottom)
      pen(fold,.004,[[.113,-.108],[.192,-.111],[.271,-.074]])
      pen(fold,.004,[[.083,-.033],[.158,.006],[.265,.028]])
    }
  }
  pen(0x703732,.005,[[.012,.013],[-.009,-.092],[-.028,-.191],[-.008,-.212]])
  pen(0x71352c,.005,[[.012,-.213],[.024,-.208],[.041,-.207]])
  pen(fold,.004,[[-.062,-.347],[0,-.355],[.061,-.344]])
  pen(ink,.008,[[.073,.092],[.064,.108],[.043,.098],[.049,.069],[.086,.066],[.107,.097],[.087,.133],[.041,.124]])
  pen(ink,.008,[[.058,.064],[.114,.061],[.21,.087],[.292,.088],[.337,.068]])
  pen(ink,.006,[[-.131,-.302],[-.056,-.315],[.079,-.303],[.18,-.263]])
  if(child)return
  for(let i=-5;i<=5;i++){
    const x=i*.021,y=-.256+.012*Math.abs(i/5)
    if(!early)pen(0x713b29,.0028,[[x,y],[x+.005,y-.017]])
    const h=-.433+.037*Math.abs(i/5)
    pen(ink,.005,[[x*.743,h],[x*.69,h-.045]])
  }
  if(!early)for(let i=-4;i<=4;i++){
    const x=i*.014
    sweep(q,ink,[[...project(x,-.471),.009],[x*.73,-.505,.248,.01],[x*.61,-.537+.009*Math.abs(i),.241,.001]])
  }
  const lips=project(.113,-.293,.001)
  const cigaretteAt=length=>[lips[0]+.67*length,lips[1]-.085*length,lips[2]+.74*length]
  const tip=cigaretteAt(.31)
  q.rod('white',lips,tip,.015)
  q.rod(0x695245,cigaretteAt(.285),tip,.016)
  q.ball(0xeb5e24,...tip,.014)
}

// The halfway mark locates the top lid. Leave room below it for the
// iris, and attach the ear between that line and the base of the nose.
function guidedFace(q,c,zoro,{pen,oval,fill},{eyeLine,noseBase,tip,mouth},early,child){
  const fold=shade(c,.46)
  const earY=(eyeLine+noseBase)/2
  for(const s of sides){
    const local=points=>points.map(([x,y])=>[s*x,eyeLine+y])
    const earX=zoro?.384:.378,earZ=zoro?.019:.105
    q.ball(c,s*earX,earY,earZ,.082,(eyeLine-noseBase)/2,.072).rotation.z=-s*.32
    q.line(fold,.006,[s*.376,earY-.066,earZ+.068],[s*.414,earY+.04,earZ+.064],[s*.442,earY+.05,earZ+.048],[s*.429,earY-.024,earZ+.056])
    if(zoro&&s===1&&!early){
      pen(0x872f24,.011,[[.212,.267],[.192,.076],[.183,-.052],[.165,-.243]],.004)
      pen(0xffbe88,.003,[[.206,.113],[.194,-.052],[.175,-.201]],.006)
      pen(ink,.01,local([[.077,-.087],[.167,-.074],[.251,-.053],[.317,-.025]]),.009)
      pen(fold,.004,local([[.12,-.101],[.224,-.08],[.284,-.061]]),.004)
    }
    if(zoro&&s===1&&!child){
      for(let j=0;j<3;j++){
        const x=.361+j*.032
        q.ring('gold',x,noseBase+.007,.067,.041,.009).rotation.y=.678
        q.rod('gold',[x,noseBase-.028,.068],[x,noseBase-.151,.074],.014,.011)
      }
    }
    if(!zoro||s!==1||early){
      const top=zoro?[[.071,-.081],[.141,-.046],[.219,-.018],[.301,-.004]]:
        [[.073,-.055],[.134,-.031],[.21,-.027],[.264,-.041],[.307,-.075]]
      const bottom=zoro?[[.071,-.081],[.141,-.1],[.219,-.083],[.301,-.004]]:
        [[.073,-.055],[.134,-.097],[.21,-.119],[.264,-.106],[.307,-.075]]
      fill(0xfffdf9,(u,t)=>{
        const [x,y]=sample(top,u)
        return [s*x,eyeLine+y+(sample(bottom,u)[1]-y)*t]
      },.003)
      const x=s*(zoro?.176:.188),y=eyeLine-(zoro?.062:.073)
      const w=zoro?.024:.053,h=zoro?.03:.047
      oval(ink,x,y,w,h,.005)
      oval(zoro?0x504438:0x0c7785,x,y-.002,w*.818,h*.88,.007)
      oval(ink,x,y+.006,w*.538,h*.75,.009)
      oval('white',x+.014*(zoro?-.5:1),y+.018,zoro?.005:.012,zoro?.005:.014,.011)
      pen(ink,zoro?.008:.01,local(top),.007)
      pen(ink,.004,local(bottom),.006)
      if(zoro){
        pen(fold,.004,local([[.113,-.126],[.192,-.13],[.271,-.093]]),.003)
        pen(fold,.004,local([[.083,-.052],[.158,-.013],[.265,.009]]),.003)
      }else{
        oval('ice',x-.021,y-.021,.006,.007,.012)
        pen(ink,.009,local([[.249,-.037],[.303,-.067],[.332,-.048]]),.007)
        for(let i=0;i<3;i++){
          const [x,y]=sample(top,.62+i*.102)
          pen(ink,.0045,local([[x,y],[x+.014,y+.009],[x+.022,y+.025]]),.006)
        }
        pen(fold,.0035,local(top.map(([x,y])=>[x,y+.031])),.003)
      }
    }
    if(zoro){
      pen(ink,.014,local([[.031,-.032],[.087,-.013],[.218,.052],[.319,.062],[.356,.043]]),.009)
      pen(fold,.004,local([[.018,.069],[.024,.007],[.053,-.033]]),.004)
    }else{
      pen(ink,.006,local([[.064,.034],[.168,.066],[.253,.063],[.308,.049]]),.004)
    }
  }
  pen(0x71352c,.0045,[[.006,eyeLine-.026],[-.008,tip+.09],[-.027,tip],[-.006,noseBase+.012]],.004)
  pen(0x71352c,.004,[[.012,noseBase+.009],[.023,noseBase+.014],[.034,noseBase+.014]],.004)
  const lip=points=>points.map(([x,y])=>[x,mouth+y])
  pen(zoro?ink:0x60262a,.0065,lip(zoro?
    [[-.144,-.011],[-.071,.003],[.02,.005],[.116,-.002],[.151,-.014]]:
    [[-.129,.018],[-.047,-.002],[.053,.001],[.135,.028]]),.003)
  pen(fold,.0035,lip([[-.055,-.035],[0,-.041],[.056,-.033]]),.0025)
}
