import {BufferGeometry,Float32BufferAttribute} from 'three'
import {pi,ink,wood,tile,chalk,stone,snow,gold} from './palette.js'

// The chart fixes the provinces' relative positions. Their footprints
// fit inside the atlas basin, with the summit west of the northern road.
// Local east, south, shore radius, ground color and camera target height.
export const provinces={
  Udon:[-.419,.179,.214,0xb38a62,.72],
  Kuri:[-.501,-.196,.166,0x93af59,.741],
  Kibi:[.116,-.532,.186,0xc3a36a,.755],
  Ringo:[.393,-.321,.192,snow,.717],
  Hakumai:[.519,.073,.165,0xa76558,.736]
}

const floor=.641

// A single broken rim around the elevated sea. The two cut faces flank
// the waterfall. Use identical crests in both levels of detail.
export function basinWalls({detail,add,drum,tree}){
  const steps=96,sections=[]
  const colors=[0x554956,0x776566,0x948078,0x78676b,0xa18a7d,0x677650,0x79645d]
  for(let i=0;i<=steps;i++){
    const a=.152+(2*pi-.304)*i/steps
    const x=Math.sin(a),z=Math.cos(a)
    const rim=.887+.021*Math.sin(a*7)+.017*Math.sin(a*23)+.011*Math.cos(a*31)
    const h=.596+.084*Math.sin(3*a)**2+.049*Math.sin(13*a)+.022*Math.cos(23*a)+
      .168*Math.max(0,1-Math.min(i,steps-i)/3)
    const point=(r,y)=>[x*r,y,z*r]
    sections.push([point(rim+.068,.015),point(rim+.047,h*.46),point(rim+.041,h*.52),
      point(rim+.018,h*.88),point(rim+.026,h*.92),point(rim-.015,h),
      point(rim-.093,h-.012),point(.754,.5)])
    if(i>1&&i<steps-1&&i%5===1){
      tree(x*(rim-.045),z*(rim-.045),.18+.114*Math.cos(8*a)**2,h-.014,0x315644,true)
    }
    if(detail&&i%2){
      const height=h*(.42+.4*Math.sin(a*11)**2)
      drum(x*(rim+.067),.006,z*(rim+.067),.058,height,i%4===1?0x89756d:0x736671,.018,6,a)
    }
  }
  function surface(points,color){
    const geo=new BufferGeometry()
    geo.setAttribute('position',new Float32BufferAttribute(points,3))
    geo.computeVertexNormals()
    add(geo,color)
  }
  for(const [j,color] of colors.entries()){
    const faces=[]
    for(let i=0;i<steps;i++){
      const a=sections[i],b=sections[i+1]
      faces.push(...a[j],...b[j],...a[j+1],...b[j],...b[j+1],...a[j+1])
    }
    surface(faces,color)
  }
  for(const edge of [sections[0],sections.at(-1)]){
    const faces=[]
    for(let j=1;j<edge.length-1;j++)faces.push(...edge[0],...edge[j],...edge[j+1])
    surface(faces,0x76646a)
  }
}

