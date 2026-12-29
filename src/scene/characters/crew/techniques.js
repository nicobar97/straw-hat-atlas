import {runningLeg,runTrail} from './runner.js'
import {CircleGeometry} from 'three'
import {sides,shade} from '../shapes.js'
import {emit,hakiSparks} from '../effects.js'
import {sweep,form,limb,fist,ink,mix,shoe,brass} from './sculpt.js'
import {vapor,shoulder} from './gears.js'
import {thunder} from './feral.js'
import {knuckles} from './fourth.js'

const white=0xfffcfa,armor=0x21162c
const inflated=new Set(['balloon','giantballoon','jetshell','dawnballoon'])
export const tired=key=>key==='spent'||key==='aged'

export function specialLeg(p,parts,key,s,c,cloth,ratio){
  if(key==='runner'){
    runningLeg(p,parts,s,c,cloth,ratio)
    return true
  }
  const kick=['giantaxe','giantwhip','whip'].includes(key)
  if(!(kick&&s<0)&&key!=='rope'&&key!=='silhouette')return false
  const g=p.group('Kick',s*.18,3.89,0)
  g.scale.y=1.116/ratio
  const hip=[s*.18,3.89/g.scale.y,0]
  const q=parts(parts(g).group('Leg sweep',-hip[0],-hip[1],0))
  const axe=key==='giantaxe',large=kick&&key!=='whip'
  const dance=key==='silhouette'
  const knee=dance?[s*.32,hip[1]-(s<0?.08:1.04),s<0?1.26:-.23]:kick?[-1.28,hip[1]+(axe?1.31:.12),.51]:[s*.91,hip[1]-.71,s*.89]
  const end=dance?[s*.38,hip[1]-(s<0?1.19:1.42),s<0?1.02:-1.52]:kick?(axe?[-1.91,hip[1]+3.77,.698]:[-3.87,hip[1]+.51,1.141]):
    [s*1.39,hip[1]-1.55,s*1.19]
  limb(q,cloth,hip,knee,[[0,.274],[.43,.347],[.89,.322],[1,.155]])
  limb(q,white,hip,knee,[[.814,.342],[.903,.379],[1,.304]])
  limb(q,c,knee,end,[[0,.163],[.32,large?.493:.172],[.67,large?.547:.134],[1,large?.324:.117]])
  const foot=shoe(q,parts,end[0],end[2],s,c,'sandal',large?3.16:1.2)
  foot.position.y=end[1]
  if(dance)foot.rotation.x=s<0?.57:1.14
  foot.rotation.z=dance?0:axe?Math.PI:kick?-1.57:s*.97
  return true
}

function openHand(p,parts,at,s,c,size){
  const g=p.group('Open hand',...at),q=parts(g)
  g.scale.set(s*size,size,size)
  q.ball(c,0,0,0,.189,.223,.089)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.084,h=.446-.023*(i-1.1)**2
    sweep(q,c,[[x,.109,0,.056],[x*1.21,.273,.014,.047],[x*1.39,h,.055,.036],[x*1.4,h+.027,.061,0]])
  }
  sweep(q,c,[[-.081,-.107,0,.079],[-.2,-.019,.044,.061],[-.31,.134,.072,.044],[-.329,.156,.068,0]])
  q.line(shade(c,.56),.007,[-.112,.083,.061],[0,.058,.086],[.129,.097,.056])
  return g
}

function charge(p,at,size,kind){
  if(kind==='bolt'){
    // Link successive points on the knuckle rim so arcs turn with the fist.
    const point=(a,r,z)=>[at[0]+r*size*Math.cos(a),at[1]+r*size*Math.sin(a),at[2]+size*z]
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9
      const start=point(a,.79,.43)
      const end=point(a+.55,.93,.35)
      emit(p,kind,...start,size*.235,1,0x1960fe,white,end)
      if(i%2===0)emit(p,kind,...start,size*.194,1,0x359fff,white,point(a-.18,1.125,.61))
    }
    return
  }
  for(let i=0;i<15;i++){
    const x=at[0]+size*.66*Math.sin(i*2.4),z=at[2]-size*.29+size*.36*Math.cos(i*2.4)
    emit(p,kind,x,at[1]-.41*size,z,size*.459,Math.min(2.31,size*(1.34+.42*Math.sin(i))),0xff3411,0xffde55)
  }
}

