import {pi,chalk,tile,ink,sea,gold,wood,leaf,stone,blue,pink,snow} from './palette.js'

export const otherSeas={
  // Ohara
  35({detail,box,ball,drum,circle,isle,tree,house,town,canopy,gallery,arch}){
    isle(0,0,1,.17,0x75ad42,0xba936a)
    canopy(.17,.883,0x70ae36)
    circle(13,.661,(x,z,a,j)=>{
      ball(x,1.022+.077*Math.cos(j*2.52),z,.341,.219,.293,j%2?0x539f39:0x75ab39)
      drum(x*1.35,.033,z*1.25,.126,.132,0xbc956b,.11,7)
      ball(x*1.35,.168,z*1.25,.105,.032,.098,0x6da43d)
    })
    drum(0,.17,0,.28,.59,wood,.215)
    circle(12,.25,(x,z,a)=>{
      box(x,.492,z,.093,.149,.037,ink,a)
      box(x*1.045,.492,z*1.045,.068,.123,.039,gold,a)
      if(detail)box(x*1.11,.492,z*1.11,.009,.125,.012,wood,a)
    })
    town(6,.71,.17,wood)
    // Intact Ohara. Smaller islands rise just offshore of the library tree.
    for(const i of [-1,1]){
      isle(i*.899,-.437,.164,.149,0x68a552)
      tree(i*.899,-.437,.617,.145)
      for(let j=0;j<4;j++)house(i*(.24+j*.084),.373+.12*(j%2),.497,.174,0xb25736)
    }
    gallery(0,.353,0,.313,.068,0x684831)
    arch(0,.17,.277,.135,.18,.019,chalk)
    if(detail)for(let j=0;j<7;j++)box(0,.176,.354+j*.068,.089,.009,.071,0xecc78d)
  },
  // Germa Kingdom
  36({detail,box,ball,drum,rim,tower,castle,flag,arch}){
    for(const i of [-1,1]){
      ball(i*.507,.149,0,.382,.39,.39,0xd0985d)
      ball(i*.507,.146,.551,.185,.199,.239,0x91ac77)
      for(const j of [-1,1]){
        drum(i*.507+j*.067,.242,.674,.017,.209,leaf);ball(i*.507+j*.067,.456,.674,.039,.037,.036,ink)
      }
    }
    for(const i of [-1,1]){
      box(i*.504,.466,0,.681,.125,.88,ink)
      box(i*.504,.527,0,.676,.038,.868,0xc0c9d6)
      tower(i*.618,-.228,.544,.43,.102,0x506286,snow)
      tower(i*.382,-.276,.544,.569,.086,ink,snow)
      if(detail)box(i*.504,.472,.441,.686,.017,.012,gold)
    }
    box(0,.486,0,.501,.082,.658,stone)
    castle(0,0,.531,1.32,ink,snow)
    for(const i of [-1,1]){
      const x=i*.507
      tower(x,.204,.529,.288,.084,ink,snow)
      flag(x,.953,.204,.196,ink)
      for(const k of [-1,1]){
        const u=x+k*.156
        rim(u,.329,.357,.066,.013,gold,true)
        ball(u,.331,.35,.059,.059,.021,ink)
      }
      if(detail)for(let j=0;j<9;j++)box(x+(j-4)*.078,.55,.429,.04,.067,.041,snow)
    }
    arch(0,.531,.368,.168,.218,.033,stone)
    flag(0,1.874,0,.341,ink)
  },
  // Flevance
  37({detail,box,ball,drum,isle,tree,tower,gable}){
    isle(0,0,1,.17,snow,0xd9e4f0)
    for(const i of [-1,1])for(let j=0;j<4;j++){
      const x=i*(.33+.068*j),z=-.38+j*.232,y=.391+.034*(j%3)
      box(x,(.17+y)/2,z,.177,y-.17,.18,snow)
      gable(x,y,z,.182,.148,.194,snow,0x909cd6)
      if(detail)for(const h of [.236,.333])for(let k=-1;k<=1;k++){
        box(x+k*.053,h,z+.095,.034,.052,.011,0x6199b8)
        box(x+k*.053,h-.025,z+.101,.043,.01,.018,stone)
      }
    }
    for(const i of [-1,1]){
      for(let j=0;j<3;j++){
        const x=i*(.203+.145*j),z=.502-.034*j
        box(x,.274,z,.125,.209,.149,snow)
        gable(x,.379,z,.138,.119,.162,snow,j%2?0xb7bedb:0x90a7d7)
        if(detail){
          box(x,.237,z+.076,.041,.117,.009,0x7499b6)
          for(const d of [-1,1])box(x+d*.034,.338,z+.076,.023,.052,.009,blue)
        }
      }
      tower(i*.218,-.491,.17,.392,.079,0x9ca9cc,snow)
    }
    tower(0,-.415,.17,.548,.161,0x8486ad,snow)
    drum(0,.176,.24,.167,.038,0xb8c5ed)
    drum(0,.212,.24,.145,.013,sea)
    drum(0,.221,.24,.029,.161,snow)
    ball(0,.382,.24,.097,.023,.091,blue)
    tree(.298,.546,.746);tree(-.278,.577,.669)
  },
  // Lvneel
  38({ball,isle,tree,house,castle,dock,ship,flag}){
    isle()
    ball(-.167,.151,-.212,.571,.27,.546,0x9aca61)
    castle(-.16,-.219,.367,.947,0xcd3873,0xffb3bc)
    flag(-.161,1.331,-.219,.272,tile)
    for(let j=-4;j<=4;j++)house(j*.129,.387+.082*(j%2),.591,.172,j%2?pink:tile)
    for(const i of [-1,1])for(let j=0;j<5;j++)tree(i*.591,-.514+j*.154,.657,.166,0x5d9141,true)
    for(const i of [-1,1]){
      ball(i*.423,.154,-.343,.333,.198,.321,0x80b851)
      for(let j=0;j<4;j++)house(i*(.267+j*.089),.584-j*.034,.481,.173,j%2?0xbb7451:pink)
    }
    dock(.166,.864);ship(-.541,.816,.64)
  },
  // Spider Miles
  39({detail,rand,box,drum,rim,circle,isle,house,dock,arch}){
    isle(0,0,1,.17,0x8c785a);circle(9,.492,(x,z,a,i)=>{
      box(x,.363,z,.24,.371,.244,i%2?wood:0x797979,a)
      drum(x,.541,z,.055,.239+rand()*.566,ink)
    });rim(0,.341,0,.321,.054,0x873822,true);dock(0,.841);
    for(const i of [-1,1]){
      const x=.317*i
      arch(x,.028,.756,.399,.291,.071,0x855446)
      for(const k of [-1,1])box(x+k*.116,.764,-.186,.026,1.171,.028,0x784138)
      box(x,1.343,-.193,.333,.123,.16,0x888684)
      if(detail)for(let k=0;k<4;k++){
        box(x,1.163-k*.147,-.157,.247,.016,.018,wood,0,k%2?.547:-.547)
        house(x+.114*(k-2),.601,.471,.173,0x7d6464,0xb3a99a)
      }
    }
    box(0,.323,.761,1.091,.066,.14,0xa27d69)
    // Salvage piles follow the retaining wall around the industrial core.
    circle(31,.691,(x,z,a,j)=>{
      if(z>.545)return
      const layers=2+Math.floor(3*Math.abs(Math.sin(j*2.7)))
      for(let k=0;k<layers;k++){
        box(x,.202+k*.058,z,.151,.078,.164,[0x916957,0x728587,0x634943][(j+k)%3],a+k*.654,.213*Math.sin(j+k))
      }
      if(detail)rim(x,.213+layers*.056,z,.052,.014,ink,true)
    })
  },
  // Minion Island
  40({detail,box,ball,drum,circle,isle,tree,house,gable}){
    isle(0,0,.944,.17,snow)
    ball(-.136,.16,-.107,.604,.461,.59,0xbcc9da)
    ball(.336,.149,-.166,.401,.296,.456,snow)
    for(let j=0;j<3;j++){
      const r=.566-.13*j,y=.195+.112*j
      circle(10,r,(x,z,a,k)=>{
        if(z>.36&&x>.032)return
        const rise=.037*Math.cos(3*a+j)
        drum(x-.101,.154,z-.084,.143,y-.083+rise,0x95abcd,.127,7)
        ball(x-.101,y+.052+rise,z-.084,.158,.056,.152,k%2?snow:0xd9e3f1)
      })
    }
    box(-.115,.683,-.129,.364,.194,.217,0x8e665c)
    gable(-.115,.779,-.129,.376,.115,.226,wood,snow)
    for(let i=-1;i<=1;i++)box(-.116+i*.102,.699,-.016,.053,.092,.014,0xff9832)
    for(const i of [-1,1]){
      for(let j=0;j<4;j++)tree(i*.599,-.352+j*.231,.763,.169,0x294a57,true)
      house(i*.287,.496,.756,.172,snow,stone)
    }
    if(detail)for(let j=-2;j<=2;j++)drum(-.121+j*.041,.838,-.147,.048,.168+.073*Math.cos(j*2.7),j%2?gold:tile,0,6)
  },
  // Swallow Island
  41({detail,ball,drum,isle,tree,house,beam}){
    isle(0,0,.915,.159,0x347457,0x585965)
    drum(0,.155,0,.291,.584,0x645f61,.521,12)
    for(let j=-5;j<=5;j++){
      const y=.677+.017*j*j+.018*j
      beam([j*.064,.259,0],[j*.181,y,0],.139,0x655f60)
      const depth=.372-.041*Math.abs(j)
      ball(j*.181,y,0,.184,.097+.031*Math.sin(j*2.31),depth,0x367450)
      for(const side of [-1,1])ball(j*.173,y-.02,side*depth*.7,.127,.097,.118,j%2?0x1e533f:0x2a623f)
      if(detail)for(let k=-1;k<=1;k++)tree(j*.181,y*.024+k*.146,.417,y+.072,0x235943)
    }
    house(-.308,.415,.68);house(.215,.47,.621)
  },
  // Rubeck Island
  42({detail,box,isle,woods,dock,beam}){
    // A vignette of the missed rendezvous, without implying a hospital
    // or placing the fruit itself on the island.
    isle();woods(10,.681,.17,leaf,false,pi/10)
    dock(.013,.941,.16,.89)
    box(0,.202,0,.692,.062,.524,wood)
    for(const i of [-1,1]){
      box(i*.284,.408,-.145,.044,.405,.044,wood)
      box(i*.104,.483,-.129,.209,.242,.023,0xa33f3f,0,-i*.58)
    }
    box(0,.612,-.143,.686,.043,.044,wood)
    box(0,.271,.128,.267,.082,.135,0x674937)
    box(0,.358,.062,.27,.143,.024,wood,0,0,-.182)
    if(detail){
      for(const i of [-1,1])box(i*.093,.274,.129,.014,.089,.141,gold)
      beam([-.224,.243,-.115],[.224,.571,-.115],.017,ink)
      for(let j=0;j<6;j++)box(0,.181,.329+.059*j,.156,.019,.053,stone)
    }
  },
  // Ilusia Kingdom
  43({detail,box,ball,drum,rim,isle,town,castle,dock,ship,beam}){
    isle();town(15,.66,.17,0x5872af);castle(0,-.107,.17,1.093,0x4863a2);dock(0,.816);
    // The delegation ship supplies the colors. The capital is illustrative.
    ball(.427,.076,.843,.205,.168,.381,wood)
    box(.427,.212,.797,.336,.085,.528,0x285588)
    drum(.427,.216,.801,.016,.817,wood)
    for(let j=0;j<2;j++){
      const w=.429-.114*j
      box(.427,.487+j*.286,.814,w,.246,.035,snow)
      beam([.427-w*.54,.61+j*.286,.814],[.427+w*.54,.61+j*.286,.814],.011,wood)
    }
    // Only the delegation ship is depicted. The shore remains symbolic.
    rim(.427,.496,.837,.078,.013,gold,true)
    drum(.427,.414,.849,.013,.162,0x375a96)
    ball(.427,.273,1.152,.073,.118,.073,gold)
    for(const side of [-1,1])for(let j=0;j<4;j++){
      box(.427+side*(.099+j*.025),.487,.834,.004,.244,.004,0x516684)
    }
    if(detail)for(const i of [-1,1]){
      beam([.427,.957,.801],[.427+i*.163,.243,.97],.005,ink)
      for(let j=0;j<4;j++)ball(.427+i*.168,.163,.631+.089*j,.014,.014,.014,gold)
    }
  },
  // Kano Country
  44({detail,box,drum,isle,tree,pagoda}){
    isle()
    pagoda(.186,-.177,.172,1.08,7,tile,0x243b59)
    for(const i of [-1,1]){
      const x=-.611,z=.296*i
      drum(x,.151,z,.194,.56+i*.145,0xa59987,.079,8)
      tree(x,z,.648,.704+i*.145,leaf)
    }
    for(const [x,z,h] of [[-.328,-.523,.846],[-.561,-.071,.748],[.53,-.351,.552],[-.387,.553,.358]]){
      drum(x,.143,z,.134,h,0xa09283,.058,8)
      tree(x,z,.567,.134+h,leaf)
      if(detail)drum(x-.071,.153,z+.051,.076,h*.71,0xb9ae9d,.041,6)
    }
    pagoda(.454,.442,.17,.465,2)
    for(let j=0;j<13;j++){
      const t=j/12,x=-.611+t*.795,y=.82-.208*t-.132*Math.sin(pi*t),z=.296-.279*t
      const slope=Math.atan2(-.208-.132*pi*Math.cos(pi*t),.843)
      box(x,y,z,.074/Math.cos(slope),.021,.118,wood,.337,slope)
      for(const i of [-1,1]){
        box(x,y+.087,z+i*.056,.074/Math.cos(slope),.013,.012,tile,.337,slope)
        if(detail||j%3===0)box(x,y+.042,z+i*.056,.011,.094,.011,tile)
      }
    }
  },
  // Toroa
  45({detail,box,drum,bend,isle,town}){
    // Toroa is known through its musicians. Treat the organ as an emblem.
    isle(0,0,1,.17,0xbad077);town(11,.668,.17,0x683e76)
    drum(0,.163,0,.477,.079,wood)
    for(let i=-3;i<=3;i++){
      const x=i*.106,h=.346+.569*Math.cos(i*.44)
      drum(x,.236,-.083,.048,h,gold)
      drum(x,.215+h,-.083,.057,.032,0xf6d173)
      drum(x,.247+h,-.083,.038,.004,wood)
      if(detail)box(x,.331,-.034,.044,.032,.011,ink)
    }
    box(0,.297,.167,.682,.122,.167,0x562b40)
    for(let j=0;j<15;j++){
      const x=(j-7)*.043
      box(x,.365,.171,.041,.016,.138,chalk)
      if(detail&&![2,6].includes(j%7))box(x+.021,.379,.144,.016,.017,.089,ink)
    }
    for(const i of [-1,1])bend([[i*.317,.305,.134],[i*.424,.674,.097],[i*.155,.833,.052],[0,1.132,.012]],.025,0x6a3444)
  },
  // God Valley
  46({detail,drum,isle,tree,house}){
    isle(0,0,1,.17,0xb5a076,0xa25932)
    for(const i of [-1,1]){
      // Inward faces stay nearly vertical while the outer slopes fall away.
      const color=i<0?0xd2833e:0x965138
      for(let j=0;j<5;j++){
        const x=i*(.186+.107*j),h=1.521/(1+.31*j*j)
        drum(x,.17,-.109,.144,h,color,j===0?.108:.036,7)
        if(!j)drum(i*.119,.17,-.108,.066,1.49,color,.052,6)
        if(detail)for(const k of [-1,1])
          drum(x,.17,-.101+k*.118,.084,h*(.546+.059*j),k<0?stone:0xc46c31,.018,6)
      }
      for(let j=0;j<5;j++)house(i*(.091+.121*j),.371+.087*Math.sin(j),.613,.172,j%2?ink:tile)
      tree(i*.547,.154,.71)
    }
  },
  // Baterilla
  47({ball,drum,isle,tree,house,dock,ship,windows,gallery}){
    isle()
    ball(.06,.172,-.314,.619,.292,.372,0x91b85d)
    for(let i=-3;i<=3;i++)house(i*.151,.156+.069*Math.sin(i),.671,.17,i%2?0xd88837:tile,snow)
    for(let j=0;j<7;j++){
      const x=-.814+.106*j,z=.46+.384*Math.sin(.28*j)
      drum(x,-.018,z,.114,.269,0xe3d9ba,.086,7)
      ball(x,.254,z,.089,.027,.088,0x93bd61)
    }
    drum(-.361,.17,.468,.108,.547,snow,.069)
    gallery(-.361,.704,.468,.095,.051,ink)
    drum(-.361,.718,.468,.053,.092,gold)
    drum(-.361,.809,.468,.085,.081,tile,.009)
    windows(-.361,.53,.468,.081,5,.021,.043)
    for(const i of [-1,1])tree(i*.592,-.09,.886,.17)
    dock(.086,.851);ship(.564,.786,.699,true)
  },
  // Torino Kingdom
  48({detail,ball,drum,rim,bend,circle,isle,town,beam}){
    isle(0,0,.797,.16,0x66823e)
    town(6,.504,.16,wood,chalk,.668)
    bend([[0,.174,0],[.051,.586,.015],[-.043,.938,0],[.051,1.356,.009],[0,1.824,0]],.112,0x695a4a)
    circle(7,.389,(x,z)=>beam([x,.137,z],[0,.49,0],.061,0x605341))
    circle(11,.556,(x,z,a,j)=>{
      const h=.117+.043*Math.cos(a*4)
      drum(x,.018,z,.173,h,0x635947,.135,7)
      ball(x,h+.014,z,.144,.057,.142,0x7d994d)
    })
    for(let j=0;j<5;j++){
      const y=[.532,.872,1.083,1.418,1.744][j],r=.422-.036*j,x=.051*Math.cos(j*pi)
      circle(7,r*.892,(u,v,a,k)=>{
        beam([x,y-.097,0],[x+u,y+.026,v],.024,0x695a4a)
        ball(x+u,y+.04,v,.088,.035,.067,k%2?0x9ca36c:0x858752)
      })
      drum(x,y,0,r*.631,.047,0x70624a,r,12)
      ball(x,y+.049,0,r,.029,r*.889,0x8a9b5b)
      if(detail)circle(18,r*.88,(u,v,a,k)=>ball(x+u,y+.067,v,.043,k%2?.026:.014,.04,0xb2b773))
    }
    for(let i=0;i<3;i++)rim(.051,1.85+i*.023,0,.194+.018*i,.021,wood)
    for(const i of [-1,1])ball(.051+i*.071,1.925,0,.067,.109,.066,chalk)
  },
  // Sorbet Kingdom
  49({detail,box,isle,tree,house,tower,castle}){
    isle(-.071,-.31,.719,.17,0xe2c688)
    isle(.082,.356,.714,.168,0xe2c688)
    for(let j=-3;j<=3;j++){
      tree(.134*j-.119,-.672+.016*j*j,.644+.111*Math.cos(j),.17,0x517438)
      house(.215+j*.094,-.384+.071*Math.sin(j),.438,.169,0xbb945e)
    }
    for(let j=0;j<6;j++)tree(.318+.095*Math.sin(2*j),.696+.083*Math.cos(j),.811,.17,0x416639)
    castle(-.132,-.361,.17,.571,0x99713b,snow)
    for(let j=-3;j<=3;j++)house(j*.141,-.113-.038*j+.041*Math.cos(j),.641,.17,0xa1744c)
    house(-.329,.366,1.089,.17,tile)
    house(-.137,.428,.692,.17,tile)
    house(.329,.316,1.417,.17,blue,snow)
    tower(.207,.413,.17,.396,.063,blue)
    box(.207,.72,.413,.017,.156,.016,wood)
    box(.207,.749,.413,.079,.014,.017,wood)
    for(let i=-4;i<=4;i++)tree(i*.102,.613-.031*Math.abs(i),.632,.17,0x316643,true)
    if(detail)for(let j=0;j<11;j++)box(.19+j*.008,.176,.02+j*.023,.081,.014,.03,0xc0ad85)
  },
  // Centaurea
  50({detail,rand,box,drum,circle,isle,town,tower,flag}){
    isle(0,0,1,.17,0x9b903c);town(9,.492,.17,wood,stone,.83)
    tower(0,0,.17,.65,.14,ink,stone)
    // The report concerns a victory. This breached enclosure is illustrative.
    circle(22,.722,(x,z,a,j)=>{
      if(j===0||j===1||j===21)return
      const h=.186+rand()*.133
      box(x,.17+h/2,z,.214,h,.071,stone,a)
      if(detail)for(const k of [-1,1])box(x+k*.066*Math.cos(a),.189+h,z-k*.066*Math.sin(a),.054,.046,.078,stone,a)
    })
    for(const i of [-1,1]){
      drum(.274*i,.169,.644,.081,.412,0x92745f)
      flag(.274*i,.576,.644,.318,0xb32339)
      if(detail)for(let j=0;j<5;j++)box(i*(.117+.083*Math.sin(j)),.191,.517+j*.053,.065,.037,.06,stone,j)
    }
    flag(0,1.049,0,.371,0xb32339)
  },
  // Karate Island
  51({detail,box,ball,drum,isle,woods,pagoda}){
    isle();woods(12,.726);pagoda(0,-.287,.17,.892,2)
    // A boxing practice ring represents the island's martial tradition.
    box(0,.226,.312,.595,.115,.475,wood)
    box(0,.289,.312,.589,.025,.469,chalk)
    for(const i of [-1,1]){
      for(const j of [-1,1])drum(i*.281,.275,.312+j*.219,.018,.219,i<0?tile:blue)
      for(const h of [.349,.408,.466]){
        box(0,h,.312+i*.219,.569,.011,.011,h===.408?snow:tile)
        box(i*.281,h,.312,.011,.011,.441,h===.408?snow:tile)
      }
      if(detail){
        ball(.093*i,.369,.291,.069,.068,.084,0x8a1b39)
        ball(.042*i,.363,.338,.039,.037,.046,0x8a1b39)
        box(.093*i,.338,.211,.098,.064,.045,chalk)
      }
    }
  },
  // Briss Kingdom
  52({parts,detail,box,ball,drum,bend,isle,castle,dock,beam}){
    isle(0,0,.867,.17,0xcbc37d)
    castle(0,-.306,.17,.815,0x2d8879)
    dock(-.355,.771,.138,.77)
    // St. Briss interpreted as an explorer before the wreck.
    const vesselStart=parts.length
    ball(.336,.084,.713,.232,.193,.512,0x703d34)
    for(let j=0;j<3;j++){
      box(.336,.164+j*.087,.623,.393,.092,.524-j*.092,wood)
      box(.336,.202+j*.087,.623,.415,.018,.552-j*.092,0xd4a15b)
      if(detail)for(let k=-2;k<=2;k++)for(const i of [-1,1])box(.336+i*.197,.164+j*.087,.62+k*(.097-.017*j),.014,.042,.044,ink)
    }
    for(const z of [.479,.853]){
      drum(.336,.166,z,.015,.817,wood)
      for(let j=0;j<2;j++){
        const w=.498-.092*j,y=.536+.237*j
        ball(.336,y,z,w*.53,.151,.059,chalk)
        box(.336,y+.114,z,w,.016,.024,wood)
        if(detail)for(const i of [-1,1])beam([.336+i*w/2,y+.114,z],[.336+i*.17,.227,z-.116],.005,ink)
      }
    }
    bend([[.336,.106,1.023],[.336,.284,1.125],[.336,.414,1.228]],.066,0x8d6743)
    ball(.336,.419,1.238,.091,.086,.092,0xbd8848)
    ball(.336,.411,1.301,.081,.055,.046,ink)
    for(const i of [-1,1]){
      ball(.336+i*.049,.465,1.308,.028,.016,.018,gold,-i*.312)
      if(detail)for(let k=-2;k<=2;k++)
        drum(.336+k*.023,.396+i*.027,1.338,i<0?.009:.001,.026,chalk,i<0?.001:.009,4)
    }
    if(detail)for(let j=0;j<6;j++)for(let k=-2;k<=2;k++){
      ball(.336+k*.023,.187+j*.034,1.121+j*.027-.005*k*k,.017,.024,.012,j%2?0xe2b878:0xbe8f57)
    }
    for(const part of parts.slice(vesselStart))part.translate(.231,0,.088)
  },
}