export function wanoProvinces({detail,drum,box,ball,bend,beam,tree,house}){
  for(const [x,z,r,c] of Object.values(provinces)){
    drum(x,.54,z,r,.086,0x987966,r*.91,9)
    drum(x,.626,z,r*.91,.015,c,r*.86,9)
    const a=Math.atan2(x,z)
    const reach=Math.hypot(x,z)-r*.64
    const length=reach-.256
    const d=.256+length/2,u=d*Math.sin(a),v=d*Math.cos(a)
    box(u,.644,v,.054,.014,length,wood,a)
    for(const side of [-1,1]){
      const dx=side*.026*Math.cos(a),dz=-side*.026*Math.sin(a)
      box(u+dx,.666,v+dz,.006,.008,length,tile,a)
      for(const edge of [-1,1]){
        const end=edge*length*.46
        box(u+dx+Math.sin(a)*end,.636,v+dz+Math.cos(a)*end,.007,.076,.007,ink)
      }
    }
    if(detail)for(let i=1;i<length/.02;i++){
      const step=.256+i*.02
      box(step*Math.sin(a),.652,step*Math.cos(a),.049,.003,.004,0xbb8954,a)
    }
  }

  // Kibi. Layered stacks of weathered rock leave the central track open.
  // Change the cap widths and lean so the ridges do not read as towers.
  const [kx,kz]=provinces.Kibi
  for(const [dx,dz,s] of [[-.086,.009,1.04],[.089,.061,.76],[.063,-.068,1.27],[-.056,-.091,.52],[-.036,.09,.49]]){
    const x=kx+dx,z=kz+dz,w=.041*s
    drum(x,floor,z,w*1.52,.055*s,0x9e774f,w*.91,7,dx)
    drum(x,floor+.054*s,z,w*.94,.103*s,0xb89362,w*.61,7,dx)
    drum(x+w*.12,floor+.156*s,z,w*.73,.036*s,0x8e6e4a,w*1.04,7,dx)
    drum(x+w*.12,floor+.19*s,z,w*1.04,.031*s,0xe3be7b,w*.71,7,dx)
    if(detail){
      drum(x-w*.55,floor,z+w*.33,w*.59,.111*s,0xcba368,w*.21,6)
      drum(x+w*.78,floor+.003,z-w*.63,w*.83,.043*s,0xe9c889,w*.48,5)
    }
  }
  if(detail)for(let i=0;i<8;i++){
    const a=i*2.39
    drum(kx+.133*Math.sin(a),floor,kz+.12*Math.cos(a),.018,.012+i%3*.006,stone,.01,6)
  }

  // Kuri. A torii on the green edge frames the remains of Oden Castle.
  const [cx,cz]=provinces.Kuri
  for(const side of [-1,1]){
    const x=cx+.063*side,z=cz-.039
    box(x,.685,z,.032,.089,.128,stone)
    box(x,.751,z-.043,.018,side>0?.061:.106,.019,ink)
    if(detail)box(x,.74,z+.038,.041,.018,.069,ink,0,side*.35)
    box(cx+side*.041,.69,cz+.067,.012,.104,.013,tile)
  }
  box(cx,.659,cz-.039,.12,.038,.128,0x796568)
  box(cx,.701,cz-.093,.114,.054,.024,stone)
  box(cx,.727,cz+.067,.126,.012,.013,tile)
  box(cx,.751,cz+.067,.142,.016,.018,ink)
  tree(cx-.088,cz+.033,.27,floor)

  // Ringo. Drifts, bent snow-covered branches and a red arched bridge.
  const [rx,rz]=provinces.Ringo
  for(const [u,v,s] of [[-.06,-.063,.59],[.057,.022,.37],[.088,-.056,.42]]){
    const x=rx+u,z=rz+v
    ball(x,floor,z,.145*s,.038*s,.137*s,snow)
    tree(x,z,s,floor,0x658495,true)
    if(detail)for(const side of [-1,1]){
      beam([x,floor+.11*s,z],[x+.114*s*side,floor+.179*s,z],.005,wood)
      ball(x+.111*s*side,floor+.177*s,z,.046*s,.023*s,.042*s,snow)
    }
  }
  for(const side of [-1,1])bend([[rx-.122,.651,rz+.07+side*.031],
    [rx-.057,.715,rz+.07+side*.031],[rx+.008,.651,rz+.07+side*.031]],.007,tile)
  for(let i=-3;i<=3;i++)box(rx-.057+i*.018,.653+.029*(1-i*i/9),rz+.07,.019,.01,.063,wood,0,-.17*i)

  // Hakumai. A roof with turned-up corners over an open timber gate.
  const [hx,hz]=provinces.Hakumai
  for(const side of [-1,1]){
    for(const d of [-1,1]){
      const x=hx+.045*d,z=hz+.074*side
      drum(x,floor,z,.013,.123,0x74433c,.012,8)
      drum(x,floor,z,.018,.021,stone,.016,8)
    }
    box(hx,.751,hz+.074*side,.152,.014,.023,wood)
    box(hx+.049*side,.736,hz,.024,.016,.189,wood)
  }
  const strips=detail?13:7
  for(let i=0;i<strips;i++){
    const u=i/(strips-1)*2-1
    const lift=.034*u**4
    for(const side of [-1,1])box(hx+.043*side,.791+lift,hz+.127*u,.114,.019,.269/strips,0x54557a,0,-.39*side)
    box(hx,.822+lift,hz+.127*u,.021,.022,.269/strips,ink)
  }
  for(let i=0;i<5;i++)box(hx+.052+i*.021,.658-i*.009,hz,.033,.024,.116,0xb3a99c)
  if(detail)for(const d of [-1,1])tree(hx-.046,hz+.102*d,.299,floor,0xbc4a46)

  // Udon. A terraced quarry, cut blocks and a walled work yard.
  const [ux,uz]=provinces.Udon
  box(ux,.686,uz+.117,.184,.094,.069,0x614d43)
  for(let j=-1;j<=1;j++){
    const x=ux+j*.061,h=.112+j*.028
    drum(x,.732,uz+.117,.023,h,0x433846,.016,8)
    if(detail)drum(x,.724+h,uz+.117,.019,.012,tile)
    box(x,.683,uz+.153,.037,.04,.008,gold)
  }
  for(let row=0;row<3;row++)for(let j=0;j<6;j++){
    const a=(j-2.5)*.49,r=.107+row*.026
    box(ux+Math.sin(a)*r,.646+row*.018,uz-Math.cos(a)*r,.064+row*.012,.029+row*.036,.037,
      [0x9e8777,0xb9a48f,0x8b7d77][row],-a)
  }
  for(const side of [-1,1]){
    const x=ux+side*.103,z=uz+.047
    box(x,.682,z,.042,.086,.041,wood)
    box(x,.739,z,.063,.043,.063,chalk)
    drum(x,.759,z,.063,.054,ink,.012,4,pi/4)
    if(detail)box(x,.744,z+.032,.045,.009,.007,ink)
  }
  for(let i=-4;i<=4;i++)if(i)box(ux+i*.022,.678,uz+.059,.019,.076,.017,0x75463b)
  if(detail)for(let i=0;i<6;i++)box(ux+(i%3-1)*.034,.659+Math.floor(i/3)*.033,uz-.038,.032,.032,.04,0xc1ac94)
  house(ux-.058,uz+.117,.293,floor,ink)
}