function equipment(p,parts,head,key){
  const q=parts(head)
  if(key==='goggles'){
    for(const s of sides){
      const lens=q.group('Goggle',s*.184,-.039,.428)
      lens.rotation.y=s*.347
      const l=parts(lens)
      l.ball(0x4ab6e8,0,0,0,.167,.139,.043)
      l.ring(white,0,0,.016,.167,.028).scale.y=.852
      l.line(white,.012,[-.073,.008,.039],[-.041,.051,.041],[.021,.096,.033])
      q.line(white,.033,[s*.319,.015,.367],[s*.426,.088,.179],[s*.441,.213,-.048])
    }
    q.rod(white,[-.05,-.012,.501],[.05,-.012,.501],.024)
  }
  if(key==='baseball'){
    q.ball(0x263855,0,.318,0,.562,.451,.54)
    q.ball(0x334771,0,.131,.446,.519,.052,.364)
    q.star(brass,0,.354,.544,.127)
    for(const s of sides)q.ball(0x25334f,s*.459,.033,0,.118,.245,.242)
    const a=[.287,4.619,.659],b=[2.728,7.193,.477]
    limb(p,0x221f31,a,b,[[0,.099],[.024,.111],[.039,.064],[.32,.072],[.589,.124],[.921,.167],[.99,.153],[1,.001]])
    for(let i=0;i<10;i++)p.rod(0xe4cda1,mix(a,b,.055+i*.018),mix(a,b,.066+i*.018),.072)
    limb(p,brass,a,b,[[.815,.168],[.849,.169]])
  }
}

function skippingDragon(p){
  const path=Array.from({length:43},(_,i)=>{
    const a=i*Math.PI/42
    return [-2.32*Math.cos(a),4.84-3.63*Math.sin(a),.396+.69*Math.sin(a),.106+.056*Math.sin(a)]
  })
  sweep(p,0x4288b8,path)
  for(let i=1;i<42;i++){
    const [x,y,z,r]=path[i]
    p.ball(0x8bc4e2,x,y,z+r*.74,r*.75,r*.73,.064)
    p.rod(ink,[x,y,z],[x*1.084,y-.229,z-.106],.094,.002)
  }
  p.ball(0x4389b6,2.38,4.677,.507,.255,.235,.256)
  p.ball(0x72a9ce,2.484,4.556,.68,.204,.126,.222)
  for(const s of sides){
    p.ball(brass,2.38+s*.124,4.69,.713,.049)
    p.rod(0xffedcd,[2.38+s*.139,4.806,.49],[2.43+s*.272,5.139,.301],.074,.003)
    p.line(ink,.017,[2.44,4.56,.84],[2.51+s*.34,4.511,.854],[2.48+s*.461,4.693,.763])
  }
}

