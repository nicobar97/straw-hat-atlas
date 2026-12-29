import {falls} from '../tide.js'
import {pi,chalk,tile,ink,sea,gold,wood,grass,leaf,stone,blue,pink,snow} from './palette.js'

export const newWorld={
  // Fish-Man Island
  27({detail,rand,pick,ball,drum,bend,bubble,circle,isle,castle,windows}){
    isle(0,0,.901,.11,0xf0b989,0x5da2ab)
    circle(15,.631,(x,z,a,i)=>{
      const h=.2+rand()*.5,c=pick([pink,tile,0xb875ec,0xffae51])
      bend([[x,.113,z],[x+.053,h*.703,z],[x,h,z]],.032,c)
      ball(x,h,z,.089,.147,.079,c)
    })
    castle(0,0,.11,.958,0x11afae,0xffc7ce);bubble(0,.419,0,1.095);
    // Stacked scalloped coral terraces beneath the protective bubble.
    circle(7,.416,(x,z,a,j)=>{
      const h=.231+.127*Math.sin(j*2.7)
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
  29({detail,box,ball,drum,rim,circle,isle,house,town,castle}){
    isle();town(16,.702)
    drum(.168,.17,-.166,.218,.863,stone,.284,12);drum(.168,1.033,-.166,.321,.046,grass)
    castle(.168,-.166,1.081,.541,tile)
    circle(17,.29,(x,z,a)=>box(x-.19,.348,z+.249,.091,.336,.052,chalk,a))
    rim(-.19,.529,.249,.29,.042,0xd59e55);
    for(const y of [.302,.432]){
      rim(-.19,y,.249,.296,.019,0xc58a5a)
      if(detail)circle(17,.289,(x,z,a)=>box(x-.19,y-.058,z+.249,.058,.081,.013,0x764942,a))
    }
    drum(-.361,.17,-.354,.178,.362,0x92755e,.208,9)
    ball(-.361,.524,-.354,.212,.064,.209,0xf2cc27)
    if(detail)circle(25,.159,(x,z,a,j)=>ball(x-.361,.573,z-.354,.023,.019,.021,j%3?gold:snow))
    for(let j=0;j<4;j++)house(.392+j*.061,.292-j*.134,.643,.172,j%2?0x52a89b:tile)
  },
  // Zou
  30({parts,detail,pivot,ball,drum,rim,bend,circle,woods,house,tower,windows}){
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
    ball(0,1.039,0,.599,.185,.62,grass);woods(12,.43,1.13)
    tower(0,0,1.185,.318,.142,gold);
    rim(0,1.125,0,.511,.047,0xab9a73)
    circle(5,.381,(x,z,a,j)=>{
      const h=.174+j*.013
      drum(x,1.094,z,.084,h,0xc59c5e,.093,7)
      drum(x,1.089+h,z,.105,.039,0xb7bd67)
      if(detail)windows(x,1.048+h,z,.088,7,.025,.037,wood)
    })
    if(detail){
      circle(13,.253,(x,z,a,i)=>house(x,z,.366,1.193,i%2?tile:gold,chalk,a))
      for(const i of [-1,1])for(const j of [-1,1])for(let k=0;k<3;k++)
        rim(i*.266,.161+k*.043,j*.338,.129,.006,0x64737e)
    }
  },
  // Whole Cake Island
  31({detail,ball,drum,rim,bend,circle,isle,tower,windows,flag}){
    isle(0,0,.98,.17,0xf5abcb)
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
  },
  // Wano Country
  32({parts,detail,pivot,box,ball,drum,rim,bend,circle,isle,woods,house,pagoda}){
    isle();woods(14,.72,.17,pink)
    drum(0,.17,-.121,.568,.405,stone,.398)
    rim(0,.578,-.121,.365,.039,grass)
    pagoda(0,-.121,.582,1.06,5,tile,0x184861)
    for(const i of [-1,1]){house(i*.411,.313,.816,.17,ink);bend([[.163*i,.59,.22],[.166*i,.346,.37],[.192*i,.204,.48],[.168*i,.021,.954]],.044,sea);pivot(parts.length-1,0,0,0,'water',1,falls)}
    circle(14,.767,(x,z,a,i)=>{
      if(i<2||i>12)return
      const h=.211+.138*Math.sin(3*a)**2
      drum(x,.098,z,.178,h,0x756963,.097,8)
      ball(x,h+.103,z,.107,.041,.09,i%2?leaf:grass)
      if(detail)for(const k of [-1,1])drum(x+.072*k,.117,z,.074,h*.766,0x91857a,.043,6)
    })
    for(const i of [-1,1]){
      box(.114*i,.287,.614,.025,.236,.026,tile)
      box(.114*i,.423,.614,.091,.022,.042,ink,0,i*.214)
    }
    box(0,.347,.614,.281,.026,.027,tile)
    box(0,.409,.614,.328,.032,.039,ink)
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
  34({parts,detail,pivot,ball,drum,bend,circle,isle,tree,house,tower,canopy,beam,gable}){
    isle();canopy(.17,1.01,0x208356)
    for(const i of [-1,1]){house(i*.421,.442,1.21,.17,wood);tower(i*.671,.148,.17,.452,.117,wood)}
    circle(7,.47,(x,z,a,i)=>ball(x,1.143,z,.326,.219,.31,i%2?grass:leaf),.2);
    drum(0,.782,0,.558,.162,stone,.83,19)
    drum(0,.937,0,.839,.051,grass)
    for(const i of [-1,1]){
      gable(i*.421,.372,.442,.233,.139,.221,wood,0x77412e)
      for(const k of [-1,1])beam([i*.421,.508,.564],[i*.421+k*.057,.606,.564],.011,gold)
      const channel=parts.length
      bend([[i*.76,.977,.14],[i*.822,.876,.175],[i*.861,.433,.196],[i*.935,.004,.293]],.029,sea)
      pivot(channel,0,0,0,'water',1,falls)
      if(detail)for(let j=0;j<4;j++)tree(i*.683,j*.116-.192,.49,.973,leaf,true)
    }
  },
}
