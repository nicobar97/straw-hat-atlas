import * as T from 'three'
import {Vector3 as V} from 'three'
import {pi,tau,chalk,tile,ink,gold,wood,grass,leaf,stone,pink,snow,cliff} from './palette.js'

export const outposts={
  // Shimotsuki Village
  53({detail,box,isle,tree,gable,beam,drum,ball}){
    isle(0,0,1,.17,0xacc773)
    // The dojo faces a paved walk between two smaller tiled halls.
    for(const [x,z,w,d,h] of [[-.063,-.243,.647,.384,.235],[.453,-.086,.227,.486,.181],[-.424,.194,.296,.298,.165]]){
      box(x,.17+h/2,z,w,h,d,chalk)
      gable(x,.17+h,z,w+.044,.144,d+.043,wood,ink)
      for(const i of [-1,1]){
        box(x,.18+h,z+i*d/2,w,.026,.023,wood)
        for(let j=-2;j<=2;j++)box(x+j*w*.236,.17+h/2,z+i*d/2,.017,h,.025,wood)
        if(detail)box(x,.26,z+i*d/2,w,.013,.024,wood)
      }
    }
    for(let j=0;j<7;j++)box(-.064,.178,.009+j*.093,.169,.012,.084,0xaaa590)
    for(const i of [-1,1]){
      box(-.061+i*.319,.224,.399,.431,.11,.041,chalk)
      box(-.061+i*.319,.287,.399,.445,.023,.066,ink)
      box(-.061+i*.109,.256,.399,.024,.18,.036,wood)
      tree(.637*i,-.277,.971,.17,pink)
      tree(.447*i,-.544,.754,.17,leaf)
      for(let j=0;j<3;j++)box(i*.284,.178,.463+.061*j,.239,.014,.052,j%2?0xa47649:0x769842)
    }
    for(const side of [-1,1]){
      box(-.061+side*.126,.341,.399,.058,.043,.151,wood)
      if(detail)box(-.061+side*.126,.364,.399,.022,.021,.161,chalk)
    }
    box(-.061,.355,.399,.309,.039,.127,ink)
    for(const side of [-1,1]){
      const x=-.048+side*.562
      box(x,.218,-.014,.027,.093,.805,chalk)
      box(x,.271,-.014,.047,.021,.822,ink)
      for(let j=2;j<4;j++){
        box(side*(.112+j*.071),.18,-.591,.061,.014,.181,j%2?0xa9a253:0x84a34c)
      }
    }
    box(.019,.181,-.471,.997,.012,.06,0xd1bb93)
    // Smaller farmsteads face the lanes outside the dojo wall.
    for(const side of [-1,1]){
      for(let j=0;j<4;j++){
        const x=side*(.686-.052*j),z=.031+j*.158
        box(x,.227,z,.111,.117,.123,0xe8c69a)
        gable(x,.284,z,.126,.069,.145,chalk,j%2?ink:0x465968)
        if(detail)box(x,.226,z+.063,.047,.09,.013,wood)
      }
    }
    box(-.061,.178,.594,.09,.012,.379,0xc3ac87)
    // Behind the fields, away from the training yard.
    box(0,.201,-.696,.272,.066,.192,stone)
    box(0,.251,-.704,.181,.045,.134,0x909497)
    box(0,.383,-.715,.103,.224,.081,stone)
    beam([-.086,.232,-.611],[-.033,.514,-.677],.009,ink)
    box(-.042,.455,-.661,.055,.009,.021,gold)
    drum(.174,.169,-.711,.021,.128,stone)
    box(.174,.321,-.711,.065,.064,.061,chalk)
    drum(.174,.353,-.711,.065,.046,stone,.01,4)
    if(detail)for(let j=0;j<4;j++)ball(.048+.019*j,.283+.014*(j%2),-.632,.016,.019,.016,j%2?pink:chalk)
  },
  // Tequila Wolf
  54({detail,add,box,beam,arch,gable}){
    // Seven finished vaults and an open eighth bay. Spring the arches from piers below the swell.
    for(let j=-4;j<=4;j++){
      const x=j*.293
      box(x,.166,0,.082,.518,.346,0x898c95)
      box(x,.027,0,.119,.149,.397,0x747c8a)
      // Dark spring course and a projecting snow cap separate each pier.
      box(x,.199,0,.104,.026,.376,0x606a7c)
      box(x,.216,0,.113,.013,.387,snow)
      if(j<3){
        const vault=new T.Shape()
        vault.moveTo(-.119,.41);vault.lineTo(-.119,.22)
        vault.absarc(0,.22,.119,pi,0,true)
        vault.lineTo(.119,.41)
        add(new T.ExtrudeGeometry(vault,{depth:.322,bevelEnabled:false,curveSegments:detail?12:5}),0x90959e,x+.1465,0,-.161)
      }
      for(const i of [-1,1]){
        box(x,.473,i*.174,.079,.161,.064,0x8c949e)
        box(x,.562,i*.174,.088,.022,.071,snow)
        if(detail&&j<3)for(let k=1;k<=5;k++){
          const a=k*pi/6
          box(x+.1465+.135*Math.cos(a),.246+.135*Math.sin(a),i*.181,.044,.023,.012,0xc8d1d9,0,a)
        }
        if(j<3)arch(x+.1465,-.029,i*.158,.291,.42,.041,0xc0beb8)
        if(detail)for(let k=0;k<4;k++)box(x,.139+k*.085,i*.174,.089,.009,.023,0xb7bdc8)
      }
    }
    box(-.1465,.419,0,2.133,.096,.36,0x98989b)
    box(-.1465,.471,0,2.134,.024,.36,snow)
    for(const i of [-1,1]){
      box(-.1465,.506,i*.164,2.125,.06,.048,0xabb3bc)
      box(-.1465,.537,i*.164,2.125,.015,.05,snow)
      if(detail)box(-.1465,.485,i*.061,2.117,.006,.029,0xb9c9da)
    }
    // Scaffolding along the unfinished span stops short of the water.
    for(const side of [-1,1]){
      const z=side*.216
      for(let j=0;j<4;j++){
        const x=-1.173+j*.143
        box(x,.325,z,.014,.447,.014,wood)
        if(j<3){
          beam([x,.136,z],[x+.143,.419,z],.007,wood)
          beam([x,.419,z],[x+.143,.136,z],.007,wood)
          box(x+.071,.252,z,.149,.019,.058,wood)
        }
      }
      for(let j=-3;j<=2;j++)box(.283*j,.556,z*.79,.191,.018+.022*Math.sin(j*3.76)**2,.056,snow)
    }
    box(-.887,.638,.047,.046,.319,.047,ink)
    box(-.78,.793,.047,.354,.032,.039,ink)
    beam([-.887,.61,.047],[-.703,.791,.047],.012,wood)
    if(detail)beam([-.623,.781,.047],[-.623,.601,.047],.005,ink)
    // A work platform suspended from the last two piers. Keep the
    // carriageway and the open water between vaults unobstructed.
    box(-.921,.293,.337,.633,.043,.272,wood)
    for(let j=0;j<3;j++){
      const x=-1.173+j*.244
      beam([x,.129,.19],[x,.283,.456],.017,wood)
      box(x,.359,.466,.016,.149,.019,wood)
    }
    box(-.916,.427,.466,.592,.018,.018,wood)
    for(let j=0;j<4;j++){
      const x=-1.128+.104*j
      box(x,.369,.353,.095,.102,.107,stone)
      box(x,.423,.353,.098,.018,.109,snow)
    }
    beam([-.883,.789,.044],[-.918,.557,.397],.011,ink)
    // Timber falsework carries only the first courses of the new vault.
    for(const side of [-1,1]){
      const z=side*.128
      beam([.884,.147,z],[1.026,.344,z],.013,wood)
      beam([1.026,.344,z],[1.172,.147,z],.013,wood)
      box(1.026,.223,z,.287,.019,.031,wood)
      box(.942,.327,z,.064,.052,.079,stone,0,.54)
    }
    for(let j=0;j<3;j++){
      const x=-.46+j*.224
      box(x,.545,-.039,.186,.126,.159,wood)
      gable(x,.608,-.039,.207,.072,.191,0x846454,snow)
      box(x,.535,.045,.047,.098,.012,ink)
      if(detail)box(x+.056,.566,.045,.039,.037,.014,gold)
    }
  },
  // Dawn Island
  55({detail,levels,add,isle,tree,house,castle,dock,mill,box,tower,arch,rim,drum}){
    isle(0,0,1,.192,0x55884c,0x74746b,0xb4ac88)
    for(const [x,z,r,h] of [[.027,-.326,.473,.676],[.386,-.187,.372,.482],[-.337,-.267,.343,.412],[.062,.035,.444,.417]]){
      add(new T.SphereGeometry(1,levels,detail?14:7,0,tau,0,pi*.506).scale(r,h,r*.816),0x307e50,x,.191,z)
    }
    for(let j=0;j<19;j++){
      const a=j*tau/19,x=.59*Math.sin(a),z=-.161+.367*Math.cos(a)
      const h=.29+.104*Math.cos(3*a)
      add(new T.SphereGeometry(1,levels,detail?12:6).scale(.149,h,.141),j%3?0x277544:0x468435,x,.181,z)
    }
    for(let j=0;j<8;j++){
      const a=j*pi/7
      tree(.524*Math.cos(a),-.265-.488*Math.sin(a),.732,.191,j%2?0x2d683a:leaf)
    }
    castle(-.511,.114,.19,.456,0x506178,0xc1b399)
    mill(.465,.32,.19,.616)
    for(let i=0;i<5;i++)house(-.206+i*.117,.552-.027*Math.cos(i),.508,.19,i%2?tile:ink)
    for(let j=0;j<11;j++){
      const x=(j-5)*.114
      tree(x,-.11,.616,.628-.758*x*x,j%2?leaf:0x236849)
      if(detail)tree(x,.337,.52,.196,j%2?0x317347:leaf)
    }
    dock(-.069,.807,.168,.653)
    // Separate the walled Goa quarter from the windmill village.
    isle(-.659,.176,.349,.193,0xbda577)
    for(let j=0;j<9;j++){
      const a=.016+j*.397,x=-.641+.264*Math.cos(a),z=.122+.264*Math.sin(a)
      if(j===4)continue
      box(x,.283,z,.066,.184,.113,0xb99f79,-a)
      if(j%3===0)tower(x,z,.364,.099,.057,0x596f81,chalk)
      house(-.641+.174*Math.cos(a),.122+.174*Math.sin(a),.447,.194,j%2?tile:ink)
    }
    for(let j=0;j<9;j++){
      const x=-.719+j*.042,z=.436+.051*Math.sin(j*2.7)
      box(x,.222,z,.093,.076+(j%3)*.033,.067,j%2?0x796451:0x786f65,j,.21*j)
    }
    // Gray Terminal spills down from the great gate toward the coast.
    isle(-.523,.53,.288,.188,0x8c7661,0x61534a)
    arch(-.632,.191,.421,.164,.243,.038,0xc0a480)
    for(let k=0;k<16;k++){
      const x=-.707+.101*(k%4),z=.493+.065*Math.floor(k/4)
      box(x,.227,z,.094,.129-.019*(k%3),.084,k%2?stone:0x68594d,k,.28)
      if(detail&&k%3===0)rim(x,.291,z,.043,.012,ink,true)
    }
    for(let i=0;i<4;i++){
      house(-.812+.092*i,.249,.46,.197,wood,0xcfb189)
      box(-.787+i*.083,.272,.191,.088,.164,.035,chalk)
    }
    drum(.275,.434,-.045,.139,.174,0x386838,.124,9)
    house(.275,-.045,1.02,.608,0x683e2e,0xbb8254)
    if(detail)box(.336,.783,.009,.034,.15,.039,stone)
  },
  // Kuraigana Island
  56({detail,box,drum,bend,isle,tree,tower,castle,beam,gable,arch}){
    isle(0,0,1,.17,0x526555,0x50495e)
    castle(0,-.153,.17,.989,0x33244e,0x75667d)
    box(0,.457,.191,.443,.57,.327,0x63536a)
    gable(0,.735,.191,.447,.261,.337,0x827084,ink)
    for(const i of [-1,1]){
      tower(.247*i,.128,.169,.838,.067,ink,0x534660)
      drum(.247*i,.987,.128,.088,.413,0x26223e,.003,8)
      tower(.363*i,-.232,.17,.642,.057,ink,0x564f68)
      drum(.363*i,.812,-.232,.071,.282,0x342c51,.003,8)
      if(detail)for(let k=0;k<4;k++)
        box(.247*i,.416+.131*k,.197,.018,.08,.008,0xb59967)
      beam([0,.772,.376],[i*.168,.506,.376],.018,stone)
      box(.166*i,.342,.376,.032,.335,.043,stone)
      for(let j=0;j<4;j++)tree(i*(.452+.084*Math.sin(j)),.243-j*.224,.734,.17,0x1d3940,true)
      bend([[i*.593,.171,-.101],[i*.733,.479,-.17],[i*.757,.911,-.263],[i*.53,.997,-.289],[i*.583,.884,-.291]],.047,0x29233e)
      if(detail)for(let k=0;k<6;k++)box(i*(.217+.054*k),.192,.498+.037*Math.sin(k),.082,.047,.119,0x736b78,k)
    }
    for(const side of [-1,1]){
      box(side*.189,.434,.371,.039,.514,.074,stone)
      drum(side*.189,.683,.371,.049,.167,ink,.002,5)
    }
    box(0,.356,.361,.289,.368,.019,0x332442)
    gable(0,.539,.364,.268,.185,.021,0x382844,stone)
    if(detail)for(let j=-2;j<=2;j++)box(j*.047,.391,.377,.018,.438-.045*Math.abs(j),.014,gold)
    // A broken abbey arcade leads through the ruins to the intact keep.
    for(const side of [-1,1]){
      arch(side*.302,.164,.556,.217,.279,.042,0x756c79)
      for(let j=0;j<4;j++){
        const x=side*(.418+j*.073),z=.521-.082*j
        drum(x,.169,z,.057,.091+.067*(j%3),0x6a6273,.049,7)
      }
    }
    // A continuous bed supports the narrow joints between paving stones.
    box(0,.177,.592,.215,.021,.411,0x63586b)
    for(let j=0;j<6;j++)box(.026*Math.sin(j*3),.181,.419+j*.069,.208,.021,.063,0x827785)
    // Fallen houses flank a street beyond the surviving arcade.
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const x=side*(.205+.161*j),z=.771-.069*j
        box(x,.181,z-.067,.159,.024,.094,0x746e80)
        box(x,.199,z,.143,.062,.105,0x4d4658)
        const h=.114+.058*((j+side+1)%3)
        box(x-.053,.219+h/2,z,.031,h,.043,stone)
        box(x+.053,.219+h*.37,z,.031,h*.74,.043,stone)
        if(j!==1)box(x,.214+h*.74,z,.121,.023,.039,0x706778)
        if(detail)box(x,.239,z+.044,.089,.023,.034,stone,.452,.21)
      }
    }
  },
  // Boin Archipelago
  57({detail,add,ball,drum,bend,circle,tree}){
    // Broad, ribbed leaves curl up from beneath the water to pointed tips.
    circle(8,1,(u,v,a,j)=>{
      const lift=.64+.13*Math.sin(j*2.7),n=detail?16:8
      const rings=[[.118,.069,.151,.117],[.482,.107,.253,.194],[.79,.179,.221,.142],[.959,lift*.504,.148,.092],[1.027,lift*.886,.069,.049],[1.163,lift,0,0]]
      let last
      for(const [k,[d,y,w,h]] of rings.entries()){
        const ring=[],data=[]
        circle(n,1,(s,t)=>ring.push([s*w,y+t*h,d]))
        if(last){
          for(let i=0;i<n;i++){
            const l=(i+1)%n
            data.push(...last[i],...last[l],...ring[i],...ring[i],...last[l],...ring[l])
          }
          const geo=new T.BufferGeometry()
          geo.setAttribute('position',new T.Float32BufferAttribute(data,3))
          geo.computeVertexNormals()
          add(geo,[0,0x378787,j%2?0x65b748:0x429855,0xb7bd50,0xe69d49,0xdd6241][k],0,0,0,0,a)
        }
        last=ring
      }
      if(detail)bend(rings.slice(1).map(([d,y,w,h])=>[d*u,y+h,d*v]),.011,0xe9d566)
      ball(u*.469,.307,v*.469,.112,.104,.112,j%2?leaf:0x267260)
      const h=.142+.048*Math.cos(3*a)
      drum(u*.615,.209,v*.615,.018,h,0x528334,.031)
      ball(u*.615,.209+h,v*.615,.083,.061,.083,j%3?0x8dc94e:0xf9af4c)
    })
    ball(0,.162,0,.339,.099,.339,0x622932)
    circle(8,.158,(x,z,a)=>{
      bend([[x,.23,z],[x*.74,.289,z*.74],[x*.48,.334,z*.48]],.017,0xde6477)
    })
    circle(14,.259,(x,z)=>drum(x,.225,z,.039,.127,chalk,0))
    // Forest of Gluttony sprouts on the thick inner folds of each leaf.
    circle(8,.544,(x,z,a,j)=>{
      const h=.19+.056*(j%3)
      bend([[x,.219,z],[x*.944,.284,z*.944],[x*1.042,.206+h,z*1.042]],.018,wood)
      const u=x*1.042,v=z*1.042
      ball(u,h+.214,v,.106,.113,.11,j%2?0x51a447:0xa0bc46)
      for(const side of [-1,1])ball(u+side*.073,h+.186,v+.067,.043,.059,.046,j%2?0xf88132:0xf9cf4c)
    })
    // Dense fruit clusters stay clear of Greenstone's central mouth.
    circle(8,.731,(x,z,a,j)=>{
      tree(x,z,.842,.248,j%2?0x71a734:0x358345)
      for(const side of [-1,1])ball(x+side*.067,.413,z+.071,.047,.064,.043,j%2?0xfe9854:gold)
    })
    for(const [x,z,r] of [[-1.024,-.887,.279],[1.113,-.713,.214]]){
      drum(x,-.064,z,r*.51,.142,0x397d44,r*.72,9)
      drum(x,.072,z,r*.39,.034,0x842f45)
      circle(8,r,(u,v,a)=>{
        bend([[x+u*.36,.068,z+v*.36],[x+u*.79,.106,z+v*.79],[x+u,.225,z+v]],r*.19,leaf)
        drum(x+u,.205,z+v,r*.19,.095,0xe99242,.003,6)
        if(detail)drum(x+u*.44,.093,z+v*.44,.021,.051,chalk,.002,6)
      })
    }
  },
  // Karakuri Island
  58({detail,box,ball,drum,circle,isle,beam}){
    // Frozen summit before the explosion, with the crossed spars still intact.
    isle(0,0,1,.158,0xd7e9f4,0x8db0d3,0xc0e2f4)
    drum(0,.149,-.093,.622,.806,0xa9c8e6,.102,9)
    circle(11,.531,(x,z,a,j)=>{
      if(!j)return
      const h=.172+.229*(1+Math.cos(j*2.75))*.5
      drum(x,.139,z,.261,h,0x88afcf,.048,7)
      drum(x,.139+h*.47,z,.171,h*.736,snow,0,7)
      if(detail)ball(x*1.268,.181,z*1.268,.146,.072,.149,0xe9f7fe)
      if(j%3!==1){
        const u=x*1.267,v=z*1.267
        box(u,.246,v,.143,.179,.147,0x6f91ad,a)
        box(u,.341,v,.16,.031,.159,snow,a)
        drum(u,.351,v,.024,.15+.046*Math.cos(j),0x6a8294)
        if(detail)box(u+.076*Math.sin(a),.28,v+.076*Math.cos(a),.096,.021,.01,0xd0eeff,a)
      }
    })
    drum(0,.765,-.093,.19,.427,0x99bad7,.066,7)
    circle(7,.389,(x,z,a,j)=>{
      const h=.663+.089*Math.sin(j*2.7)
      beam([x,.223,z-.093],[x*.246,h,z*.246-.093],.082,j%2?0xc1dbef:0x9ab8da)
    })
    for(const i of [-1,1]){
      beam([-.418,.887-i*.211,-.113],[.418,.887+i*.211,-.113],.035,0x7091af)
      for(const j of [-1,1])ball(.416*i,1.097+.031*j,-.115,.046,.048,.045,snow)
    }
    for(const side of [-1,1]){
      const x=side*.418
      beam([x,1.098,-.167],[x,1.098,-.043],.067,0x546c89)
      if(detail)box(x,1.098,-.039,.089,.016,.013,snow,0,.49)
    }
    ball(0,1.263,-.092,.153,.177,.153,0xccedff)
    if(detail)for(const i of [-1,1])ball(i*.057,1.274,.042,.032,.039,.019,0x6994b6)
    // Baldimore's lower works sit on the ice between the furnaces.
    circle(11,.703,(x,z,a,j)=>{
      if(!j)return
      const h=.108+.039*(j%3)
      box(x,.151+h/2,z,.138,h,.114,0x819db7,a)
      box(x,.159+h,z,.158,.039,.127,snow,a)
      box(x+.062*Math.sin(a),.213,z+.062*Math.cos(a),.076,.069,.013,0xffcf78,a)
    },pi/11)
    for(const side of [-1,1]){
      const x=side*.257
      beam([x,.284,.606],[side*.151,.491,.174],.034,0x587696)
      drum(x,.185,.606,.051,.23,0x63849b)
      drum(x,.407,.606,.064,.041,snow)
    }
    // Recess the portal into the southern ice slope.
    box(0,.348,.519,.344,.316,.172,0x3e526a)
    box(0,.508,.524,.387,.051,.205,snow)
    for(const side of [-1,1]){
      box(side*.052,.339,.613,.096,.214,.022,0x7294b1)
      box(side*.132,.339,.62,.037,.271,.056,ink)
      if(detail)box(side*.051,.385,.627,.067,.039,.011,0xbfeeff)
    }
    box(0,.461,.622,.243,.027,.039,gold)
    for(let j=0;j<5;j++)box(0,.224-j*.016,.651+j*.043,.23,.033,.048,stone)
  },
  // Momoiro Island
  59({detail,ball,drum,circle,isle,bend,box,gable,arch}){
    isle(0,0,1,.149,0xf5a4c3,0xe385a2,0xffd7df)
    for(const i of [-1,1]){
      drum(.179*i,.138,0,.145,.617,0xf3bdad,.221,9)
      circle(9,.139,(x,z,a,j)=>{
        drum(.179*i+x,.144,z,.028,.494,j%2?0xf9c9b0:0xe9a495,.061,6)
      })
      circle(7,.181,(x,z,a,j)=>{
        ball(.179*i+x,.663,z,.091,.137,.089,j%2?0xff94af:0xffbfd0)
      })
      ball(.286*i,.937,0,.454,.497,.534,0xcd396b,-i*.411)
      ball(.286*i,1.365,0,.147,.089,.147,0xffacb7)
      if(detail)for(let k=0;k<4;k++){
        const a=k*.401
        circle(13,.432*Math.cos(a),(x,z,b,j)=>{
          ball(.286*i+x,.924+.444*Math.sin(a),z*1.18,.107,.095,.102,[0xc4386b,0xe94e7b,0xff8299,0xffa5a9][k])
        },k*.384)
      }
    }
    circle(9,.632,(x,z,a,k)=>{
      if(!k)return
      const h=.113+.069*(k%3)
      drum(x,.146,z,.073,h,0xffd1ba,.161,8)
      ball(x,h+.173,z,.21,.128,.196,k%2?0xe34a74:0xfa7593)
      if(detail)circle(5,.128,(u,v)=>ball(x+u,h+.226,z+v,.082,.068,.084,pink))
    })
    // The path winds between pink-roofed turrets at the foot of the trees.
    for(const side of [-1,1]){
      for(let j=1;j<5;j++){
        const x=side*(.168+.098*j),z=.336-.044*j
        drum(x,.147,z,.051,.159,0xffddd8,.066,8)
        drum(x,.298,z,.087,.119,j%2?0xb94172:0xea5d91,.007,8)
        if(detail)ball(x,.423,z,.017,.024,.017,gold)
      }
    }
    bend([[0,.155,.826],[-.018,.16,.73],[0,.16,.618]],.039,0xffd0b1)
    // Heart-shaped crowns over the palace entrance, beneath the great trees.
    drum(0,.15,.633,.211,.024,0xffdbbd,.211,20)
    box(0,.274,.449,.324,.236,.172,0xffe6dc)
    gable(0,.392,.449,.354,.081,.204,pink,0xbd315d)
    arch(0,.169,.54,.127,.177,.024,gold)
    box(0,.232,.536,.091,.131,.014,0x983256)
    for(const side of [-1,1]){
      const x=side*.164
      drum(x,.151,.512,.061,.296,0xffe7c6,.048,10)
      drum(x,.436,.512,.073,.028,gold)
      for(const d of [-1,1])ball(x+d*.031,.501,.512,.047,.079,.062,0xc83571,-d*.52)
      if(detail)for(let k=0;k<3;k++)box(x,.232+.074*k,.57,.023,.042,.012,0x93396c)
    }
  },
  // Namakura Island
  60({detail,levels,add,box,drum,bend,isle,tree,house}){
    isle(0,0,.99,.168,0x645e6a,0x514550,0xb7a58d)
    add(new T.SphereGeometry(1,levels,detail?14:7,0,tau,0,pi*.51).scale(.646,.605,.431),0x41455b,0,.169,-.291)
    for(let j=-3;j<=3;j++){
      const x=j*.157,y=.752-.899*x*x
      tree(x,-.314,.636,y-.03,0x192f3d)
      if(j%2){
        box(x,y-.064,-.127,.136,.152,.116,0x5c5364)
        house(x,-.127,.786,y+.008,ink,0x987a62)
      }
    }
    for(const side of [-1,1]){
      for(let j=0;j<4;j++){
        const x=side*(.483+j*.081),z=-.374+.146*j,h=.351+.228*Math.cos(j*2.7)**2
        box(x,.165+h/2,z,.113,h,.158,j%2?0x39314b:0x504764,.17*j,side*.37)
        if(detail)box(x-side*.081,h+.134,z,.136,.037,.164,0x675a72,.17*j,side*.37)
      }
    }
    // A stilt shrine amid the collapsed stonework of Harahettania.
    for(const i of [-1,1]){
      for(const z of [.154,.403])box(.185*i,.263,z,.029,.198,.029,wood)
      box(.556*i,.339,.288,.171,.403,.173,0x434254,0,-.331*i)
      for(let j=0;j<4;j++)box(i*(.284+.116*j),.199,.57-.049*j,.123,.119,.182,0x77718a,j,.529*j)
      bend([[0,.587,.252],[i*.19,.539,.252],[i*.346,.582,.252],[i*.323,.639,.252]],.021,ink)
    }
    box(0,.419,.277,.448,.191,.326,0x9e5537)
    box(0,.312,.277,.501,.034,.369,wood)
    drum(0,.513,.277,.438,.116,0x443146,.11,4,pi/4)
    for(const side of [-1,1]){
      box(side*.139,.409,.445,.087,.081,.013,0xffb33e)
      if(detail)for(let j=-1;j<=1;j++)box(side*.139+j*.028,.409,.455,.008,.087,.009,ink)
    }
    box(0,.401,.443,.085,.149,.023,ink)
    if(detail)for(let k=-2;k<=2;k++)if(k)box(k*.082,.436,.445,.051,.056,.014,0xffb05b)
    // Leaning roofs on the far edge and a stair up to the stilt shrine.
    for(const side of [-1,1])for(let j=0;j<3;j++){
      const x=side*(.281+j*.104),z=.069+.126*j,h=.152+.052*(j%2)
      box(x,.168+h/2,z,.108,h,.11,0x794634,0,side*.124)
      drum(x,.16+h,z,.116,.087,ink,.021,4,pi/4)
      box(x,.247,z+.059,.042,.062,.009,0xffbb4e)
    }
    for(let j=0;j<6;j++)box(0,.307-j*.022,.487+j*.04,.151,.023,.052,wood)
  },
  // Mary Geoise
  62({detail,box,ball,circle,drum,rim,isle,tower,arch,beam}){
    isle(0,0,1,.379,grass,cliff)
    // Pangaea Castle: stepped wings, deep window bays and a tall central spire.
    for(let j=-2;j<=2;j++){
      const x=j*.233,z=-.386+.068*Math.abs(j),h=[.919,.621,.751][Math.abs(j)]
      box(x,.377+h/2,z,.254,h,.423,snow)
      drum(x,.377+h,z,.271,.176,0x428da1,.038,4,pi/4)
      for(const i of [-1,1]){
        const column=x+i*.101
        drum(column,.376,z+.201,.034,h+.045,chalk)
        drum(column,.409+h,z+.201,.048,.126,0x387585,.003,6)
        if(detail)for(let k=1;k<=4;k++)rim(column,.386+k*h/4,z+.201,.034,.006,gold)
        for(let k=1;k<=3;k++){
          const y=.386+k*.166
          box(x,y,z+i*.216,.262,.024,.044,0xc4bda9)
          if(detail)for(let u=-1;u<=1;u++)box(x+u*.057,y+.076,z+i*.217,.026,.103,.015,0x457786)
        }
      }
    }
    tower(0,-.386,1.301,.467,.063,0x387585,chalk)
    for(const side of [-1,1]){
      tower(side*.656,-.25,.379,.593,.093,0x428da1,snow)
      box(side*.615,.581,-.25,.179,.409,.294,chalk)
    }
    circle(23,.91,(x,z,a,j)=>{
      if(z>.81)return
      ball(x,.226+.052*Math.sin(5*a),z*.918,.21,.091,.177,j%2?snow:0xd9eeff)
    })
    // Domain of the Gods. Keep the wide processional axis clear through
    // three blocks of white villas and two paved fountain squares.
    const paving=0xe3e1d7
    box(0,.388,.312,.237,.018,.994,paving)
    for(const [z,w] of [[.017,1.52],[.284,1.386],[.522,1.05]]){
      box(0,.386,z,w,.016,.076,paving)
    }
    for(const side of [-1,1]){
      const plaza=side*.398
      box(plaza,.388,.281,.227,.018,.185,paving)
      drum(plaza,.397,.281,.078,.024,chalk)
      drum(plaza,.421,.281,.068,.007,0x6bbdcd)
      drum(plaza,.428,.281,.013,.055,stone)
      ball(plaza,.487,.281,.042,.012,.042,chalk)
      for(const [row,z] of [.122,.414,.633].entries()){
        for(let j=0;j<4-row;j++){
          const x=side*(.248+.152*j),h=.107+.031*((row+2*j)%3)
          box(x,.38+h/2,z,.135,h,.128,snow)
          box(x,.38+h,z,.145,.017,.14,chalk)
          drum(x,.388+h,z,.112,.082,j%2?0x80b6c3:0x538da2,.026,4,pi/4)
          if(j===0||row===0&&j===3)tower(x+side*.048,z+.035,.383,h+.066,.034,0x41778e,snow)
          if(detail)for(const k of [-1,0,1]){
            box(x+k*.039,.381+h*.51,z+.065,.018,k?.056:.092,.008,0x527481)
            box(x+k*.039,.381+h*.55,z-.065,.017,.048,.008,0x527481)
          }
        }
      }
      for(let j=0;j<6;j++){
        const z=.089+j*.116,x=side*.145
        drum(x,.38,z,.009,.058,wood)
        ball(x,.466,z,.027,.056,.028,leaf)
      }
      tower(side*.135,.72,.379,.224,.042,0x58889a,chalk)
      if(detail)for(let k=1;k<=4;k++)box(side*.023*k,.48,.721,.008,.164,.012,ink)
    }
    arch(0,.394,.72,.271,.267,.043,0xc9a972)
    ball(0,.635,.743,.034,.034,.011,gold)
    // Project the station beyond the clouds to keep the cable car visible.
    box(0,.365,.917,.313,.068,.296,stone)
    box(0,.401,.919,.303,.012,.293,chalk)
    for(const side of [-1,1]){
      beam([side*.162,.586,.744],[0,.734,.744],.027,stone)
      box(side*.158,.491,.742,.051,.212,.077,stone)
      const x=side*.121
      // Seat both ends of each bracket in the cliff pier and the deck beam.
      box(x,.183,.846,.074,.322,.127,stone)
      box(x,.073,.846,.096,.112,.156,0x89725e)
      box(x,.319,.944,.067,.042,.237,stone)
      beam([x,.101,.878],[x,.32,1.037],.027,stone)
      if(detail)box(x,.273,.855,.085,.023,.146,chalk)
      drum(x,.406,1.015,.018,.218,ink)
      beam([x,.608,1.015],[x,.349,1.18],.008,ink)
      ball(x,.349,1.18,.016,.016,.016,ink)
      if(detail)ball(x,.621,1.015,.024,.024,.024,gold)
    }
    box(0,.609,1.015,.293,.034,.039,gold)
    box(0,.349,1.18,.261,.021,.033,ink)
    drum(0,.271,1.18,.018,.079,ink)
    ball(0,.229,1.18,.118,.089,.092,0x668eb3)
    drum(0,.25,1.18,.118,.033,gold,.107,16)
    if(detail)for(let j=-2;j<=2;j++)box(.039*j,.218,1.266-.009*j*j,.021,.037,.012,chalk)
  },
  // Hachinosu
  63({parts,detail,add,box,ball,beam,drum,circle,isle,tree,house,dock,ship,gable,bend}){
    isle(0,0,1,.177,0x89724a,0x675a4b)
    // Carve the sockets directly into the rock and shade their inner walls.
    {
      const rock=new T.SphereGeometry(1,detail?80:36,detail?48:24).scale(.578,.507,.505)
      const pos=rock.attributes.position
      const socket=(x,y)=>Math.min(Math.hypot((Math.abs(x)-.219)/.138,(y+.012)/.128),
        Math.hypot(x/.043,(y+.185)/.064))
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
        if(z>0)pos.setZ(i,z-.168*(1-T.MathUtils.smoothstep(socket(x,y),.653,1.08)))
      }
      rock.computeVertexNormals()
      add(rock.toNonIndexed(),0xffe6aa,0,.849,-.094)
      const {position,color}=parts.at(-1).attributes
      const tone=new T.Color(),shadow=new T.Color(ink)
      for(let i=0;i<color.count;i++){
        const x=position.getX(i),y=position.getY(i)-.849,z=position.getZ(i)+.094
        const d=z>0?T.MathUtils.smoothstep(socket(x,y),.782,1.025):1
        tone.set(y>.287?0xcf9d37:0xffe6aa).lerp(shadow,1-d)
        color.setXYZ(i,tone.r,tone.g,tone.b)
      }
    }
    // Fracture running down the brow above the left socket.
    const crack=[[-.112,1.312,.085],[-.086,1.217,.249],[-.151,1.182,.264],[-.181,1.063,.337]]
    for(let j=1;j<crack.length;j++)beam(crack[j-1],crack[j],.014,0x96673b)
    drum(0,.177,-.117,.414,.498,0xe5bd73,.396,10)
    for(let j=-3;j<=3;j++)box(.083*j,.481,.232-.009*j*j,.076,.279,.119,0xf7cd7a)
    for(const i of [-1,1]){
      // Short paired bone ends project from the back of the rock skull.
      for(const k of [-1,1]){
        const end=[i*.756,.939+k*.162,-.234]
        beam([i*.425,.939+k*.048,-.211],end,.058,0xf5c974)
        for(const offset of [-1,1])
          ball(end[0],end[1]+offset*.04,end[2],.067,.052,.066,0xffdd94)
      }
      tree(i*.547,-.246,1.031,.176)
      tree(i*.499,.297,.752,.176)
    }
    for(let j=0;j<2;j++)circle(17,.563+j*.137,(x,z,a,k)=>{
      if((z>0&&Math.abs(x)<.161)||z<-.44||k===4+j||k===13-j)return
      const h=.177+(1-j)*(.088+.061*Math.sin(k*1.72))
      if(!j)box(x,(h+.17)/2,z,.129,h-.17,.13,stone,a)
      house(x,z,.617+.139*Math.sin(k*2),h,k%3===0?tile:ink,k%2?stone:chalk,a)
    },j*.109)
    dock(-.033,.823,.146,.688);ship(.654,.692,.511,true)
    // Vertical pirate shanties spill down the rear slope into a second quay.
    for(let j=-4;j<=4;j++){
      const x=.119*j,z=-.717+.683*x*x,h=.241+.093*((j+5)%3)
      box(x,.167+h/2,z,.109,h,.133,j%2?0x9c5e37:0xaf8758)
      drum(x,.166+h,z,.104,.091,j%2?tile:ink,.013,4,pi/4)
      if(detail)for(let k=0;k<3;k++)box(x,.218+.074*k,z-.069,.067,.039,.011,ink)
    }
    for(const side of [-1,1]){
      dock(side*.259,.807,.132,.512)
      box(side*.242,.24,.723,.184,.168,.127,0x835338)
      gable(side*.242,.324,.723,.211,.087,.148,wood,ink)
    }
    // Follow the sloping brow to a knot and two wind-swept cloth ends.
    bend([[-.47,1.126,-.094],[-.34,1.148,.174],[0,1.153,.314],[.34,1.139,.182],[.471,1.112,-.013]],.022,0xb87b29)
    ball(.481,1.132,-.016,.093,.092,.081,0xd19332)
    ball(.589,1.216,-.047,.169,.048,.077,0xe7ae43,.49)
    ball(.607,1.142,.022,.163,.043,.058,0xc48625,-.136)
    for(let j=0;j<7;j++){
      const z=.633-.046*j
      box(.014*Math.sin(j),.177+.009*j,z,.134,.023+.018*j,.051,stone)
    }
    for(const side of [-1,1]){
      box(side*.397,.221,.622,.107,.099,.149,wood)
      if(detail)for(let j=0;j<3;j++)drum(side*(.341+.052*j),.175,.743,.025,.064,0x996645)
    }
  },
  // Lodestar Island
  64({detail,box,add,ball,drum,rim,bubble,circle,isle,woods,town,beam}){
    // The route chart establishes a destination only. Use a Log Pose emblem.
    isle();woods(12,.741)
    drum(0,.169,0,.341,.273,stone,.236)
    drum(0,.439,0,.448,.081,wood,.469)
    circle(detail?36:12,.426,(x,z,a,j)=>{
      box(x,.524,z,.013,.012,j%3?.031:.057,gold,a)
    })
    rim(0,.518,0,.459,.018,gold)
    circle(3,.236,(x,z,a,j)=>{
      const y=.689,dir=[.448,1.124,2.844][j]
      drum(x,.506,z,.152,.079,gold,.128)
      rim(x,.579,z,.126,.014,ink)
      for(const i of [-1,1]){
        const needle=new T.CylinderGeometry(0,.044,.154,5)
        needle.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),
          new V(Math.sin(dir),.41,Math.cos(dir)).normalize().multiplyScalar(i)))
        add(needle,i===1?0xab2345:snow,x+i*.071*Math.sin(dir),y+i*.029,z+i*.071*Math.cos(dir))
      }
      ball(x,y,z,.034,.036,.034,gold)
      bubble(x,y,z,.189)
    },pi)
    town(6,.526,.17,0xa87041)
    // Three brass arms follow the three bearings on the Log Pose emblem.
    for(const a of [.448,1.124,2.844]){
      const x=Math.sin(a),z=Math.cos(a)
      beam([.287*x,.366,.287*z],[.548*x,.231,.548*z],.034,gold)
      for(const side of [-1,1]){
        beam([.548*x,.231,.548*z],[.453*x+side*.079*z,.231,.453*z-side*.079*x],.019,0xa12e35)
      }
    }
  },
  // Winner Island
  65({detail,add,ball,drum,circle,isle,tree,ship}){
    isle(0,0,1,.141,0x788750,0x827a60,0xb7b092)
    // The cliff stacks have broad ledges and narrower, undercut necks.
    for(const [x,z,r,h] of [[-.476,-.092,.217,.978],[-.182,.232,.199,.647],[.072,-.308,.264,1.081],[.446,-.115,.192,.832],[.287,.257,.142,.456]]){
      const shade=x<0?0x857867:0x938878
      const rock=new T.CylinderGeometry(r,r,h,detail?23:11,10)
      const pos=rock.attributes.position
      for(let i=0;i<pos.count;i++){
        const u=pos.getX(i),v=pos.getZ(i),t=.5+pos.getY(i)/h
        const a=Math.atan2(u,v)+x*9
        const w=1-.216*Math.sin(pi*t)+.132*Math.sin(a*3+t*4)+.097*Math.cos(a*7-t)-.19*t**9
        pos.setXYZ(i,u*w+.067*t*Math.sin(13*z),pos.getY(i)+.126*u+.021*t*Math.cos(a*4),v*w)
      }
      rock.computeVertexNormals()
      circle(6,r*.81,(u,v,a,j)=>{
        const rise=h*(.23+.05*(j%3))
        drum(x+u,.132,z+v,r*.34,rise,shade,r*.117,6)
      })
      add(rock,shade,x,.129+h/2,z)
      ball(x+.067*Math.sin(13*z),.139+h,z,r*.728,.064,r*.711,0x858853)
      for(let j=0;j<3;j++){
        const a=j*2.08+x
        ball(x+.063*Math.sin(13*z)+r*.637*Math.cos(a),.128+h*.864,z+r*.627*Math.sin(a),r*.486,.087,r*.428,0xb4a893)
      }
      circle(6,r*.663,(u,v,a,k)=>{
        const lift=.021*Math.cos(k*3.31)
        ball(x+u+.067*Math.sin(13*z),.151+h+lift,z+v,r*.384,.064,r*.365,k%3?0x8b925f:0xb1a389)
      })
      if(detail)circle(8,r*.716,(u,v,a,k)=>{
        const length=h*(.277+.119*(k%4))
        drum(x+u,.131,z+v,r*.372,length,0x736658,.01,6)
        ball(x+u*.823+.055*Math.sin(13*z),.151+h,z+v*.823,.045,.039,.049,k%2?0xa9a287:0x647847)
      })
    }
    for(let j=-4;j<=4;j++){
      const x=j*.139,z=.567-.159*Math.abs(x)
      ball(x,.184,z,.123,.119,.133,j%2?0x898372:0xa09580)
      tree(x,z,.41,.275,0x426644)
    }
    ship(.627,.691,.637,true)
    // Broken offshore stacks step down to the sea on the western side.
    for(let j=0;j<6;j++){
      const a=-1.023-.351*j,x=.797*Math.sin(a),z=.757*Math.cos(a)
      const h=.211+.322*Math.sin(2*a)**2
      drum(x,-.068,z,.137,h,0x716956,.091,7)
      ball(x,h-.069,z,.107,.041,.103,0x81834f)
      if(j%2)tree(x,z,.468,h-.047,0x405e39)
    }
  },
}
