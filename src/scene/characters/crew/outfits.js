import {around,shade,sides} from '../shapes.js'
import {brass,form,ink,strip,sweep} from './sculpt.js'

// Accessories use head-local coordinates. Different head shapes supply their
// own mount points, so they follow the portrait through a pose or idle clip.
export function headwear(p,look){
  const {has,top,trim}=look
  if(has('beasts')){
    p.drum(ink,0,.224,0,.513,.509,.097,.984)
    for(const s of sides){
      sweep(p,0xf6d5aa,[[s*.358,.27,0,.131],[s*.582,.334,.021,.111],[s*.698,.511,.068,.071],[s*.659,.752,.164,.002]])
      p.rod(brass,[s*.421,.281,.011],[s*.47,.294,.012],.132,.129)
    }
  }
  if(has('north')||has('armor')||has('gladiator')){
    const metal=has('gladiator')?brass:has('armor')?ink:0x655048
    form(p,metal,[[.104,.561],[.217,.568],[.476,.5],[.639,.368],[.728,.035]])
    p.drum(brass,0,.146,0,.579,.586,.106)
    around(14,(x,z)=>p.ball('cream',x*.584,.148,z*.584,.025))
    for(const s of sides){
      if(has('north'))sweep(p,'cream',[[s*.438,.35,0,.163],[s*.719,.343,0,.119],[s*.882,.528,0,.083],[s*.865,.835,0,.002]])
      else{
        for(let i=0;i<3;i++)p.box(metal,s*(.554+i*.042),.047-i*.104,0,.094,.143,.658).rotation.z=s*.334
        if(has('armor'))sweep(p,brass,[[0,.211,.58,.055],[s*.232,.389,.512,.062],[s*.468,.733,.31,.001]])
      }
    }
    if(has('gladiator'))for(let i=-6;i<=6;i++){
      const a=i*.22
      p.rod('red',[0,.211+.48*Math.cos(a),.48*Math.sin(a)],[0,.211+.94*Math.cos(a),.94*Math.sin(a)],.074,.136)
    }
  }
  if(has('cowboy')||has('hat')||has('chef')){
    const c=has('chef')||has('cowboy')?'white':top
    p.drum(c,0,.437,0,.448,.502,.45)
    p.ball(c,0,.672,0,.452,.122,.448)
    if(has('chef'))around(10,(x,z)=>p.ball(c,x*.347,.696,z*.347,.239,.262,.248))
    else{
      form(p,c,[[.19,.382],[.172,.59],[.151,.857],[.185,.879]],{distort:([x,y,z])=>[x,y+x*x*.215,z]})
      p.drum(trim,0,.332,0,.492,.516,.127)
    }
  }
  if(has('desert')||has('hood')||has('veil')){
    const cloth=has('hood')?top:has('veil')?'white':trim
    form(p,cloth,[[-1.42,.823,.72,0,-.22,1.31],[-.61,.632,.644,0,-.076,1.15],[.181,.571,.559,0,0,.867],[.529,.468,.414],[.697,.057,.055]],{folds:14,ripple:.033})
    if(has('desert'))for(let i=0;i<3;i++)p.ring(i===1?top:cloth,0,.26+i*.093,0,.546-i*.026,.066,true)
    if(has('veil'))around(14,(x,z)=>p.ball(brass,x*.475,.248,z*.526,.052))
  }
  if(has('bun')){
    p.drum(brass,0,.529,-.213,.175,.149,.206)
    p.ball(ink,0,.733,-.241,.281,.26,.279)
    p.rod(brass,[-.42,.457,-.115],[.524,.78,-.131],.027)
    p.ball(trim,.524,.78,-.131,.077)
  }
  if(has('bandana')||has('ninja')){
    form(p,top,[[.086,.51],[.289,.537],[.546,.384],[.67,.01]])
    for(const s of sides)p.rod(top,[.318,.186,-.429],[.78,.023+s*.178,-.777],.104,.011)
  }
  if(has('tech')){
    for(const s of sides){
      for(const [x,r,c] of [[.476,.224,ink],[.543,.199,trim],[.596,.102,top]])
        p.drum(c,s*x,-.041,0,r,r,.083).rotation.z=Math.PI/2
    }
    p.line(ink,.024,[-.54,-.068,.128],[-.521,-.271,.411],[-.217,-.287,.526])
    p.ball(trim,-.187,-.287,.526,.058)
  }
  if(has('beard')||has('gladiator')){
    for(let i=-5;i<=5;i++)p.ball('white',i*.067,-.461+.007*i*i,.354-.007*i*i,.113,.237-.022*Math.abs(i),.123)
  }
  if(has('shades')||has('goggles')){
    const y=has('goggles')?.27:-.043
    for(const s of sides){
      p.ring(brass,s*.187,y,.429,.149,.019)
      p.ball(ink,s*.187,y,.429,.146,.142,.042)
      p.line('white',.012,[s*.18,y+.068,.469],[s*.252,y+.031,.46])
    }
    p.rod(brass,[-.08,y,.426],[.08,y,.426],.021)
  }
  if(has('mask')){
    p.ball(brass,0,0,.437,.472,.524,.16)
    for(const s of sides){
      for(let j=0;j<3;j++)p.rod(brass,[s*.167,.144-j*.142,.426],[s*(.624+j*.081),.72-.457*j,.381],.168,.004,5)
      p.ring(ink,s*.189,-.041,.576,.147,.037)
      p.ball('ice',s*.189,-.041,.574,.143,.143,.039)
      p.line(ink,.021,[s*.317,-.202,.545],[s*.263,-.311,.548],[0,-.358,.568])
    }
    p.rod(brass,[0,.36,.448],[0,.925,.365],.151,.001,5)
    p.rod(brass,[0,-.108,.571],[0,-.064,1.155],.071,.031)
  }
}

