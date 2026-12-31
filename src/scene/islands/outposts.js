import * as T from 'three'
import {Vector3 as V} from 'three'
import {pi,tau,chalk,tile,ink,gold,wood,grass,leaf,stone,pink,snow,cliff} from './palette.js'

export const outposts={
  // Shimotsuki Village
  53({detail,box,isle,tree,gable}){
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
    box(-.061,.355,.399,.309,.039,.127,ink)
    for(const side of [-1,1]){
      const x=-.048+side*.562
      box(x,.218,-.014,.027,.093,.805,chalk)
      box(x,.271,-.014,.047,.021,.822,ink)
      for(let j=0;j<4;j++){
        box(side*(.112+j*.071),.18,-.591,.061,.014,.181,j%2?0xa9a253:0x84a34c)
      }
    }
    box(.019,.181,-.471,.997,.012,.06,0xd1bb93)
  },
  // Tequila Wolf
  54({detail,add,box,beam,arch}){
    // Eight open stone vaults. Spring the arches from piers below the swell.
    for(let j=-4;j<=4;j++){
      const x=j*.293
      box(x,.166,0,.082,.518,.346,0x898c95)
      box(x,.027,0,.119,.149,.397,0x747c8a)
      // Dark spring course and a projecting snow cap separate each pier.
      box(x,.199,0,.104,.026,.376,0x606a7c)
      box(x,.216,0,.113,.013,.387,snow)
      if(j<4){
        const vault=new T.Shape()
        vault.moveTo(-.119,.41);vault.lineTo(-.119,.22)
        vault.absarc(0,.22,.119,pi,0,true)
        vault.lineTo(.119,.41)
        add(new T.ExtrudeGeometry(vault,{depth:.322,bevelEnabled:false,curveSegments:detail?12:5}),0x90959e,x+.1465,0,-.161)
      }
      for(const i of [-1,1]){
        box(x,.473,i*.174,.079,.161,.064,0x8c949e)
        box(x,.562,i*.174,.088,.022,.071,snow)
        if(j<4)arch(x+.1465,-.029,i*.158,.291,.42,.041,0xc0beb8)
        if(detail)for(let k=0;k<4;k++)box(x,.139+k*.085,i*.174,.089,.009,.023,0xb7bdc8)
      }
    }
    box(0,.419,0,2.426,.096,.36,0x98989b)
    box(0,.471,0,2.427,.024,.36,snow)
    for(const i of [-1,1]){
      box(0,.506,i*.164,2.418,.06,.048,0xabb3bc)
      box(0,.537,i*.164,2.418,.015,.05,snow)
      if(detail)box(0,.485,i*.061,2.41,.006,.029,0xb9c9da)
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
      for(let j=-3;j<=3;j++)box(.283*j,.556,z*.79,.191,.018+.022*Math.sin(j*3.76)**2,.056,snow)
    }
    box(-.887,.638,.047,.046,.319,.047,ink)
    box(-.78,.793,.047,.354,.032,.039,ink)
    beam([-.887,.61,.047],[-.703,.791,.047],.012,wood)
    if(detail)beam([-.623,.781,.047],[-.623,.601,.047],.005,ink)
  },
  // Dawn Island
  55({detail,levels,add,isle,tree,house,castle,dock,mill}){
    isle(0,0,1,.192,0x55884c,0x74746b,0xb4ac88)
    for(const [x,z,r,h] of [[.027,-.326,.473,.676],[.386,-.187,.372,.482],[-.337,-.267,.343,.412],[.062,.035,.444,.417]]){
      add(new T.SphereGeometry(1,levels,detail?14:7,0,tau,0,pi*.506).scale(r,h,r*.816),0x307e50,x,.191,z)
    }
    for(let j=0;j<19;j++){
      const a=j*tau/19,x=.59*Math.sin(a),z=-.161+.367*Math.cos(a)
      const h=.29+.104*Math.cos(3*a)
      add(new T.SphereGeometry(1,levels,detail?12:6).scale(.149,h,.141),j%3?0x277544:0x468435,x,.181,z)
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
  },
  // Kuraigana Island
  56({detail,box,drum,bend,isle,tree,tower,castle,beam,gable}){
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
    box(0,.356,.361,.289,.368,.019,0x332442)
    gable(0,.539,.364,.268,.185,.021,0x382844,stone)
    if(detail)for(let j=-2;j<=2;j++)box(j*.047,.391,.377,.018,.438-.045*Math.abs(j),.014,gold)
  },
  // Boin Archipelago
  57({detail,add,ball,drum,bend,circle}){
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
    circle(14,.259,(x,z)=>drum(x,.225,z,.039,.127,chalk,0))
  },
  // Karakuri Island
  58({detail,box,ball,drum,circle,isle,beam}){
    // Frozen summit before the explosion, with the crossed spars still intact.
    isle(0,0,1,.158,0xd7e9f4,0x8db0d3,0xc0e2f4)
    drum(0,.149,-.093,.622,.806,0xa9c8e6,.102,9)
    circle(11,.531,(x,z,a,j)=>{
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
    ball(0,1.263,-.092,.153,.177,.153,0xccedff)
    if(detail)for(const i of [-1,1])ball(i*.057,1.274,.042,.032,.039,.019,0x6994b6)
  },
  // Momoiro Island
  59({detail,ball,drum,circle,isle}){
    isle(0,0,1,.149,0xf5a4c3,0xe385a2,0xffd7df)
    for(const i of [-1,1]){
      drum(.179*i,.138,0,.145,.617,0xf3bdad,.221,9)
      circle(9,.139,(x,z,a,j)=>{
        drum(.179*i+x,.144,z,.028,.494,j%2?0xf9c9b0:0xe9a495,.061,6)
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
      const h=.113+.069*(k%3)
      drum(x,.146,z,.073,h,0xffd1ba,.161,8)
      ball(x,h+.173,z,.21,.128,.196,k%2?0xe34a74:0xfa7593)
      if(detail)circle(5,.128,(u,v)=>ball(x+u,h+.226,z+v,.082,.068,.084,pink))
    })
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
    box(0,.401,.443,.085,.149,.023,ink)
    if(detail)for(let k=-2;k<=2;k++)if(k)box(k*.082,.436,.445,.051,.056,.014,0xffb05b)
  },
  // Mary Geoise
  62({detail,box,ball,circle,drum,rim,isle,house,tower,arch}){
    isle(0,0,1,.379,grass,cliff)
    // Pangaea Castle: stepped wings, deep window bays and a tall central spire.
    for(let j=-2;j<=2;j++){
      const x=j*.233,z=-.127+.068*Math.abs(j),h=[.919,.621,.751][Math.abs(j)]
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
    tower(0,-.127,1.301,.467,.063,0x387585,chalk)
    for(const side of [-1,1]){
      tower(side*.656,.009,.379,.593,.093,0x428da1,snow)
      box(side*.615,.581,.009,.179,.409,.294,chalk)
    }
    circle(23,.91,(x,z,a,j)=>{
      if(z>.81)return
      ball(x,.226+.052*Math.sin(5*a),z*.918,.21,.091,.177,j%2?snow:0xd9eeff)
    })
    box(0,.391,.465,.26,.022,.733,0xf6e6db)
    arch(0,.394,.508,.323,.334,.061,0xc9a972)
    for(const i of [-1,1]){
      tower(i*.174,.511,.379,.297,.047,0x428da1,chalk)
      for(let j=0;j<3;j++)house(i*(.283+.126*j),.427,.588,.381,0x73a5bd,snow)
      if(detail)for(let k=1;k<5;k++)box(i*.029*k,.476,.509,.009,.166,.012,ink)
    }
  },
  // Hachinosu
  63({parts,detail,add,box,ball,beam,drum,circle,isle,tree,house,dock,ship}){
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
      if(z>.526&&Math.abs(x)<.16)return
      const h=.173+(1-j)*.098
      if(!j)box(x,.218,z,.111,.101,.112,stone,a)
      house(x,z,.617+.139*Math.sin(k*2),h,k%3===0?tile:ink,k%2?stone:chalk,a)
    },j*.185)
    dock(-.033,.823,.146,.688);ship(.654,.692,.511,true)
  },
  // Lodestar Island
  64({add,ball,drum,rim,bubble,circle,isle,woods,town}){
    // The route chart establishes a destination only. Use a Log Pose emblem.
    isle();woods(12,.741)
    drum(0,.169,0,.341,.273,stone,.236)
    drum(0,.439,0,.448,.081,wood,.469)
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
  },
}
