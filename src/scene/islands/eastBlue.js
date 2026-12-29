import {pi,tau,chalk,tile,ink,sea,gold,wood,grass,leaf,stone,blue,pink,snow,cliff} from './palette.js'

export const eastBlue={
  // Foosha Village
  0({detail,rand,pick,box,ball,drum,rim,isle,tree,house,dock,mill,ship,gable,arch}){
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
      for(let j=0;j<12;j++){
        const z=.475-.045*j,x=-.121-.033*Math.sin(j*pi/11)
        const y=.14+.27*Math.sqrt(Math.max(0,1-((z+.27)/.54)**2))
        box(x,Math.max(.181,y),z,.089,.019,.05,0xdcae69)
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
  1({detail,drum,bend,circle,isle,tree,house,windows,flag,gallery}){
    isle(0,0,1,.17,0x88af69)
    for(let j=0;j<3;j++){
      const r=.8-j*.15,y=.17+j*.15
      drum(0,y,-.04,r,.15,0xc6c7a2,r-.034,18)
      drum(0,y+.142,-.04,r-.027,.014,0x97b675)
      circle(16-j*3,r-.094,(x,z,a,i)=>{
        if(i%5!==0)house(x,z-.04,.53,y+.152,i%3?0x9ca99e:tile,chalk,a)
      },j*.18)
    }
    for(const [x,z,h] of [[-.129,-.134,.51],[.157,.034,.351]]){
      drum(x,.62,z,.181,h,0x7fbad9,.156)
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
      const x=i*.194,z=j*.247,h=.12+.036*((i+3*j+12)%3)
      const roof=[0xb77783,0x648676,0xb94929,0x825c8a,0xd28a4f][(i+j*3+10)%5]
      box(x,.18+h/2,z,.165,h,.194,chalk)
      gable(x,.18+h,z,.165,.062,.194,wood,roof)
      if(detail)for(const k of [-1,1]){
        box(x+k*.043,.18+h*.53,z+Math.sign(j)*.098,.041,.069,.009,ink)
        box(x+k*.072,.18+h/2,z+Math.sign(j)*.099,.009,h,.009,wood)
      }
    }
    tower(-.203,-.244,.17,.518,.101,0x884a6c)
    ball(-.203,.602,-.145,.061,.061,.014,snow)
    box(-.203,.617,-.128,.008,.038,.009,ink)
    box(-.186,.602,-.128,.036,.009,.009,ink)
    tree(.041,.122,.74);tree(-.071,-.492,.57)
  },
  // Island of Rare Animals
  3({detail,box,ball,drum,circle,isle,tree,woods}){
    isle();woods(16,.67);drum(0,.17,0,.46,.49,0x927759,.33,9)
    for(let i=-1;i<=1;i++){box(.176*i,.739,0,.144,.139,.108,wood);box(i*.176,.753,0,.15,.034,.116,gold)}
    ball(0,.265,.47,.12,.12,.16,pink);ball(.09,.399,.53,.069,.069,.082,chalk);
    // Only the cliff lip and forest are visible in the departure view.
    circle(14,.366,(x,z,a,i)=>{
      const h=.366+.06*Math.sin(i*3.2)
      drum(x,.174,z,.109,h, i%2?0xd4a37b:0xc38d6b,.073,6,a)
      if(detail)ball(x,.174+h,z,.076,.019,.071,grass)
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
  5({detail,box,ball,drum,beam,gable,windows,flag,gallery,arch}){
    ball(0,.117,0,.947,.217,.527,0xae4731)
    ball(0,.263,0,.914,.063,.537,wood)
    for(let i=0;i<3;i++){
      const y=.284+i*.176,r=.559-i*.036
      drum(0,y,0,r,.176,0x6ab79e)
      gallery(0,y+.009,0,r+.04,.07,0x572e28)
      windows(0,y+.104,0,r,16,.077,.089,ink)
    }
    box(0,.861,0,.664,.142,.591,0x85c9b0)
    gable(0,.928,0,.692,.153,.618,0x85c9b0,0xdb6738)
    for(const i of [-1,1]){
      const x=i*.684
      drum(x,.23,0,.025,1.05,wood,.018,8)
      flag(x,1.254,0,.167,tile)
      for(const y of [.898,1.178]){
        box(x,y,0,.48,.016,.018,wood)
        for(let j=-3;j<=3;j++)box(x+j*.058,y-.061,.008,.06,.114-.013*Math.abs(j),.024,j%2?chalk:gold)
      }
      if(detail)for(const j of [-1,1])beam([x,1.245,0],[x*.87,.275,j*.38],.006,ink)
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
  6({detail,box,drum,bend,isle,tree,pagoda,flag,arch}){
    isle(0,0,1,.17,0xb5a481)
    pagoda(0,-.207,.229,1.2,5,0xffd264,0x963c32)
    box(0,.23,-.202,.968,.142,.849,0x91aacc)
    box(0,.181,.513,.393,.028,.822,sea)
    for(const i of [-1,1]){
      box(i*.494,.298,.487,.46,.263,.093,0x9a4935)
      drum(i*.318,.175,.479,.073,.329,0xa95834,.063,8)
      tree(i*.67,-.143,1.443)
      if(detail)for(let j=0;j<5;j++)box(i*.503,.204+j*.049,.531,.431,.009,.013,0xd58c64)
    }
    for(let i=-2;i<=2;i++)arch(i*.173,.249,.29,.175,.22,.022,0xd3e4ed)
    arch(0,.175,.394,.39,.306,.054,ink)
    if(detail)for(let j=-5;j<=5;j++)box(j*.028,.275,.393,.008,.182,.014,ink)
    flag(0,1.355,-.207,.183,ink)
    for(const i of [-1,1])box(i*.202,.161,.638,.028,.084,.626,stone)
    bend([[0,.18,.879],[0,.144,.976],[0,-.021,1.035]],.065,sea)
  },
  // Loguetown
  7({detail,box,isle,town,tower,beam,gable}){
    isle();town(16,.708);town(10,.426,.17,0xc86a41)
    tower(0,-.12,.17,.71,.123,0x409586)
    for(const i of [-1,1])box(i*.13,.43,.324,.033,.54,.049,wood)
    box(0,.51,.324,.39,.045,.24,wood);box(0,.691,.324,.39,.056,.055,wood);
    box(0,.177,.301,.576,.018,.497,0xcebfac)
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
