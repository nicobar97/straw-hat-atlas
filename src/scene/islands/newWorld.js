import {CylinderGeometry,ExtrudeGeometry,Path,Shape} from 'three'
import {underworld,sunWorld,heavenWorld} from './elbaf.js'
import {falls} from '../tide.js'
import {basinWalls,wanoProvinces,flowerCapital} from './wano.js'
import {pi,chalk,tile,ink,sea,gold,wood,grass,leaf,stone,blue,pink,snow} from './palette.js'

// Share the skull, horns and sword between the Wano model and its descent.
export function onigashima({detail,add,box,ball,drum,bend,beam}){
  const skull=0x594455
  drum(.31,.543,.532,.187,.128,0x40394a,.159,12)
  ball(.31,.768,.532,.176,.159,.133,skull)
  box(.31,.685,.635,.172,.076,.073,skull)
  for(const side of [-1,1]){
    ball(.31+side*.073,.779,.643,.052,.04,.021,ink,side*.26)
    ball(.31+side*.073,.777,.661,.031,.013,.008,0xff7431,side*.26)
    bend([[.31+side*.121,.803,.543],[.31+side*.211,.84,.536],
      [.31+side*.267,.912,.52],[.31+side*.269,.987,.507]],.039,0xe9c896)
    add(new CylinderGeometry(.003,.042,.105,9),chalk,.31+side*.249,1.021,.498,-.15,0,side*.4)
    if(detail)for(let i=0;i<3;i++)box(.31+side*(.014+i*.026),.68,.677,.018,.033,.011,chalk)
  }
  ball(.31,.739,.661,.02,.025,.014,ink)
  // The giant katana emerges from the rocks beside the skull.
  beam([.438,.59,.594],[.498,.921,.612],.017,0x928ba9)
  beam([.495,.904,.612],[.521,1.035,.618],.023,0xb43732)
  drum(.496,.909,.611,.053,.019,gold,.053,9)
  if(detail)for(let i=0;i<5;i++)drum(.499+i*.005,.934+i*.023,.615,.024,.007,chalk,.024,8)
}

