import {createServer} from 'vite'
import {chromium} from 'playwright'
import {execFileSync as run} from 'node:child_process'
import {mkdtempSync,symlinkSync,rmSync} from 'node:fs'
const b=await chromium.launch({args:['--enable-gpu','--ignore-gpu-blocklist']})
for(const hash of process.argv.slice(2)){
const root=mkdtempSync('/tmp/atlas-history-')
const id=run('git',['rev-list','--count',hash]).toString().trim()
console.log(id,hash)
run('sh',['-c','git archive "$1" | tar -xf - -C "$2"','sh',hash,root])
symlinkSync(process.cwd()+'/node_modules',root+'/node_modules')
const server=await createServer({root,configFile:false,server:{host:'127.0.0.1',port:4891,hmr:false},logLevel:'error',cacheDir:root+'/.vite'})
await server.listen()
const p=await b.newPage({viewport:{width:1024,height:902},deviceScaleFactor:1.5})
p.on('pageerror',e=>console.log(e.message))
await p.goto(server.resolvedUrls.local[0]);await p.waitForTimeout(3400)
await p.screenshot({path:'output/timeline/'+id+'.jpg',quality:98})
await p.close();await server.close();rmSync(root,{recursive:true})
}
await b.close()
