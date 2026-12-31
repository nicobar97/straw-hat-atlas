import {form,sweep,stance,ink,surface} from './sculpt.js'
import {pi,sides} from '../shapes.js'

const skin=0xf0c29e,pink=0xb20759,lip=0x5d3882,hair=0x6246ac,gold=0xe6b845

function singer(h){
  h.ball(hair,0,.257,-.348,1.321,1.033,.782)
  for(let i=0;i<18;i++){
    const t=-2.103+.248*i
    h.ball(hair,1.23*Math.sin(t),.23+.941*Math.cos(t),-.059,.356,.393,.392)
  }
  form(h,skin,[[-1.27,0,0,0,.402],[-1.16,.403,.368,0,.239],[-.65,.728,.616,0,.105],[.173,.769,.731],[.741,.601,.59],[.937,0,0]])
  for(const s of sides){
    for(let i=0;i<5;i++)h.ball(hair,s*(.743+.098*i),.531-.25*i,.276,.182+.016*i,.234,.222)
    h.ball(ink,s*.354,.264,.654,.322,.211,.067).rotation.z=s*.293
    for(let j=0;j<10;j++){
      const a=j*pi/5
      h.rod(ink,[s*(.354+.162*Math.cos(a)),.264+.11*Math.sin(a),.679],[s*(.354+.481*Math.cos(a)),.264+.368*Math.sin(a)+.11*Math.cos(a),.645],.084,0,4)
    }
    h.ball('white',s*.343,.247,.721,.187,.062,.025).rotation.z=s*.207
    h.ball(ink,s*.297,.241,.75,.041)
    h.line(0x86583f,.012,[s*.064,.449,.665],[s*.036,.285,.733],[s*.095,.13,.737])
    h.line(0x86583f,.019,[s*.538,-.184,.562],[s*.558,-.478,.492],[s*.474,-.819,.486])
  }
  h.ball(skin,0,.041,.72,.093,.149,.112)
  h.ball(lip,0,-.583,.65,.497,.642,.132)
  h.ball(0x401023,0,-.571,.716,.427,.552,.106)
  h.ball(0xe16e83,0,-.592,.808,.342,.305,.069)
  for(const s of sides)for(let i=-2;i<=2;i++){
    h.box('white',i*.137,-.574+s*(.402-.019*i*i),.782,.152,.158,.061).rotation.z=-s*i*.216
  }
  for(let j=-2;j<=2;j++)h.line(0xa32a50,.009,[j*.059,-.336,.849],[j*.071,-.442,.878])
  for(let i=0;i<6;i++)h.ball(hair,(i-2.5)*.212,.884-.021*(i-2.5)**2,.421,.213,.215,.223)
  h.ball(0xb72d35,0,1.475,-.085,.435,.291,.418)
  for(let i=0;i<9;i++){
    const a=2*pi*i/9,x=Math.sin(a),z=Math.cos(a)
    h.ball(gold,.394*x,1.472,.392*z-.085,.056,.224,.056)
    h.rod(gold,[.229*x,1.719,.229*z-.085],[.324*x,1.946,.324*z-.085],.127,0,4)
  }
  h.drum(gold,0,1.709,-.085,.312,.341,.118)
}

export function ivankov(parent,{parts}){
  const [legs,p]=stance(parent,parts,1.69,1,1)
  const cape=(u,t)=>[(2*u-1)*(.694+1.414*t),3.774-2.845*t+.128*Math.cos(4*pi*u)*t,-.664-.42*t+.38*Math.max(0,1-t*6)+.091*Math.sin(5*pi*u)]
  surface(p,0xe6e1ee,44,28,cape,true)
  for(const s of sides){
    for(let i=-10;i<23;i++){
      const pts=[]
      for(let j=0;j<=32;j++){
        const u=(i+s*j*.25)/12
        if(u>=0&&u<=1)pts.push(cape(u,j/32))
      }
      if(pts.length>1)p.line(0x574858,.009,...pts)
    }
    const x=s*.817-.197
    form(legs,pink,[[0,.133,.16,x],[.095,.148,.246,x,.079],[.316,.105,.111,x],[.712,.223,.201,x+.094],[.796,.19,.179,x+.096]])
    legs.ball(pink,x+s*.113,.09,.157,.257,.088,.251)
    const thigh=(u,t)=>{
      const r=.194+.241*t
      return [x+.095+.106*t-s*.176*t+s*.117*Math.sin(pi*t)+r*Math.sin(u),.667+1.09*t,.229*Math.sin(pi*t)+r*Math.cos(u)]
    }
    surface(legs,0xc2988b,32,18,(u,t)=>thigh(2*pi*u,t))
    for(const k of sides)for(let i=0;i<10;i++)legs.line(ink,.009,...Array.from({length:21},(_,j)=>thigh(i*pi/5+k*j*.153,j/20)))
    legs.drum(ink,s*.666,1.617,.058,.431,.421,.077).rotation.z=s*.245
  }
  form(p,pink,[[1.484,.229,.277],[1.734,.967,.527],[2.198,1.032,.644],[2.949,.884,.598],[3.541,.754,.47]])
  p.ball(skin,0,2.898,.176,.741,.874,.552)
  for(const s of sides){
    p.rod(ink,[s*.326,2.413,.713],[-s*.318,2.997,.734],.046)
    p.ball(skin,s*.748,3.257,.151,.208,.204,.214)
    p.rod(pink,[s*.647,3.349,0],[s*1.78,4.118,-.18],.418,0,4)
  }
  p.ball(ink,0,2.733,.743,.213,.19,.048)
  for(const s of sides)p.ball(skin,s*.091,2.758,.791,.048)
  for(let i=-6;i<=6;i++)p.ball('white',i*.116,3.085+.009*i*i,.724-.009*i*i,.074)
  sweep(p,skin,[[-.667,3.322,.063,.193],[-1.262,2.825,.356,.157],[-1.434,2.751,.596,.137]])
  sweep(p,pink,[[-1.438,2.75,.579,.168],[-1.069,2.899,.962,.142],[-.649,3.222,1.214,.157]])
  p.rod(ink,[-.818,2.876,1.287],[-.469,3.49,1.303],.066,.099)
  p.ball(0xc3b995,-.469,3.49,1.303,.198)
  for(let i=-2;i<=2;i++)p.line(ink,.008,[-.469+i*.062,3.36,1.397],[-.469+i*.062,3.49,1.501-.012*i*i],[-.469+i*.062,3.62,1.397])
  for(let j=0;j<4;j++)p.ball(pink,-.71+j*.044,3.083+j*.069,1.348,.141,.064,.073)
  sweep(p,skin,[[.662,3.311,0,.194],[1.204,3.179,.073,.142],[1.747,3.004,.126,.118]])
  sweep(p,pink,[[1.632,3.056,.124,.167],[2.136,2.859,.163,.098],[2.39,2.85,.137,.116]])
  for(let j=0;j<5;j++)p.rod(pink,[2.314,2.85,.137],[j?2.804-.031*j:2.464,j?2.759+j*.091:2.551,.13],.063,.039)
  const head=p.group('Head',-.211,4.373,.367)
  head.rotation.z=.122
  singer(parts(head))
}
