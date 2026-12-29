import {sides} from '../shapes.js'
import {form,limb,sweep,fist,mix,strip} from './sculpt.js'
import {joyHair,cloudMantle,shoulder} from './gears.js'
import {emit} from '../effects.js'

const black=0x100e1c,white=0xfffcfa

export function thunder(p,[x,y,z]){
  const points=[[x+.66,y+2,z],[x-.22,y+.56,z],[x+.28,y+.69,z],
    [x-.41,y-.92,z],[x+.08,y-.72,z],[x-.73,y-2.8,z]]
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],w=i%2?.13:.09
    p.rod(0x71bfff,a,b,i===1?.003:w,i===5?.001:w,5)
    p.rod(white,[a[0],a[1],z+.055],[b[0],b[1],z+.055],i===1?.001:w*.69,i===5?.001:w*.69,5)
    emit(p,'bolt',...a,.31,1,0x287eff,white,b)
    if(i%2)emit(p,'bolt',...a,.29,1,0x457aff,white,[a[0]+(i===3?.79:-.78),a[1]-.57,z+.21])
  }
}

// The palm grips the back of a convex cloud disk. Local +Z faces the viewer.
function cloudShield(arm,parts,hand){
  const guard=arm.group('Cloud shield',...hand)
  guard.rotation.set(-.19,.47,-.22,'YXZ')
  const p=parts(guard),mist=0xf6faff,shadow=0xc4d2ec
  p.ball(shadow,0,0,.353,.956,.969,.246)
  p.ball(mist,0,0,.441,.92,.941,.298)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,x=Math.cos(a),y=Math.sin(a)
    const r=.224+.047*Math.sin(5*a+.6)
    p.ball(i%3?mist:0xe6ecff,x*.819,y*.819,.411,r,r,.201)
    emit(p,'cloud',x*.942,y*.942,.373,r*.92,r,shadow,white)
  }
  for(const [x,y,s] of [[-.73,.48,-1],[-.21,.78,1],[.47,.69,1],[.8,.26,1],[.78,-.46,-1]]){
    sweep(p,mist,[[x,y,.431,.192],[x+s*.104,y+.206,.42,.154],
      [x+s*.06,y+.379,.361,.098],[x+s*.201,y+.569,.289,0]])
  }
  const spiral=Array.from({length:29},(_,i)=>{
    const t=i/28,a=t*9.44-.92,r=.74*(1-t)+.043
    return [r*Math.cos(a),r*Math.sin(a),.441+.298*Math.sqrt(1-(r/.92)**2),.068*(1-t)+.012]
  })
  sweep(p,shadow,spiral)
  sweep(p,white,spiral.map(([x,y,z,r])=>[x-.014,y+.026,z+.012,r*.91]))
}

function muzzle(p,parts){
  p.ball(black,0,0,0,.485,.563,.454)
  p.ball(black,0,-.234,.252,.476,.32,.29)
  for(const s of sides){
    p.ball(black,s*.455,-.078,0,.156,.185,.102)
    p.ball(0x413453,s*.489,-.071,.048,.095,.123,.066)
    const eye=p.group('Ring eye',s*.184,.039,.423)
    eye.rotation.set(0,s*.39,s*.29)
    const q=parts(eye)
    q.ball(white,0,0,0,.152,.093,.027)
    q.ring(black,0,0,.024,.069,.012)
    q.ball(black,0,0,.028,.032,.045,.009)
    p.line(white,.009,[0,-.159,.536],[s*.036,-.129,.534],[s*.068,-.095,.523])
    p.line(white,.009,[s*.297,-.111,.46],[s*.347,-.083,.427],[s*.373,-.069,.402])
  }
  p.line(white,.009,[0,-.159,.536],[0,-.19,.544],[0,-.233,.546])
  const lip=(x,bottom)=>[x,(bottom?-.412:-.235)+(bottom?1.06:.45)*x*x,.557-.694*x*x-(bottom?.044:0)]
  for(let i=0;i<9;i++){
    const x=-.36+i*.08
    for(const lower of [false,true]){
      const a=x+(lower?.04:0)
      if(a>.284)continue
      const tip=mix(lip(a+.04,lower),lip(a+.04,!lower),.72)
      tip[2]+=.022
      strip(p,white,[lip(a,lower),lip(a+.078,lower)],[tip,tip])
    }
  }
  p.line(white,.011,[.27,-.128,.48],[.294,-.09,.466],[.302,-.063,.45])
  joyHair(p)
  for(const s of sides){
    sweep(p,white,[[s*.34,.326,.047,.155],[s*.54,.259,.091,.119],[s*.643,.427,.167,.089],
      [s*.537,.488,.218,.048],[s*.516,.414,.249,0]])
  }
  for(const s of sides)for(let i=0;i<3;i++){
    const x=s*(.17+.125*i)
    sweep(p,white,[[x,.22,.21,.156],[x*1.3,.429,.227,.162],[x*1.55,.61,.077,.124],
      [x*1.48,.85-i*.086,-.073,.089],[x*1.71,1.1-i*.083,-.18,0]])
  }
}

