import {form,sweep,shoe,joint,ink} from './sculpt.js'
import {face} from './faces.js'
import {sides,shade,pi} from '../shapes.js'

const silk=0xffd0e5,gold=0xf9cd49,blue=0x75bbed,skin=0xffd4bd

export function standingVivi(root,{parts}){
  const legs=parts(root.group('Lower body')),p=parts(root.group('Upper body'))
  for(const s of sides){
    shoe(legs,parts,s*.245,0,s,silk,'heel',.77)
    legs.rod(skin,[s*.245,.155,0],[s*.221,3.98,0],.081,.181)
  }
  form(legs,silk,[[.114,.762,.541,0,-.076],[.341,.71,.537,0,-.051],[1.84,.534,.43],[3.56,.551,.447],[3.977,.476,.353],[4.21,.422,.313]],
    {folds:12,ripple:.057,segments:84,distort:([x,y,z],a,t)=>[x+.114*(1-t)**3,y+.064*Math.sin(9*a)*(1-t)**5,z]})
  form(p,silk,[[3.974,.481,.376],[4.231,.432,.341],[4.582,.327,.258],[4.941,.384,.319],[5.235,.438,.367],[5.488,.398,.247],[5.652,.181,.172]])
  p.drum(skin,0,5.735,0,.112,.139,.53)
  sweep(p,skin,[[0,5.391,.321,.009],[0,5.522,.214,.252,.062],[0,5.686,.057,.136,.081]])
  for(let i=0;i<18;i++){
    const a=2*pi*i/18,x=.477*Math.sin(a),z=.389*Math.cos(a),y=4.202-.308*Math.max(0,Math.cos(a))**4
    const tile=p.group('Belt',x,y,z)
    tile.rotation.set(0,a,i===0?.785:.38*Math.sin(2*a),'YXZ')
    const q=parts(tile)
    q.box(gold,0,0,0,.164,.193,.049)
    q.box(0xffe98a,0,0,.028,.113,.139,.017)
  }
  for(const s of sides){
    const shoulder=[s*.39,5.527,0],elbow=[s*.235-.203,4.604,.43],wrist=[s*.095-.445,5.583,.807]
    const arm=joint(p,parts,'Shoulder',...shoulder)
    sweep(arm,silk,[[s*.291,5.543,0,.114],[...shoulder,.166],[s*.387-.069,5.133,.176,.129],[...elbow,.109]])
    const [x,y,z]=elbow
    sweep(arm,silk,[[x,y+.19,z-.093,.114],[x,y,z,.139],[x-.025,y-.328,z,.126],[x-.084,y-.574,z+.051,.083],[x-.118,y-.64,z+.061,0]])
    for(const dy of [-.064,0,.064])arm.rod(gold,[s*.387-.069,5.099+dy,.183-dy*.48],[s*.387-.069,5.17+dy,.153-dy*.48],.146,.146)
    sweep(arm,skin,[[...elbow,.088],[x-.076,4.992,.623,.091],[...wrist,.053]])
    const hand=joint(arm,parts,'Hand',...wrist)
    hand.ball(skin,wrist[0]-.086,5.61,.841,.149,.052,.095)
    for(let i=0;i<4;i++){
      const end=wrist[0]-.236-.024*Math.sin(i)
      sweep(hand,skin,[[wrist[0]-.119,5.61,.786+i*.036,.024],[end,5.644,.791+i*.037,.019],[end-.033,5.728,.796+i*.037,.013]])
    }
  }
  const sprout=parts(p.group('Cactus',-.581,5.813,.833))
  sprout.ball(0x75b644,0,0,0,.137,.183,.118)
  for(const s of sides){
    sprout.ball(0x75b644,s*.126,-.041,0,.066,.123,.064).rotation.z=-s*.69
    sprout.ball(ink,s*.048,.053,.105,.013)
  }
  for(let i=0;i<7;i++)sprout.ball(0xf79635,-.137,.05*Math.cos(i),.064+.052*Math.sin(i),.043)
  const g=p.group('Portrait',0,6.17,.029),q=parts(g)
  g.scale.setScalar(.701)
  g.rotation.set(.103,-.336,.043)
  face(q,'Robin',skin,({pen,oval,fill,mouth})=>{
    for(const s of sides){
      const lid=(u,t)=>[s*(.064+.221*u),-.032+.032*(u-.5)+.086*t*Math.sin(pi*u)]
      fill('white',(u,t)=>lid(u,t*2-1),.01)
      oval(ink,s*.174,-.035,.059,.079,.014)
      oval(0x493544,s*.174,-.035,.044,.067,.017)
      oval('white',s*.174-.019,-.01,.016,.018,.021)
      pen(ink,.009,[0,.28,.53,.78,1].map(u=>lid(u,1)),.017)
      for(let j=0;j<3;j++){
        const [x,y]=lid(.712+.101*j,1)
        pen(ink,.005,[[x,y],[x+s*.031,y+.032]])
      }
      pen(0x575070,.007,[[s*.063,.095],[s*.209,.147],[s*.293,.117]])
    }
    pen(ink,.006,[[-.128,mouth+.029],[0,mouth],[.128,mouth+.035]])
  })
  q.ball(blue,0,.278,-.081,.464,.387,.469)
  q.ball(blue,0,.012,-.248,.433,.464,.291)
  for(const s of sides){
    q.ring(gold,s*.431,-.244,.151,.048,.014)
    sweep(q,blue,[[0,.472,.222,.074],[s*.24,.486,.246,.112],[s*.349,.153,.236,.071],[s*.33,-.573,.269,.044],[s*.298,-.884,.384,.031],[s*.361,-1.109,.467,0]])
  }
  for(let j=-4;j<=4;j++){
    const x=.084*j
    sweep(q,j%3?blue:shade(blue,.83),[[x*.68,.356,-.296,.146],[x+.142,-.167,-.401,.136],[x+.294,-.81,-.478,.135],
      [x+.182,-1.408,-.615,.149],[x+.356,-1.979,-.687,.156],[x+.19,-2.523,-.644,.125],[x+.324,-2.856+.114*Math.cos(j),-.538,0]])
  }
  for(const [x,y,color] of [[.46,.176,gold],[.526,.233,0xdf4331]]){
    for(let i=0;i<5;i++)q.ball(color,x+.067*Math.sin(i*1.257),y+.067*Math.cos(i*1.257),.046,.048)
    q.ball(0xe89532,x,y,.091,.044)
  }
}