export const newWorld={
  // Fish-Man Island
  27({detail,rand,pick,ball,drum,bend,bubble,circle,isle,castle,windows,rim,box,house,beam}){
    isle(0,0,.901,.11,0xf0b989,0x5da2ab)
    circle(15,.631,(x,z,a,i)=>{
      if(z>.16||z<-.54)return
      const h=.2+rand()*.5,c=pick([pink,tile,0xb875ec,0xffae51])
      bend([[x,.113,z],[x+.053,h*.703,z],[x,h,z]],.032,c)
      ball(x,h,z,.089,.147,.079,c)
    })
    // Lift Ryugu above the coral districts and wrap its approach around
    // the back of the central formation inside the protective bubble.
    drum(0,.11,-.071,.212,.403,0x579ba9,.158)
    circle(8,.215,(x,z,a,j)=>{
      bend([[x*.77,.277,z*.77-.071],[x*1.21,.354,z*1.21-.071],[x*1.28,.504,z*1.28-.071]],.018,j%2?pink:gold)
    })
    drum(0,.49,-.071,.278,.047,0xb6dfcf,.327)
    castle(0,-.071,.537,.72,0x11afae,0xffc7ce)
    // At low tide the Sunny's outer rail reaches 1.195 from the center.
    // Leave room for the whole vessel inside the southern edge.
    bubble(0,.419,0,1.22).name='Ryugu bubble'
    bend(Array.from({length:16},(_,j)=>{
      const a=.83+j*.238
      return [.331*Math.sin(a),.163+j*.024,.331*Math.cos(a)-.071]
    }),.031,0xf5c4ba)
    // Stacked scalloped coral terraces beneath the protective bubble.
    circle(7,.416,(x,z,a,j)=>{
      if(z>.17)return
      const h=.246+.134*Math.sin(j*2.7)-z*.16
      drum(x,.105,z,.069,h,0x63b5b6,.126)
      for(let k=0;k<2;k++){
        ball(x,h+.061+k*.063,z,.137,.037,.123,k?pink:0x90d8bd)
        if(detail)windows(x,h+.027+k*.063,z,.108,8,.021,.033,blue)
      }
      if(detail)bubble(x,h+.209,z,.041)
    })
    // Coral Hill's shell houses occupy the gaps between the tall fans.
    circle(15,.611,(x,z,a,j)=>{
      if(z>.16||z<-.54)return
      const y=.112,h=.073+.033*(j%3)
      drum(x,y,z,.076,h,j%2?0xf9dfad:0xa7eac8,.069,8)
      for(const side of [-1,1])ball(x+side*.029,y+h,z,.069,.083,.061,j%3?pink:0x8e73d6,-side*.41)
      if(detail)windows(x,y+.046,z,.072,6,.019,.042)
    },pi/15)
    // Mermaid Cove opens west of Gyoncorde Plaza. Keep the southern berth free.
    ball(-.445,.114,.394,.249,.018,.193,0x29b5ce)
    for(let k=0;k<8;k++){
      const a=k*.53
      ball(-.445-.225*Math.sin(a),.128,.394+.177*Math.cos(a),.059,.063,.049,k%2?pink:0xf9dfad)
    }
    drum(.045,.111,.531,.237,.024,chalk)
    rim(.045,.136,.531,.184,.011,0xd78b55)
    drum(.045,.132,.531,.071,.036,0xcb7857)
    // Scallop canopy and a striped terrace on Coral Hill.
    drum(.463,.113,.391,.174,.098,0x74c5ab,.153)
    drum(.463,.21,.391,.119,.14,chalk)
    for(let i=-2;i<=2;i++){
      ball(.463+i*.043,.365,.391,.063,.104,.128,i%2?pink:0xe76184,-i*.34)
      box(.463+i*.043,.312,.51,.043,.018,.079,i%2?tile:snow,0,0,.24)
    }
    windows(.463,.26,.391,.118,10,.037,.075)
    for(let i=-2;i<=2;i++)house(.113*i,-.609+.014*i*i,.68,.113,ink,0x907c88,pi)
    // A broken mast and exposed hull ribs beyond the eastern bubble wall.
    ball(1.295,.017,-.231,.225,.087,.293,0x467c84)
    box(1.295,.114,-.231,.157,.082,.376,wood)
    beam([1.295,.123,-.25],[1.389,.479,-.18],.019,wood)
    for(const i of [-1,1]){
      bend([[1.295,.04,-.42],[1.295+i*.136,.27,-.427],[1.295+i*.157,.451,-.362]],.029,i>0?pink:gold)
      for(let j=-2;j<=2;j++)beam([1.295,.117,-.231+j*.072],[1.295+i*.118,.221,-.231+j*.072],.013,stone)
    }
  },
  // Punk Hazard
  28({detail,box,ball,drum,rim,isle,beam,bend}){
    // In the aerial study the ice lies southwest of a diagonal fault.
    // Extend the two shores around the lake without covering its center.
    for(const i of [-1,1]){
      const frost=i<0,top=frost?snow:0x743632,base=frost?0x7797be:0x472934
      isle(i*.37,-i*.292,.518,.118,top,base,frost?0xbfe5f1:0x803a2d)
      for(const end of [-1,1]){
        isle(i*.191+end*.405,-i*.178+end*.406,.31,.111,top,base,top)
      }
      for(const end of [-1,1]){
        for(let k=0;k<4;k++){
          const along=end*(.245+.089*k),across=i*(.103+.015*Math.sin(k*4))
          const x=across*.781+along*.625,z=-across*.625+along*.781
          const h=.065+.05*Math.sin(2*k)**2
          drum(x,.063,z,.119,h,frost?0x99d2e6:0x9f4432,.079,7)
          if(detail)ball(x,.063+h,z,.079,.014,.078,frost?snow:0xcc5932)
        }
      }
      for(let j=0;j<9;j++){
        const a=j*pi/8,along=.675*Math.cos(a)
        const across=.269+.311*Math.sin(a)
        const x=i*across*.781+along*.625,z=-i*across*.625+along*.781
        const h=.19+.297*Math.sin(a)+.21*Math.sin(j*3.48)**2
        drum(x,.108,z,.154,h,frost?0x90d3ed:0x84392e,frost?.004:.062,7)
        if(frost){
          drum(x,.108+h*.51,z,.081,h*.51,snow,.002,7)
        }else{
          drum(x,.106+h,z,.061,.018,0xff9631,.053)
          if(detail)for(const d of [-1,1])
            beam([x+d*.055,.116+h,z],[x+d*.152,.116,z],.009,0xff8e26)
        }
      }
      drum(i*.39,.119,-i*.278,.222,.879,frost?0x61ceef:0x753a39,frost?.003:.104)
      if(frost)drum(-.39,.664,.278,.091,.349,snow,.003,7)
      else ball(.39,1,-.278,.11,.041,.117,0xff9827)
    }
    drum(0,-.061,0,.345,.188,0x45657a,.296,28)
    // Opposite shores break into the lake along the fault.
    for(const side of [-1,1])for(let j=-3;j<=3;j++){
      const a=j*.24+.78
      drum(side*.275*Math.sin(a),.12,-side*.275*Math.cos(a),.051,.051+.039*Math.cos(j*3),side<0?0xc0eaff:0xad4934,.022,6)
    }
    drum(0,.126,0,.285,.009,0x2698b9,.284,28)
    rim(0,.129,0,.288,.012,0x84cccc)
    for(const i of [-1,1])box(.607+i*.096,.227,.482,.023,.228,.029,ink)
    box(.607,.315,.482,.242,.062,.025,tile)
    if(detail)for(let j=-3;j<=3;j++)box(.607+j*.029,.314,.498,.014,.056,.007,ink,0,-.43)
    // The low industrial laboratory sits in the lee of the frozen ridge.
    for(let j=0;j<3;j++){
      const x=-.396+j*.144,z=.565+j*.024
      drum(x,.097,z,.108,.216,0x768eac,.101,10)
      ball(x,.304,z,.113,.055,.107,snow)
      if(detail)rim(x,.243,z,.106,.017,ink)
    }
    box(-.251,.191,.674,.344,.164,.101,0x8fa9c6)
    for(const side of [-1,1]){
      const x=-.249+.124*side
      drum(x,.312,.557,.036,.191,0x607382)
      drum(x,.475,.557,.043,.033,snow)
    }
    // Sealed entry below the frozen laboratory, with a service road to the lake.
    box(-.251,.218,.731,.259,.217,.048,0x354968)
    for(const d of [-1,1]){
      const x=-.251+d*.052
      box(x,.211,.761,.096,.176,.022,0x8eabc5)
      box(x,.206,.775,.096,.024,.009,ink)
      if(detail)for(let k=-1;k<=1;k++)box(x+k*.031,.206,.781,.013,.024,.006,gold,0,-.43)
      drum(-.251+d*.119,.116,.732,.028,.228,ink)
      ball(-.251+d*.119,.35,.732,.024,.022,.023,tile)
    }
    box(-.251,.332,.736,.307,.041,.086,snow)
    box(-.25,.182,.479,.341,.139,.109,0x5c7696)
    box(-.25,.253,.479,.354,.015,.122,snow)
    box(-.133,.182,.412,.101,.136,.146,0x788eab)
    bend([[-.132,.126,.42],[-.086,.146,.345],[0,.14,.278]],.034,0x899aa4)
  },
  // Dressrosa
  29({detail,add,box,ball,drum,rim,circle,isle,house,castle,tree,dock}){
    isle(0,0,1,.17,0x82ad54,0x9b775e,0xb98c6c)
    circle(39,.89,(x,z,a,j)=>{
      // Leave a break in the ring at the harbor.
      if(j<=1||j>=37)return
      const h=.208+.088*Math.sin(5*a)**2+.03*Math.cos(17*a)
      drum(x,-.018,z*.92,.096,h,0x95705a,.073,7)
      ball(x,h-.012,z*.92,.075,.026,.072,j%2?0xa9a055:grass)
    })
    circle(23,.69,(x,z,a,j)=>{
      if(j<=1||j===22)return
      house(x,z,.736+.139*Math.sin(j*2.72),.172,j%4?tile:blue,chalk,a)
    })
    drum(.168,.17,-.166,.218,.863,stone,.284,12);drum(.168,1.033,-.166,.321,.046,grass)
    circle(11,.224,(x,z,a,j)=>{
      const height=.41+.28*Math.sin(j*4.6)**2
      drum(x+.168,.17,z-.166,.056,height,j%3?0xa88160:0x9d755b,.043,6)
      if(detail&&j%3===0)tree(x+.168,z-.166,.31,.16+height)
    })
    castle(.168,-.166,1.081,.541,tile)
    // Corrida Colosseum. A circular fighting platform stands clear of
    // the water moat. Recess each arcade behind the outer buttresses.
    const cx=-.19,cz=.249
    drum(cx,.17,cz,.287,.067,0xb7744f,.287,36)
    drum(cx,.236,cz,.264,.006,0x208fa6,.264,36)
    drum(cx,.24,cz,.165,.062,0xa9754c,.165,32)
    drum(cx,.302,cz,.165,.01,0xffd998,.165,32)
    rim(cx,.313,cz,.142,.006,chalk)
    for(const y of [.263,.353,.443,.533]){
      rim(cx,y,cz,.286,.018,0xd39864)
      rim(cx,y+.009,cz,.286,.012,chalk)
    }
    // Punch the openings through one bay of the wall, then repeat it.
    const bay=new Shape()
    bay.moveTo(-.051,0);bay.lineTo(.051,0);bay.lineTo(.051,.35);bay.lineTo(-.051,.35);bay.closePath()
    for(const y of [.01,.1,.19,.28]){
      const arch=new Path()
      arch.moveTo(-.03,y);arch.lineTo(-.03,y+.034)
      arch.absarc(0,y+.034,.03,pi,0,true)
      arch.lineTo(.03,y);arch.closePath()
      bay.holes.push(arch)
    }
    const arcades=new ExtrudeGeometry(bay,{depth:.021,bevelEnabled:false,curveSegments:detail?5:2})
    circle(18,.29,(x,z,a,j)=>{
      const b=a+pi/18
      add(arcades.clone(),j%3===0?0xe7b785:0xf9d39f,cx+.265*Math.sin(b),.18,cz+.265*Math.cos(b),0,b)
      box(cx+x,.358,cz+z,.017,.358,.027,chalk,a)
      if(j%3===0){
        drum(cx+x,.53,cz+z,.006,.116,gold,.006,5)
        box(cx+x+.041,.615,cz+z,.086,.041,.009,j%2?tile:blue)
      }
    })
    arcades.dispose()
    if(detail)for(let k=0;k<3;k++)rim(cx,.282+k*.047,cz,.216+.019*k,.018,k===1?tile:0xb26b44)
    drum(-.361,.17,-.354,.223,.348,0xb38d5e,.183,13)
    drum(-.361,.518,-.354,.187,.028,leaf,.199,20)
    drum(-.361,.541,-.354,.186,.014,0xffdb29,.18,22)
    circle(detail?16:8,.132,(x,z,a,j)=>{
      drum(x-.361,.548,z-.354,.006,.064,leaf)
      ball(x-.361,.613,z-.354,.032,.034,.019,gold,0,a)
      if(detail)ball(x-.361,.614,z-.338,.014,.015,.013,wood)
    })
    drum(-.361,.555,-.354,.044,.004,grass)
    tree(-.361,-.354,.32,.557)
    if(detail)for(const radius of [.081,.123,.16])circle(21,radius,(x,z,a,j)=>{
      drum(x-.361,.551,z-.354,.019,.014,j%3?gold:0xfff25c,.022,6)
    },radius*12)
    for(let j=0;j<4;j++)house(.392+j*.061,.292-j*.134,.643,.172,j%2?0x52a89b:tile)
    // A second belt of irregular Acacia blocks and the port at the breach.
    circle(29,.536,(x,z,a,j)=>{
      if(Math.hypot(x-cx,z-cz)<.358||Math.hypot(x+.361,z+.354)<.284||Math.hypot(x-.168,z+.166)<.318||x>.32&&z<.35)return
      const h=.119+.043*(j%3)
      box(x,.17+h/2,z,.097,h,.106,j%2?chalk:0xffd287,a)
      drum(x,.17+h,z,.089,.073,tile,.019,4,a+pi/4)
      if(detail)box(x+.054*Math.sin(a),.253,z+.054*Math.cos(a),.063,.041,.009,blue,a)
    })
    for(const i of [-1,1])dock(i*.134,.834,.149,.561)
    // Cut through the quay below Acacia. The arcade supports the street above.
    box(0,.255,.68,.424,.18,.042,0x49383e)
    box(0,.346,.772,.47,.036,.223,stone)
    for(const side of [-1,1]){
      box(side*.207,.253,.783,.052,.171,.179,0x94684e)
      house(side*.117,.759,.647,.364,side>0?tile:blue)
      if(detail)box(side*.205,.313,.865,.068,.035,.058,chalk)
    }
    drum(.054,.17,.785,.089,.078,ink)
    ball(.054,.246,.785,.089,.073,.089,0x59c4dc)
    rim(.054,.248,.785,.088,.007,gold)
    if(detail){
      for(let j=0;j<3;j++)box(-.144+j*.041,.199,.814,.037,.058,.081,j===1?wood:tile)
      circle(12,.088,(x,z)=>drum(.054+x,.214,.785+z,.005,.041,chalk))
    }
  },
  // Zou
  30({parts,detail,pivot,ball,drum,rim,bend,circle,tree,house,tower,windows,box,arch}){
    for(const i of [-1,1])for(const j of [-1,1])drum(i*.266,-.12,j*.338,.116,.889,0x737f92,.156)
    ball(0,.709,0,.478,.407,.726,0x808c97)
    ball(0,.707,.609,.349,.321,.286,0x87929b)
    for(const i of [-1,1]){
      ball(i*.345,.711,.62,.207,.295,.073,0x71818e)
      ball(i*.162,.725,.862,.031,.041,.028,ink)
      bend([[i*.159,.559,.781],[i*.224,.304,1.031],[i*.3,.421,1.173]],.034,chalk)
    }
    bend([[0,.6,.81],[0,.299,1],[0,.047,.94]],.093,0x738399)
    pivot(parts.length-1,0,.60,.81,'trunk',1)
    ball(0,1.039,0,.599,.185,.62,grass)
    // Keep the five lookout platforms clear of the forest canopy.
    for(const side of [-1,1]){
      circle(5,.42,(x,z)=>tree(x,z,side===1?.79:.65,1.13),pi/5+side*.1)
    }
    // The spreading crown and branching trunk rise behind the walled town.
    drum(0,1.145,-.113,.116,.391,wood,.058,9)
    circle(7,.19,(x,z,a,j)=>{
      bend([[0,1.32,-.113],[x*.38,1.468,z*.41-.113],[x,1.556,z-.113]],.026,wood)
      ball(x,1.584+.042*Math.cos(3*a),z-.113,.153,.104,.153,j%2?leaf:0x5d923c)
    })
    ball(0,1.622,-.113,.19,.127,.191,0x749e39)
    tower(.064,.102,1.185,.122,.069,gold)
    drum(0,1.142,0,.476,.096,0xa88f65,.481,28)
    circle(detail?24:12,.473,(x,z,a,j)=>{
      if(j%6)drum(x,1.178,z,.022,.1,0xc3a378,.024,6)
    })
    drum(0,1.226,0,.468,.016,grass,.468,28)
    rim(0,1.125,0,.511,.047,0xab9a73)
    circle(5,.381,(x,z,a,j)=>{
      const h=.174+j*.013
      drum(x,1.094,z,.084,h,0xc59c5e,.093,7)
      drum(x,1.089+h,z,.105,.039,0xb7bd67)
      if(detail)windows(x,1.048+h,z,.088,7,.025,.037,wood)
    })
    // Mokomo's houses follow a curved street inside the lookout wall.
    circle(13,.253,(x,z,a,i)=>{
      if(z>-.081&&x<.179)house(x,z,.487,1.242,i%2?tile:gold,chalk,a)
    })
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const x=side*(.097+j*.091),z=.315-.038*j
        drum(x,1.231,z,.042,.098,0xc89055,.047,8)
        drum(x,1.329,z,.064,.06,leaf,.007,7)
      }
    }
    if(detail){
      for(const i of [-1,1])for(const j of [-1,1])for(let k=0;k<3;k++)
        rim(i*.266,.161+k*.043,j*.338,.129,.006,0x64737e)
    }
    // The Whale Tree's long crown splits into a raised tail behind town.
    bend([[0,1.561,-.11],[.182,1.637,-.177],[.322,1.794,-.231]],.059,0x587736)
    for(const side of [-1,1])ball(.322,1.811,-.231+side*.078,.079,.049,.137,leaf,.16,side*.26)
    ball(-.134,1.633,-.104,.191,.113,.128,0x5c9439)
    // Right Belly Fortress sits across the lane from Kurau City.
    box(.247,1.311,.018,.158,.146,.219,0xaa734c)
    for(const z of [-.064,.099])tower(.254,z,1.241,.144,.043,ink)
    arch(.236,1.241,.134,.089,.111,.018,chalk)
    bend([[-.03,1.242,.265],[-.112,1.242,.104],[-.15,1.242,-.085],[-.085,1.242,-.318]],.021,0xf0cd91)
    for(let j=-2;j<=2;j++)tree(.113*j,-.291+.028*j*j,.59,1.238,0x397d44)
    ball(-.228,1.655,-.105,.195,.127,.148,0x54883a)
    ball(-.274,1.609,.036,.014,.014,.012,ink)
    for(const i of [-1,1])ball(.334+i*.082,1.827,-.23,.117,.042,.082,leaf,i*.43)
  },
  // Whole Cake Island
  31({parts,detail,ball,drum,rim,bend,circle,isle,tower,windows,flag,box,arch,tree,house}){
    isle(0,0,.98,.17,0x9dc95f)
    const chateau=parts.length
    for(let j=0;j<4;j++){
      const w=.686-j*.141,y=.17+j*.249
      drum(0,y,0,w,.247,j%2?pink:0xffe6d3);rim(0,y+.207,0,w,.045,snow)
      circle(detail?24-j*3:12-j,w,(x,z,a,k)=>{
        const drop=k%2?.052:.089
        drum(x,y+.21-drop,z,.014,drop,snow,.033,7)
      })
      circle(13-j*2,w*.872,(x,z,a,i)=>ball(x,y+.28,z,.056,.075,.056,i%2?tile:0xff6a86))
    }
    drum(0,1.158,0,.316,.044,chalk)
    rim(0,1.208,0,.299,.013,gold)
    arch(0,1.202,-.097,.297,.264,.039,snow)
    circle(6,.211,(x,z)=>drum(x,1.202,z,.048,.042,pink))
    for(let k=0;k<3;k++)drum(0,1.202+k*.072,0,.101-k*.022,.073,k%2?pink:snow)
    for(const i of [-1,1]){
      for(let j=0;j<10;j++)drum(.77*i,.17+.081*j,0,.044,.081,j%2?snow:tile)
      bend([[.77*i,.98,0],[.796*i,1.11,0],[.918*i,1.076,0],[.93*i,.99,0]],.045,snow)
    }
    for(let j=0;j<4;j++){
      const w=.686-j*.141,y=.17+j*.249
      circle(18-j*2,w,(x,z,a,k)=>{
        if(detail)ball(x,y+.182,z,.049,k%3?.062:.104,.047,snow)
      })
      windows(0,y+.073,0,w,18-j*2,.031,.056,0xa53456)
    }
    for(const i of [-1,1]){
      drum(.486*i,.168,.527,.156,.284,0xffb3bc)
      ball(.486*i,.458,.527,.165,.062,.157,snow)
      ball(.486*i,.545,.527,.055,.064,.053,tile)
    }
    flag(0,1.451,-.097,.228,0xa32242)
    for(const part of parts.slice(chateau))part.scale(.718,.819,.718).translate(-.077,.031,-.132)
    for(const [x,z,r,h,c] of [[.589,.131,.224,.292,0xffb0a1],[.019,.594,.213,.143,0xf7a6ce],[.42,-.49,.144,.247,0xffda73],[-.619,-.419,.121,.24,pink]]){
      drum(x,.162,z,r,h,c,r*.863,16)
      ball(x,.163+h,z,r*.928,.052,r*.928,snow)
      ball(x,.241+h,z,.047,.061,.047,tile)
      if(detail)circle(12,r*.892,(u,v,a,j)=>ball(x+u,.167+h,z+v,.025,.048+.018*(j%3),.025,snow))
    }
    // Sweet City spreads between the cake hills and the candy wharf.
    for(const side of [-1,1]){
      for(let j=0;j<5;j++){
        if(side<0&&j>=2)continue
        const x=side*(.241+.088*j),z=.632-.047*j,h=.107+.047*(j%3)
        drum(x,.158,z,.057,h,j%2?0xffdda1:pink,.058,8)
        ball(x,.158+h,z,.073,.064,.073,j%2?0x99dbbd:snow)
        ball(x,.233+h,z,.025,.028,.025,tile)
        if(detail)windows(x,.214,z,.058,6,.019,.033,wood)
      }
      box(side*.106,.18,.793,.051,.041,.263,pink)
    }
    // The woodland path curls behind Sweet City into a clearing.
    bend([[-.31,.173,.691],[-.441,.173,.45],[-.655,.173,.367],[-.613,.173,.217]],.031,0xffcf83)
    for(let i=0;i<12;i++){
      const a=i*.49,x=-.542+.203*Math.cos(a),z=.331+.219*Math.sin(a)
      if(z>.44&&x>-.52)continue
      tree(x,z,.676+.157*(i%3),.17,i%2?0x4d9763:0x9265ab)
      if(detail)for(const d of [-1,1])ball(x+d*.019,.313,z+.08,.008,.015,.008,ink)
    }
    house(-.607,.236,.89,.17,0x714079,0xf5c990)
  },
  // Wano Country
  32({parts,detail,add,pivot,box,ball,drum,bend,circle,isle,house,tree,beam}){
    // The country sits inside a raised basin. Frame the single seaward
    // spillway with two steep cliff faces, leaving the summit visible.
    isle(0,0,1,.145,0x77615e,0x514b57,0x93806c)
    drum(0,.14,0,.85,.39,0x74625c,.878,32)
    drum(0,.529,0,.873,.018,0x399db6)
    basinWalls({detail,add,drum,tree})
    // Inland channels separate the capital from the provinces. Keep a
    // clear crescent of water between the southern shore and the skull.
    drum(.025,.54,-.033,.38,.076,0xa37e65,.343,16)
    drum(.025,.612,-.033,.347,.012,grass,.338,16)
    wanoProvinces({detail,drum,box,ball,bend,beam,tree,house})
    drum(-.155,.54,-.355,.295,.088,stone,.286,12)
    drum(-.155,.606,-.355,.285,.977,0x5b6187,.092,13)
    drum(-.155,1.347,-.355,.148,.244,snow,.095,13)
    circle(9,.139,(x,z,a,j)=>{
      const h=.07+.085*Math.sin(j*2)**2
      bend([[-.155+x,1.37,-.355+z],[-.155+x*1.19,1.37-h,-.355+z*1.19]],.019,snow)
    })
    drum(-.155,1.589,-.355,.068,.004,0x737992)
    flowerCapital({detail,box,drum,beam})
    house(.215,.204,.405,.623,ink)
    for(const i of [-1,1]){
      for(let j=0;j<3;j++)tree(i*(.21+.047*Math.sin(j)),.063-j*.134,.4+j*.071,.62,pink)
      box(.097*i,.655,.384,.022,.209,.022,tile)
    }
    box(0,.609,.376,.258,.019,.212,wood)
    for(const d of [-1,1])drum(.096*d,.545,.405,.016,.073,ink)
    box(0,.72,.384,.247,.023,.03,tile)
    box(0,.774,.384,.292,.027,.038,ink)
    // Onigashima sits south of the capital, just east of the spillway.
    onigashima({detail,add,box,ball,drum,bend,beam})
    const start=parts.length
    for(let i=-2;i<=2;i++){
      const x=.033*i
      bend([[x,.548,.68],[x,.547,.865],[x,.472,.93],[x,.141,.967],[x,.013,1.035]],.026,sea)
    }
    pivot(start,0,0,0,'water',1,falls)
    if(detail)for(let k=0;k<12;k++)ball(.104*Math.sin(k*2),.016,1.04+.041*Math.cos(k),.035,.035,.034,snow)
    // Shop streets below the shogun's keep, flanking the route to the torii.
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const x=side*(.069+.07*j)
        house(x,.164,.354,.621,j%2?ink:0x307872,chalk)
        if(j<2)house(x,.241,.374,.621,j%2?0x634351:tile,chalk)
      }
    }
    box(0,.625,.166,.057,.007,.243,0xd4aa70)
    for(let j=0;j<4;j++)house(-.102,.074-j*.061,.297,.623,0x28616b)
  },
  // Egghead
  33({detail,box,ball,drum,rim,circle,isle,windows,bend}){
    isle()
    circle(9,.59,(x,z,a,i)=>{
      if(x<-.29&&z>.1||x>.25&&z>.32)return
      const h=.147+.097*(i%3)
      drum(x,.171,z,.084,h,0x67bcc1)
      ball(x,h+.164,z,.132,.093,.132,i%2?snow:0x79cbda)
      rim(x,h+.129,z,.126,.012,i%2?pink:blue)
      if(detail)windows(x,h+.102,z,.083,8,.024,.044,ink)
    })
    ball(0,.217,0,.311,.226,.307,0xba7eb2)
    // Keep daylight between the lower city and the laboratory cloud.
    ball(0,.843,0,.812,.189,.798,snow)
    circle(14,.686,(x,z,a,i)=>ball(x,.841+.027*Math.sin(i),z,.231,.159,.229,snow))
    // The thin violet transit ring sits clear of the rolling cloud edge.
    rim(0,.877,0,1.065,.019,0x8977f5)
    if(detail)rim(0,.885,0,1.084,.005,0xbfeaff)
    ball(0,1.29,0,.49,.478,.479,0xff9bbc)
    rim(0,1.32,0,.486,.032,ink)
    box(0,1.298,.448,.609,.147,.105,ink)
    if(detail)for(let i=-3;i<=3;i++)for(const j of [-1,1])
      drum(.081*i,1.276+j*.081,.502,j>0?.003:.051,.064,pink,j>0?.051:.003,4)
    // Segmented illuminated lab fascia.
    for(let j=-4;j<=4;j++){
      box(j*.064,1.299,.504,.047,.078,.01,j%3?0x74eaff:gold)
      if(detail)box(j*.064,1.299,.511,.048,.009,.006,ink)
    }
    drum(.192,1.669,0,.017,.217,ink)
    ball(.192,1.884,0,.054,.054,.054,tile)
    // Fabriophase streets and the elevated tube linking the research pods.
    circle(9,.694,(x,z,a,i)=>{
      if(x<-.29&&z>.1)return
      const h=.089+.061*(i%3)
      box(x,.171+h/2,z,.134,h,.131,i%2?0x9de8e9:0xe9c7f7,a)
      box(x,.173+h,z,.147,.032,.144,ink,a)
      if(detail)box(x*1.097,.224,z*1.097,.085,.043,.011,gold,a)
    },pi/9)
    rim(0,.296,0,.595,.023,0xd6f6fd)
    for(const side of [-1,1]){
      const x=side*.593
      drum(x,.886,-.106,.102,.213,0xf6efea)
      ball(x,1.101,-.106,.118,.098,.119,0x7ccedd)
      rim(x,1.062,-.106,.107,.015,ink)
    }
    // Vacuum Rocket tube rises from the factory edge through the cloud.
    bend([[.369,.227,.514],[.482,.391,.59],[.536,.801,.588],[.45,1.092,.423]],.053,0x42c8e8)
    for(let i=0;i<4;i++)rim(.496+i*.012,.47+i*.09,.59,.056,.009,ink)
    drum(.367,.172,.51,.124,.116,ink)
    ball(.514,.598,.589,.071,.11,.07,snow)
    rim(.514,.624,.589,.072,.015,pink)
    for(const i of [-1,1]){
      bend([[i*.593,1.062,-.106],[i*.595,1.052,.224],[i*.43,1.087,.413],[i*.21,1.09,.291]],.041,0x53bfd2)
      drum(i*.439,.928,.411,.113,.17,snow)
      drum(i*.439,1.098,.411,.126,.055,ink,.096)
      windows(i*.439,1.065,.411,.11,10,.045,.032,blue)
    }
    for(let i=0;i<9;i++){
      const x=-.553+.085*(i%3),z=.316+.091*Math.floor(i/3)
      box(x,.218,z,.107,.099+(i%3)*.035,.13,i%2?stone:ink,i,i*.41)
      if(i%2)rim(x,.313,z,.052,.021,0x92acbc,true)
    }
  },
  // Elbaf
  34(tools){
    const {parts,detail,pivot,ball,drum,bend,circle,isle,tree,box,beam,gable}=tools
    isle(0,0,1,.17,0xd4e7e8,0x79849b)
    // Two distinct layers of foliage separated by a visible trunk.
    drum(0,.17,0,.226,1.534,wood,.154,12)
    circle(9,.534,(x,z,a,j)=>{
      bend([[x*1.16,.17,z*1.16],[x*.42,.469,z*.42],[x*.18,1.421,z*.18],[x,1.719,z]],.055,wood)
      bend([[x*.34,1.389,z*.34],[x*.73,1.554,z*.73],[x*1.36,1.742,z*1.36]],.036,wood)
      if(detail)ball(x*1.31,1.713,z*1.31,.195,.107,.177,0x337f49)
      ball(x,1.782+.082*Math.sin(j*4),z,.523,.149+.034*(j%3),.458,j%2?0x268650:0x368d44)
    })
    ball(0,1.851,0,.706,.201,.711,0x489e56)
    underworld(tools)
    heavenWorld(tools)
    circle(7,.47,(x,z,a,i)=>ball(x,1.042,z,.326,.107,.31,i%2?grass:leaf),.2);
    drum(0,.782,0,.558,.162,stone,.83,19)
    drum(0,.937,0,.839,.051,grass)
    sunWorld(tools)
    // The central longhouse opens onto a covered tavern porch.
    box(0,1.083,.756,.237,.047,.118,wood)
    box(0,1.222,.753,.244,.029,.132,0x873a32,0,0,.22)
    for(const i of [-1,1])box(i*.101,1.154,.79,.016,.141,.016,chalk)
    drum(.081,1.14,.818,.026,.057,gold,.027,8)
    // Owl Library rests on a branch above the spring.
    ball(-.635,1.131,.14,.181,.039,.159,sea)
    bend([[-.396,1.142,.498],[-.642,1.197,.319],[-.685,1.238,.131],[-.355,1.193,.061]],.039,wood)
    drum(-.673,1.247,.111,.154,.158,chalk,.126,10)
    drum(-.673,1.405,.111,.176,.124,0x4a7267,.032,10)
    for(const i of [-1,1]){
      ball(-.673+i*.051,1.377,.234,.041,.039,.018,gold)
      ball(-.673+i*.051,1.377,.25,.016,.021,.009,ink)
    }
    box(-.673,1.291,.252,.051,.094,.013,wood)
    for(const i of [-1,1]){
      const channel=parts.length
      bend([[i*.839,1.79,-.062],[i*.893,1.68,-.051],[i*.878,1.235,-.029],[i*.793,1.005,.014]],.016,sea)
      bend([[i*.76,.977,.14],[i*.822,.876,.175],[i*.861,.433,.196],[i*.935,.004,.293]],.029,sea)
      pivot(channel,0,0,0,'water',1,falls)
      if(detail&&i>0)for(let j=0;j<4;j++)tree(i*.683,j*.116-.192,.49,.973,leaf,true)
    }
    // A second row of timber halls faces the roots across the Sun World.
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const x=side*(.277+j*.112),z=-.425+j*.146
        box(x,1.134,z,.121,.189,.147,0x9b5632)
        gable(x,1.228,z,.154,.105,.177,chalk,j%2?ink:0x863933)
        beam([x-.073,1.218,z+.093],[x+.035,1.359,z+.093],.009,chalk)
        beam([x+.073,1.218,z+.093],[x-.035,1.359,z+.093],.009,chalk)
      }
    }
  },
}