export function mantle(p,look,y=5.52,w=.695,d=.441,length=3.51){
  const {has,top,trim}=look
  const cape=has('beasts')||has('cape')||has('desert')||has('north')||has('cold')
  const color=has('desert')||has('mask')?trim:has('north')?'brown':has('cold')?top:has('royal')?'wine':ink
  if(cape){
    const clasp=p.group('Cape clasp',0,y,0)
    const cloth=form(p,color,[[y-length,w*1.95,d*1.69,0,-d,1.563],[y-length*.6,w*1.61,d*1.45,0,-d*.76,1.465],
      [y-.4,w*1.12,d*1.04,0,-d*.26,1.173],[y,w,d,0,0,.779],[y+.149,w*.426,d*.661,0,0,.562]],
      {folds:15,ripple:.071,distort:([x,h,z],a,t)=>[x,h+.1*Math.cos(8*a)*(1-t),z]})
    cloth.position.y-=y
    clasp.add(cloth)
  }
  if(has('beasts')){
    around(27,(x,z,i)=>{
      const r=.096*w/.65
      sweep(p,i%2?0x393348:0x211c2c,[[x*w*.796,y+.096,z*d*.947,r],[x*w*.963,y-.077,z*d*1.11,r*1.41],[x*w*1.061,y-.294-.08*Math.cos(i*13),z*d*1.246,.002]],9)
    })
    for(const s of sides){
      p.ball(ink,s*w,y-.031,0,w*.294,.198,w*.342)
      for(let j=0;j<3;j++){
        const angle=j*.715
        p.rod('silver',[s*w*1.115,y+.083,.164-j*.169],[s*w*(1.296+.114*Math.cos(angle)),y+.339,.243-j*.261],w*.082,.001)
      }
    }
  }
  if(has('cold')||has('north')){
    around(26,(x,z,i)=>p.ball(i%3?'cream':'white',x*w*.879,y-.084*z,z*d,.174*w/.67,.146,.163))
  }
  if(has('tech')||has('zip')){
    p.drum(top,0,y+.021,0,w*.563,w*.609,.253,.826)
    p.drum(trim,0,y+.154,0,w*.576,w*.581,.048,.826)
  }
  if(has('ruffle')||has('wedding')||has('tie')||has('royal')){
    for(const s of sides)p.ball(has('wedding')?'black':trim,s*.104,y-.094,d,.134,.108,.062).rotation.z=s*.392
    if(has('ruffle'))for(let i=0;i<6;i++)p.ball('cream',0,y-.215-.085*i,d,.142-i*.011,.073,.067)
    p.ball(brass,0,y-.099,d+.064,.052)
  }
}

