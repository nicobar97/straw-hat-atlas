import {Box3,Group,Vector3} from 'three'
import {workshop,sides,around,pi} from './shapes.js'
import {fist} from './crew/sculpt.js'
import {constructMove} from './move-constructs.js'
import {hakiSparks} from './effects.js'
import {strikeMove} from './move-strikes.js'

// Work in six units of stature, in the unposed model's coordinate frame.
// Keep the original root and its proportions intact, even on tiny animals.
export function sculptMove(body,move,miniature){
  const root=new Group()
  root.name=body.name
  root.userData.appearance=move.base+'~'+move.key
  root.add(body)
  body.animations.length=0
  const bounds=new Box3().setFromObject(body,true)
  const unit=(bounds.max.y-bounds.min.y)/6
  // Raised attacks and ground effects must not change the height guide.
  root.userData.moveStature=unit*6
  const stage=new Group()
  stage.name=move.label
  root.add(stage)
  stage.scale.setScalar(unit)
  stage.position.y=bounds.min.y
  stage.updateMatrixWorld()
  const parts=workshop(miniature),p=parts(stage)
  const {ball,rod,line,ring,box}=p
  const {sculpt:k,color:c}=move
  const groups=[]
  body.traverse(o=>{if(o.isGroup)groups.push(o)})
  const named=name=>groups.filter(g=>g.name===name)
  const point=(g,fallback)=>g?stage.worldToLocal(g.getWorldPosition(new Vector3())).toArray():fallback
  const hands=named('Hand').map(g=>point(g)).sort((a,b)=>a[0]-b[0])
  const h=hands.at(-1)??[.85,3.55,.55],l=hands[0]??[-.85,3.55,.55]
  const head=point(named('Head')[0]??named('Portrait')[0],[0,5,.3])
  const mouth=offset(head,0,-.22,.55)
  function offset([x,y,z],a,b,d){return [x+a,y+b,z+d]}
  function fade(m,a=.38){
    m.material=m.material.clone()
    Object.assign(m.material,{transparent:true,opacity:a,depthWrite:false})
    return m
  }
  function echo(x,color,scale=1){
    const copy=body.clone()
    copy.scale.multiplyScalar(scale)
    copy.position.x+=x*unit
    copy.traverse(o=>{
      if(!o.isMesh)return
      o.material=parts.material(color)
    })
    root.add(copy)
    return copy
  }
  function arc(color,at,r,start=-1.2,end=1.2,width=.21,tilt=0){
    const [x,y,z]=at
    let a
    for(let i=0;i<=18;i++){
      const t=i/18,u=start+(end-start)*t
      const b=[x+r*Math.cos(u),y+r*Math.sin(u),z+tilt*Math.sin(u)]
      if(i)rod(color,a,b,.005+width*Math.sin((i-1)*pi/18),.005+width*Math.sin(t*pi),6)
      a=b
    }
  }
  function bolt(a,b,color='yellow',w=.085){
    let prev=a
    for(let i=1;i<=7;i++){
      const v=a.map((n,j)=>n+(b[j]-n)*i/7+(i===7?0:(i%2?1:-1)*[.18,.12,.08][j]))
      rod(color,prev,v,w,w*.64,5)
      prev=v
    }
  }
  function flame(at,r,color='orange'){
    const [x,y,z]=at
    ball(color,x,y,z,r,r*1.14,r*.89)
    around(7,(a,b,i)=>rod(color,[x+a*r*.64,y,z+b*r*.64],[x+a*r,y+r*(1.55+i%3*.42),z+b*r*.83],r*.41,.005,7))
    ball(color==='sky'?'ice':'yellow',x,y-.1*r,z+.6*r,.65*r,.91*r,.39*r)
  }
  function burst(at,color,r=1){
    around(13,(a,b,i)=>rod(color,offset(at,a*r*.43,b*r*.43,0),offset(at,a*r*(1+i%3*.23),b*r*(1+i%3*.23),.24),.09*r,0,5))
    ball('butter',...at,.42*r)
  }
  function sword(a,b,color='silver'){
    const v=new Vector3(...b).sub(new Vector3(...a)).normalize()
    rod('ink',offset(a,-v.x*.46,-v.y*.46,-v.z*.46),a,.08)
    rod('gold',offset(a,-v.y*.3,v.x*.3,0),offset(a,v.y*.3,-v.x*.3,0),.055)
    rod(color,a,b,.116,.016,5)
    line('white',.019,offset(a,0,0,.1),offset(b,0,0,.015))
  }
  function cloud(at,color='navy'){
    for(let i=-2;i<=2;i++)ball(color,...offset(at,i*.48,i%2*.18,0),.61,.54-.08*Math.abs(i),.55)
  }
  function face([x,y,z],r){
    for(const s of sides)ball('ink',x+s*r*.35,y+.16*r,z,.1*r,.17*r,.07*r)
    line('ink',.044*r,[x-r*.3,y-.17*r,z],[x,y-.29*r,z],[x+r*.3,y-.17*r,z])
  }
  function palm(at,r,color='skin'){
    ball(color,...at,r,.96*r,r*.37)
    for(let i=-2;i<=2;i++){
      const a=offset(at,i*.33*r,.41*r,0),b=offset(at,i*.51*r,(2.3-.22*Math.abs(i))*r,0)
      rod(color,a,b,.19*r,.14*r)
      ball(color,...b,.14*r)
    }
  }
  function paw(at,r,color='pink'){
    fade(ball(color,...at,r,r*.79,r*.55),.64)
    for(let i=-1;i<=1;i++)fade(ball(color,...offset(at,i*r*.81,r*(1.08-.24*Math.abs(i)),0),r*.37),.7)
  }
  function beam(a,b,color){
    rod(color,a,b,.2,.34)
    fade(rod(color,a,b,.39,.61))
    burst(b,color,.88)
  }
  function spiral(at,color,r,height,turns=2){
    line(color,.085,...Array.from({length:43},(_,i)=>{
      const a=turns*2*pi*i/42
      return offset(at,Math.cos(a)*r,i*height/42,Math.sin(a)*r)
    }))
  }
  function shards(at,color,r=1,count=9){
    around(count,(x,y,i)=>{
      const m=box(color,...offset(at,r*x,r*y,i%3*.32),.34,.4+i%3*.14,.38)
      m.rotation.set(i*.75,i*.44,i)
    })
  }
  function punch(a,b,color,r=.8){
    rod(color,a,b,.23,r*.52)
    fist(p,parts,b,color,r*5,-1.34)
  }
  function rings(a,color,r=1){
    for(let i=0;i<4;i++)ring(color,...offset(a,i*.72,.16*i,i*.36),r*(.36+i*.26),.061).rotation.y=.8
  }
  function crack(at,color,r){
    around(7,(x,y)=>bolt(at,offset(at,x*r,y*r,.16),color,.047))
  }
  function hide(name){for(const g of named(name))g.scale.setScalar(.0001)}
  const ctx={body,stage,parts,p,k,c,h,l,head,mouth,named,hide,point,offset,fade,echo,arc,bolt,flame,burst,sword,cloud,face,palm,paw,beam,spiral,shards,punch,rings,crack}
  if(strikeMove(ctx)||constructMove(ctx)){
    moveSparks(move.key,ctx)
    return root
  }
  throw new Error('Missing move sculpture '+k)
}

