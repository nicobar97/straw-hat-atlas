import {pi,ink,chalk,blue,gold,leaf,wood} from './palette.js'

const clay=0xd4864a,sandstone=0xffdb94,tiles=0x218b96
const sides=[-1,1]

// Inside faces of the dunes are steep. The worn, windward slopes trail away
// from the settlements. Palm fronds follow the bend of the trunk.
export function sandora({detail,drum,box,ball,bend,beam,circle}){
  function palm(x,z,dx,dz,bare=false){
    bend([[x,.17,z],[x+.16*dx,.236,z+dz*.23],[x+dx,.287,z+dz]],.008,wood)
    circle(bare?4:6,.054,(u,v,a,j)=>{
      const h=.29+.013*(j%3)
      if(detail||bare)beam([x+dx,.287,z+dz],[x+dx+u,h,z+dz+v],.004,bare?wood:leaf)
      if(!bare)ball(x+dx+.68*u,h,z+dz+.68*v,.016,.009,.05,j%2?leaf:0x79a939,0,a)
    })
  }
  for(const [x,z,r,a] of [[-.17,-.55,.14,.62],[-.52,.092,.127,-.48],[-.02,.413,.138,.76],
    [-.182,.23,.094,-.49],[-.02,.59,.117,.55],[-.568,.461,.107,.97],[.535,.414,.076,-.93]]){
    ball(x,.173,z,r,.038,r*.56,0xe8a451,.17,a)
    if(detail)ball(x,.184,z,r*.936,.033,r*.463,0xf5b956,.17,a)
  }
  // Rainbase. The pyramidal casino rises behind an oasis, with a gold
  // crocodile on top and a causeway over the water to the front entrance.
  const x=-.566,z=-.305
  ball(x,.172,z+.047,.178,.017,.19,tiles)
  ball(x,.178,z+.047,.163,.016,.181,0x52d6ca)
  for(let i=0;i<6;i++){
    const r=.181-i*.024
    drum(x,.186+i*.031,z,r,.032,i%2?0xfef1bc:0xfbc44a,r-.023,4,pi/4)
    if(detail)drum(x,.19+i*.031,z,r+.001,.005,0xb88c32,r-.003,4,pi/4)
  }
  box(x,.218,z+.176,.067,.017,.195,chalk,0,0,.207)
  box(x,.237,z+.109,.051,.075,.025,ink)
  for(const d of sides)drum(x+.034*d,.211,z+.118,.009,.071,sandstone)
  ball(x,.384,z,.08,.031,.033,gold)
  bend([[x+.054,.38,z],[x+.091,.38,z-.018],[x+.113,.396,z-.066]],.013,gold)
  ball(x-.084,.38,z,.048,.014,.026,0xffd969)
  for(const d of sides){
    ball(x-.052,.405,z+.015*d,.012,.014,.01,gold)
    if(detail)ball(x-.059,.408,z+.019*d,.005,.006,.005,ink)
    palm(x+.122*d,z+.173,.018*d,.016)
    for(let i=0;i<3;i++)box(x+d*(.045+i*.033),.209,z+.233,.029,.048+i*.017,.046,i%2?clay:chalk)
  }
  // Yuba's single bent palm and the dry well. A broken arcade and the
  // half-buried columns on the west bank mark the ruins of Erumalu.
  drum(-.676,.173,.016,.052,.036,clay)
  drum(-.676,.209,.016,.043,.004,ink)
  palm(-.722,-.043,.089,.027,true)
  for(let j=0;j<5;j++){
    const x=-.659+j*.054,z=.277+j*.014,h=[.087,.129,.062,.105,.034][j]
    box(x,.199,z,.045,.053,.092,clay,.12*j)
    drum(x,.207,z,.017,h,sandstone,.013,8)
    if(detail)box(x,.21+h,z,.035,.01,.036,0xe7a567)
    if(j===1||j===3)box(x-.022,.204+h,z,.084,.019,.036,sandstone,0,.42)
  }
  if(detail)for(let j=0;j<9;j++)box(-.633+.029*j,.192,.362+.034*Math.sin(j*4),.027,.036,.03,clay,.73*j,.24*j)
  // Port districts have distinct stepped waterfronts, tiled domes and
  // wind towers. Rotate the eastern quay to follow the tangent of the shore.
  function port(u,v,a,n){
    const c=Math.cos(a),s=Math.sin(a)
    for(let j=-n;j<=n;j++){
      const side=.065*j,depth=.014*Math.cos(j*2.17)-.011*j*j
      const x=u+side*c+depth*s,z=v-side*s+depth*c,h=.072+.031*((j+n)%3)
      box(x,.171+h/2,z,.06,h,.082,(j+n)%2?chalk:sandstone,a)
      box(x,.172+h,z,.066,.013,.087,clay,a)
      if(j%2===0)ball(x,.181+h,z,.027,.039,.027,j?tiles:blue)
      if(detail){
        for(const d of sides)box(x+.044*s+d*.014*c,.149+h,z+.044*c-d*.014*s,.011,.025,.008,ink,a)
        box(x-.071*s,.205,z-.071*c,.052,.074,.061,clay,a)
        box(x-.071*s,.244,z-.071*c,.056,.009,.065,chalk,a)
      }
    }
    for(const d of sides){
      const offset=d*.089
      const x=u+offset*c+.142*s,z=v-offset*s+.142*c
      box(x,.17,z,.051,.017,.252,wood,a)
      for(const h of [.015,.099])drum(x+h*s,-.013,z+h*c,.012,.211,wood,.012,6)
    }
  }
  port(.189,.663,0,3)
  port(.708,.21,1.31,2)
  for(const [x,z] of [[.031,.578],[.333,.581],[.672,.118]]){
    drum(x,.17,z,.026,.188,chalk,.02,9)
    drum(x,.315,z,.032,.018,clay)
    drum(x,.35,z,.028,.066,tiles,.001)
    if(detail)drum(x,.41,z,.004,.026,gold)
  }
  palm(.429,.53,-.043,.025)
  palm(-.068,.63,.023,.02)
}
