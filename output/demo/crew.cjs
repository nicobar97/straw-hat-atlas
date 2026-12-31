const {chromium}=require('playwright');
;(async()=>{let b=await chromium.launch({args:['--enable-gpu']}),p=await b.newPage({deviceScaleFactor:4/3,viewport:{width:1440,height:900}});p.setDefaultTimeout(6000)
await p.goto('http://127.0.0.1:4187/reference/#0');await p.locator('[data-figure="Monkey D. Luffy"]').first().evaluate(e=>e.click());await p.waitForTimeout(1000);
await p.addStyleTag({content:'.figure-viewer {translate:260px 0!important} '})
let k=690
for(let [id,form,place,amount,label] of [[17,'look-east','Water 7','100,000,000','Base form'],[29,'g4','Dressrosa','500,000,000','Gear 4'],[32,'g5','Wano Country','3,000,000,000','Gear 5']]){
await p.selectOption('.figure-visit',String(id));if(id!==17)await p.selectOption('.form-picker',form,{force:true});await p.waitForTimeout(600)
if(id!==17){await p.locator(".figure-viewer button").filter({hasText:/^[−–-]$/}).first().evaluate(e=>e.click());await p.waitForTimeout(300)}
await p.evaluate(({place,amount,label})=>{
let m=document.querySelector('.figure-viewer');document.querySelector('#caption')?.remove()
let d=document.createElement('div');d.id='caption';d.style='position:fixed;left:-540px;top:28%;width:510px;text-align:left;color:#fff;font:600 24px system-ui;line-height:1.6;z-index:9999'
d.innerHTML='<span style="color:#63e2d4;letter-spacing:4px">MONKEY D. LUFFY</span><div style="font:bold 62px Georgia;margin:15px 0">'+place+'</div><span style="color:#ffda8b">'+label+'</span><div style="border-top:1px solid #ffffff44;margin:36px 0 15px;width:430px"></div><span style="letter-spacing:4px;font-size:18px">BOUNTY</span><div style="font:bold 60px Georgia;color:#ffda8b">'+amount+'</div>';m.style.overflow='visible';m.append(d)
}, {place,amount,label})
if(process.argv[2])await p.screenshot({path:'/tmp/c'+id+'.jpg'})
else for(let j=0;j<144;j++){
await p.evaluate(j=>{let s=document.querySelector('#caption').style;s.translate='0 '+Math.round(22*Math.max(0,1-j/22)**3)+'px'},j)
await p.screenshot({path:'/tmp/atlas60/'+(k++)+'.jpg',quality:94})}
}
await b.close()})()