// Use move identities rather than character eligibility or effect color.
// Several unrelated techniques share a sculpture (including lightning attacks).
// Ifrit's emitter is already attached to the raised leg on the source model.
function moveSparks(key,{p,h,head,mouth,offset}){
  const spark=(point,r,count)=>hakiSparks(p,point,r,count)
  const tip=[3.45,4.35,2.1]
  switch(key){
    case 'move-divine-departure':
      spark(h,.48)
      for(const s of sides)spark([3.34,3.8+s*1.72,1.1+s*.68],.32,7)
      break
    case 'move-kong-gun':spark([2,4.25,2.54],1.22);break
    case 'move-honesty-impact':spark(tip,1.16,16);break
    case 'move-galaxy-impact':
      spark(h,.52)
      spark([0,1.22,2.9],1.78,19)
      break
    case 'move-dead-mans-game':spark([.5,3.4,4],.65);break
    case 'move-king-of-hell-dragon-damnation':
      for(const s of sides)spark([s*2.35,3.71,1.36],.48)
      break
    case 'move-enma-test-cut':spark([-3.12,4.55,1.2],.54);break
    case 'move-paradise-totsuka':spark([0,3.55,2],.84);break
    case 'move-thunder-bagua':spark(tip,.56,15);break
    case 'move-hakai':spark(h,.48);spark([4.97,3.44,2.96],.78);break
    case 'move-liberation-nika-punch':case 'move-buzz-cut-mochi':
    case 'move-grilled-mochi':case 'move-shark-brick-fist':spark(tip,.94);break
    case 'move-power-mochi':
      for(const s of sides)for(let i=0;i<2;i++)spark([s*(2.51+i*.65),2.52+i*2.82,1.65],.78,7)
      break
    case 'move-sixteen-holy-bullets-god-thread':
      around(8,(x,y)=>spark([1.95*x,3.46+1.97*y,3],.19,4))
      break
    case 'move-bamboo-strike':spark(offset(h,2.4,2,1),.38);break
    case 'move-drill-dragon-nail':spark([2.5,.4,1.56],.55);break
    case 'move-drill-headbutt':case 'move-ulti-mortar':spark(offset(head,.33,.31,.73),.68);break
    case 'move-dragon-claw-dragon-breath':spark([2.5,.4,1.56],.61);break
    case 'move-stored-haki-release':spark([0,4,1],1.12,19);break
    case 'move-roar':spark(mouth,.86);break
  }
}
