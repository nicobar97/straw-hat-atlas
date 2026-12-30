import {pi,tau,chalk,tile,ink,sea,gold,wood,grass,leaf,stone,blue,pink,snow,cliff} from './palette.js'

export const eastBlue={
  // Foosha Village
  0({detail,rand,pick,box,ball,beam,drum,rim,isle,tree,house,dock,mill,ship,gable,arch}){
    isle();ball(-.13,.14,-.27,.64,.27,.54,grass)
    mill(-.12,-.26,.396,1.42);mill(-.54,-.27,.30,.87);mill(.38,-.24,.27,.83)
    house(-.54,.34,.94,.17,blue);house(-.315,.286,.89,.17,tile)
    house(.328,.385,.88,.17,blue);house(.52,.336,.86,.17,tile)
    // Party’s Bar faces the quay, leaving the western lane open to the mills.
    box(.078,.292,.343,.265,.238,.186,0xffdbac)
    gable(.078,.411,.343,.265,.079,.186,chalk,wood)
    box(.078,.302,.459,.301,.032,.078,0xd95428)
    box(.078,.231,.441,.067,.117,.012,wood)
    if(detail){
      arch(.078,.175,.449,.076,.12,.011,ink)
      rim(.078,.437,.438,.015,.004,blue,true)
      for(const i of [-1,1]){
        box(.078+i*.12,.288,.44,.011,.233,.011,wood)
        for(const y of [.242,.363]){
          const x=.078+i*.082
          box(x,y,.44,.048,.056,.009,ink)
          for(const k of [-1,1])box(x+.011*k,y,.446,.016,.045,.005,0x78b5c6)
        }
        box(.078+i*.046,.31,.501,.099,.037,.01,snow,0,-i*.25)
        box(.078+i*.085,.196,.464,.06,.03,.033,wood)
        ball(.078+i*.085,.218,.464,.034,.018,.02,leaf)
      }
    }
    tree(-.68,.17,1.29);tree(.66,.09,1.32);dock(0,.931,.166,.937)
    if(detail){
      // A stepped footpath meets the quay and branches between the houses.
      for(let i=0;i<17;i++){
        const x=(i-8)*.064
        ball(x,.175,.526+.075*Math.sin(x*4.12),.065,.007,.048,0xe9bb72)
      }
      for(let i=0;i<6;i++)ball(0,.176,.51+i*.047,.056,.006,.048,0xe9bb72)
      // Follow the pasture surface on either side of the bend. End the
      // rails where the path opens onto the mill yard.
      const ground=(x,z)=>Math.max(.175,.14+.27*Math.sqrt(Math.max(0,1-((z+.27)/.54)**2-((x+.13)/.64)**2)))
      const lane=j=>[-.127-.048*Math.sin(j*pi/13),.49-.044*j]
      for(let j=0;j<=13;j++){
        const [x,z]=lane(j),y=ground(x,z)
        box(x,y-.009,z,.093,.033,.059,0xe5bd80,0,0,Math.atan2(ground(x,z-.022)-ground(x,z+.022),.044))
      }
      for(const side of [-1,1]){
        let previous
        for(let j=0;j<=12;j+=2){
          const [mid,z]=lane(j),x=mid+side*.063,y=ground(x,z)
          drum(x,y-.01,z,.009,.094,wood,.007,6)
          if(previous)for(const h of [.029,.063]){
            const [px,py,pz]=previous
            beam([px,py+h,pz],[x,y+h,z],.0055,0xa36b3b)
          }
          previous=[x,y,z]
        }
      }
      for(const i of [-1,1]){
        for(let k=0;k<6;k++){
          const x=i*(.146+k*.063)
          box(x,.218,.648,.012,.09,.014,wood)
          if(k<5)for(const y of [.205,.239])box(x+i*.031,y,.648,.066,.01,.01,0xd08c4b)
        }
        for(let j=0;j<7;j++){
          const x=i*(.36+rand()*.31),z=-.47+rand()*.53
          tree(x,z,.44+rand()*.41,.18,0x469139)
        }
      }
      for(let i=0;i<80;i++){
        const x=(rand()-.5)*1.44,z=rand()*.52+.058
        if((Math.abs(x)<.57&&z>.25)||Math.abs(x+.12)<.083||Math.hypot(x,z)>.78)continue
        const y=Math.max(.174,.14+.27*Math.sqrt(Math.max(0,1-((z+.27)/.54)**2-((x+.13)/.64)**2)))
        drum(x,y,z,.009,.012+rand()*.029,pick([0x4a9232,0xd3dd4b,0x67a932]),0,4)
        if(i%3===0)ball(x,y+.029,z,.009,.007,.01,i%2?snow:gold)
      }
      for(let j=0;j<3;j++){
        const x=.176+j*.069
        box(x,.211,.58,.063,.071,.061,wood)
        for(const y of [.186,.235])box(x,y,.58,.068,.007,.068,0xdb9847)
      }
      ship(-.36,1.002,.357)
    }
  },
  // Shells Town
  1({detail,box,drum,bend,circle,isle,tree,house,windows,flag,gallery}){
    isle(0,0,1,.17,0x88af69)
    for(let j=0;j<3;j++){
      const r=.8-j*.15,y=.17+j*.15
      drum(0,y,-.04,r,.15,0xc6c7a2,r-.034,18)
      drum(0,y+.142,-.04,r-.027,.014,0x97b675)
      circle(26-j*6,r-.089,(x,z,a,i)=>{
        if(i%9!==0)house(x,z-.04,.56+.114*Math.cos(i*4),y+.152,i%3?0x799498:tile,chalk,a)
        if(detail&&i%3===0)box(x*1.1,y+.072,z*1.1-.04,.087,.148,.056,0x879889,a)
      },j*.18)
    }
    drum(0,.61,-.04,.343,.142,0xc0cfcb,.328,16)
    circle(16,.32,(x,z,a,j)=>{
      box(x,.765,z-.04,.083,.061,.043,0xdbe3e1,a)
      if(detail&&j)box(x*1.054,.695,z*1.054-.04,.021,.047,.009,ink,a)
    })
    for(const [x,z,h] of [[-.129,-.134,.51],[.157,.034,.351]]){
      drum(x,.62,z,.181,h,0x99bcca,.156)
      gallery(x,.61+h,z,.17,.036,blue)
      for(let j=0;j<3;j++)windows(x,.682+j*.092,z,.179-j*.006,10,.03,.044)
      if(detail)for(let i=0;i<3;i++){
        const points=Array.from({length:14},(_,j)=>{
          const a=i*tau/3+j*.24,r=.186-j*.0018
          return [x+r*Math.sin(a),.62+h*j/13,z+r*Math.cos(a)]
        })
        bend(points,.014,blue)
      }
    }
    flag(-.13,1.135,-.14,.197,snow)
    circle(17,.794,(x,z,a,i)=>{if(i%4)tree(x,z,.51,.168,0x47825e)})
  },
  // Orange Town
  2({detail,box,ball,isle,tree,tower,gable}){
    isle(0,0,1,.17,0xb6bb9f)
    box(0,.177,0,1.49,.018,.176,0xd1c4ad)
    box(.045,.176,0,.148,.016,1.45,0xd1c4ad)
    for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++){
      if(!i||!j||i*i+j*j>10||(j===-1&&i===-1))continue
      const x=i*.194+(j===2?.042:j===-2?-.032:0)
      const z=j*.247+.022*Math.sin(i*2.15+j),h=.118+.034*((i+2*j+12)%3)
      const depth=.162+.026*Math.cos(i+j*3)
      const roof=[0xb77783,0x648676,0xb94929,0x825c8a,0xd28a4f][(i+j*3+10)%5]
      box(x,.18+h/2,z,.165,h,depth,chalk)
      gable(x,.18+h,z,.169,.062,depth+.011,wood,roof)
      if(detail)for(const k of [-1,1]){
        box(x+k*.045,.18+h+.039,z,.03,.046,.039,chalk)
        for(const face of [-1,1]){
          const front=z+face*(depth*.5+.003)
          box(x+k*.043,.18+h*.59,front,.037,.058,.009,ink)
          box(x+k*.072,.18+h/2,front,.009,h,.009,wood)
          box(x+k*.043,.18+h*.59,front+face*.005,.027,.046,.004,0x88afbe)
          box(x+k*.043,.18+h*.59,front+face*.008,.005,.046,.003,chalk)
        }
      }
    }
    tower(-.203,-.244,.17,.518,.101,0x884a6c)
    ball(-.203,.602,-.145,.061,.061,.014,snow)
    box(-.203,.617,-.128,.008,.038,.009,ink)
    box(-.186,.602,-.128,.036,.009,.009,ink)
    tree(.041,.122,.74);tree(-.071,-.492,.57)
  },
  // Island of Rare Animals
  3({detail,box,ball,drum,circle,isle,tree}){
    isle()
    // Leave the seaward cliff exposed below the chests.
    circle(21,.659,(x,z,a,j)=>{
      if(z<.345)tree(x,z,.86+.22*Math.sin(2*j),.17,j%3?leaf:0x326e31)
    })
    drum(0,.17,0,.46,.49,0x927759,.33,9)
    for(let i=-1;i<=1;i++){box(.176*i,.739,0,.144,.139,.108,wood);box(i*.176,.753,0,.15,.034,.116,gold)}
    ball(0,.265,.526,.103,.096,.131,pink)
    ball(.069,.355,.603,.078,.073,.085,chalk)
    ball(.069,.34,.674,.055,.033,.031,pink)
    for(const side of [-1,1]){
      ball(.069+side*.056,.415,.591,.022,.048,.024,pink,-side*.39)
      ball(.069+side*.032,.371,.676,.008,.01,.008,ink)
      for(const z of [.482,.578])drum(side*.048,.17,z,.021,.063,pink)
    }
    // Only the cliff lip and forest are visible in the departure view.
    circle(14,.366,(x,z,a,i)=>{
      const h=.427+.056*Math.sin(i*4.18)
      drum(x,.174,z,.109,h, i%2?0xd4a37b:0xc38d6b,.073,6,a)
      if(detail){
        ball(x,.174+h,z,.076,.019,.071,grass)
        drum(x*1.166,.17,z*1.166,.04,h*.84,0x9c6c56,.017,5,a)
      }
    })
    drum(0,.65,0,.34,.024,grass)
    for(let i=-3;i<=3;i++)tree(i*.104,-.209+.01*i,.73+.22*Math.cos(i),.653,i%2?leaf:0x568f39)
    if(detail)for(let i=-1;i<=1;i++)for(const j of [-1,1])box(i*.176+j*.048,.745,.001,.012,.141,.116,ink)
  },
  // Syrup Village
  4({detail,box,ball,drum,isle,tree,house,dock,gable,arch}){
    isle()
    ball(-.06,.166,-.246,.681,.318,.556,0xa7c761)
    box(-.064,.552,-.278,.657,.212,.31,snow)
    gable(-.064,.657,-.278,.673,.118,.322,chalk,0x53698d)
    for(const i of [-1,1]){
      const x=-.064+i*.283
      box(x,.564,-.245,.164,.244,.248,chalk)
      drum(x,.686,-.245,.173,.124,ink,.028,4,pi/4)
      if(detail)for(const y of [.527,.612])for(const k of [-1,1])box(x+k*.039,y,-.119,.038,.051,.011,blue)
      house(i*.46,.368,.87,.17,0xb0834d)
      tree(i*.659,.145,.97);tree(i*.564,-.465,1.23)
    }
    for(const [x,z,a] of [[-.295,.547,.28],[.249,.577,-.34],[.525,.134,-.5],[-.52,.092,.44]]){
      const y=Math.max(.17,.166+.318*Math.sqrt(Math.max(0,1-((x+.06)/.681)**2-((z+.246)/.556)**2)))
      drum(x,y-.026,z,.069,.119,0xf7dcab,.063,10)
      drum(x,y+.089,z,.093,.092,0xb28949,.021,10)
      if(detail){
        drum(x,y+.125,z,.069,.022,0xd8af6a,.053,10)
        box(x+.062*Math.sin(a),y+.031,z+.062*Math.cos(a),.029,.064,.009,wood,a)
      }
    }
    arch(-.062,.45,-.099,.146,.168,.026,stone)
    box(-.062,.516,-.116,.104,.143,.025,ink)
    for(let i=0;i<15;i++){
      const z=-.08+i*.058,x=-.064+.11*Math.sin(i*.429)
      const y=.166+.318*Math.sqrt(Math.max(0,1-((z+.246)/.556)**2-((x+.06)/.681)**2))
      const top=Math.max(.185,y+.013)
      box(x,(top+.165)/2,z,.115,top-.165,.081,0xe2c089)
    }
    arch(.04,.18,.351,.157,.16,.022,chalk)
    if(detail)for(let j=-3;j<=3;j++)box(.04+j*.018,.233,.35,.006,.104,.01,ink)
    dock(0,.898,.16,.82)
  },
  // Baratie
  5({detail,box,ball,drum,beam,gable,circle,flag,gallery,arch}){
    ball(0,.117,0,.947,.217,.527,0xae4731)
    ball(0,.263,0,.914,.063,.537,wood)
    // The original restaurant has two open galleries and a broad
    // sea-green gable. The extra decks belong to the later refit.
    for(let i=0;i<2;i++){
      const y=.284+i*.207,r=.559-i*.036
      drum(0,y,0,r,.207,0x86cdb1)
      gallery(0,y+.009,0,r+.04,.063,0x572e28)
      circle(16,r,(x,z,a,j)=>{
        if(j===0&&!i)return
        box(x,y+.103,z,.079,.102,.018,ink,a)
        ball(x,y+.152,z,.041,.039,.014,gold,0,a)
        if(!detail)return
        ball(x*1.014,y+.152,z*1.014,.032,.031,.013,ink,0,a)
        box(x*1.017,y+.103,z*1.017,.058,.094,.009,0x597698,a)
        box(x*1.026,y+.103,z*1.026,.007,.094,.006,chalk,a)
      })
      if(detail)circle(16,r+.04,(x,z,a)=>{
        const u=(r+.04)*Math.sin(a+pi/8),v=(r+.04)*Math.cos(a+pi/8)
        for(const h of [.02,.071])beam([x,y+h,z],[u,y+.091-h,v],.005,wood)
      })
    }
    gallery(0,.698,0,.531,.063,wood)
    box(0,.77,0,.77,.144,.66,0x85c9b0)
    gable(0,.84,0,.805,.292,.706,0x85c9b0,0xcd4b2d)
    for(const side of [-1,1]){
      box(0,.819,.358*side,.107,.194,.018,tile)
      if(detail)for(let k=1;k<=3;k++)box(side*k*.091,.752,.337,.048,.075,.014,ink)
    }
    for(const i of [-1,1]){
      const x=i*.684
      drum(x,.23,0,.025,1.05,wood,.018,8)
      flag(x,1.254,0,.167,tile)
      for(const y of [.898,1.178]){
        box(x,y,0,.48,.016,.018,wood)
        for(let j=-1;j<=1;j++)for(let k=-2;k<=2;k++){
          const drop=.102*Math.sqrt(1-(k/2.5)**2)
          box(x+j*.15+k*.03,y-drop/2,.008,.031,drop,.024,k%2?chalk:gold)
        }
      }
      if(detail)for(const j of [-1,1])beam([x,1.245,0],[x*.87,.275,j*.38],.006,ink)
    }
    if(detail){
      box(0,.881,.363,.319,.049,.015,wood)
      for(let j=-3;j<=3;j++)box(j*.039,.882,.374,.019,.027,.009,chalk)
      box(.089,1.125,0,.106,.114,.137,wood)
      box(.089,1.188,0,.129,.017,.155,ink)
    }
    ball(-.865,.244,0,.197,.256,.334,chalk)
    for(const i of [-1,1]){
      ball(-.877,.348,i*.272,.048,.048,.04,ink)
      ball(.89,.368+i*.12,0,.194,.082,.065,0xe9a939,i*.683)
    }
    ball(-1.039,.213,0,.065,.132,.247,gold)
    ball(-1.081,.213,0,.035,.086,.211,ink)
    arch(0,.286,.56,.14,.164,.024,gold)
  },
  // Arlong Park
  6({detail,box,drum,bend,isle,tree,flag,arch}){
    isle(0,0,1,.17,0xb5a481)
    // Short, shallow eaves leave a band of yellow wall on each floor.
    for(let j=0;j<5;j++){
      const w=.732-.111*j,y=.42+j*.183
      box(0,y+.071,-.207,w,.142,w,0xffcf54)
      drum(0,y+.131,-.207,w*.884,.067,0x863239,w*.42,4,pi/4)
      for(const side of [-1,1]){
        box(0,y+.035,-.207+side*w*.5,w,.025,.026,0xd95131)
        if(detail)for(let k=-2;k<=2;k++)
          box(k*w*.163,y+.087,-.207+side*(w*.5+.002),w*.071,.058,.01,ink)
      }
    }
    box(0,.298,-.202,.968,.244,.849,0xc0d6df)
    box(0,.181,.513,.393,.028,.822,sea)
    for(const i of [-1,1]){
      box(i*.494,.298,.487,.46,.263,.093,0x9a4935)
      drum(i*.318,.175,.479,.073,.329,0xa95834,.063,8)
      tree(i*.67,-.143,1.443)
      if(detail)for(let j=0;j<5;j++)box(i*.503,.204+j*.049,.531,.431,.009,.013,0xd58c64)
    }
    for(let i=-2;i<=2;i++){
      const x=i*.173
      box(x,.274,.228,.151,.183,.017,0x354062)
      arch(x,.18,.327,.175,.281,.03,0xeaf0f4)
      if(detail)box(x,.244,.24,.093,.122,.012,0x65819a)
    }
    box(0,.469,.293,.972,.052,.167,chalk)
    for(const i of [-1,1])drum(i*.318,.504,.479,.088,.086,0x803633,.008,8)
    flag(0,1.355,-.207,.183,ink)
    for(const i of [-1,1])box(i*.202,.161,.638,.028,.084,.626,stone)
    bend([[0,.18,.879],[0,.144,.976],[0,-.021,1.035]],.065,sea)
  },
  // Loguetown
  7({detail,box,isle,circle,house,tower,beam,gable}){
    isle(0,0,1,.17,0xbab39a)
    // Keep an open approach from the harbor to the scaffold.
    for(const [count,r] of [[25,.702],[17,.481]])circle(count,r,(x,z,a,j)=>{
      if(z>.05&&Math.abs(x)<.343||Math.abs(x)<.46&&Math.abs(z-.078)<.195)return
      house(x,z,.72+.154*Math.cos(j*2.11),.17,j%3?tile:0xb56737,j%2?chalk:0xd9c7aa,a)
    })
    tower(0,-.205,.17,.467,.105,0x409586)
    for(const i of [-1,1])box(i*.13,.43,.324,.033,.54,.049,wood)
    box(0,.51,.324,.39,.045,.24,wood);box(0,.691,.324,.39,.056,.055,wood);
    box(0,.177,.308,.59,.018,.617,0xcebfac)
    if(detail)for(let k=-4;k<=4;k++){
      box(k*.061,.187,.308,.003,.002,.615,0xb0a18d)
      box(0,.187,.308+k*.061,.589,.002,.003,0xb0a18d)
    }
    for(const i of [-1,1]){
      box(i*.372,.383,.078,.164,.416,.25,0x95b2bf)
      gable(i*.372,.589,.078,.176,.059,.261,chalk,0x45768b)
      if(detail)for(let j=0;j<3;j++)for(const k of [-1,1])
        box(i*.372+k*.04,.265+j*.121,.207,.04,.063,.012,ink)
      beam([i*.137,.186,.33],[-i*.137,.501,.33],.016,wood)
      box(i*.131,.625,.323,.012,.155,.013,ink)
    }
    if(detail)for(let j=0;j<8;j++)box(-.209,.208+j*.04,.513-j*.023,.113,.021,.04,wood)
  },
}
