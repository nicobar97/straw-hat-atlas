import {wings} from './beasts.js'
import {emit} from './effects.js'
import {around,pi,sides} from './shapes.js'

export function equipment(parent,s,fist,d,grip=parent){
  const {has,parts,accent,top}=d
  const p=parts(parent)
  const prop=parts(grip).group('Equipment',...fist)
  const hand=parts(prop)
  const {ball,ring,box,rod,drum,line,star}=hand
  prop.rotation.z=-s*.193
  if(d.name==='Mr. 9'){
    if(has('bat')){
      rod('black',[0,-.18,0],[0,.184,0],.039)
      rod('silver',[0,.18,0],[0,.768,0],.039,.089)
      ball('silver',0,.768,0,.089,.061,.089)
      ball('silver',0,-.184,0,.058,.027,.058)
    }
    return
  }
  if(s===-1){
    if(has('bat mic candy')){
      rod('brown',[0,-.183,0],[0,.881,0],.035,has('bat')?.114:.048)
      if(has('mic'))ball('silver',0,.893,0,.129)
      if(has('candy')){
        ball('pink',0,1.04,0,.314,.314,.071)
        for(let i=1;i<=3;i++)ring('white',0,1.04,.054,.084*i,.019)
      }
    }
    if(has('bowWeapon harp')){
      line('gold',.048,[0,-.721,.13],[-.275,0,0],[0,.811,.136])
      const n=has('harp')?6:1
      for(let i=0;i<n;i++)rod('cream',[-.037*i,-.716+.102*i,.13],[-.037*i,.804-.094*i,.131],.008)
    }
    if(has('guitar')){
      for(const y of [-.25,.019])ball('tan',0,y,0,.247,.206,.098)
      box('brown',0,.381,0,.123,1.23,.073)
      ball('ink',0,-.127,.086,.091,.091,.033)
      for(let i=-1;i<=1;i++)rod('cream',[i*.026,-.29,.129],[i*.026,1,.079],.006)
    }
    if(has('plates'))for(let i=0;i<5;i++)drum('white',0,.168+i*.052,0,.264,.206,.041)
    if(has('scissors'))for(const j of sides){
      ring('gold',j*.085,-.05,0,.094,.023)
      rod('silver',[0,.089,0],[j*.263,.761,.077],.084,.001,4)
    }
    if(has('fan'))for(let i=-4;i<=4;i++)rod(i%2?'rose':'cream',[0,0,0],[Math.sin(i*.27)*.568,Math.cos(i*.27)*.568,0],.01,.094,4)
    if(has('vines snakes'))for(const j of sides){
      const x=j*.904,c=has('vines')?'green':'white'
      p.line(c,.068,[j*.319,.091,-.311],[x,.562,-.111],[x*1.27,1.196,-.266],[x*1.12,1.614,-.054])
      p.ball(c,x*1.12,1.614,0,.129,.114,.217)
      if(has('snakes'))p.ball('red',x*1.12,1.672,.187,.041)
    }
    if(has('gas'))around(9,(x,z,i)=>emit(p,'smoke',x*1.054,.284+.346*Math.cos(i*3),z*.7,.284,.317,'purple','lilac'))
    else if(has('spheres'))around(9,(x,z,i)=>p.ball('purple',x*1.054,.284+.346*Math.cos(i*3),z*.7,.141+.041*(i%3)))
    if(has('spider'))for(const j of sides)for(let i=-2;i<2;i++)p.line('ink',.07,[0,.111,0],[j*1.241,.396,i*.392],[j*1.715,-.977,i*.528])
    if(has('egg'))p.ball('white',0,-.221,0,.617,.594,.436)
    if(has('keys'))for(let i=-4;i<=4;i++){
      p.box('white',i*.102,.613,.372,.099,.296,.071)
      if(i%3)p.box('black',i*.102-.047,.669,.411,.042,.171,.033)
    }
    if(has('doctor')){
      p.line('silver',.022,[-.216,.901,.176],[-.267,.571,.319],[-.044,.378,.359],[.243,.561,.328],[.191,.917,.175])
      p.ball('silver',-.049,.369,.381,.095,.095,.026)
    }
    if(d.basePose&&d.name==='Dorry'){
      prop.rotation.set(-1.01,0,2.69)
      rod('brown',[0,-.309,0],[0,.294,0],.066)
      drum(0xb39462,0,.298,0,.23,.22,.069)
      box('silver',0,.968,0,.198,1.295,.056)
      rod('silver',[0,1.616,0],[0,1.926,0],.104,.003,4)
      return
    }
    if(d.name==='King'&&has('mask')){
      p.rod('wine',[-.685,.456,.247],[-.482,.923,.231],.047)
      p.drum('gold',-.685,.454,.247,.131,.131,.044)
      p.rod('ink',[-.685,.433,.247],[-.788,-.947,-.253],.071)
    }else if(has('triple sword dagger saber swords greatSword knife blade blades')){
      const n=has('triple')?3:has('swords')?2:1
      for(let i=0;i<n;i++){
        const handle=parts(prop).group('Blade',.13*i,0,.096*i)
        if(n>1)handle.rotation.z=.174*i
        const blade=parts(handle)
        const len=has('dagger knife')?.729:has('greatSword')?2.36:1.689
        const c=has('triple')?['white','wine','ink'][i]:'ink'
        const w=has('greatSword')?.193:.057
        blade.rod(c,[0,-.292,0],[0,.242,0],.044)
        for(let j=0;j<7;j++)blade.drum('gold',0,-.259+j*.069,0,.048,.048,.019)
        blade.drum('gold',0,.258,0,has('greatSword')?.394:.143,has('greatSword')?.388:.141,.05)
        if(n===1){
          blade.rod(has('greatSword')?'ink':'silver',[0,.283,0],[.093,len,0],w,.002,4)
          blade.line('white',.009,[-w,.28,0],[.019,len*.745,0],[.094,len,0])
        }else{
          blade.rod(c,[0,.28,0],[.104,len,0],.069,.053)
          for(const y of [.29,.384,len-.088,len])blade.drum('gold',.09*y/len,y,0,.072,.072,.034)
        }
      }
      if(d.basePose&&d.name==='Ryuma'){
        // Keep the katana at the obi, clear of the legs through the cut.
        prop.rotation.z=-2.039
        prop.rotation.x=-.12
        return
      }
      prop.rotation.z=n>1?.781:.418
      prop.rotation.x=n>1?-.424:.26
    }
    if(has('cane staff trident spear axe axes axeHand scythe spade jitte pipe fork brush hammer baton tonfa club flag slingshot')){
      const c=has('staff')?'sky':has('trident')?'gold':has('club')?'ink':'brown'
      const l=has('slingshot')?.421:has('cane')?.234:1.454
      rod(c,[0,has('slingshot club')?-.167:d.build==='tiny'?-.568:-.896,0],[0,l,0],.039,has('club')?.173:.038)
      for(const y of [-.167,.165,l])drum('gold',0,y,0,.054,.054,.044)
      if(has('club'))for(let i=0;i<5;i++)around(6,(x,z)=>rod('silver',[0,.72+i*.159,0],[x*.246,.72+i*.159,z*.246],.076,0))
      if(has('cane'))ball('gold',0,l,0,.092)
      if(has('trident fork spear brush spade'))for(const j of has('trident fork')?[-1,0,1]:[0]){
        rod('gold',[0,l-.236,0],[j*.168,l,0],.041)
        rod(has('brush')?'ink':'silver',[j*.168,l,0],[j*.168,l+.365-.11*Math.abs(j),0],.081,.002)
      }
      if(has('slingshot')){
        for(const j of sides)rod('green',[0,l,0],[j*.197,l+.294,0],.068,.038)
        line('brown',.024,[-.197,l+.294,0],[0,l+.196,-.266],[.197,l+.294,0])
      }
      if(has('axe axes axeHand scythe hammer'))box('silver',-.119,l-.1,0,.55,.291,.119)
      if(has('flag')){box('red',-.384,l-.13,0,.754,.531,.036);star('gold',-.38,l-.138,.032,.17)}
      prop.rotation.z=.321
    }
    if(has('rifle gun cannon')){
      box('brown',0,-.22,0,.145,.519,.139)
      drum('ink',0,.642,0,.066,.073,1.31)
      for(const y of [.163,.266,1.27])drum('gold',0,y,0,.084,.085,.047)
      ring('gold',.117,-.128,0,.09,.017)
      prop.rotation.z=.41
    }
    if(has('umbrella')){
      rod('gold',[0,-.151,0],[0,2.162,0],.021)
      drum(accent,0,2.15,0,.061,.803,.308,.98,9)
      prop.rotation.z=.478
    }
    if(d.name!=='Loki'&&has('whip chain chains'))line('brown',.027,[0,0,0],[-.306,-.823,0],[-.607,-.472,.318],[-.236,.672,.395])
    if(has('bottle mug meat')){
      drum('brown',0,.303,0,.149,.113,.461)
      ball(has('meat')?'brown':'white',0,.543,0,.189,.139,.193)
      if(has('meat'))rod('cream',[0,.442,0],[0,.801,0],.042)
    }
  }else{
    if(has('shield')){
      for(const [r,z,c] of [[.493,.114,'gold'],[.423,.165,'brown'],[.153,.209,'gold']])
        drum(c,0,.067,z,r,r,.089).rotation.x=pi/2
      around(10,(x,z)=>ball('silver',x*.367,.067+z*.367,.219,.026))
    }
    if(has('book paper cards scroll')){
      box('cream',0,.036,.091,.349,.474,.092)
      for(const z of [.032,.157])box(top,0,.036,z,.387,.494,.025)
      star('gold',0,.041,.19,.12)
    }
    if(has('ice')){
      around(11,(x,z,i)=>rod('ice',[x*.166,-.163,z*.167],[x*.309,.288+(i%3)*.153,z*.293],.104,.006))
      ball('sky',0,0,.097,.199)
    }else if(d.name==='King'&&has('flame')){
      around(7,(x,z,i)=>emit(p,'fire',x*.16,.967,-.331+z*.156,.203,.668+i%3*.164,'orange','yellow'))
    }else if(has('flame magma')){
      const edge=d.name==='Marco'?'sky':has('magma')?'red':'orange'
      around(9,(x,z,i)=>emit(hand,'fire',x*.178,-.172,z*.184,.159,.58+.17*(i%3),edge,'yellow'))
    }
    if(has('backpack'))p.box('blue',0,.64,-.411,.731,.747,.393)
    if(has('wings darkWings batWings swans')){
      const pair=p.group('Shoulder wings',0,.721,-.237)
      if(d.name==='King')pair.scale.set(.811,.944,.714)
      else pair.scale.set(.532,.644,.714)
      wings(parts(pair),has('darkWings batWings')?'ink':'white',has('batWings'))
    }
    if(has('drums'))for(let i=-2;i<=2;i++){
      const x=Math.sin(i*.959)*1.034,y=1.288+Math.cos(i*.959)*1.191
      p.ring('gold',x,y,-.365,.298,.038)
      p.ball('cream',x,y,-.365,.292,.292,.112)
      p.star('black',x,y,-.246,.171)
    }
    if(has('pigeon gull')){
      const y=has('gull')?2.63:1.153,x=has('gull')?0:.686
      p.ball('white',x,y,0,.153,.203,.146)
      p.ball('white',x,y+.188,.027,.123)
      p.rod('orange',[x,y+.189,.111],[x,y+.16,.246],.051,0)
      for(const j of sides)p.ball('ink',x+j*.054,y+.212,.129,.019)
    }
    if(has('ghosts'))for(const j of sides){
      p.ball('white',j*1.173,1.194,0,.173,.238,.163)
      for(const i of sides)p.ball('ink',j*1.173+i*.064,1.209,.151,.027)
    }
  }
}
