const {chromium}=require('playwright');
;(async()=>{
let b=await chromium.launch({args:['--enable-gpu','--ignore-gpu-blocklist']}),p=await b.newPage({deviceScaleFactor:2,viewport:{width:1440,height:900}})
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
 z=origin[2]*(idealZoom(id)*1.12/origin[2])**dive
 z=z*(1.85/z)**out
 if(t>2&&t<15){resetOrbit(id);nav.yaw=.59;nav.tilt=.36;nav.panX=0}
 else resetOrbit()
 if(t>3.5&&selected!==id){current=selected=id;update()}
 document.querySelector("#dock").style.opacity=String(1-smooth((t-2.4)/.6));if(t>=9)document.querySelector("#panel").style.translate=(430*(1-smooth((t-9)/.55)))+"px 0";
 draw()
}
window.story=()=>choose(17,{reading:false})
function enter(id) {`)})})
for(const version of ['before','after']){
if(version==='before')await p.route('**/src/data/course.js*',async r=>{let response=await r.fetch();let body=await response.text();console.log(body.match(/17: \[.{0,45}/g));await r.fulfill({response,body:body.replace(/17: \[\s*-1\.42,\s*-0\.24,\s*-1\.32\s*\]/,'17: [-.58,1.15,-.44]')})})
else await p.unroute('**/src/data/course.js*')
await p.goto('http://127.0.0.1:4187/?lang=en');await p.waitForTimeout(1700)
await p.evaluate(()=>window.moveCamera(7));await p.waitForTimeout(1200)
await p.screenshot({path:__dirname+'/'+version+'.jpg',quality:98})
}
await b.close()})()
