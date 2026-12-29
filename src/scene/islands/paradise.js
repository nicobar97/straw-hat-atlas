import * as T from 'three'
import {falls} from '../tide.js'
import {ridge} from '../ridge.js'
import {pi,tau,chalk,tile,ink,sea,gold,wood,grass,leaf,stone,blue,pink,snow} from './palette.js'

export const paradise={
  // Reverse Mountain
  8({group,detail}){
    // The local view of the five channels uses the same cross-section as the world ridge.
    {
      const pass=ridge('local',0,detail)
      pass.castShadow=pass.receiveShadow=true
      group.add(pass)
      return group
    }
  },
  // Twin Cape
  9({detail,box,ball,drum,circle,isle,house,windows,gallery}){
    isle(-.15,-.1,.76,.17,grass,0x8c8169)
    for(let i=0;i<6;i++)drum(-.2,.17+i*.125,0,.159-.011*i,.125,i%2?tile:snow,.148-.011*i)
    drum(-.2,.918,0,.166,.043,ink);drum(-.2,.96,0,.103,.119,gold)
    drum(-.2,1.079,0,.161,.108,tile,.007)
    house(.13,-.04,1.26);ball(.56,.02,.51,.24,.19,.44,ink);
    gallery(-.2,.916,0,.177,.083,ink)
    windows(-.2,.486,0,.136,5,.029,.064)
    circle(8,.103,(x,z)=>drum(x-.2,.951,z,.008,.134,ink,.008,6))
    for(let j=0;j<7;j++){
      const x=-.62+.116*j
      const h=.33+.73*(1-j/7)+.081*Math.cos(j*2.35)
      drum(x,.019,-.473,.177,h,0xb95236,.104,7)
      ball(x,h,-.473,.107,.079,.102,0xd66f54)
      for(let k=0;k<4;k++){
        const w=.179-k*.024
        ball(x-.023*k,h*(.243+k*.187),-.406,w,.212,w*.77,k%2?0xb54f39:0xd0684c)
      }
      if(j===1||j===4)ball(x,h*.661,-.253,.079,.043,.074,grass)
      drum(x-.05,.018,-.376,.093,h*.72,0xd98464,.046,6)
      if(detail)for(const d of [-1,1]){
        const u=x+.04*d
        drum(u,.017,-.327,.049,h*(.41+.082*d),0xc4654a,.024,5)
      }
    }
    if(detail)for(let i=0;i<5;i++)box(.003+i*.045,.179,.124,.038,.014,.059,stone)
  },
  // Whisky Peak
  10({detail,levels,add,box,ball,bend,circle,isle,house,beam}){
    isle(0,0,1,.17,0xecc58e)
    for(const i of [-1,1]){
      const x=i*.416,h=i<0?.837:.681
      add(new T.SphereGeometry(1,levels,detail?14:7,0,tau,0,pi*.506).scale(.348,h,.396),0x84a667,x,.17,-.17)
      for(let j=0;j<3;j++){
        const u=x+i*(.289-.062*j),y=.37+h*.267*j
        ball(u,y,-.133,.121,.137,.134,0x76985b)
        ball(u+i*.06,y+.128,-.133,.059,.067,.059,0x789354)
      }
      if(detail)circle(12,1,(u,v)=>{
        const path=Array.from({length:9},(_,j)=>{
          const a=j*pi/16
          return [x+u*.349*Math.cos(a),.18+h*Math.sin(a),-.17+v*.397*Math.cos(a)]
        })
        bend(path,.009,0x52734c)
        for(const j of [2,4,6]){
          const [px,y,pz]=path[j]
          beam([px,y,pz],[px+.029*u,y+.048,pz+.029*v],.006,ink)
        }
      })
      for(let j=0;j<6;j++)house(i*(.177+j*.082),.317+.114*(j%2),.59,.17,wood,0xffdb9f)
      for(let j=0;j<6;j++)house(i*.136,.118-j*.114,.435,.169,j%2?tile:wood,0xf5c686)
      const rear=i*.223
      add(new T.SphereGeometry(1,levels,detail?14:7,0,tau,0,pi*.506).scale(.174,i<0?.566:.928,.21),0x6e9252,rear,.17,-.569)
      for(let j=0;j<2;j++)ball(rear+i*.142,.461+j*.141,-.57,.082,.14,.088,0x69954d)
    }
    box(0,.176,.02,.159,.02,1.58,sea)
    bend([[0,.172,.745],[0,.141,.854],[0,-.041,1.003]],.071,sea)
  },
  // Little Garden
  11({parts,detail,pivot,ball,drum,bend,circle,isle,woods}){
    isle();woods(17,.718)
    for(const i of [-1,1]){
      drum(.299*i,.17,-.246,.38,.69,stone,.145);drum(.299*i,.86,-.246,.151,.033,tile,.119)
      for(let j=0;j<4;j++){
        ball(i*.298,.96,-.246,.09,.09,.121,0xd3dadb)
        pivot(parts.length-1,i*.298,.96,-.246,'smoke',j*.25)
      }
    }
    ball(0,.38,.312,.289,.144,.134,0x759c45)
    bend([[-.17,.399,.32],[-.28,.679,.32],[-.43,.731,.32]],.054,0x719f45)
    ball(-.458,.731,.32,.096,.063,.071,grass)
    for(const i of [-1,1])drum(i*.129,.17,.34,.046,.179,leaf);
    // The paired jungle ridges have deep hollows between pale stone ribs.
    for(const i of [-1,1]){
      // Taper both rib cages toward the sea. Keep the outer bones
      // clear of the jungle so daylight shows through the arches.
      for(let j=0;j<7;j++){
        const z=-.553+j*.161,h=.764-.027*(j-2)**2+.036*Math.cos(j)
        const x=.369+.041*Math.sin(j)
        bend([[i*(x+.276),.169,z+.044],[i*(x+.235),h*.84+.104,z],[i*x,h+.138,z],[i*(x-.198),h*.74+.113,z],[i*(x-.206),.193,z+.018]],.034,0xf6e8cb)
        ball(i*x,h+.163,z,.156,.082,.13,j%2?0x69ac36:0x509632)
        if(detail)ball(i*(x+.106),h+.163,z-.049,.084,.093,.091,leaf)
      }
    }
    if(detail)circle(22,.787,(x,z,a,j)=>ball(x,.174,z,.094,.069,.089,j%2?grass:leaf))
  },
  // Drum Island
  12({detail,box,drum,circle,isle,woods,house,castle,gable}){
    isle(0,0,1,.17,snow,0xa7cfe0);woods(13,.71,.17,0x315d62,true)
    const peaks=[[-.62,.02,.572],[-.43,-.35,.692],[-.208,-.539,.616],
      [0,-.179,1.014],[.27,-.461,.732],[.52,-.274,.558],[.622,.043,.645]]
    for(const [x,z,h] of peaks){
      const r=x===0?.178:.102
      drum(x,.17,z,r,h,0x6485a9,r*.847,13)
      drum(x,h+.124,z,r*1.04,.071,snow,r*.916)
      drum(x,.166,z,r*1.81,h*.39,0xd4e7f2,r*.91,9)
      if(detail)circle(10,r*.919,(u,v,a,j)=>{
        const l=.03+(j%4)*.027
        drum(x+u,h+.15-l,z+v,.005,l,snow,.024,6)
      })
    }
    castle(0,-.179,1.193,.49,pink,snow)
    gable(0,1.386,-.05,.158,.099,.103,snow,0x6786a8)
    for(let i=-1;i<=1;i++)house(.241*i,.426+.06*i,.692,.174,0x89b6ce,0x98a0bd)
    if(detail)for(let j=0;j<4;j++)box(0,1.237+j*.033,-.049,.101,.01,.02,0x86b9d1)
  },
  // Alabasta
  13({parts,detail,box,ball,drum,bend,circle,isle,tower}){
    isle(0,0,1,.17,0xf6c66e,0xd38951)
    const city=parts.length
    drum(0,.17,-.053,.717,.238,0xbb7449,.708,36)
    drum(0,.401,-.053,.717,.026,0xffd698,.717,36)
    if(detail)circle(64,.689,(x,z,a,j)=>drum(x,.161,z-.053,.043,.228+.018*Math.sin(j),0xcc8854,.027,6))
    for(let j=0;j<3;j++)circle(12+j*6,.321+.148*j,(x,z,a,i)=>{
      if(i%((12+j*6)/6)===0||Math.hypot(x,z+.229)<.234)return
      const h=.053+.025*(i%3)
      box(x,.427+h/2,z-.053,.117,h,.118,i%2?chalk:0xe9b781,a)
      if(detail)ball(x,.427+h,z-.053,.05,.04,.05,i%3?0xffecd4:blue)
    })
    drum(0,.418,-.222,.226,.229,chalk)
    ball(0,.651,-.222,.237,.191,.237,gold)
    circle(6,.25,(x,z)=>{drum(x,.421,z-.222,.047,.259,chalk);ball(x,.691,z-.222,.054,.084,.054,blue)})
    box(0,.287,.695,.112,.031,.391,chalk,0,0,.711)
    tower(.115,.269,.426,.29,.068,0x40947e)
    ball(.115,.664,.337,.044,.044,.008,snow)
    if(detail)box(.115,.678,.346,.007,.035,.01,ink)
    // Keep the capital on the eastern bank and expose a broad desert
    // around it. The river empties into the southern bay.
    for(const part of parts.slice(city))part.scale(.66,.84,.66).translate(.239,.027,-.116)
    bend([[-.358,.174,-.689],[-.415,.173,-.43],[-.301,.174,-.167],[-.396,.172,.181],[-.271,.172,.48],[-.19,.166,.822],[-.192,0,.958]],.036,0x439cac)
    for(let j=0;j<6;j++){
      const x=-.592+.056*Math.sin(2*j),z=-.384+.158*j
      ball(x,.176,z,.118,.043,.089,0xe8a451,.04,j*.27)
    }
    for(let j=0;j<5;j++)box(.027+j*.084,.219,.651-.088*j/4,.061,.092,.069,j%2?chalk:0xd19a68)
  },
  // Jaya
  14({detail,ball,isle,tree,house,dock,ship,flag}){
    // The post-split bay is open to the south between two toothed shores.
    for(const i of [-1,1]){
      isle(i*.549,-.103,i<0?.408:.421,.17)
      isle(i*.496,i<0?.427:.339,i<0?.287:.254,.159)
      isle(i*.269,-.529,i<0?.354:.329,.17)
      isle(i*.241,i<0?.568:.407,.118,.121)
      isle(i*.807,.261,.096,.088)
      isle(i*.728,-.526,.084,.086)
      ball(i*.535,.19,-.144,.251,.254,.298,0x559d44)
      for(let k=0;k<4;k++){
        const x=i*(.135+.104*k)
        tree(x,-.573+.063*Math.sin(k),.511+.11*k,.165,k%2?leaf:0x478e3b)
      }
      for(let j=0;j<5;j++)tree(i*(.636+.061*Math.cos(j)),j*.154-.301,.733,.169)
      for(let j=0;j<3;j++)house(i*(.331+.123*j),.264+.102*(j%2),.681,.17,tile)
      dock(i*.451,.664,.148,.623)
    }
    ship(.013,.303,.427)
    if(detail)for(const i of [-1,1])flag(i*.411,.168,.553,.2,tile)
  },
  // Skypiea and Weatheria
  15({id,detail,rand,box,ball,drum,rim,bend,bubble,circle,tower,mill,windows,arch}){
    circle(14,.672,(x,z,a,i)=>ball(x,.128+rand()*.21,z,.387,.212,.363,i%2?snow:0xd9eeff))
    drum(0,.18,0,.74,.15,snow)
    if(id===15){
      // Upper Yard is real soil on the White-White Sea. Separate it
      // from the town on the cloud bank and leave the inlet open.
      for(let j=0;j<13;j++){
        const a=(j-6)*.347,x=.524*Math.sin(a),z=-.526*Math.cos(a)-.083
        const y=.475+.038*Math.cos(j*3.23)
        drum(x,.239,z,.186,y-.239,0x926d4a,.177,9)
        ball(x,y,z,.189,.071,.191,0x6db342)
        if(detail)for(const k of [-1,1])ball(x+k*.057,y+.072,z+.048*k,.074,.094,.084,k>0?leaf:0x347439)
      }
      bend([[0,.32,0],[.263,.655,0],[-.115,1,0],[0,1.51,0]],.081,leaf)
      for(const i of [-1,1])box(i*.284,.66,.29,.076,.647,.085,stone)
      box(0,1,.29,.74,.08,.113,gold)
      drum(0,.507,.29,.213,.448,gold,.097)
      rim(0,.521,.29,.211,.028,gold)
      arch(0,.254,.695,.474,.242,.051,0xffdca2)
      for(const i of [-1,1]){
        ball(i*.464,.423,-.012,.302,.111,.402,snow)
        for(let j=0;j<3;j++){
          const x=i*(.421+j*.053),z=.217-j*.209
          drum(x,.49,z,.087,.159,snow)
          ball(x,.647,z,.091,.092,.091,j===0?gold:pink)
          windows(x,.575,z,.087,6,.026,.057,0x697fbf)
        }
        bend([[0,.351,-.201],[i*.429,.523,-.414],[i*.57,.884,-.478],[i*.389,.964,-.479]],.047,snow)
      }
    }else{
      for(const [x,z,y,r] of [[0,0,.367,.718],[.119,-.164,.632,.489],[-.094,-.323,.917,.304]]){
        drum(x,y-.273,z,r*.714,.271,snow,r)
        ball(x,y,z,r,.061,r,0x92d867)
        circle(9,r*.897,(u,v,a,k)=>ball(x+u,y-.048,z+v,.151,.114,.135,k%2?snow:0xd9eeff))
      }
      mill(-.425,.311,.394,.813);mill(.402,-.067,.665,.61);mill(-.073,-.33,.956,.587)
      tower(.04,.129,.666,.218,.069,blue)
      for(const [x,y,z] of [[.476,.382,.347],[-.304,.653,-.104],[.211,.946,-.267]]){
        drum(x,y,z,.009,.247,ink)
        ball(x,y+.28,z,.079,.12,.081,0x83cee9)
        if(detail)for(let k=0;k<3;k++)ball(x,y+.28,z,.084,.123,.012,snow,0,k*pi/3)
      }
      // Tilt the complete rainbow hoop behind the terraced cloud gardens.
      const colors=[0xbba3fc,0x7ad4fa,0x78edbb,0xffea92,0xffb079,0xff859d]
      for(let j=0;j<colors.length;j++){
        if(!detail&&j%2===0)continue
        const radius=.775+.018*j
        const hoop=Array.from({length:33},(_,k)=>{
          const a=tau*k/32,u=radius*Math.cos(a),v=.37*radius*Math.sin(a)
          return [-.41+.76*u-.65*v,.958+.65*u+.76*v,-.46-.929*radius*Math.sin(a)]
        })
        bend(hoop,detail?.01:.019,colors[j])
      }
      bubble(.014,.014,.028,.271)
    }
  },
  // Long Ring Long Land
  16({detail,ball,drum,bend,circle,isle}){
    // Sandbars skim the low-tide ring, leaving the central lagoon open.
    circle(10,.804,(x,z,a,i)=>{
      const h=.29+i*.038
      isle(x,z,.205,.083)
      drum(x,.083,z,.017,h,wood)
      ball(x,h+.083,z,.055,.139,.058,leaf)
      const bar=Array.from({length:7},(_,j)=>{
        const b=a+(j+2)*tau/100,r=.8+.018*Math.sin(i*4+j*.79)
        return [r*Math.sin(b),.007,r*Math.cos(b)]
      })
      bend(bar,.035,0xeac683)
      if(detail)for(let k=0;k<3;k++)ball(x+.062*Math.cos(k*2),.083,z+.061*Math.sin(k*2),.041,.033,.045,0x79a641)
    })
  },
  // Water 7
  17({parts,detail,rand,pivot,box,ball,drum,rim,bend,circle,isle,town,dock,ship,beam}){
    isle(0,0,1,.17,chalk,stone)
    for(let i=0;i<3;i++){
      const y=.17+i*.213,r=.78-i*.206
      drum(0,y,0,r,.212,0xf0cd91);drum(0,y+.195,0,r+.018,.031,chalk)
      town(21-i*5,r-.075,y+.212,i===1?0xe17932:tile,chalk,.64)
    }
    drum(0,.789,0,.23,.287,blue,.145)
    drum(0,1.074,0,.374,.066,sea,.392)
    for(let j=0;j<3;j++){
      const w=.78-j*.206,h=.17+j*.213
      rim(0,h+.053,0,w,.017,0x966b4a)
      rim(0,h+.167,0,w,.019,chalk)
      if(detail)circle(30-j*7,w,(x,z,a)=>box(x,h+.11,z,.039,.096,.008,0x755847,a))
    }
    rim(0,1.126,0,.387,.019,snow)
    const jet=parts.length
    drum(0,1.136,0,.104,.489,sea,.021)
    circle(6,.12,(x,z,a,j)=>{
      const h=1.48+.089*Math.sin(j*3.97)
      bend([[0,1.28,0],[x*.33,h,z*.33],[x*.65,h-.038,z*.65],[x,1.15,z]],.012,sea)
    })
    pivot(jet,0,0,0,'water',1,falls)
    circle(8,.923,(x,z,a)=>{
      const run=[[0,1.326,0],[x*.331,1.186,z*.331],[x*.422,1.134,z*.422],[x*.531,.86,z*.531],[x*.682,.692,z*.682],[x*.882,.47,z*.882],[x,.065,z]]
      const start=parts.length
      bend(run,.033,sea)
      if(detail){
        for(const j of [-1,1]){
          bend(run.map(([u,v,w])=>[u+j*.031*Math.cos(a),v,w-j*.031*Math.sin(a)]),.009,0xc0faff)
        }
        for(let j=0;j<5;j++)ball(x+(rand()-.5)*.092,.029+rand()*.026,z+(rand()-.5)*.089,.041,.045,.04,snow)
      }
      pivot(start,0,0,0,'water',1,falls)
    })
    if(detail){
      for(let i=0;i<22;i++)ball((rand()-.5)*.138,1.46+rand()*.228,(rand()-.5)*.138,.009,.021,.009,snow)
      ship(.63,.966,.414);dock(-.181,.906,.133,.73)
    }
    // Lower canal mouths alternate with the fountain's runoff.
    circle(8,.786,(x,z,a)=>{
      box(x,.262,z,.126,.158,.024,ink,a)
      box(x*1.11,.183,z*1.11,.104,.018,.213,sea,a)
      for(const i of [-1,1])box(x+i*.067*Math.cos(a),.265,z-i*.067*Math.sin(a),.023,.188,.052,chalk,a)
      if(detail)box(x,.35,z,.151,.02,.055,chalk,a)
    },pi/8)
    for(const i of [-1,1]){
      const x=i*.554
      drum(x,.177,.594,.024,.424,wood)
      beam([x,.59,.594],[x+i*.178,.612,.655],.016,wood)
      if(detail){
        beam([x,.428,.594],[x+i*.153,.611,.646],.009,ink)
        beam([x+i*.16,.611,.648],[x+i*.16,.331,.648],.005,ink)
      }
    }
  },
  // Enies Lobby
  18({detail,add,box,ball,drum,rim,circle,isle,town,tower,castle,arch}){
    // A narrow span bridges the sea gap between the gate and the court.
    isle(0,-.077,.577,.233,0x96a861,0x634d48,0x745946)
    town(14,.421,.235,0xb66858,chalk,.683)
    castle(0,-.113,.234,.751,0x409579)
    for(const i of [-1,1]){
      box(0,.202,i*.74,.167,.051,.77,chalk)
      box(0,.106,i*.989,.327,.246,.285,0x8c9ca1)
      if(detail)for(const k of [-1,1])box(k*.078,.242,i*.713,.014,.047,.693,stone)
    }
    box(0,.213,-1.031,.636,.041,.19,0x8c9ca1)
    arch(0,.227,-1.031,.574,.619,.11,0x758989)
    for(const i of [-1,1])tower(i*.123,1.016,.226,.237,.065,0x3d9254)
    // The bright lip surrounds a dark shaft. Keep the two spans on
    // the same axis above the overhanging court and taper its underside.
    drum(0,-.449,-.077,.129,.474,0x513f42,.536,17)
    circle(17,.386,(x,z,a,j)=>{
      const h=.294+.103*Math.cos(4*a)
      drum(x,-h,z-.077,.035,h+.12,j%2?0x735242:0x634d48,.136,7)
    })
    add(new T.RingGeometry(.414,.844,64),0x0b3451,0,.008,0,-pi/2)
    add(new T.CylinderGeometry(.856,.775,.49,64,1,true),0x2b83a6,0,-.233,0)
    circle(detail?96:40,.847,(x,z,a,j)=>{
      const h=.367+.115*Math.sin(j*3.49)
      drum(x,-h,z,detail?.009:.019,h+.011,j%4?0x63c7e5:snow,.02,5)
    })
    rim(0,.018,0,.853,.026,0x90eeff)
    if(detail)circle(54,.841,(x,z,a,j)=>ball(x,.014,z,.038,.018+(j%3)*.008,.039,snow))
  },
  // Marineford
  24({detail,box,drum,isle,house,tower,pagoda,windows,flag,arch}){
    isle(0,-.356,.622,.172,chalk,0x798692)
    pagoda(0,-.373,.18,.924,4,chalk,ink)
    for(let i=-3;i<=3;i++){
      const x=i*.132
      house(x,-.743+.58*x*x,.646,.173,blue)
    }
    for(const i of [-1,1]){
      for(let j=0;j<6;j++){
        const a=j*.228-.103,x=i*(.72*Math.cos(a)),z=.091+.712*Math.sin(a)
        drum(x,-.045,z,.165,.247,0x83929a,.156,9)
        drum(x,.195,z,.164,.027,chalk)
        if(j%2===0)tower(x,z,.221,.106,.066,ink)
        if(detail)windows(x,.105,z,.153,9,.044,.052)
      }
      drum(i*.624,.01,-.36,.151,.692,0x9c8179,.048,8)
      flag(i*.624,.694,-.36,.189,snow)
      for(let j=0;j<3;j++)house(i*(.178+j*.132),.012,.669,.17,blue)
      for(let j=0;j<4;j++)house(i*.477,-.598+j*.137,.617,.171,j%2?ink:blue)
    }
    box(0,.373,.027,.598,.246,.077,snow)
    arch(0,.169,.073,.202,.232,.039,ink)
    if(detail)for(let j=-4;j<=4;j++)box(j*.059,.429,.073,.033,.044,.015,ink)
  },
  // Thriller Bark
  20({detail,box,ball,drum,rim,circle,tower,castle,ship,beam,arch}){
    ball(0,.068,0,1,.168,.873,0x43223f);castle(0,-.111,.176,1.28,0x262241,0x8d779c)
    for(const i of [-1,1]){ship(.699*i,0,.8,true);tower(i*.252,-.33,.43,.836,.109,ink,0x766491)}
    box(0,.32,.66,.52,.41,.144,0x413750);
    rim(0,.124,0,1.013,.071,0x928265)
    circle(36,1.007,(x,z,a,i)=>{
      if(i<2||i>34)return
      box(x,.104,z,.183,.291,.092,0x84745a,a)
      if(detail)box(x,.268,z,.09,.05,.083,stone,a)
    })
    for(const i of [-1,1]){
      drum(.531*i,.071,-.533,.036,1.767,wood)
      beam([.531*i,1.793,-.533],[.837*i,.247,.557],.009,ink)
      box(i*.664,1.484,-.542,.255,.46,.033,0x93878a)
    }
    box(0,1.553,-.533,1.069,.542,.039,0x252135)
    ball(0,1.607,-.505,.139,.107,.026,0xbca99c)
    for(const i of [-1,1]){
      ball(i*.046,1.62,-.478,.028,.03,.008,ink)
      box(i*.239,1.6,-.502,.26,.061,.012,0xbca99c,0,i*.352)
    }
    circle(27,.597,(x,z,a,j)=>{
      if(Math.abs(x)<.221&&z>0)return
      const h=.232+.131*Math.sin(5*a)**2
      drum(x,.176,z,.021,h,wood)
      ball(x,h+.161,z,.109,.132,.092,j%2?0x303947:0x374544)
    })
    box(0,.142,.987,.464,.224,.041,0x180f24)
    arch(0,.018,1.01,.521,.32,.073,0x9b3550)
    for(let j=-3;j<=3;j++){
      const x=j*.052,h=.246-.008*j*j
      drum(x,h-.084,1.026,.004,.087,0xe5d6b7,.028,5)
      drum(x,.018,1.026,.029,.064,0xe5d6b7,.004,5)
    }
  },
  // Sabaody Archipelago
  21({detail,box,ball,drum,rim,bend,bubble,circle,isle,beam}){
    isle(.033,-.074,.243,.108)
    drum(.033,.107,-.074,.129,1.147,wood,.077)
    ball(.033,1.253,-.074,.344,.273,.376,0x509f58)
    circle(6,.56,(x,z,a,i)=>{
      const h=.68+.334*Math.sin(i*1.55)
      isle(x,z,.385,.116);drum(x,.119,z,.104,h,wood,.053)
      circle(4,.192,(u,v)=>bend([[x+u,.083,z+v],[x+u*.58,.327,z+v*.58],[x,.41,z]],.03,wood))
      ball(x,h+.172,z,.33,.255,.318,leaf)
      for(const side of [-1,1]){
        const u=x+side*.176*Math.cos(a),v=z-side*.176*Math.sin(a)
        const height=h*(side>0?.72:.87)
        bend([[u,.123,v],[u*.902,height*.52+.06,v*.91],[u*1.14,height+.09,v*1.14]],.043,wood)
        ball(u*1.14,height+.127,v*1.14,.152,.168,.157,side>0?0x429151:0x5ca94c)
      }
      bubble(x+.168,h+.344,z,.132)
      if(detail)bubble(x*1.31,h+.254,z*1.33,.092)
    });rim(.2,.52,.711,.256,.022,gold,true);
    // Sabaody Park's wheel stands on the near pair of roots.
    for(const i of [-1,1])beam([.2,.52,.71],[.2+i*.143,.113,.639],.021,wood)
    circle(12,.255,(x,y,a,j)=>{
      beam([.2,.52,.711],[x+.2,y+.52,.711],.006,blue)
      box(.2+x,.488+y,.719,.063,.064,.053,j%2?pink:0x62ccdd)
      if(detail)box(.2+x,.514+y,.749,.05,.018,.006,chalk)
    })
    ball(.2,.52,.733,.052,.052,.023,gold)
    if(detail)circle(9,.694,(x,z,a,i)=>bubble(x,.419+(i%4)*.196,z,.046+i*.004))
  },
  // Amazon Lily
  22({detail,ball,drum,rim,bend,isle,woods,house,pagoda}){
    isle();woods(16,.71);ball(0,.441,-.28,.477,.514,.264,0x739055)
    for(const i of [-1,1]){
      bend([[i*.45,.185,-.17],[i*.369,.66,.09],[i*.18,1.133,.107],[i*.467,1.276,-.012]],.074,stone)
      ball(i*.467,1.276,-.012,.12,.092,.096,stone)
    }
    pagoda(0,.339,.17,.82,3);
    for(const i of [-1,1]){
      for(let j=0;j<4;j++){
        const x=i*(.266+j*.115),h=.828-j*.101+.082*Math.cos(j*2.7)
        drum(x,.164,-.286,.147,h,0xc58263,.055,7)
        ball(x,h+.166,-.286,.079,.062,.088,leaf)
      }
      ball(i*.48,1.257,.036,.067,.041,.09,0x736158)
      for(const k of [-1,1])ball(i*.47+k*.057,1.295,.059,.014,.014,.014,ink)
      if(detail)for(let j=0;j<5;j++)house(i*(.267+j*.041),.08+j*.096,.519,.181,0x762c30)
    }
    drum(.478,.17,-.021,.17,.088,chalk)
    rim(.478,.265,-.021,.153,.022,tile)
  },
  // Impel Down
  23({detail,box,drum,rim,circle,tower,windows,flag,arch}){
    // Water-level gatehouse dominates the exposed prison. Lower tiers are submerged.
    drum(0,-.123,0,.757,.313,0x788898)
    // The gallery shows the submerged levels in section. The atlas
    // ocean naturally occludes them when viewed from above.
    const widths=[.484,.509,.691,.691,.819,.986]
    for(const [j,r] of widths.entries()){
      const y=-.123-(j+1)*.243
      drum(0,y,0,r,.244,j%2?0x385970:0x48677f,r-.008,32)
      if(j!==3){
        drum(0,y+.213,0,r+.038,.032,0x263e59,r+.038,32)
        circle(24,r+.017,(x,z,a)=>box(x,y+.266,z,.062,.047,.049,0x324f6b,a))
      }
      if(detail)windows(0,y+.127,0,r,18+2*j,.034,.063,0x14293d)
    }
    for(let j=0;j<3;j++){
      const y=.18+.173*j,r=.589-.137*j
      drum(0,y,0,r,.183,0x71879a)
      rim(0,y+.167,0,r,.022,ink)
      windows(0,y+.086,0,r,18,.047,.089)
    }
    circle(16,.73,(x,z,a,i)=>{
      if(i===0)return
      drum(x,.014,z,.077,.321,0x91a1ac,.062,8)
      drum(x,.328,z,.095,.131,0x335668,.005,8)
    })
    tower(0,0,.686,.227,.157,0x385771,0x8e9ba8)
    box(0,.213,.728,.461,.433,.192,0x80939e)
    box(0,.155,.827,.259,.297,.017,ink)
    arch(0,.006,.852,.332,.336,.046,stone)
    if(detail)for(let i=-4;i<=4;i++)box(.027*i,.144,.852,.011,.274,.012,0xaab3be)
    flag(0,1.158,0,.163,blue)
  },
  // Rusukaina
  25({detail,ball,drum,bend,circle,isle,tree,woods}){
    isle();woods(17,.713, .17,0x185d44);woods(11,.416)
    drum(0,.17,0,.366,.891,stone,.086)
    for(const i of [-1,1])ball(i*.313,.35,-.229,.171,.35,.226,0x64785b)
    circle(8,.551,(x,z,a,i)=>{
      x*=.94+.134*Math.cos(3*a)
      z*=.94+.118*Math.sin(2*a)
      const h=.384+.149*Math.cos(3*a)
      drum(x,.174,z,.222,h,0x685e48,.192,8)
      for(let k=0;k<3;k++){
        const u=x+.129*Math.cos(k*2),v=z+.133*Math.sin(k*2)
        drum(u,.165,v,.105,h*.84,0x817356,.124,7)
        ball(u,.165+h*.84,v,.125,.043,.123,0x518747)
      }
      drum(x,h+.153,z,.212,.061,i%2?0x53813a:0x6da042,.19,9)
      if(detail)circle(5,.124,(u,v)=>tree(x+u,z+v,.38,h+.191,leaf))
    })
    ball(0,1.042,0,.291,.117,.283,0x387652)
    for(const i of [-1,1])bend([[0,.452,0],[i*.168,.763,.032],[i*.171,1.021,.012]],.047,0xeee0c4)
  },
}