export function technique(p,parts,key,gear,head,c,cloth,bare,look){
  const fifth=gear==='g5',bulky=key==='muscle'
  if(gear==='g2'||key==='jetshell')vapor(p,'g2')
  if(key==='rope')skippingDragon(parts(parts(p.group('Skipping rope',0,4.84,.396)).group('Dragon',0,-4.84,-.396)))
  if(key==='runner'){
    runTrail(parts(p.parent.parent),parts)
    p.parent.rotation.x=.446
    p.parent.position.z-=3.89*Math.sin(.446)
    p.parent.position.y+=3.89*(1-Math.cos(.446))
  }
  if(key==='whip')p.parent.rotation.y=.689
  if(key==='rocket'){
    p.parent.rotation.x=.417
    p.parent.position.z-=1.57
    p.parent.position.y+=.333
  }
  if(key==='flat')p.parent.parent.scale.set(1.38,.29,1.25)
  if(key==='silhouette'){
    // A one-sided backdrop keeps the rear view of the figure unobstructed.
    const root=p.parent.parent
    root.userData.fixedBackdrop=true
    parts(root).mesh(new CircleGeometry(1,96),0xffecba,0,3.995,-2.61,3.266,3.266,1).name='Moon'
  }
  head.rotation.set(key==='runner'?-.54:key==='rocket'?-.44:fifth?-.11:-.051,key==='runner'?.264:key==='baseball'?-.621:-.177,.044)
  equipment(p,parts,head,key)
  if(tired(key)){
    p.parent.rotation.x=key==='aged'?(look?.has('tech')?.676:.895):.699
    p.parent.position.z-=3.89*Math.sin(p.parent.rotation.x)
    p.parent.position.y+=3.89*(1-Math.cos(p.parent.rotation.x))
    head.rotation.x=-p.parent.rotation.x+.047
    if(key==='aged'){
      head.scale.y*=1.108
      head.scale.x*=.988
      p.parent.scale.x*=.812
    }
    for(let i=0;i<12;i++)emit(p,'steam',.45*Math.sin(i),5.41,-.32,.18,.98,0xbabed6,white)
  }
  if(inflated.has(key)){
    const r=key==='dawnballoon'?2.04:key==='jetshell'?1.31:1.578
    const body=p.group('Inflated torso',0,4.51,0)
    body.scale.set(r,key==='jetshell'?1.21:1.32,r)
    const q=parts(body)
    q.ball(c,0,0,0,1)
    form(q,cloth,[[-.92,.427,.427,0,0,.49],[-.62,.819,.819,0,0,.74],[0,1.034,1.034,0,0,.79],[.61,.829,.829,0,0,.633],[.94,.39,.39,0,0,.59]],{folds:11,ripple:.011})
    if(fifth)for(const s of sides)q.line(0xb76653,.026,[s*.29,.61,.739],[0,.34,.951],[-s*.29,.053,.967])
    head.position.z=.487
    head.position.y+=.185
    if(key==='jetshell'){
      body.rotation.x=.54
      p.parent.rotation.x=.67
      p.parent.position.z-=2.41
      p.parent.position.y+=.84
      head.rotation.x=-.58
    }
  }
  const torso=p
  for(const s of sides){
    const a=[s*.489,5.34,0]
    const barrage=key.endsWith('gatling')
    const count=barrage?3:1
    for(let i=0;i<count;i++){
      const p=shoulder(torso,parts,s,a)
      let end=[s*.939,5.096,.526],b=[s*1.168,4.601,-.201],r=.207
      let haki=false,open=false
      if(barrage){
        haki=['hawkgatling','elephantgatling'].includes(key)
        r=key==='elephantgatling'?.886:.316
        end=[s*(1.56+(i===1?.96:.242)),5.031+(i-1)*(r*1.784+.388)+s*.159,2.36-i*.319]
        b=mix(a,end,.49)
      }else if(key==='grizzly'||key==='jetbazooka'||key==='cymbal'){
        open=key!=='grizzly'
        haki=!open
        r=haki?1.39:key==='cymbal'?1.05:.306
        end=[s*(haki?1.28:open&&key==='cymbal'?1.498:.463),4.856,2.34]
        b=[s*1.136,5.112,.697]
      }else if(['redhawk','redroc','thor','bajrang','star','jetpistol','partial','rocket'].includes(key)&&s<0){
        r=({redhawk:.401,redroc:1.31,thor:1.68,bajrang:12.4,partial:.863,star:.66,rocket:.544})[key]??.316
        haki=!['jetpistol','rocket','star'].includes(key)
        end=key==='bajrang'?[-9.21,24.64,.18]:[-1.249-r*.973,5.142+(key==='redroc'?1.226:0),2.589]
        b=mix(a,end,.423)
        if(['redhawk','redroc','star'].includes(key))charge(p,end,r*1.53,'fire')
        if(['thor','bajrang'].includes(key))charge(p,end,r,'bolt')
        if(key==='star')for(let j=0;j<6;j++)p.star(brass,end[0]+1.07*Math.sin(j*1.047),end[1]+1.07*Math.cos(j*1.047),end[2],.176)
      }else if(key==='baseball'){
        end=s<0?[.507,4.85,.644]:[.727,5.083,.626]
        b=s<0?[-.444,4.53,.575]:[1.28,4.666,.34]
      }else if(key==='goggles'){
        end=[s*.51,6.136,.406];b=[s*1.197,5.573,.217]
      }else if(key==='lightning'&&s<0){
        end=[-1.918,6.656,.608];b=[-1.413,5.806,-.127];thunder(p,end)
      }else if(bulky){
        b=[s*1.747,5.188,.02];end=[s*1.411,6.537,.36];r=.412
        p.ball(c,s*.379,5.214,.272,.485,.335,.225)
      }else if(inflated.has(key)){
        b=[s*1.72,5.05,.14]
        end=key==='dawnballoon'?[s*2.68,5.49,.513]:[s*2.07,key==='jetshell'?4.21:5.991,.423]
        open=key==='dawnballoon'
      }else if(tired(key)){
        const reach=key==='aged'&&look?.has('tech')
        b=reach?[s*.997,5.253,.21]:[s*.723,4.314,.466]
        end=reach?[s*1.476,s>0?5.89:5.107,.848]:[s*.647,3.71,1.289]
        if(reach){
          sweep(p,cloth,[[...a,.247],[...b,.236],[...mix(b,end,.81),.178],[...end,.173]])
          limb(p,brass,b,end,[[.74,.203],[.813,.206]])
          openHand(p,parts,end,s,0x7d1322,1.18).rotation.z=-s*.678
          continue
        }
        open=true
      }else if(key==='rope'){
        b=[s*1.48,5.291,-.139];end=[s*2.32,4.84,.396]
      }else if(key==='silhouette'){
        b=[s*.72,5.08,s*1.193]
        end=s>0?[.61,6.037,1.692]:[-.618,4.121,-1.624]
        r=.253
      }else if(key==='runner'){
        b=[s*.782,4.611,.05]
        end=[s*.847,4.739,.894]
        r=.246
      }else if(key==='rocket'){
        b=[s*1.181,5.02,s*.273];end=[s*1.441,5.136+s*.791,s*.787]
      }
      if(haki||key==='star'&&s<0)hakiSparks(p,end,r,barrage?6:11)
      if(key==='bajrang'&&s<0){
        // Keep the cuff short and inflate the forearm continuously from the
        // shoulder. The wrist penetrates the palm even at maximum rotation.
        limb(p,cloth,a,end,[[-.005,.217],[.014,.281],[.044,.246],[.051,.275]])
        limb(p,c,a,end,[[.036,.179],[.089,.196],[.134,.25]])
        limb(p,0x0b2052,a,end,[[.122,.256],[.188,.388],[.284,.569],[.374,.914],[.486,1.813],[.652,4.392],[.838,6.214]])
        knuckles(p,parts,end,r,s,.13,true)
        continue
      }
      if(key==='partial'&&s<0){
        sweep(p,armor,[[...a,.244],[...mix(a,b,.41),.506],[...b,.368],[...mix(b,end,.51),.546],[...end,.39]],32)
        for(let j=0;j<3;j++)limb(p,0xb51d38,b,end,[[.26+j*.088,.535],[.305+j*.088,.55]])
        knuckles(p,parts,end,r,s,.269)
        continue
      }
      const thick=bulky?.421:.179
      const sleeve=bulky?.34:.53
      if(!bare)sweep(p,cloth,[[s*.357,5.381,0,.202],[...a,thick*1.29],[...mix(a,b,sleeve),thick*1.31],[...mix(a,b,sleeve+.058),thick*1.26]])
      sweep(p,c,[[...mix(a,b,bare?0:.24),thick],[...mix(a,b,.56),thick*1.142],[...b,thick*.792],[...mix(b,end,.31),thick],[...end,thick*.651]])
      if(haki){
        limb(p,armor,b,end,[[0,thick*.81],[.22,Math.max(thick*1.1,r*.311)],[.74,r*.609],[1,r*.716]])
        knuckles(p,parts,end,r,s,-s*.266)
      }else if(open){
        const hand=openHand(p,parts,end,s,c,r*5)
        hand.rotation.y=key==='cymbal'?-s*.923:0
        if(tired(key))hand.rotation.z=Math.PI
      }else fist(p,parts,end,c,r*5,-s*.379).scale.x*=-s
    }
  }
  if(key==='silhouette'){
    head.rotation.set(-.244,0,0)
    p.parent.parent.traverse(o=>{
      if(o.isMesh&&o.name!=='Moon')o.material.color.setHex(0x080813)
    })
  }
}
