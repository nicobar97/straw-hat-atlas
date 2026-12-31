import {pi,chalk,tile,ink,sea,gold,wood,leaf,stone,blue,pink,snow} from './palette.js'

export const otherSeas={
  // Ohara
  35({detail,box,ball,drum,circle,isle,tree,house,canopy,gallery,arch,dock}){
    isle(0,0,1,.17,0x75ad42,0xba936a)
    canopy(.17,.883,0x70ae36)
    circle(13,.661,(x,z,a,j)=>{
      ball(x,1.022+.077*Math.cos(j*2.52),z,.341,.219,.293,j%2?0x539f39:0x75ab39)
      drum(x*1.35,.033,z*1.25,.126,.132,0xbc956b,.11,7)
      ball(x*1.35,.168,z*1.25,.105,.032,.098,0x6da43d)
    })
    drum(0,.17,0,.28,.59,wood,.215)
    circle(9,.265,(x,z,a)=>{
      box(x,.291,z,.065,.247,.131,wood,a)
      if(detail)box(x*1.28,.222,z*1.28,.061,.099,.156,0x714832,a)
    })
    circle(12,.25,(x,z,a)=>{
      box(x,.492,z,.093,.149,.037,ink,a)
      box(x*1.045,.492,z*1.045,.068,.123,.039,gold,a)
      if(detail)box(x*1.11,.492,z*1.11,.009,.125,.012,wood,a)
    })
    for(let j=-1;j<=1;j++)house(j*.39,-.691+.122*j*j,.86,.17,wood)
    // Intact Ohara. Smaller islands rise just offshore of the library tree.
    for(const i of [-1,1]){
      isle(i*.899,-.437,.164,.149,0x68a552)
      tree(i*.899,-.437,.617,.145)
      for(let j=0;j<4;j++)house(i*(.24+j*.084),.373+.12*(j%2),.497,.174,0xb25736)
    }
    gallery(0,.353,0,.313,.068,0x684831)
    arch(0,.17,.277,.135,.18,.019,chalk)
    for(let j=0;j<8;j++)box(0,.178,.378+j*.068,.089,.014,.071,0xecc78d)
    // Ohara's library overlooks a low, curving street and a waterfront.
    for(let j=-4;j<=4;j++){
      const x=j*.124,z=.656-.009*j*j
      if(j)house(x,z,.582,.17,j%3?tile:0xb69256)
      box(x,.176,z-.075,.136,.013,.047,0xecc78d)
    }
    dock(.018,.888,.14,.739)
    for(const side of [-1,1])tree(side*.691,.357,.741,.177,leaf)
    // Leave a clear path from the pier to the Tree of Knowledge.
    box(0,.263,.332,.157,.181,.028,ink)
    for(const side of [-1,1]){
      box(.033*side,.252,.35,.059,.151,.012,wood)
      drum(.09*side,.17,.351,.019,.183,chalk)
      if(detail)ball(.018*side,.25,.36,.009,.009,.009,gold)
    }
    box(0,.357,.342,.237,.026,.097,chalk)
    ball(.47,.172,.143,.209,.017,.155,sea)
    ball(.568,.173,.238,.126,.013,.106,sea)
    if(detail)for(let j=0;j<5;j++)ball(.362+j*.051,.182,.014-.013*Math.sin(j),.031,.02,.025,stone)
  },
  // Germa Kingdom
  36({detail,box,ball,drum,rim,tower,castle,flag,arch,beam}){
    for(const i of [-1,1]){
      ball(i*.507,.149,0,.382,.39,.39,0xd0985d)
      for(const side of [-1,1]){
        rim(i*.507,.151,.323*side,.181,.028,0x874631,true)
        if(detail)rim(i*.507,.151,.374*side,.087,.021,0xf5c679,true)
      }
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
    // Smaller castle ships lock into the rear of the floating kingdom.
    for(const side of [-1,1]){
      const x=side*.382
      ball(x,.155,-.813,.302,.287,.292,0xb5804c)
      ball(x,.146,-1.152,.133,.137,.161,0x94a972)
      for(const d of [-1,1]){
        drum(x+d*.054,.201,-1.235,.013,.157,leaf)
        ball(x+d*.054,.361,-1.235,.033,.026,.031,ink)
      }
      box(x,.424,-.804,.54,.093,.554,ink)
      box(x,.481,-.804,.534,.029,.546,chalk)
      castle(x,-.811,.491,.492,side<0?0x365648:0x743838,snow)
    }
    // Three narrow connections across otherwise open water.
    for(const side of [-1,1]){
      const x=side*.51
      for(let j=0;j<5;j++)box(x,.49+.012*j,-.574+j*.041,.152,.025,.044,wood)
      for(const d of [-1,1]){
        const u=x+d*.073
        beam([u,.551,-.58],[u,.61,-.397],.008,gold)
        for(let j=0;j<3;j++)drum(u,.49+j*.024,-.574+j*.082,.009,.069,ink)
      }
    }
    box(0,.466,.498,.456,.088,.364,ink)
    box(0,.519,.498,.454,.022,.361,chalk)
    drum(0,.53,.527,.116,.008,0x829abb,.116,8)
    rim(0,.54,.527,.099,.009,gold)
    for(const d of [-1,1]){
      box(.205*d,.559,.526,.026,.065,.285,stone)
      if(detail)for(let j=0;j<5;j++)box(.205*d,.603,.41+j*.059,.031,.035,.031,snow)
    }
  },
  // Flevance
  37({detail,box,ball,drum,isle,tree,tower,gable,house,arch}){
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
      for(let j=0;i<0&&j<3;j++){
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
    for(let i=0;i<8;i++){
      const a=i*pi/4
      ball(.089*Math.cos(a),.377,.24+.089*Math.sin(a),.027,.023,.027,snow)
    }
    ball(0,.382,.24,.097,.023,.091,blue)
    tree(-.278,.577,.669)
    // The white city continues behind the spires and around the fountain.
    for(let j=-3;j<=3;j++){
      const x=j*.141,z=-.694+.015*j*j
      house(x,z,.804,.168,0xa3acd2,snow)
    }
    for(const side of [-1,1]){
      box(side*.242,.18,.087,.08,.019,.673,0xc0cce1)
      for(let j=0;j<3;j++){
        const z=-.182+j*.141
        tower(side*.331,z,.174,.198+.064*(j%2),.052,0x96a8c9,snow)
      }
    }
    // The hospital faces a small fenced forecourt.
    box(.328,.326,.494,.348,.312,.149,snow)
    gable(.328,.482,.494,.366,.113,.17,chalk,0x829cc4)
    for(let i=-2;i<=2;i++){
      const x=.328+i*.063
      for(const y of [.229,.365]){
        box(x,y+.031,.57,.036,.062,.009,i||y>.3?blue:ink)
        ball(x,y+.062,.57,.018,.021,.006,i||y>.3?blue:ink)
        if(detail)box(x,y+.027,.576,.005,.066,.005,chalk)
      }
    }
    for(const side of [-1,1]){
      const x=.328+.048*side
      box(.328+.103*side,.242,.663,.03,.146,.039,stone)
      box(.328+.144*side,.204,.663,.075,.07,.029,snow)
      arch(x,.17,.663,.087,.141,.009,ink)
      box(x,.259,.663,.085,.009,.012,ink)
      if(detail)for(let k=-1;k<=1;k++)box(x+k*.019,.221,.663,.005,.102,.008,ink)
    }
  },
  // Lvneel
  38({box,ball,isle,tree,house,castle,dock,ship,flag,tower,arch}){
    isle()
    ball(-.167,.151,-.212,.571,.27,.546,0x9aca61)
    for(let j=0;j<7;j++){
      box(-.16,.183+j*.029,.331-j*.061,.122,.033,.074,0xffddb4)
    }
    castle(-.16,-.219,.367,.947,0xcd3873,0xffb3bc)
    flag(-.161,1.331,-.219,.272,tile)
    for(let j=-4;j<=4;j++)house(j*.129,.387+.082*(j%2),.591,.172,j%2?pink:tile)
    for(const i of [-1,1])for(let j=0;j<5;j++)tree(i*.591,-.514+j*.154,.657,.166,0x5d9141,true)
    for(const i of [-1,1]){
      ball(i*.423,.154,-.343,.333,.198,.321,0x80b851)
      for(let j=0;j<4;j++)house(i*(.267+j*.089),.584-j*.034,.481,.173,j%2?0xbb7451:pink)
    }
    dock(.166,.864);ship(-.541,.816,.64)
    // The port sits under a line of pink-roofed walls.
    for(const side of [-1,1]){
      const x=side*.35-.109
      tower(x,.12,.171,.306,.064,0xbc4167,0xf5caaa)
      box(x-side*.081,.269,.12,.174,.196,.059,0xe8be8b)
      for(let j=0;j<4;j++)box(x-side*(.03+j*.04),.389,.12,.028,.051,.063,chalk)
    }
    arch(-.108,.17,.121,.386,.267,.048,chalk)
    box(.15,.16,.734,.519,.071,.113,wood)
  },
  // Spider Miles
  39({detail,rand,box,drum,rim,circle,isle,house,dock,arch,beam,gable}){
    isle(0,0,1,.17,0x8c785a);circle(9,.492,(x,z,a,i)=>{
      if(!i){rand();return}
      box(x,.363,z,.24,.371,.244,i%2?wood:0x797979,a)
      for(const y of [.629,.731])rim(x,y,z,.056,.011,0xb85b37)
      drum(x,.541,z,.055,.239+rand()*.566,ink)
    });rim(0,.341,0,.321,.054,0x873822,true);dock(0,.841);
    for(const i of [-1,1]){
      const x=.317*i
      arch(x,.028,.756,.399,.291,.071,0x855446)
      for(const k of [-1,1])box(x+k*.116,.764,-.186,.026,1.171,.028,0x784138)
      box(x,1.343,-.193,.333,.123,.16,0x888684)
      if(detail)for(let k=0;k<4;k++){
        box(x,1.163-k*.147,-.171,.278,.016,.018,wood,0,k%2?.547:-.547)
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
    // Gantries, rail tracks and a loading crane connect the scrap heaps.
    for(const side of [-1,1]){
      const x=side*.566
      box(x,.348,.528,.09,.364,.099,0x774632)
      beam([x,.516,.526],[x+side*.196,.816,.924],.026,0xcc8742)
      beam([x,.36,.526],[x+side*.152,.748,.841],.019,ink)
      beam([x+side*.196,.816,.924],[x+side*.196,.392,.924],.007,ink)
      box(x+side*.196,.364,.924,.126,.069,.086,0x9b5631)
      box(side*.071,.366,.741,.017,.024,.319,ink)
    }
    box(0,.356,-.061,.269,.499,.311,0x60534d)
    // The upper room looks down into the scrap yard.
    box(0,.762,-.06,.312,.335,.317,0xa15946)
    gable(0,.929,-.061,.347,.134,.345,wood,ink)
    box(0,.786,.103,.188,.192,.017,ink)
    box(0,.686,.124,.232,.023,.067,stone)
    for(const side of [-1,1]){
      box(side*.122,.787,.124,.056,.197,.018,0x557174,-side*.61)
      if(detail)for(let j=0;j<4;j++)box(side*.122,.726+j*.04,.136,.049,.008,.013,wood,-side*.61)
    }
    for(let j=0;j<12;j++){
      const x=.072*(j%4-1.5),z=.178+.054*Math.floor(j/4)
      box(x,.211+.038*(j%3),z,.119,.084,.085,j%2?stone:wood,j*.73,.43*Math.sin(j))
      if(detail&&j%3===2)rim(x,.347,z,.046,.013,ink,true)
    }
  },
  // Minion Island
  40({detail,box,ball,drum,circle,isle,tree,house,gable,bend}){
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
    for(const side of [-1,1]){
      const x=-.115+.122*side
      drum(x,.798,-.129,.052,.186,tile,.002,6)
      if(detail)drum(x,.797,-.09,.033,.126,gold,.002,6)
    }
    gable(-.115,.779,-.129,.376,.115,.226,wood,snow)
    for(let i=-1;i<=1;i++)box(-.116+i*.102,.699,-.016,.053,.092,.014,0xff9832)
    for(const i of [-1,1]){
      for(let j=0;j<4;j++)tree(i*.599,-.352+j*.231,.763,.169,0x294a57,true)
      house(i*.287,.496,.756,.172,snow,stone)
    }
    if(detail)for(let j=-2;j<=2;j++)drum(-.121+j*.041,.838,-.147,.048,.168+.073*Math.cos(j*2.7),j%2?gold:tile,0,6)
    // A broken trail climbs the snow banks toward the hideout.
    for(let j=0;j<11;j++){
      const x=.112+.131*Math.sin(j*.47),z=.626-j*.052,y=.186+.042*j
      box(x,(y+.157)/2,z,.131,y-.144,.079,0xcfdfef)
      box(x,y+.008,z,.138,.016,.083,snow)
    }
    for(const side of [-1,1])for(let j=0;j<3;j++){
      const x=side*(.42+.117*j),z=.422-.133*j
      drum(x,.152,z,.111,.166,0x8cabc3,.083,6)
      ball(x,.326,z,.127,.067,.135,snow)
      tree(x,z,.547,.36,0x255156,true)
    }
    for(const side of [-1,1]){
      for(let j=0;j<2;j++){
        const x=side*(.183+j*.231),z=.694-j*.116
        box(x,.238,z,.146,.136,.121,0x746162)
        gable(x,.306,z,.17,.084,.151,wood,snow)
        box(x,.223,z+.062,.051,.104,.012,ink)
        if(detail)box(x,.223,z+.073,.071,.016,.009,wood,0,.39)
      }
      for(let j=0;j<4;j++){
        const x=side*(.243+j*.062)
        box(x,.216,.79-j*.033,.016,.096,.018,wood,0,.15*j)
        if(j!==1)box(x,.235,.79-j*.033,.082,.014,.017,wood,side*.48)
      }
    }
    bend([[.112,.181,.627],[.023,.18,.741],[-.046,.173,.927]],.032,0x97adc7)
  },
  // Swallow Island
  41({detail,ball,drum,isle,tree,house,beam}){
    isle(0,0,.915,.159,0x347457,0x585965)
    drum(0,.155,0,.291,.584,0x645f61,.521,12)
    for(let j=-5;j<=5;j++){
      const y=.677+.017*j*j+.018*j
      beam([j*.064,.259,0],[j*.181,y,0],.139,0x655f60)
      if(j%2)beam([j*.078,.322,.053],[j*.181,y-.018,.091],.074,0x817779)
      const depth=.372-.041*Math.abs(j)
      ball(j*.181,y,0,.184,.097+.031*Math.sin(j*2.31),depth,0x367450)
      for(const side of [-1,1])ball(j*.173,y-.02,side*depth*.7,.127,.097,.118,j%2?0x1e533f:0x2a623f)
      if(detail)for(let k=-1;k<=1;k++)tree(j*.181,y*.024+k*.146,.417,y+.072,0x235943)
    }
    house(-.308,.415,.68);house(.215,.47,.621)
    // Forked tail headlands extend the swallow silhouette behind the wings.
    for(const side of [-1,1]){
      for(let j=0;j<4;j++){
        const x=side*(.099+.083*j),z=-.391-.164*j
        drum(x,.006,z,.216,.456-j*.056,0x535f64,.162,7)
        ball(x,.466-.056*j,z,.184,.073,.181,0x295940)
        tree(x,z,.532,.51-.056*j,0x25513d)
      }
    }
  },
  // Rubeck Island
  42({detail,box,isle,woods,dock,beam,ball}){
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
    // The regional chart is the scenery for the missed exchange.
    box(0,.441,-.17,.54,.269,.026,0xf1d291)
    for(const [x,z,r] of [[-.194,.039,.037],[.012,-.041,.051],[.168,.049,.043]]){
      ball(x,.44+z,-.149,r,r*.767,.013,0x72965c)
    }
    for(const side of [-1,1]){
      box(side*.283,.243,0,.088,.101,.509,wood)
      box(side*.283,.313,0,.094,.047,.514,0xc69959)
    }
  },
  // Ilusia Kingdom
  43({detail,box,ball,drum,rim,isle,town,castle,dock,ship,beam,flag}){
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
    for(const side of [-1,1]){
      beam([.427+side*.151,.263,1.032],[.427,.369,1.178],.014,gold)
      if(detail)box(.427+side*.166,.241,.797,.017,.024,.53,gold)
    }
    ball(.427,.273,1.152,.073,.118,.073,gold)
    for(const side of [-1,1])for(let j=0;j<4;j++){
      box(.427+side*(.099+j*.025),.487,.834,.004,.244,.004,0x516684)
    }
    if(detail)for(const i of [-1,1]){
      beam([.427,.957,.801],[.427+i*.163,.243,.97],.005,ink)
      for(let j=0;j<4;j++)ball(.427+i*.168,.163,.631+.089*j,.014,.014,.014,gold)
    }
    // Tiered blue sterncastle, rigging and a stern flag on the delegation ship.
    box(.427,.297,.573,.308,.112,.166,0x204575)
    box(.427,.361,.573,.331,.023,.184,gold)
    flag(.427,.367,.536,.214,blue)
    for(const side of [-1,1]){
      beam([.427,1.008,.801],[.427+side*.157,.359,.52],.007,wood)
      box(.427+side*.151,.419,.578,.021,.106,.167,snow)
    }
  },
  // Kano Country
  44({detail,box,drum,isle,tree,pagoda,house,dock}){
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
    drum(.186,1.519,-.177,.031,.265,gold,.003,8)
    for(let j=0;j<4;j++)drum(.186,1.619+j*.036,-.177,.046-j*.007,.017,gold)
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
    // The lower town follows the rock spires beneath the suspended bridge.
    for(let j=0;j<5;j++){
      const x=-.412+j*.158,z=.236+.126*Math.sin(j*.756)
      pagoda(x,z,.17,.231+.042*(j%2),j%2?3:2,0xffcb8b,0x394765)
    }
    for(let j=0;j<4;j++)house(-.209+.133*j,.617,.683,.172,0x36435a,0xe7a567)
    dock(.025,.82,.133,.543)
  },
  // Toroa
  45({detail,box,drum,bend,isle,town,ball}){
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
    // Embellish the musical emblem only.
    for(const side of [-1,1]){
      drum(side*.354,.235,.172,.037,.204,0x713a46)
      drum(side*.354,.427,.172,.046,.071,gold,.004)
    }
    box(0,.297,.167,.682,.122,.167,0x562b40)
    for(let j=0;j<15;j++){
      const x=(j-7)*.043
      box(x,.365,.171,.041,.016,.138,chalk)
      if(detail&&![2,6].includes(j%7))box(x+.021,.379,.144,.016,.017,.089,ink)
    }
    for(const i of [-1,1])bend([[i*.317,.305,.134],[i*.424,.674,.097],[i*.155,.833,.052],[0,1.132,.012]],.025,0x6a3444)
    // A semicircle of concert seating around the organ is an illustrative motif.
    for(let j=0;j<3;j++){
      const r=.289+.071*j
      for(let k=-4;k<=4;k++){
        const a=k*.234
        box(r*Math.sin(a),.253+.034*j,r*Math.cos(a)+.082,.071+j*.018,.053+.068*j,.064,j%2?0xa46250:0x823954,a)
      }
    }
    for(const side of [-1,1]){
      drum(side*.422,.171,-.079,.077,.508,0x773348,.064,9)
      ball(side*.422,.698,-.079,.079,.084,.079,gold)
    }
  },
  // God Valley
  46({detail,drum,isle,tree,house,box,ball,dock,gable}){
    isle(0,0,1,.17,0xb5a076,0xa25932)
    for(const i of [-1,1]){
      // Inward faces stay nearly vertical while the outer slopes fall away.
      const color=i<0?0xd2833e:0x965138
      for(let j=0;j<5;j++){
        const x=i*(.186+.107*j),h=1.521/(1+.31*j*j)
        drum(x,.17,-.109,.144,h,color,j===0?.108:.036,7)
        for(const side of [-1,1])drum(x,.166,-.109+.104*side,.047,h*.91,side>0?0xcd7a40:0x9c5030,.023,6)
        if(!j)drum(i*.119,.17,-.108,.066,1.49,color,.052,6)
        if(detail)for(const k of [-1,1])
          drum(x,.17,-.101+k*.118,.084,h*(.546+.059*j),k<0?stone:0xc46c31,.018,6)
      }
      for(let j=0;j<5;j++)house(i*(.091+.121*j),.371+.087*Math.sin(j),.613,.172,j%2?ink:tile)
      tree(i*.547,.154,.71)
    }
    // A denser port descends toward the seaward end of the cleft.
    for(const side of [-1,1]){
      for(let j=0;j<4;j++){
        const x=side*(.101+j*.127),z=.617-j*.017
        box(x,.247,z,.108,.156,.121,0xd99054)
        gable(x,.325,z,.122,.103,.124,chalk,j%2?ink:tile)
        if(detail)box(x,.228,z+.064,.056,.091,.012,wood)
      }
      dock(side*.219,.823,.151,.519)
      ball(side*.441,.187,-.343,.259,.162,.287,0xa05d39)
    }
    // Flank the valley road with tapering spurs, leaving the central cleft open.
    for(const side of [-1,1]){
      for(let j=0;j<6;j++){
        const x=side*(.248+.091*j),z=.031+.058*Math.sin(j*1.65+side)
        const h=.433-.054*j+.063*Math.cos(j*2.7+side)
        drum(x,.164,z,.154,h,side>0?0x995137:0xc2723c,.046,7)
        if(detail)ball(x,.172,z-.403,.172,.137+.068*Math.sin(j),.25,0xad623d)
      }
      for(let j=0;j<2;j++)house(side*(.091+.104*j),.176+.076*j,.498,.172,j?ink:tile)
    }
    box(0,.176,.349,.067,.013,.591,0xddb875)
  },
  // Baterilla
  47({ball,drum,isle,tree,house,dock,ship,windows,gallery,detail,box,bend}){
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
    for(let j=0;j<6;j++)drum(-.361+.054*Math.sin(j*pi/3),.712,.468+.054*Math.cos(j*pi/3),.006,.102,ink,.006,5)
    drum(-.361,.809,.468,.085,.081,tile,.009)
    windows(-.361,.53,.468,.081,5,.021,.043)
    for(const i of [-1,1])tree(i*.592,-.09,.886,.17)
    dock(.086,.851);ship(.564,.786,.699,true)
    // Beach cabanas and palms line the low side of the bay.
    for(let j=0;j<4;j++){
      const x=.037+j*.144,z=.517-.038*j
      drum(x,.17,z,.067,.111,chalk,.067,8)
      drum(x,.278,z,.096,.086,0xd9a551,.007,8)
      if(detail)box(x,.217,z+.068,.048,.083,.01,wood)
    }
    for(const side of [-1,1]){
      const x=side*.578,z=.311
      bend([[x,.164,z],[x+.033*side,.311,z],[x+.091*side,.481,z]],.023,wood)
      for(let j=0;j<6;j++){
        const a=j*pi/3
        ball(x+.091*side+.071*Math.sin(a),.473,z+.071*Math.cos(a),.038,.023,.113,leaf,0,a)
      }
    }
  },
  // Torino Kingdom
  48({detail,ball,drum,rim,bend,circle,isle,house,beam,box}){
    isle(0,0,.797,.16,0x66823e)
    circle(6,.504,(x,z,a,j)=>{if(j)house(x,z,.668,.16,wood,chalk,a)})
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
    circle(detail?16:8,.202,(x,z,a,j)=>{
      beam([.051+x*.76,1.834,z*.76],[.051+x+.048*Math.cos(a),1.925+.021*(j%3),z-.048*Math.sin(a)],.014,0x835837)
    })
    for(let i=0;i<3;i++)rim(.051,1.85+i*.023,0,.194+.018*i,.021,wood)
    for(const i of [-1,1])ball(.051+i*.071,1.925,0,.067,.109,.066,chalk)
    // Woven nests hang off the lateral branches, clear of the trunk.
    for(const side of [-1,1]){
      const y=side>0?1.137:.583,x=.514*side
      beam([0,y-.103,0],[x,y,.073],.031,wood)
      for(let j=0;j<3;j++)rim(x,y+.017*j,.073,.094+j*.018,.021,wood)
      ball(x,y+.071,.073,.051,.072,.054,chalk)
    }
    for(let j=-2;j<=2;j++){
      if(Math.abs(j)<2)continue
      const x=.141*j,z=.525-.017*j*j
      drum(x,.163,z,.062,.1,0xc68a54)
      drum(x,.263,z,.081,.099,wood,.009,7)
    }
    // An open section through the library, nestled among the huts.
    box(0,.197,.54,.339,.067,.182,stone)
    box(0,.329,.474,.317,.206,.037,wood)
    for(const side of [-1,1])box(.148*side,.327,.55,.027,.212,.147,wood)
    box(0,.444,.535,.362,.035,.206,0xa47649)
    for(let j=0;j<3;j++){
      box(0,.235+.063*j,.51,.28,.011,.054,0xe3b572)
      if(detail)for(let k=-5;k<=5;k++){
        box(k*.024,.264+.063*j,.514,.021,.051-.009*Math.sin(k*j),.028,[ink,tile,leaf,chalk][(k+j+5)%4])
      }
    }
    if(detail){
      for(const x of [.046,.094])beam([x,.227,.612],[x,.426,.541],.005,chalk)
      for(let j=1;j<=4;j++)box(.07,.227+j*.04,.612-j*.014,.057,.007,.008,chalk)
    }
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
    for(const side of [-1,1]){
      box(.207+side*.081,.264,.413,.058,.191,.117,chalk)
      box(.207+side*.081,.368,.413,.079,.026,.139,blue)
      if(detail)box(.207+side*.081,.276,.476,.021,.063,.01,ink)
    }
    box(.207,.72,.413,.017,.156,.016,wood)
    box(.207,.749,.413,.079,.014,.017,wood)
    for(let i=-4;i<=4;i++)tree(i*.102,.613-.031*Math.abs(i),.632,.17,0x316643,true)
    if(detail)for(let j=0;j<11;j++)box(.19+j*.008,.176,.02+j*.023,.081,.014,.03,0xc0ad85)
    // Rows of cottages distinguish the southern settlement from Castle Town.
    for(let j=0;j<5;j++){
      const x=-.416+j*.154,z=.117+.043*Math.sin(2*j)
      house(x,z,.637,.17,j%2?0xae6543:0x795b42,0xf1c899)
    }
    box(.021,.178,.068,.071,.012,.937,0xb98958)
    for(const side of [-1,1])tower(side*.083,.018,.17,.165,.041,0x865330,chalk)
  },
  // Centaurea
  50({detail,rand,box,drum,circle,isle,town,tower,flag,beam}){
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
      for(const y of [.228,.505,.571])drum(.274*i,y,.644,.089,.023,ink,.089,8)
      flag(.274*i,.576,.644,.318,0xb32339)
      if(detail)for(let j=0;j<5;j++)box(i*(.117+.083*Math.sin(j)),.191,.517+j*.053,.065,.037,.06,stone,j)
    }
    flag(0,1.049,0,.371,0xb32339)
    // Show the break in the victory vignette with collapsed rampart sections.
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        box(side*(.197-j*.039),.218,.732+j*.021,.111,.096,.124,stone,side*.4,j*.35)
      }
      beam([side*.432,.167,.395],[side*.319,.782,.429],.012,wood)
      for(const d of [-1,1])box(side*.382,.732+.046*d,.428,.14,.024,.014,0xa71c32,0,-d*side*.349)
    }
  },
  // Karate Island
  51({detail,box,ball,drum,isle,woods,pagoda}){
    isle();woods(12,.726);pagoda(0,-.287,.17,.892,2)
    // A boxing practice ring represents the island's martial tradition.
    box(0,.226,.312,.595,.115,.475,wood)
    box(0,.289,.312,.589,.025,.469,chalk)
    for(const i of [-1,1]){
      for(const j of [-1,1])drum(i*.281,.275,.312+j*.219,.018,.219,i<0?tile:blue)
      for(const j of [-1,1])box(i*.268,.411,.312+j*.206,.049,.156,.051,i<0?tile:blue)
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
    // Two heavy bags on timber racks complete the training yard motif.
    for(const side of [-1,1]){
      const x=.454*side
      for(const z of [.029,.418])box(x,.385,z,.035,.444,.034,wood)
      box(x,.606,.219,.048,.049,.476,wood)
      drum(x,.496,.219,.009,.114,ink)
      drum(x,.251,.219,.062,.265,side<0?0xa72832:blue)
      for(const y of [.264,.482])drum(x,y,.219,.065,.023,ink)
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
    for(let j=0;j<5;j++)drum(.336,.229+j*.039,1.034+j*.035,.039,.127-j*.012,gold,.002,6)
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
    // Raised stern and a third bank of sails on the explorer's aft mast.
    box(.336,.301,.364,.348,.177,.202,0x834932)
    box(.336,.397,.364,.376,.029,.228,0xe4b978)
    for(let j=-2;j<=2;j++)box(.336+j*.062,.317,.259,.041,.067,.012,gold)
    drum(.336,.961,.479,.009,.218,wood)
    box(.336,1.154,.479,.324,.012,.017,wood)
    ball(.336,1.071,.479,.154,.083,.031,chalk)
    for(const part of parts.slice(vesselStart))part.translate(.231,0,.088)
  },
}
