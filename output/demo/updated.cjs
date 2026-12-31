const {chromium}=require('playwright');
;(async()=>{
let b=await chromium.launch({args:['--enable-gpu','--ignore-gpu-blocklist']}),p=await b.newPage({deviceScaleFactor:4/3,viewport:{width:1440,height:900}})
p.on('pageerror',console.log)
await p.route('**/src/main.ts*',async r=>{let response=await r.fetch();await r.fulfill({response,body:(await response.text()).replace('function enter(id) {',`
let origin;
window.moveCamera=(t)=>{
 const smooth=a=>{a=Math.max(0,Math.min(1,a));return a*a*(3-2*a)}
 const id=17, dest=places[id]
 if(!origin)origin=[x,y,z]
 cancelAnimationFrame(frame);frame=0;
 const travel=smooth((t+.65)/4.3), dive=smooth((t-1.6)/3.7),out=0
 x=wrap(origin[0]+wrap(dest.x-origin[0])*travel);y=origin[1]+(dest.y-origin[1])*travel;
 z=origin[2]*(idealZoom(id)*1.23/origin[2])**dive
 z=z*(1.85/z)**out
 if(t>2&&t<15){resetOrbit(id);nav.yaw=-.48+1.52*smooth((t-3.6)/9.6);nav.panX=185*smooth((t-7.7)/1.4);nav.tilt=.94-.34*smooth((t-4)/4)}
 else resetOrbit()
 if(t>3.5&&selected!==id){current=selected=id;update()}
 document.querySelector("#dock").style.opacity=String(1-smooth((t-2.4)/.6));if(t>=9)document.querySelector("#panel").style.translate=(430*(1-smooth((t-9)/.55)))+"px 0";
 draw()
}
window.story=()=>choose(17,{reading:false})
function enter(id) {`)})})
await p.goto('http://127.0.0.1:4187/?lang=en');await p.waitForTimeout(2800)
for(let i of process.argv[2]?[0,90,160,220,270,300,330]:Array.from({length:780},(_,i)=>i)){
 if(i===540){await p.evaluate(()=>window.story());await p.waitForTimeout(900)}
 await p.evaluate(t=>window.moveCamera(t),i/60)
 await p.screenshot({path:'/tmp/atlasfixed/'+i+'.jpg',quality:94})
 if(i%30===0)console.log(i)
}
await b.close()})().catch(e=>{console.error(e);process.exit(1)})