// The upper body uses the same shoulder space as the white cloud mantle.
export function feral(parent,parts,armed){
  const p=parts(parent.group('Feral Nika',0,-1.59,0))
  form(p,black,[[3.71,.41,.29],[4.32,.391,.281],[4.93,.572,.338],[5.34,.687,.345],[5.53,.511,.262],[5.83,.223,.201]])
  for(const s of sides){
    sweep(p,white,[[s*.34,5.32,.294,0],[s*.163,5.088,.344,.052],[0,4.939,.354,.102],[-s*.16,4.75,.315,.041],[-s*.267,4.572,.26,0]])
    for(let i=0;i<3;i++)p.line(0x695a82,.009,[s*(.28+i*.069),5.31,.31],[s*(.39+i*.06),5.36,.282],[s*(.46+i*.06),5.41,.228])
  }
  const head=p.group('Portrait',0,5.986,.219)
  head.rotation.set(.138,-.139,-.161)
  head.scale.setScalar(1.19)
  muzzle(parts(head),parts)
  cloudMantle(p,true)
  const tail=parts(parts(p.group('Curled tail',0,3.8,-.157)).group('Tail sweep',0,-3.8,.157))
  sweep(tail,black,[[0,3.8,-.157,.17],[.53,3.36,-.871,.161],[1.67,2.964,-1.08,.146],
    [2.41,3.59,-.98,.139],[2.46,4.32,-.744,.139],[2.031,4.532,-.66,.127],
    [1.804,4.256,-.584,.114],[1.946,4.042,-.518,.088],[2.09,4.123,-.491,0]],28)
  form(p,white,[[3.52,.38,.32],[3.77,.541,.381],[4.066,.432,.318]],{folds:18,ripple:.062})
  for(let j=0;j<4;j++)p.line(0xbbb5d4,.014,[-.464,3.77+.06*j,.19],[0,3.756+.072*j,.375],[.454,3.89+.05*j,.154])
  p.ball(white,.484,3.89,.137,.191,.155,.171)
  for(const s of sides){
    sweep(p,white,[[.463,3.84,.151,.117],[.783,3.72,.124,.141],[1.06,3.67+s*.14,-.143,.124],[1.47,3.82+s*.19,-.348,0]])
    const knee=s<0?[-1.056,3.69,.781]:[.926,2.809,.192]
    const ankle=s<0?[-.71,2.41,1.213]:[1.261,1.847,-.163]
    const hip=[s*.172,3.708,0]
    limb(p,white,hip,knee,[[0,.312],[.31,.448],[.66,.399],[.91,.427],[1,.277]])
    limb(p,0xdedff2,hip,knee,[[.83,.405],[.91,.451],[1,.412],[1.08,.26]])
    sweep(p,black,[[...knee,.271],[...mix(knee,ankle,.32),.253],[...mix(knee,ankle,.79),.145],[...ankle,.135]])
    const foot=p.group('Bare foot',...ankle)
    foot.rotation.x=s<0?-1.045:.26
    const f=parts(foot)
    f.ball(black,0,-.076,.071,.18,.139,.29)
    for(let j=0;j<5;j++){
      const x=s*(j-2)*.083
      f.ball(black,x,-.107,.351-j*.019,.054,.063,.133-j*.009)
      f.ball(0x5a526d,x,-.056,.414-j*.022,.028,.012,.042)
    }
    const a=[s*.557,5.304,.008],b=[s*1.358,5.642,-.112]
    const hand=[s*1.837,armed?(s<0?6.414:5.594):6.72,.519]
    const arm=shoulder(p,parts,s,a)
    sweep(arm,black,[[...a,.241],[...mix(a,b,.36),.252],[...b,.154],[...mix(b,hand,.54),.213],[...hand,.141]],24)
    limb(arm,white,b,hand,[[.633,.212],[.72,.246],[.78,.208]])
    fist(arm,parts,hand,black,armed&&s>0?2.45:1.75,s*.39).scale.x*=-s
    if(armed&&s<0)thunder(arm,hand)
    if(armed&&s>0)cloudShield(arm,parts,hand)
  }
}
