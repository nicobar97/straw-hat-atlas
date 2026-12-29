import './audit-forms.mjs'
import {spawnSync} from 'node:child_process'
import {readFile,writeFile,rename,stat} from 'node:fs/promises'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'

// By default take a fresh set of full and face renders. For a reviewed batch,
// supply passes in chronological order, newest last, to merge correction passes.
const dir=resolve('reference/.work/cast')
const reportPath=dir+'/transformation-review.json'
const report=JSON.parse(await readFile(reportPath,'utf8'))
const passes=process.argv.slice(2)
for(const pass of passes)assert(/^[a-zA-Z0-9_-]+$/.test(pass),'Invalid pass name')
function run(bin,args,options={}){
  const rr=spawnSync(bin,args,{stdio:'inherit',...options})
  if(rr.error)throw rr.error
  if(rr.status!==0)throw Error(bin+' '+args[0]+' failed')
}
run(process.execPath,['tests/transformations.mjs'])
if(!passes.length){
  const pass='variants-'+Date.now()
  run(process.execPath,['reference/tools/form-batch.mjs'],{env:{...process.env,PASS:pass,FORMS:'variants',BASELINE:''}})
  passes.push(pass)
}
run(process.execPath,['reference/tools/export-characters.mjs','--forms'])
const paths=[]
for(const [name,row] of Object.entries(report)){
  row.verified=[]
  row.renders=[]
  row.models=[]
  for(const key of row.registered){
    const stem=name.replaceAll(' ','-')+'-'+key
    const model='forms/'+stem+'.glb'
    assert((await stat(dir+'/'+model)).size>0,model)
    const pair=pass=>['full','face'].map(view=>pass+'-'+view+'/'+stem+'.jpg')
    let renders
    for(const pass of [...passes].reverse()){
      const files=pair(pass)
      const found=await Promise.all(files.map(file=>stat(dir+'/'+file).then(s=>s.size>0,err=>{
        if(err.code!=='ENOENT')throw err
        return false
      })))
      if(found.some(Boolean)){
        assert(found.every(Boolean),'Incomplete render pair '+stem)
        renders=files
        break
      }
    }
    assert(renders,'Missing renders '+stem)
    row.renders.push(...renders)
    row.models.push(model)
    row.verified.push(key)
    paths.push(model,...renders)
  }
}
assert.equal(new Set(paths).size,paths.length)
await writeFile(reportPath,JSON.stringify(report,null,2))
const tmp='forms-'+Date.now()+'.zip'
run('zip',['-q',tmp,'transformation-review.json',...paths],{cwd:dir})
run('unzip',['-tq',tmp],{cwd:dir})
await rename(dir+'/'+tmp,dir+'/transformations.zip')
console.log('Packaged',paths.length/3,'models with both render sheets and the roster audit.')