export function flowerCapital({detail,box,drum,beam}){
  // Leave a band of plaster and windows visible under each eave.
  for(let i=0;i<5;i++){
    const half=.132-i*.013,y=.616+i*.109,eave=half+.034
    box(.157,y+.046,-.012,2*half,.092,2*half,i?chalk:0xd36853)
    drum(.157,y+.077,-.012,eave*Math.SQRT2,.047,0x19526a,half*.74,4,pi/4)
    for(const side of [-1,1]){
      const edge=eave*side
      box(.157,y+.077,-.012+edge,2*eave,.009,.011,0x339193)
      box(.157+edge,y+.077,-.012,.011,.009,2*eave,0x339193)
      for(const d of [-1,1]){
        beam([.157+edge*.72,y+.091,-.012+d*eave*.72],[.157+edge*1.08,y+.102,-.012+d*eave*1.08],.007,gold)
        box(.157+side*half,y+.042,-.012+d*half,.014,.082,.014,tile)
      }
      if(detail)for(let j=-2;j<=2;j++){
        box(.157+j*.34*half,y+.048,-.012+side*half,.21*half,.031,.005,ink)
        box(.157+side*half,y+.048,-.012+j*.34*half,.005,.031,.21*half,ink)
      }
    }
  }
  drum(.157,1.171,-.012,.021,.113,gold,0,9)
}