export function boot(p,x,z,c,r=1){
  p.ball(ink,x,.097*r,z+.093*r,.269*r,.099*r,.379*r)
  p.ball(c,x,.296*r,z+.087*r,.272*r,.262*r,.374*r)
  p.drum(c,x,.561*r,z,.273*r,.25*r,.486*r)
  p.drum(ink,x,.765*r,z,.285*r,.294*r,.102*r)
  p.box('ice',x,.574*r,z+.263*r,.178*r,.097*r,.03*r)
}

export function trimTorso(p,look,w=.557,d=.354){
  const {has,top,trim}=look
  if(has('beasts')){
    for(const s of sides){
      p.line('brown',.053,[s*.292,5.527,.226],[s*.226,5.234,d],[0,4.889,d*1.115],[-s*.321,4.364,d*.844])
      for(let j=0;j<4;j++)p.ball(brass,s*(.064+j*.051),4.983+j*.083,d*1.16-j*.011,.024)
    }
    p.drum(ink,0,4.124,0,w*.97,w,.228,d/w)
    p.box(brass,0,4.124,d+.013,.232,.173,.051)
    p.box(ink,0,4.124,d+.047,.158,.112,.037)
  }
  if(has('galley')){
    p.ring(trim,0,5.068,d,.164,.021)
    p.line(trim,.021,[.146,5.171,d],[-.041,5.171,d],[-.126,5.066,d],[-.067,4.963,d],[.087,4.963,d],[.087,5.067,d],[.01,5.067,d])
    for(const s of sides)p.rod(trim,[s*.157,5.067,d],[s*.346,5.161,d-.065],.029,.008)
  }
  if(has('skull')){
    p.ball('white',0,5.063,d+.065,.143,.132,.057)
    for(const s of sides)p.ball(ink,s*.061,5.064,d+.119,.037)
  }
  if(has('stripes')||has('bandage')||has('lace')){
    if(has('lace'))for(let i=0;i<4;i++)for(const s of sides)
      p.rod(trim,[s*.121,5.47-i*.134,d],[-s*.121,5.33-i*.134,d+.009],.015)
    else for(let j=0;j<6;j++){
      const t=j/5
      p.drum(has('bandage')?'cream':trim,0,4.231+t*1.126,0,w*(.816+.198*t),w*(.801+.196*t),.088,d/w)
    }
  }
  if(has('kimono')){
    for(const s of sides)strip(p,s<0?shade(trim):trim,[[s*.221,5.595,.201],[s*.22,5.236,d],[-s*.258,4.356,d*.84]],
      [[s*.325,5.55,.18],[s*.325,5.236,d*.93],[-s*.165,4.356,d*.89]])
    p.drum(trim,0,4.173,0,w*.944,w*.978,.391,d/w)
    p.drum(brass,0,4.128,0,w*.977,w*.997,.045,d/w)
  }
  if(has('pattern')||has('flowers')){
    for(const s of sides)for(let i=0;i<3;i++){
      const x=s*w*(i===1?.44:.594),y=4.513+i*.381+s*.087,z=d*(.663+i*.094)
      around(8,(a,b)=>p.ball(trim,x+a*.077,y+b*.077,z,.032,.066,.029).rotation.z=-Math.atan2(a,b))
      p.ball('brown',x,y,z+.016,.052)
    }
  }
  if(has('zip')||has('tech')||has('cold')){
    p.line(ink,.022,[0,3.98,d*.923],[0,4.52,d*.854],[0,5.211,d],[0,5.531,d*.86])
    p.box('silver',0,5.321,d+.011,.063,.133,.032)
    if(has('tech'))for(const s of sides){
      p.box(trim,s*w*.42,5.138,d*.969,.18,.108,.03)
      p.box(ink,s*w*.42,5.138,d,.113,.032,.019)
    }
  }
  if(has('armor')){
    for(let i=0;i<5;i++){
      const radius=w*(.91+i*.031)
      p.drum(has('steel')?'silver':top,0,4.37+i*.203,0,radius,radius+.036,.219,.696)
      p.drum(trim,0,4.278+i*.203,0,radius+.039,radius+.041,.044,.696)
    }
  }
  if(has('armor'))for(const s of sides)for(let i=0;i<4;i++){
    p.box(top,s*w*1.157,5.442-i*.129,0,w*.668,.164,d*1.84).rotation.z=-s*.149
    p.ball(brass,s*w*1.157,5.442-i*.129,d*.936,.039)
  }
  mantle(p,look,5.53,w*1.267,d*1.201)
}
