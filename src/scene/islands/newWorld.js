import {CylinderGeometry,ExtrudeGeometry,Path,Shape} from 'three'
import {underworld,sunWorld,heavenWorld} from './elbaf.js'
import {falls} from '../tide.js'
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
  27({detail,rand,pick,ball,drum,bend,bubble,circle,isle,castle,windows}){
    isle(0,0,.901,.11,0xf0b989,0x5da2ab)
    circle(15,.631,(x,z,a,i)=>{
      const h=.2+rand()*.5,c=pick([pink,tile,0xb875ec,0xffae51])
      bend([[x,.113,z],[x+.053,h*.703,z],[x,h,z]],.032,c)
      ball(x,h,z,.089,.147,.079,c)
    })
    // Lift Ryugu above the coral districts and wrap its approach around
    // the back of the central formation inside the protective bubble.
    drum(0,.11,-.071,.212,.403,0x579ba9,.158)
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
      const h=.246+.134*Math.sin(j*2.7)-z*.16
      drum(x,.105,z,.069,h,0x63b5b6,.126)
      for(let k=0;k<2;k++){
        ball(x,h+.061+k*.063,z,.137,.037,.123,k?pink:0x90d8bd)
        if(detail)windows(x,h+.027+k*.063,z,.108,8,.021,.033,blue)
      }
      if(detail)bubble(x,h+.209,z,.041)
    })
  },
  // Punk Hazard
  28({detail,box,ball,drum,rim,isle,beam}){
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
    drum(0,.126,0,.285,.009,0x2698b9,.284,28)
    rim(0,.129,0,.288,.012,0x84cccc)
    for(const i of [-1,1])box(.607+i*.096,.227,.482,.023,.228,.029,ink)
    box(.607,.315,.482,.242,.062,.025,tile)
    if(detail)for(let j=-3;j<=3;j++)box(.607+j*.029,.314,.498,.014,.056,.007,ink,0,-.43)
  },
  // Dressrosa
  29({detail,add,box,ball,drum,rim,circle,isle,house,castle,tree}){
    isle(0,0,1,.17,0x82ad54,0x9b775e,0xb98c6c)
    circle(39,.89,(x,z,a,j)=>{
      // Leave a break in the ring at the harbor.
      if(j<=1||j>=37)return
      const h=.208+.088*Math.sin(5*a)**2+.03*Math.cos(17*a)
      drum(x,-.018,z*.92,.096,h,0x95705a,.073,7)
      ball(x,h-.012,z*.92,.075,.026,.072,j%2?0xa9a055:grass)
    })
    circle(23,.69,(x,z,a,j)=>{
      if(j===0||j===22)return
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
    drum(-.361,.555,-.354,.044,.004,grass)
    tree(-.361,-.354,.32,.557)
    if(detail)for(const radius of [.081,.123,.16])circle(21,radius,(x,z,a,j)=>{
      drum(x-.361,.551,z-.354,.019,.014,j%3?gold:0xfff25c,.022,6)
    },radius*12)
    for(let j=0;j<4;j++)house(.392+j*.061,.292-j*.134,.643,.172,j%2?0x52a89b:tile)
  },
  // Zou
  30({parts,detail,pivot,ball,drum,rim,bend,circle,tree,house,tower,windows}){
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
    drum(0,1.226,0,.468,.016,grass,.468,28)
    rim(0,1.125,0,.511,.047,0xab9a73)
    circle(5,.381,(x,z,a,j)=>{
      const h=.174+j*.013
      drum(x,1.094,z,.084,h,0xc59c5e,.093,7)
      drum(x,1.089+h,z,.105,.039,0xb7bd67)
      if(detail)windows(x,1.048+h,z,.088,7,.025,.037,wood)
    })
    if(detail){
      circle(13,.253,(x,z,a,i)=>house(x,z,.366,1.242,i%2?tile:gold,chalk,a))
      for(const i of [-1,1])for(const j of [-1,1])for(let k=0;k<3;k++)
        rim(i*.266,.161+k*.043,j*.338,.129,.006,0x64737e)
    }
  },
  // Whole Cake Island
  31({parts,detail,ball,drum,rim,bend,circle,isle,tower,windows,flag}){
    isle(0,0,.98,.17,0x9dc95f)
    const chateau=parts.length
    for(let j=0;j<4;j++){
      const w=.686-j*.141,y=.17+j*.249
      drum(0,y,0,w,.247,j%2?pink:0xffe6d3);rim(0,y+.207,0,w,.045,snow)
      circle(13-j*2,w*.872,(x,z,a,i)=>ball(x,y+.28,z,.056,.075,.056,i%2?tile:0xff6a86))
    }
    tower(0,0,1.14,.186,.112,tile,pink)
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
    flag(0,1.491,0,.228,0xa32242)
    for(const part of parts.slice(chateau))part.scale(.718,.819,.718).translate(-.077,.031,-.132)
    for(const [x,z,r,h,c] of [[-.582,.319,.197,.207,0xffc785],[.589,.131,.224,.292,0xffb0a1],[.019,.594,.213,.143,0xf7a6ce],[.42,-.49,.144,.247,0xffda73],[-.619,-.419,.121,.24,pink]]){
      drum(x,.162,z,r,h,c,r*.863,16)
      ball(x,.163+h,z,r*.928,.052,r*.928,snow)
      ball(x,.241+h,z,.047,.061,.047,tile)
      if(detail)circle(12,r*.892,(u,v,a,j)=>ball(x+u,.167+h,z+v,.025,.048+.018*(j%3),.025,snow))
    }
  },
  // Wano Country
  32({parts,detail,add,pivot,box,ball,drum,bend,circle,isle,house,pagoda,tree,beam}){
    // The country sits inside a raised basin. Frame the single seaward
    // spillway with two steep cliff faces, leaving the summit visible.
    isle(0,0,1,.145,0x77615e,0x514b57,0x93806c)
    drum(0,.14,0,.85,.39,0x74625c,.878,32)
    drum(0,.529,0,.873,.018,0x399db6)
    circle(26,.828,(x,z,a,i)=>{
      if(!i)return
      const h=.52+.045*Math.sin(7*a)+.135*Math.sin(3*a)**2
      drum(x,.025,z,.151,h,0x605660,.102,7)
      if(i%3)ball(x,h+.021,z,.109,.032,.103,i%2?leaf:grass)
      if(i===1||i===25)drum(x,.063,z,.119,.712,0x726664,.066,8)
      if(detail)for(const d of [-1,1]){
        const u=x*1.093+d*.047*Math.cos(a),v=z*1.093-d*.047*Math.sin(a)
        drum(u,.001,v,.075,h*(.78+.12*Math.cos(i+d)),0x90817c,.039,6)
      }
    })
    // Inland channels separate the capital from the provinces. Keep a
    // clear crescent of water between the southern shore and the skull.
    drum(.025,.54,-.033,.38,.076,0xa37e65,.343,16)
    drum(.025,.612,-.033,.347,.012,grass,.338,16)
    const districts=[[-.408,.174,.217,0x82ad54],[-.486,-.203,.163,0xc5a668],
      [.01,-.437,.224,0x8ba461],[.393,-.321,.203,snow],[.498,.061,.17,0x916b52]]
    for(const [x,z,r,c] of districts){
      drum(x,.54,z,r,.086,0x987966,r*.91,9)
      drum(x,.626,z,r*.91,.015,c,r*.86,9)
      const a=Math.atan2(x,z)
      box(x*.69,.646,z*.69,.056,.014,.173,wood,a)
      if(detail)for(const d of [-1,1])box(x*.69+d*.027*Math.cos(a),.658,z*.69-d*.027*Math.sin(a),.008,.023,.174,tile,a)
    }
    // Snowy trees in Ringo and the stacks of the weapons works.
    for(const [x,z,s] of [[.33,-.377,.59],[.448,-.289,.37],[.484,-.387,.42]])tree(x,z,s,.636,snow)
    for(const [x,z] of [[.544,.042],[-.474,-.194]]){
      drum(x,.641,z,.071,.074,0x645663,.057,7)
      for(let j=0;j<3;j++){
        drum(x+(j-1)*.033,.714,z,.014,.083+.013*j,0x3e3746,.01,6)
        if(detail)drum(x+(j-1)*.033,.787+.013*j,z,.016,.018,stone,.016,6)
      }
    }
    tree(-.48,.232,.54,.641)
    tree(-.55,.168,.37,.641)
    drum(-.155,.54,-.355,.295,.088,stone,.286,12)
    drum(-.155,.606,-.355,.285,.977,0x5b6187,.092,13)
    drum(-.155,1.347,-.355,.148,.244,snow,.095,13)
    drum(-.155,1.589,-.355,.068,.004,0x737992)
    pagoda(.157,-.012,.616,.578,5,tile,0x184861)
    for(const i of [-1,1]){
      house(i<0?-.352:.215,i<0?.231:.179,.57,i<0?.641:.623,ink)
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
  },
  // Egghead
  33({detail,box,ball,drum,rim,circle,isle,windows}){
    isle()
    circle(9,.59,(x,z,a,i)=>{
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
    drum(.192,1.669,0,.017,.217,ink)
    ball(.192,1.884,0,.054,.054,.054,tile)
  },
  // Elbaf
  34(tools){
    const {parts,detail,pivot,ball,drum,bend,circle,isle,tree}=tools
    isle(0,0,1,.17,0xd4e7e8,0x79849b)
    // Two distinct layers of foliage separated by a visible trunk.
    drum(0,.17,0,.226,1.534,wood,.154,12)
    circle(9,.534,(x,z,a,j)=>{
      bend([[x*1.16,.17,z*1.16],[x*.42,.469,z*.42],[x*.18,1.421,z*.18],[x,1.719,z]],.055,wood)
      ball(x,1.782+.082*Math.sin(j*4),z,.523,.149+.034*(j%3),.458,j%2?0x268650:0x368d44)
    })
    ball(0,1.851,0,.706,.201,.711,0x489e56)
    underworld(tools)
    heavenWorld(tools)
    circle(7,.47,(x,z,a,i)=>ball(x,1.042,z,.326,.107,.31,i%2?grass:leaf),.2);
    drum(0,.782,0,.558,.162,stone,.83,19)
    drum(0,.937,0,.839,.051,grass)
    sunWorld(tools)
    for(const i of [-1,1]){
      const channel=parts.length
      bend([[i*.839,1.79,-.062],[i*.893,1.68,-.051],[i*.878,1.235,-.029],[i*.793,1.005,.014]],.016,sea)
      bend([[i*.76,.977,.14],[i*.822,.876,.175],[i*.861,.433,.196],[i*.935,.004,.293]],.029,sea)
      pivot(channel,0,0,0,'water',1,falls)
      if(detail)for(let j=0;j<4;j++)tree(i*.683,j*.116-.192,.49,.973,leaf,true)
    }
  },
}
