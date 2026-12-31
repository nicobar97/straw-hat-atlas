import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {basic} from './construction.js'
import {falls,skyLift} from '../tide.js'
import {sandora} from './sandy-island.js'
import {blueStation,scrapIsland} from './shipyards.js'
import {ridge} from '../ridge.js'
import {pi,tau,chalk,tile,ink,sea,gold,wood,grass,leaf,stone,blue,pink,snow} from './palette.js'

export const paradise={
  // Reverse Mountain
  8({group,parts,detail,box}){
    // The local view of the five channels uses the same cross-section as the world ridge.
    {
      const pass=ridge('local',0,detail)
      pass.castShadow=pass.receiveShadow=true
      // The East Blue branch falls three chart pixels north per pixel east.
      // Step the lintels with the channel grade and leave its center clear.
      const angle=-Math.atan(1/3)
      for(const [z,y] of [[-.724,.263],[-.655,.449],[-.587,.732]]){
        const x=-z/3
        box(x,y,z,.236,.035,.038,chalk,angle)
        box(x,y+.024,z,.253,.016,.052,0xb64c37,angle)
        for(const d of [-1,1]){
          const u=x+d*.087,v=z+d*.029
          box(u,y/2-.022,v,.029,y+.044,.035,0xcca27f,angle)
          for(const h of [.044,.122])box(u,y-h,v,.037,.014,.042,tile,angle)
          if(detail)box(u,y+.056,v,.025,.041,.028,stone,angle)
        }
      }
      // The cast samples the last mesh for dry ground. Keep the ridge last.
      const gates=new T.Mesh(mergeGeometries(parts),basic)
      gates.castShadow=gates.receiveShadow=true
      group.add(gates,pass)
      return group
    }
  },
  // Twin Cape
  9({detail,box,ball,drum,circle,isle,house,windows,gallery,dock}){
    isle(-.15,-.1,.76,.17,grass,0x8c8169)
    for(let i=0;i<6;i++)drum(-.2,.17+i*.125,0,.159-.011*i,.125,i%2?tile:snow,.148-.011*i)
    drum(-.2,.918,0,.166,.043,ink);drum(-.2,.96,0,.103,.119,gold)
    circle(8,.103,(x,z)=>drum(x-.2,.953,z,.009,.131,ink,.007,6))
    drum(-.2,1.079,0,.161,.108,tile,.007)
    house(.13,-.04,1.26)
    gallery(-.2,.916,0,.177,.083,ink)
    windows(-.2,.486,0,.136,5,.029,.064)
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
    // Cape landing tucked between the lighthouse and the red bluffs.
    dock(.124,.513,.145,.602)
    for(let j=0;j<6;j++){
      const a=1.169+j*.319,x=-.122-.613*Math.sin(a),z=-.112+.622*Math.cos(a)
      drum(x,-.022,z,.136,.236+.206*Math.sin(a-1),0xb45438,.093,7)
    }
    box(.125,.176,.208,.091,.012,.321,0xe1b66f)
    // Opposite light on the far lip of the outlet.
    isle(.936,-.227,.259,.154,grass,0xb55337)
    for(let i=0;i<5;i++)drum(.936,.152+i*.104,-.227,.123-.009*i,.104,i%2?snow:tile,.114-.009*i)
    gallery(.936,.669,-.227,.129,.054,ink)
    drum(.936,.686,-.227,.08,.102,gold)
    drum(.936,.788,-.227,.124,.091,tile,.004)
    for(let i=0;i<3;i++)drum(.86+i*.093,.021,-.394,.087,.422-i*.076,0xbc5136,.043,7)
  },
  // Whisky Peak
  10({detail,levels,add,box,ball,bend,circle,isle,house,beam,dock}){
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
          // Crossbars of the grave markers on the cactus slopes.
          beam([px+.018*u-.019*v,y+.031,pz+.018*v+.019*u],[px+.018*u+.019*v,y+.031,pz+.018*v-.019*u],.005,ink)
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
    // Twin riverfronts, with the taller saloons facing the central channel.
    for(const side of [-1,1]){
      box(side*.106,.177,.069,.061,.019,1.116,0xd49456)
      for(let j=0;j<4;j++){
        const x=side*(.138+j*.116)
        box(x,.246,.541,.102,.151,.117,0xffcd86)
        box(x,.329,.541,.113,.025,.129,j%2?tile:wood)
        if(detail)for(const d of [-1,1])box(x+d*.026,.278,.602,.021,.047,.009,ink)
      }
      dock(side*.156,.793,.151,.508)
    }
    // The treads follow the ellipsoid to the summit cemetery.
    for(let k=0;k<29;k++){
      const a=k*pi/58,b=.416*Math.sin(k*.411)
      const x=-.416+.347*Math.sin(b)*Math.cos(a),z=-.17+.396*Math.cos(b)*Math.cos(a)
      box(x,.171+.837*Math.sin(a),z,.084,.046,.078,0xc79965,b)
    }
    for(let i=-1;i<=1;i++){
      const x=-.416+i*.084,y=1-.026*i*i
      box(x,y+.055,-.176,.016,.151,.018,ink)
      box(x,y+.092,-.176,.074,.016,.018,ink)
    }
  },
  // Little Garden
  11({parts,detail,pivot,ball,drum,bend,circle,isle,woods,tree,beam,box,rim}){
    isle()
    circle(17,.718,(x,z)=>{
      if(z<.397)tree(x,z,.85)
    })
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
        if(j%2===0)bend([[i*x,h+.14,z],[i*(x+.066),h+.242,z],[i*(x+.071),h+.29,z]],.023,0xeee1bb)
        ball(i*x,h+.163,z,.156,.082,.13,j%2?0x69ac36:0x509632)
        if(detail)ball(i*(x+.106),h+.163,z-.049,.084,.093,.091,leaf)
      }
    }
    if(detail)circle(22,.787,(x,z,a,j)=>ball(x,.174,z,.094,.069,.089,j%2?grass:leaf))
    // The river opens into a shallow lagoon between the two skeletons.
    bend([[.01,.176,-.834],[.061,.177,-.511],[-.037,.177,-.103],[.09,.176,.277],[.056,.174,.801],[.057,.001,.989]],.038,sea)
    ball(.043,.176,.579,.181,.019,.234,0x42c6c1)
    for(const side of [-1,1]){
      const x=side*.382
      drum(x,.151,.577,.178,.035,0xe6b574)
      circle(7,.056,(u,v)=>ball(x+u,.201,.58+v,.026,.021,.022,stone))
      drum(x,.182,.58,.048,.118,side<0?tile:gold,.004,6)
      beam([x+.068,.189,.498],[x+.129,.506,.483],.013,wood)
      if(side<0)box(x+.119,.447,.481,.174,.071,.032,ink,0,.137)
      else{
        ball(x+.081,.322,.537,.111,.111,.029,wood)
        rim(x+.081,.322,.554,.104,.012,ink,true)
      }
    }
  },
  // Drum Island
  12({detail,box,drum,circle,isle,woods,house,castle,gable,dock,bend,beam}){
    isle(0,0,1,.17,snow,0xa7cfe0);woods(13,.71,.17,0x315d62,true)
    const peaks=[[-.62,.02,.572],[-.43,-.35,.692],[-.208,-.539,.616],
      [0,-.179,1.014],[.27,-.461,.732],[.52,-.274,.558],[.622,.043,.645]]
    for(const [x,z,h] of peaks){
      const r=x===0?.178:.102
      drum(x,.17,z,r,h,0x6485a9,r*.847,13)
      circle(detail?11:5,r*.92,(u,v,a,j)=>{
        const drop=.058+.059*Math.cos(j*2.7)**2
        drum(x+u,h+.14-drop,z+v,.002,drop,snow,.021,5)
      })
      drum(x,h+.124,z,r*1.04,.071,snow,r*.916)
      drum(x,.166,z,r*1.81,h*.39,0xd4e7f2,r*.91,9)
      if(detail)circle(10,r*.919,(u,v,a,j)=>{
        const l=.03+(j%4)*.027
        drum(x+u,h+.15-l,z+v,.005,l,snow,.024,6)
      })
    }
    castle(0,-.179,1.193,.49,pink,snow)
    gable(0,1.386,-.05,.158,.099,.103,snow,0x6786a8)

    if(detail)for(let j=0;j<4;j++)box(0,1.237+j*.033,-.049,.101,.01,.02,0x86b9d1)
    // A snowbound village follows the valley below the castle.
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const z=side<0?.263+j*.138:.132+j*.127
        for(let k=0;k<2;k++){
          const x=side*(.155+.146*k+.031*Math.sin(j*3+k))+(side>0?.159-.105*j:0)
          box(x,.239,z,.112,.132,.102,j%2?0x8ba9bd:0xc79577)
          gable(x,.304,z,.131,.086,.129,wood,snow)
          if(detail)box(x,.243,z+.053,.047,.057,.007,gold)
        }
      }
      box(side*.057,.176,.366,.032,.009,.782,0xabc8e0)
    }
    dock(0,.852,.129,.582)
    bend([[0,.172,.03],[.033,.172,.318],[-.061,.172,.576],[.023,.15,.847]],.041,0x6bb2cd)
    box(.033,.23,.345,.216,.031,.083,wood)
    box(.368,.242,.337,.148,.142,.137,0x915743)
    gable(.368,.313,.337,.163,.077,.156,chalk,snow)
    for(const d of [-1,1])beam([.368+d*.026,.37,.337],[.116+d*.026,1.265,-.079],.006,ink)
    box(.242,.767,.129,.081,.099,.085,tile)
    box(.242,.799,.129,.085,.033,.089,ink)
    box(.116,1.22,-.079,.111,.097,.097,wood)
  },
  // Alabasta
  13(tools){
    const {parts,detail,box,ball,drum,bend,circle,isle,tower}=tools
    isle(0,0,1,.17,0xf6c66e,0xd38951)
    const city=parts.length
    drum(0,.17,-.053,.717,.238,0xbb7449,.708,36)
    drum(0,.401,-.053,.717,.026,0xffd698,.717,36)
    if(detail)circle(64,.689,(x,z,a,j)=>drum(x,.161,z-.053,.043,.228+.018*Math.sin(j),0xcc8854,.027,6))
    const civicSpace=(x,z)=>Math.abs(x)<.211&&z>.114||Math.hypot(x+.461,z+.197)<.164
    for(let j=0;j<3;j++)circle(12+j*6,.321+.148*j,(x,z,a,i)=>{
      if(civicSpace(x,z)||i%((12+j*6)/6)===0||Math.hypot(x,z+.229)<.234)return
      const h=.053+.025*(i%3)
      box(x,.427+h/2,z-.053,.117,h,.118,i%2?chalk:0xe9b781,a)
      if(detail)ball(x,.427+h,z-.053,.05,.04,.05,i%3?0xffecd4:blue)
    })
    circle(24,.709,(x,z,a,j)=>{
      if(j)box(x,.31,z-.053,.046,.202,.04,0xffcf84,a)
    })
    // Dense radial housing on the upper plateau, leaving six street axes.
    for(let ring=0;ring<2;ring++){
      const n=24+ring*12
      circle(n,.393+ring*.145,(x,z,a,j)=>{
        if(civicSpace(x,z)||j%(n/6)===0||Math.hypot(x,z+.169)<.28)return
        const h=.058+.019*(j%3)
        box(x,.426+h/2,z-.053,.074,h,.063,j%2?0xe9a768:chalk,a)
        if(detail)box(x,.427+h,z-.053,.083,.012,.071,0xf4cf93,a)
      })
    }
    drum(0,.418,-.222,.226,.229,chalk)
    ball(0,.651,-.222,.237,.191,.237,gold)
    circle(6,.25,(x,z)=>{drum(x,.421,z-.222,.047,.259,chalk);ball(x,.691,z-.222,.054,.084,.054,blue)})
    box(0,.287,.695,.112,.031,.391,chalk,0,0,.711)
    tower(.115,.269,.426,.29,.068,0x40947e)
    ball(.115,.664,.337,.044,.044,.008,snow)
    if(detail)box(.115,.678,.346,.007,.035,.01,ink)
    box(0,.433,.291,.393,.012,.444,0xffe6bc)
    for(let i=0;i<4;i++)box(-.461,.444+i*.022,-.093-i*.044,.221,.032,.049,stone)
    for(const d of [-1,1])drum(-.461+d*.079,.427,-.261,.045,.227,0xc48444,.029,4,pi/4)
    box(-.461,.642,-.261,.253,.042,.093,chalk)
    box(-.461,.568,-.265,.102,.127,.057,ink)
    // Keep the capital on the eastern bank and expose a broad desert
    // around it. The river empties into the southern bay.
    for(const part of parts.slice(city))part.scale(.66,.84,.66).translate(.239,.027,-.116)
    bend([[-.358,.174,-.689],[-.415,.173,-.43],[-.301,.174,-.167],[-.396,.172,.181],[-.271,.172,.48],[-.19,.166,.822],[-.192,0,.958]],.036,0x439cac)
    sandora(tools)
  },
  // Jaya
  14({detail,box,ball,isle,tree,house,dock,ship,flag,gable,beam,rim}){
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
      if(i>0)continue
      for(let j=0;j<3;j++)house(i*(.331+.123*j),.264+.102*(j%2),.681,.17,tile)
      for(let j=0;j<3;j++){
        const x=i*(.384+.052*j)
        box(x,.201,.493,.05,.058,.056,wood)
        if(detail)box(x,.203,.524,.061,.007,.006,0xd3985b,0,.76)
      }
      dock(i*.451,.664,.148,.623)
    }
    ship(.013,.303,.427)
    if(detail)flag(-.411,.168,.553,.2,tile)
    // Mock Town runs along the west bank. Keep the opposite point wooded.
    for(let j=0;j<5;j++){
      const z=-.186+j*.131,x=-.289-.039*Math.sin(2*j)
      box(x,.255,z,.107,.178,.105,j%2?0xdaa765:chalk)
      gable(x,.344,z,.128,.071,.122,wood,tile)
      if(detail)box(x+.054,.236,z,.014,.078,.059,ink)
    }
    box(-.218,.169,.046,.069,.036,.681,wood)
    tree(.594,.392,.684,.16,leaf)
    // Cricket's house has a flat cut face where the other half was lost.
    box(.412,.279,.259,.188,.239,.21,chalk)
    box(.412,.451,.259,.252,.024,.249,tile,0,.51)
    box(.505,.444,.259,.014,.134,.21,wood)
    box(.408,.421,.259,.166,.046,.202,chalk)
    box(.391,.236,.371,.061,.142,.019,wood)
    box(.454,.34,.373,.042,.049,.016,blue)
    box(.327,.179,.482,.191,.046,.211,wood)
    beam([.315,.17,.492],[.315,.438,.492],.019,wood)
    beam([.315,.406,.492],[.163,.473,.522],.014,wood)
    beam([.163,.473,.522],[.163,.239,.522],.005,ink)
    rim(.163,.221,.522,.023,.006,gold,true)
    for(let i=-2;i<=2;i++)tree(.311+i*.071,-.699+.019*i*i,.777,.161,0x296f44)
  },
  // Skypiea and Weatheria
  15({id,group,parts,detail,rand,box,ball,drum,rim,bend,bubble,circle,tower,mill,windows,arch}){
    circle(14,.672,(x,z,a,i)=>ball(x,.128+rand()*.21,z,.387,.212,.363,i%2?snow:0xd9eeff))
    drum(0,.18,0,.74,.15,snow)
    // Fill the underside visible from below the White Sea.
    ball(0,.113,0,.758,.215,.733,0xd9eeff)
    circle(detail?17:9,.51,(x,z,a,j)=>ball(x,.061+.052*Math.sin(3*a),z,.233,.164,.224,j%3?0xe5f5ff:snow))
    if(id===15){
      // Lovely Street follows the curved outer cloud, below Upper Yard.
      for(let j=0;j<7;j++){
        const a=.27+j*.254,x=.811*Math.sin(a),z=.811*Math.cos(a)
        const y=.462+.059*Math.sin(a*2)
        ball(x,y-.092,z,.179,.104,.167,snow)
        drum(x,y,z,.073,.118,0xffedcd,.061,9)
        ball(x,y+.122,z,.078,.092,.078,[pink,0x65b4ce,gold][j%3])
        if(detail)windows(x,y+.061,z,.069,6,.019,.042)
      }
      // Giant Jack's crown and the elevated ruins on the forest side.
      for(let j=0;j<5;j++){
        const a=j*tau/5
        ball(.139*Math.sin(a),1.436+.056*Math.cos(a),.139*Math.cos(a),.091,.045,.237,j%2?leaf:0x81b848,0,a)
      }
      for(let j=0;j<4;j++)box(-.295,.612+j*.054,-.481,.29-.051*j,.063,.272-.05*j,0xd1ad70)
      // A low tongue of cloud sea reaches the Merry's anchorage.
      ball(-.61,.192,.784,.391,.126,.332,0xe5f5ff)
      ball(-.78,.224,.98,.318,.106,.431,snow,0,-.38)
      if(detail)for(const side of [-1,1]){
        ball(-.78+side*.226,.209,.98+side*.092,.152,.108,.263,0xd9eeff,0,-.38)
      }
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
      ball(0,.471,.29,.047,.076,.047,0xbc7523)
      for(const y of [.578,.843,.893])rim(0,y,.29,.214-(y-.507)*.26,.012,0xc38124)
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
      // Small observatories on the sunny ledges between the mills.
      for(const [x,y,z] of [[-.19,.398,.504],[.186,.398,.477],[.41,.671,.028],[-.212,.671,-.108],[-.19,.952,-.258]]){
        drum(x,y,z,.068,.134,0xffe6bc,.057,9)
        ball(x,y+.138,z,.073,.067,.073,blue)
        windows(x,y+.081,z,.063,6,.022,.042)
        drum(x,y+.179,z,.012,.118,ink,.005,6)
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
      bubble(.014,-.072,.028,.271)
      circle(8,.27,(x,z)=>drum(x+.014,-.074,z+.028,.009,.199,blue))
      rim(.014,-.074,.028,.27,.014,gold)
    }
    // Keep the sea plane at zero and carry the moving mills and glass with the land.
    for(const part of parts)part.translate(0,skyLift,0)
    for(const node of group.children){
      node.position.y+=skyLift
      if(node.userData.motion)node.userData.motion.y+=skyLift
    }
  },
  // Long Ring Long Land
  16({detail,box,ball,drum,bend,circle,isle,beam}){
    // Sandbars skim the low-tide ring, leaving the central lagoon open.
    circle(10,.804,(x,z,a,i)=>{
      const h=.29+i*.038
      isle(x,z,i===2?.314:.203+.038*Math.cos(i*2.7),.083)
      drum(x,.083,z,.017,h,wood)
      ball(x,h+.083,z,.055,.139,.058,leaf)
      for(const side of [-1,1]){
        const u=x+side*.093*Math.cos(a),v=z-side*.093*Math.sin(a)
        drum(u,.083,v,.009,h*.46,wood)
        ball(u,.083+h*.46,v,.032,.087,.033,grass)
      }
      const bar=Array.from({length:7},(_,j)=>{
        const b=a+(j+2)*tau/100,r=.8+.018*Math.sin(i*4+j*.79)
        return [r*Math.sin(b),.007,r*Math.cos(b)]
      })
      bend(bar,.065,0xeac683)
      bend(bar.map(([u,y,v])=>[u,y+.021,v]),.047,0xeed99f)
      if(i===2){
        for(const side of [-1,1]){
          const u=x-.132+side*.039
          beam([u,.085,z+.048],[u+.035,.809,z+.074],.009,wood)
          box(u+.019,.46,z+.071,.058,.018,.034,gold)
        }
        box(x,.097,z+.132,.136,.021,.079,wood)
        drum(x+.097,.082,z,.072,.077,chalk,.061,10)
        drum(x+.097,.159,z,.088,.064,0xbc7546,.006,10)
        box(x+.097,.111,z+.063,.038,.06,.008,wood)
      }
      if(detail)for(let k=0;k<3;k++)ball(x+.062*Math.cos(k*2),.083,z+.061*Math.sin(k*2),.041,.033,.045,0x79a641)
    })
  },
  // Water 7
  17(tools){
    const {parts,detail,rand,pivot,add,house,tower,box,ball,drum,rim,bend,circle,isle,town,dock,ship,beam}=tools
    isle(0,0,1,.17,chalk,stone)
    for(let i=0;i<3;i++){
      const y=.17+i*.213,r=.78-i*.206
      if(i===2){
        drum(0,y,0,r,.212,0xf0cd91)
        drum(0,y+.195,0,r+.018,.031,chalk)
        town(11,r-.075,y+.226,tile,chalk,.64)
        continue
      }
      // Eight actual gaps between blocks, aligned with the canal mouths.
      drum(0,y,0,r-.012,.166,sea)
      drum(0,y,0,r-.15,.222,chalk)
      circle(8,r-.073,(x,z,a,j)=>{
        const arc=pi/4-.116/r
        for(const [dy,h,w,c] of [[0,.201,r,0xf0cd91],[.201,.025,r+.012,chalk]]){
          add(new T.CylinderGeometry(w,w,h,10,1,false,a-arc/2,arc),c,0,y+dy+h/2,0)
        }
        if(i||![1,5,6].includes(j))for(const side of [-1,1]){
          house(x+side*.096*Math.cos(a),z-side*.096*Math.sin(a),.68,y+.226,i?0xe17932:tile,chalk,a)
        }
      })
    }
    drum(0,.789,0,.23,.287,blue,.145)
    circle(12,.165,(x,z,a)=>{
      box(x,.963,z,.032,.274,.051,chalk,a)
      if(detail)box(x*1.25,1.071,z*1.25,.056,.043,.115,gold,a)
    })
    drum(0,1.074,0,.374,.066,sea,.392)
    for(let j=0;j<3;j++){
      const w=.78-j*.206,h=.17+j*.213
      rim(0,h+.053,0,w,.017,0x966b4a)
      circle(8,w-.083,(x,z,a)=>box(x,h+.23,z,.172,.022,.056,chalk,a),pi/8)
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
      bend(run,.041,sea)
      if(detail){
        for(const j of [-1,1]){
          bend(run.map(([u,v,w])=>[u+j*.038*Math.cos(a),v,w-j*.038*Math.sin(a)]),.009,0xc0faff)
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
    blueStation(tools)
    scrapIsland(tools)
    // Bridge the lower canals and line each bank with a second row of houses.
    circle(8,.828,(x,z,a)=>{
      box(x,.318,z,.238,.027,.079,chalk,a)
      for(const side of [-1,1]){
        const u=x+side*.141*Math.cos(a),v=z-side*.141*Math.sin(a)
        box(u,.245,v,.097,.159,.103,side>0?0xf9cd7e:chalk,a)
        drum(u,.324,v,.083,.066,tile,.014,4,a+pi/4)
        if(detail)box(u+.052*Math.sin(a),.264,v+.052*Math.cos(a),.046,.055,.01,blue,a)
      }
    },pi/8)
    // Dock 1 occupies the west quay below Galley-La headquarters.
    box(-.902,.156,-.012,.29,.085,.448,wood)
    box(-.942,.208,0,.18,.018,.359,blue)
    for(const i of [-1,1]){
      box(-.942+i*.092,.237,0,.029,.064,.378,chalk)
      for(let k=-2;k<=2;k++)beam([-.942,.219,k*.058],[-.942+i*.072,.303,k*.058],.012,wood)
    }
    box(-.706,.514,0,.167,.246,.279,chalk)
    box(-.706,.642,0,.201,.039,.309,0x426889)
    for(const i of [-1,1])tower(-.713,i*.127,.397,.302,.048,blue)
    // Franky House's star and the bar's striped awning face the outer canals.
    for(const i of [-1,1]){
      const x=i*.481,z=i*.481
      box(x,.49,z,.165,.196,.168,i<0?tile:wood)
      box(x,.594,z,.197,.028,.193,i<0?blue:0x538961)
      if(i<0)for(let k=0;k<5;k++){
        const a=k*2*pi/5
        box(x+.027*Math.sin(a),.51+.027*Math.cos(a),z-.09,.021,.063,.012,gold,0,-a)
      }
      else for(let j=-2;j<=2;j++)box(x+j*.036,.542,z+.102,.036,.018,.068,j%2?chalk:leaf,0,0,.28)
    }
  },
  // Enies Lobby
  18({detail,add,box,ball,drum,rim,circle,isle,town,tower,castle,arch,windows,flag}){
    // A narrow span bridges the sea gap between the gate and the court.
    isle(0,-.077,.577,.233,0x96a861,0x634d48,0x745946)
    town(14,.421,.235,0xb66858,chalk,.683)
    // The courthouse roof faces the separate Justice tower across the shaft.
    box(0,.388,-.102,.512,.307,.302,chalk)
    box(0,.551,-.102,.572,.044,.351,0x409579)
    box(0,.589,-.102,.353,.054,.21,chalk)
    arch(0,.235,.061,.159,.217,.024,stone)
    for(const i of [-1,1]){
      tower(i*.227,-.03,.236,.34,.061,0x409579)
      for(let j=1;j<=3;j++)box(i*j*.053,.481,.053,.027,.059,.013,ink)
    }
    box(0,.202,.74,.167,.051,.77,chalk)
    box(0,.106,.989,.327,.246,.285,0x8c9ca1)
    drum(0,-.055,-.904,.201,.301,stone,.23)
    drum(0,.232,-.904,.174,.724,0x839d9d,.127)
    for(let k=0;k<4;k++){
      const y=.38+.178*k,r=.18-.012*k
      drum(0,y,-.904,r,.034,chalk)
      windows(0,y-.057,-.904,r-.012,12,.026,.067)
    }
    drum(0,.95,-.904,.204,.065,chalk)
    drum(0,1.015,-.904,.181,.099,0x357563,.079)
    flag(0,1.109,-.904,.175,snow)
    for(const i of [-1,1]){
      box(i*.152,.588,-.904,.081,.651,.121,chalk)
      box(i*.147,.704,-.904,.065,.187,.273,chalk)
      box(0,.331,-.634+i*.079,.127,.033,.197,wood,0,0,i*.68)
    }
    box(0,.252,-.455,.14,.061,.196,stone)
    arch(0,.121,-1.114,.144,.146,.028,stone)
    box(0,.122,-1.245,.164,.043,.341,chalk)
    for(const i of [-1,1])box(i*.076,.158,-1.245,.012,.046,.342,ink)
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
    // Gatehouse and battlements on the detached entry platform.
    for(const side of [-1,1]){
      box(side*.245,.153,.992,.197,.159,.244,stone)
      tower(side*.285,.987,.226,.139,.058,0x358177,chalk)
      for(let k=0;k<4;k++)box(side*(.157+.052*k),.249,1.101,.031,.048,.03,chalk)
    }
    arch(0,.228,1.016,.246,.227,.029,chalk)
    for(let j=0;j<8;j++){
      const a=(j-3.5)*.303
      tower(.459*Math.sin(a),-.08-.454*Math.cos(a),.222,.204,.043,0x468167,chalk)
    }
  },
  // Marineford
  24({detail,box,drum,isle,house,tower,pagoda,windows,flag,arch,gable,beam}){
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
        if(j===0||j===4)flag(x,.379,z,.14,snow)
        if(detail&&j%2)box(x,.218,z,.131,.047,.093,stone,i*a)
        if(j%2===0)tower(x,z,.221,.106,.066,ink)
        if(detail)windows(x,.105,z,.153,9,.044,.052)
      }
      drum(i*.624,.01,-.36,.151,.692,0x9c8179,.048,8)
      flag(i*.624,.694,-.36,.189,snow)
      house(i*.457,.012,.669,.17,blue)
      for(let j=0;j<4;j++)house(i*.477,-.598+j*.137,.617,.171,j%2?ink:blue)
    }
    box(0,.373,.027,.598,.246,.077,snow)
    arch(0,.169,.073,.202,.232,.039,ink)
    if(detail)for(let j=-4;j<=4;j++)box(j*.059,.429,.073,.033,.044,.015,ink)
    // Civilian quarter behind headquarters, facing inland on the crescent.
    for(let j=-5;j<=5;j++){
      const x=j*.101,z=-.964+.832*x*x
      drum(x,-.037,z,.093,.211,0x7d9198,.081,8)
      box(x,.234,z,.095,.126,.112,chalk)
      gable(x,.297,z,.108,.069,.126,snow,j%2?blue:ink)
      if(detail)box(x,.227,z-.058,.043,.072,.01,wood)
    }
    // The scaffold stands on the headquarters axis behind the defensive wall.
    box(0,.066,.136,.999,.215,.428,0x778995)
    box(0,.18,.136,1.018,.021,.434,chalk)
    box(0,.404,.205,.313,.033,.122,wood)
    for(const side of [-1,1]){
      for(const z of [.159,.248])box(.12*side,.296,z,.024,.216,.024,ink)
      beam([-side*.12,.2,.249],[side*.12,.392,.249],.012,wood)
      box(.252*side,.299,.204,.299,.023,.097,wood,0,-side*.786)
      box(.113*side,.459,.171,.017,.108,.017,ink)
      for(let k=0;k<3;k++){
        const x=side*(.222+.12*k)
        box(x,.185,.347,.113,.139,.058,0x52667a)
        if(detail)box(x,.233,.378,.082,.021,.011,ink)
      }
    }
    box(0,.499,.171,.243,.017,.017,ink)
  },
  // Thriller Bark
  20({detail,box,ball,drum,rim,circle,tower,castle,ship,beam,arch,gable,bend}){
    ball(0,.068,0,.794,.168,.752,0x43223f);castle(0,-.111,.176,1.28,0x262241,0x8d779c)
    for(const i of [-1,1]){ship(.699*i,0,.8,true);tower(i*.252,-.33,.43,.836,.109,ink,0x766491)}
    for(const side of [-1,1])box(side*.201,.312,.676,.133,.395,.133,0x413750)
    arch(0,.164,.676,.441,.37,.042,0x69435c)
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
      if(z>.24||x<-.416&&z>-.362)return
      const h=.232+.131*Math.sin(5*a)**2
      drum(x,.176,z,.021,h,wood)
      ball(x,h+.161,z,.109,.132,.092,j%2?0x303947:0x374544)
    })
    for(const side of [-1,1]){
      drum(side*.194,.195,.975,.036,.171,0xefe1c7,.002,7)
      if(detail)drum(side*.119,.215,.981,.023,.092,0xefe1c7,.002,7)
    }
    box(0,.142,.987,.464,.224,.041,0x180f24)
    arch(0,.018,1.01,.521,.32,.073,0x9b3550)
    for(let j=-3;j<=3;j++){
      const x=j*.052,h=.246-.008*j*j
      drum(x,h-.084,1.026,.004,.087,0xe5d6b7,.028,5)
      drum(x,.018,1.026,.029,.064,0xe5d6b7,.004,5)
    }
    // Cindry's graveyard and the chapel in a clearing behind the curtain wall.
    box(-.436,.159,.495,.338,.092,.352,0x60545d)
    for(let j=0;j<3;j++)for(let k=0;k<3;k++){
      const x=-.551+.106*k,z=.401+.105*j
      box(x,.274,z,.029,.153,.023,stone)
      box(x,.312,z,.081,.026,.026,stone)
    }
    box(.424,.272,.494,.208,.249,.289,0x735978)
    gable(.424,.395,.494,.229,.155,.312,0x685376,ink)
    tower(.424,.638,.16,.328,.059,ink,0x97798c)
    // Inner moat runs around the mansion terraces, behind the perimeter wall.
    drum(0,.026,0,.958,.06,0x296279)
    box(0,.146,.771,.181,.036,.422,wood)
    for(const i of [-1,1]){
      box(i*.077,.191,.771,.018,.062,.409,stone)
      box(i*.315,.231,-.123,.337,.119,.598,0x6a587b)
    }
    drum(.021,.19,.427,.186,.047,0xad8577)
    rim(.021,.244,.427,.183,.026,stone)
    box(-.456,.399,-.142,.232,.331,.277,0x856486)
    gable(-.456,.564,-.142,.251,.151,.301,0xb6a1a1,ink)
    for(const x of [-.516,-.455,-.394]){
      drum(x,.474,-.232,.026,.267,0xa56543)
      rim(x,.732,-.232,.029,.008,gold)
      box(x,.418,.002,.031,.099,.009,0x89e4bf)
    }
    bend([[-.443,.217,.305],[-.213,.226,.345],[-.145,.227,.221]],.034,stone)
  },
  // Sabaody Archipelago
  21({detail,box,ball,drum,rim,bend,bubble,circle,isle,beam,gable,arch,tower,house,flag}){
    isle(.033,-.074,.243,.108)
    drum(.033,.107,-.074,.129,1.147,wood,.077)
    ball(.033,1.253,-.074,.344,.273,.376,0x509f58)
    circle(6,.62,(x,z,a,i)=>{
      const h=.68+.334*Math.sin(i*1.55)
      isle(x,z,.291,.116);drum(x,.119,z,.104,h,wood,.053)
      // Resin beads form at the exposed root junctions.
      ball(x+.081,.322,z+.04,.034,.064,.035,0x99deae)
      if(detail)bubble(x+.13,.408,z+.046,.051)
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
    // Representative grove numbers on the walk-facing side of the trunks.
    const strokes={
      0:[[0,0],[1,0],[1,2],[0,2],[0,0]],1:[[.2,1.6],[.6,2],[.6,0]],
      2:[[0,2],[1,2],[1,1],[0,1],[0,0],[1,0]],
      3:[[0,2],[1,2],[1,0],[0,0],null,[0,1],[1,1]],
      4:[[0,2],[0,1],[1,1],null,[1,2],[1,0]],
      5:[[1,2],[0,2],[0,1],[1,1],[1,0],[0,0]],
      6:[[1,2],[0,2],[0,0],[1,0],[1,1],[0,1]]
    }
    circle(6,.62,(x,z,a,j)=>{
      const b=a+pi/6
      box(.537*Math.sin(b),.148,.537*Math.cos(b),.64,.039,.096,wood,b)
      const n=['32','40','50','60','13','1'][j]
      if(detail){
        const y=j===4?.532:.455
        box(x,y+.046,z+.085,.174,.133,.024,ink)
        for(let d=0;d<n.length;d++){
          let prev
          for(const pt of strokes[n[d]]){
            const next=pt&&[x+.071*(d-(n.length-1)/2)+.047*(pt[0]-.5),y+.046*pt[1],z+.101]
            if(prev&&next)beam(prev,next,.007,chalk)
            prev=next
          }
        }
      }
      if(j<2)for(const side of [-1,1]){
        const u=x*1.3+side*.078*Math.cos(a),v=z*1.3-side*.078*Math.sin(a)
        drum(u,.111,v,.067,.132,chalk,.062,8)
        drum(u,.243,v,.091,.093,j?pink:0x4eaab2,.012,8)
      }
    })
    // Auction house and raised bar on the two western roots.
    box(-.582,.235,.491,.328,.229,.153,0xffd385)
    gable(-.582,.349,.491,.351,.104,.18,chalk,0x96405c)
    arch(-.582,.119,.579,.133,.19,.026,chalk)
    box(-.582,.202,.573,.088,.158,.016,0x752844)
    for(const i of [-1,1])tower(-.582+i*.14,.541,.116,.234,.046,0x96405c)
    drum(-.653,.07,-.162,.152,.181,grass,.115)
    house(-.653,-.162,1.07,.251,0x6a355e)
    box(-.653,.37,-.07,.172,.028,.074,tile)
    // Coating yard with a bare keel and ribs, and the blue Marine fort.
    box(.727,.134,-.37,.208,.052,.39,wood)
    beam([.727,.192,-.529],[.727,.192,-.211],.019,ink)
    for(let k=-2;k<=2;k++)for(const i of [-1,1])
      beam([.727,.19,-.37+k*.067],[.727+i*(.109-.009*k*k),.305,-.37+k*.067],.014,chalk)
    box(0,.248,-.803,.334,.27,.15,snow)
    for(const i of [-1,1])tower(i*.142,-.792,.11,.345,.065,blue,snow)
    box(0,.349,-.885,.267,.043,.018,blue)
    flag(0,.382,-.803,.175,blue)
  },
  // Amazon Lily
  22({detail,ball,drum,rim,bend,isle,house,pagoda,box,tower,arch,circle,tree}){
    isle()
    circle(16,.73,(x,z)=>{
      if(z<-.12||x<-.65)tree(x,z,.81,.17,leaf)
    })
    ball(0,.441,-.28,.477,.514,.264,0x739055)
    for(const i of [-1,1]){
      bend([[i*.45,.185,-.17],[i*.369,.66,.09],[i*.18,1.133,.107],[i*.467,1.276,-.012]],.074,stone)
      ball(i*.467,1.276,-.012,.12,.092,.096,stone)
    }
    drum(0,.17,-.021,.319,.164,0xc68259,.281,12)
    pagoda(0,-.021,.334,.78,3)
    for(let k=0;k<5;k++)box(0,.191+k*.03,.451-k*.043,.185,.046,.054,chalk)
    for(const i of [-1,1]){
      for(let j=0;j<4;j++){
        const x=i*(.266+j*.115),h=.828-j*.101+.082*Math.cos(j*2.7)
        drum(x,.164,-.286,.147,h,0xc58263,.055,7)
        ball(x,h+.166,-.286,.079,.062,.088,leaf)
      }
      for(const y of [1.207,1.241])rim(i*.43,y,.012,.087,.012,gold)
      ball(i*.48,1.257,.036,.067,.041,.09,0x736158)
      for(const k of [-1,1])ball(i*.47+k*.057,1.295,.059,.014,.014,.014,ink)
      for(let j=0;j<5;j++){
        const x=i*(.266+j*.084),z=.487-.043*j,y=.193+j*.049
        box(x,(y+.157)/2,z,.135,y-.157,.181,0xbb7950)
        house(x,z,.59,y,0x762c30)
        if(i<0)house(x,z-.136,.61,.173,0x9e4640)
      }
    }
    // Fortified river gate and a stepped audience bowl.
    for(const side of [-1,1]){
      for(let j=0;j<4;j++){
        const x=side*(.141+.115*j),z=.746-.057*j
        box(x,.242,z,.139,.148,.065,0xa7634e,side*.46)
        if(j%2===0)tower(x,z,.312,.097,.057,0x63434b,chalk)
      }
    }
    arch(0,.17,.731,.193,.206,.031,0xbd8163)
    // The fighting floor is lower than every ring of seats.
    drum(.49,.17,.028,.193,.036,0xe8c083)
    for(let k=0;k<3;k++){
      const r=.125+k*.032
      circle(22,r,(x,z,a,j)=>{
        if(j===0||j===21)return
        const h=.061+k*.045
        box(.49+x,.17+h/2,.028+z,.296*r,h,.035,k%2?chalk:0xb26549,a)
      })
    }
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
      rim(x,.307,z,.07,.012,ink)
      if(detail)windows(x,.254,z,.067,6,.019,.053)
      drum(x,.328,z,.095,.131,0x335668,.005,8)
    })
    tower(0,0,.686,.227,.157,0x385771,0x8e9ba8)
    box(0,.213,.728,.461,.433,.192,0x80939e)
    box(0,.155,.827,.259,.297,.017,ink)
    arch(0,.006,.852,.332,.336,.046,stone)
    if(detail)for(let i=-4;i<=4;i++)box(.027*i,.144,.852,.011,.274,.012,0xaab3be)
    flag(0,1.158,0,.163,blue)
    // Opposed naval berths outside the main doors.
    for(const side of [-1,1]){
      const x=side*.334
      box(x,.068,.824,.174,.113,.514,stone)
      box(x,.133,.824,.18,.019,.525,chalk)
      tower(x,.721,.139,.193,.069,0x315164,stone)
      for(let j=0;j<3;j++)drum(x,.14,.882+j*.083,.025,.037,ink)
    }
  },
  // Rusukaina
  25({detail,ball,drum,bend,circle,isle,tree,woods,box}){
    isle();woods(17,.713, .17,0x185d44);circle(11,.416,(x,z)=>{if(z<.16)tree(x,z,.628)})
    drum(0,.17,0,.154,.868,wood,.062)
    for(const i of [-1,1])ball(i*.313,.35,-.229,.171,.35,.226,0x64785b)
    circle(8,.551,(x,z,a,i)=>{
      if(z>.257)return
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
    circle(7,.208,(x,z,a,j)=>{
      bend([[x,.387,z],[x*.65,.82,z*.65],[x*.92,1.023,z*.92]],.032,wood)
      ball(x,1.027,z,.127,.097,.128,j%2?0x286643:leaf)
    })
    ball(0,1.042,0,.291,.117,.283,0x387652)
    for(const i of [-1,1])bend([[0,.452,0],[i*.168,.763,.032],[i*.171,1.021,.012]],.047,0xeee0c4)
    // Overhanging rock terraces and a jungle hollow under the safe tree.
    for(let j=0;j<7;j++){
      const a=j*.697+.916,x=.765*Math.sin(a),z=.747*Math.cos(a)
      const h=.369+.214*Math.cos(a*3)**2
      drum(x,.052,z,.123,h,0x756650,.184,7)
      ball(x,h+.056,z,.196,.073,.19,0x356744)
      tree(x,z,.521,h+.11,leaf)
    }
    ball(0,.178,.386,.267,.022,.296,0xd7b56e)
    for(const side of [-1,1]){
      bend([[0,.636,0],[side*.111,.32,.151],[side*.199,.183,.284]],.049,wood)
      drum(side*.191,.184,.441,.037,.152,wood)
      box(side*.191,.298,.441,.108,.023,.024,wood)
    }
  },
}
