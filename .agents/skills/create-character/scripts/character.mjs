// Run from the atlas root. Import the project's own modules so aliases and
// measurements never depend on a second roster or bundled version of Three.
import {existsSync,readFileSync,mkdirSync,writeFileSync,renameSync,unlinkSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {Box3,Vector3,Group} from 'three'
import {characterFor,normalize} from '../../../../src/data/lore-search.js'
import {characterGroups} from '../../../../src/data/character-groups.js'
import {lore} from '../../../../src/data/lore.js'
import {designs} from '../../../../src/scene/characters/designs.js'
import {builds} from '../../../../src/scene/characters/figure.js'
import {crew} from '../../../../src/scene/characters/crew/index.js'
import {workshop} from '../../../../src/scene/characters/shapes.js'

const root=fileURLToPath(new URL('../../../../',import.meta.url))
const src='src/scene/characters', registry=src+'/custom/index.js', entry=src+'/index.js'
const cast='reference/.work/cast'
const read=path=>readFileSync(path,'utf8')
const asset=type=>read(new URL('../assets/'+type+'.js',import.meta.url))
const groups=Object.entries(characterGroups).flatMap(([category,children])=>
  Object.entries(children).map(([label,names])=>({category,label,names})))
const usage='Usage: node .agents/skills/create-character/scripts/character.mjs group "Red Hair Pirates" | brief NAME | assign NAME [INSTRUCTIONS] | start NAME [human|creature] | check NAME | render NAME PASS | finish NAME'
function requireThat(condition,message){if(!condition)throw Error(message)}

function brief(name,file,custom){
  const memberships=groups.filter(g=>g.names.includes(name))
  const places=Object.keys(lore).filter(key=>[...lore[key].characters??[],...lore[key].connections??[]].includes(name))
  const index=cast+'/sources.json'
  const source=existsSync(index)?JSON.parse(read(index))[name]:null
  console.log('Canonical name:',name)
  console.log('Current builder:',crew[name]?'Straw Hat in '+src+'/crew/index.js':custom[name]?file:'generic')
  if(!crew[name]&&!custom[name])console.log('Planned builder:',file)
  console.log('Design:',designs[name])
  console.log('Groups:',memberships.map(g=>g.category+' / '+g.label).join(', ')||'See Animals and check the wiki classification')
  console.log('Places:',places.slice(0,8).join(', '),places.length>8?'(first 8)':'')
  console.log('Reference:',source?.file&&existsSync(cast+'/'+source.file)?cast+'/'+source.file:'No local portrait found',source?.page??'')
  console.log('Studies:',cast+'/studies/'+normalize(name)+'/')
  console.log('Output:',cast+'/models/'+name.replaceAll(' ','-')+'.glb')
}

// Only patch the known dispatch and an appendable registry. A different
// repository layout requires a human-readable diff, never a blind rewrite.
function start(name,file,custom,kind){
  requireThat(!crew[name]&&!custom[name]&&!existsSync(file),'Already bespoke or file exists. Inspect the existing builder and refine it in place.')
  kind??=Object.hasOwn(builds,designs[name].split(' ')[0])?'human':'creature'
  requireThat(['human','creature'].includes(kind),'Choose human or creature.')
  const template=asset(kind)
  const prior=read(entry), installed=existsSync(registry)
  const marker='export const custom={\n'
  const original=installed?read(registry):marker+'}\n'
  const hook='  const buildCustom=crew[name]??custom[name]'
  const branch='  if(crew[name]){\n    const parts=workshop()\n    crew[name](parts(root),parts)'
  const use="import {custom} from './custom/index.js'"
  const edited=installed?prior:use+'\n'+prior.replace(branch,hook+'\n  if(buildCustom){\n    const parts=workshop()\n    buildCustom(parts(root),parts)')
  requireThat(installed?prior.includes(hook)&&prior.includes(use):prior.includes(branch)&&!prior.includes('custom/index.js'),
    'Unrecognized dispatch. No files written. Use references/integration.md.')
  const slug=normalize(name),binding='build_'+slug
  requireThat(original.split(marker).length===2&&!original.includes(' '+binding+' '),'Registry differs. No files written. See references/integration.md.')
  const updated="import "+binding+" from './"+slug+".js'\n"+original.replace(marker,marker+'  '+JSON.stringify(name)+':'+binding+',\n')
  mkdirSync(src+'/custom',{recursive:true})
  const lock=src+'/custom/.register.lock'
  writeFileSync(lock,String(process.pid),{flag:'wx'})
  try{
    requireThat(prior===read(entry)&&installed===existsSync(registry)&&(!installed||original===read(registry)),'Registry changed. Run brief again.')
    writeFileSync(file,template,{flag:'wx'})
    try{
      replaceFile(registry,updated)
      if(!installed)replaceFile(entry,edited)
    }catch(error){
      if(existsSync(registry)&&read(registry)===updated){
        if(installed)replaceFile(registry,original)
        else unlinkSync(registry)
      }
      if(read(file)===template)unlinkSync(file)
      throw error
    }
  }finally{unlinkSync(lock)}
  console.log('Installed',kind,'study for',name,'in',file)
  console.log('Review',registry,installed?'':entry,'and customize the study before finishing.')
}

function replaceFile(path,contents){
  const temp=path+'.'+process.pid+'.tmp'
  writeFileSync(temp,contents,{flag:'wx'})
  try{renameSync(temp,path)}finally{if(existsSync(temp))unlinkSync(temp)}
}

function inspect(model){
  const bounds=new Box3().setFromObject(model,true),size=bounds.getSize(new Vector3())
  let meshes=0,triangles=0
  model.traverse(o=>{
    if(!o.isMesh)return
    meshes++
    const {index,attributes:{position,normal}}=o.geometry
    const label=o.name||o.parent.name||'mesh '+meshes
    requireThat(position?.count>0&&normal?.count===position.count,'Missing attributes on '+label)
    requireThat(o.matrixWorld.elements.every(Number.isFinite)&&o.matrixWorld.determinant()!==0,'Invalid transform on '+label)
    for(const a of [position,normal])requireThat(a.array.every(Number.isFinite),'Nonfinite vertex or normal on '+label)
    if(index)requireThat(index.array.every(i=>i<position.count),'Index out of range on '+label)
    for(let i=0;i<normal.count;i++){
      const n=Math.hypot(normal.getX(i),normal.getY(i),normal.getZ(i))
      requireThat(Math.abs(n-1)<.001,'Invalid normal at vertex '+i+' on '+label)
    }
    triangles+=(index?.count??position.count)/3
  })
  requireThat(meshes>10&&size.y>1&&size.toArray().every(Number.isFinite),'Invalid size or too few meshes. Check tests/characters.mjs.')
  const head=model.getObjectByName('Portrait')??model.getObjectByName('Head')
  const round=v=>Number(v.toFixed(3))
  const metrics={meshes,triangles,width:size.x,height:size.y,depth:size.z,lowestY:bounds.min.y,
    headHeight:head?.getWorldPosition(new Vector3()).y}
  console.table(Object.fromEntries(Object.entries(metrics).map(([k,v])=>[k,v===undefined?'no head anchor':round(v)])))
  if(Math.abs(bounds.min.y)>.06)console.warn('Inspect ground contact or the intended suspended pose.')
}

async function check(name,custom,final){
  const {createCharacter,disposeCharacter}=await import('../../../../src/scene/characters/index.js')
  const model=createCharacter(name)
  try{
    requireThat(model.name===name,'Incorrect root name.')
    inspect(model)
    if(custom[name]){
      // Confirm dispatch without relying on a recognisable color or mesh count.
      const probe=new Group(),parts=workshop()
      probe.name=name
      try{
        custom[name](parts(probe),parts)
        const signature=root=>{
          root.updateMatrixWorld(true)
          const meshes=[]
          root.traverse(o=>{
            if(o.isMesh)meshes.push([o.geometry.type,o.geometry.attributes.position.count,o.material.color.getHex(),o.matrixWorld.elements])
          })
          return JSON.stringify(meshes)
        }
        requireThat(signature(model)===signature(probe),'Custom builder differs from createCharacter. Check registration and deterministic geometry.')
      }finally{disposeCharacter(probe)}
    }
    if(final){
      requireThat(crew[name]||custom[name],'The generic fallback is still active.')
      if(custom[name]){
        const source=read(src+'/custom/'+normalize(name)+'.js')
        requireThat(!source.includes('ATLAS_STUDY'),'Study marker remains. Complete the reference and render review before removing it.')
        // Removing the two study comments by itself must never qualify a starter.
        const body=text=>text.split('\n').filter(line=>!line.trim().startsWith('//')).join('').replace(/\s/g,'')
        for(const kind of ['human','creature']){
          requireThat(body(source)!==body(asset(kind)),'Unmodified '+kind+' study. Build the assigned design before delivery.')
        }
      }
    }
  }finally{disposeCharacter(model)}
}

function run(script,args=[],env={}){
  return new Promise((ok,fail)=>{
    const child=spawn(process.execPath,[script,...args],{stdio:'inherit',env:{...process.env,...env}})
    child.on('error',fail)
    child.on('exit',(code,signal)=>code===0?ok():fail(Error(script+' failed '+(signal??code))))
  })
}

async function render(name,pass){
  requireThat(/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(pass??''),'Supply a fresh pass name such as before or pose-02.')
  const folder='studies/'+normalize(name)+'/'+pass
  const {createServer}=await import('vite')
  const server=await createServer({root,logLevel:'error',server:{host:'127.0.0.1',port:0,open:false}})
  try{
    await server.listen()
    const base=server.resolvedUrls.local[0]
    mkdirSync(cast+'/studies/'+normalize(name),{recursive:true})
    requireThat(!existsSync(cast+'/'+folder),'Pass exists. Choose a new name to preserve earlier renders.')
    mkdirSync(cast+'/'+folder)
    for(const view of ['body','face']){
      const PASS=folder+'/'+view
      await run('reference/tools/character-study.mjs',[name],{PASS,FACE:view==='face'?'1':'',ATLAS_URL:base})
      console.log(cast+'/'+PASS+'/'+name.replaceAll(' ','-')+'.jpg')
    }
  }finally{await server.close()}
}

async function main(){
  requireThat(resolve('.')===resolve(root),'Run this helper from the atlas repository root.')
  const [action,query,option,...extra]=process.argv.slice(2)
  requireThat(query&&extra.length===0&&(!option||['start','render','assign'].includes(action)),usage)
  if(action==='group'){
    const matches=groups.filter(g=>[g.category,g.label].some(key=>normalize(key)===normalize(query)))
    requireThat(matches.length,'Unknown category or subgroup. Check src/data/character-groups.js.')
    for(const group of matches)console.log(group.category+' / '+group.label+' ('+group.names.length+')\n'+group.names.join(' · '))
    return
  }
  const name=characterFor(query)
  requireThat(name&&Object.hasOwn(designs,name),'Unknown atlas character. Check aliases and references/integration.md before adding any cast data.')
  const file=src+'/custom/'+normalize(name)+'.js'
  const {custom}=existsSync(registry)?await import(pathToFileURL(resolve(registry)).href):{custom:{}}
  if(action==='brief')return brief(name,file,custom)
  if(action==='assign'){
    const existing=crew[name]||custom[name]
    console.log('Use $create-character in Straw Hat Atlas. Read .agents/skills/create-character/SKILL.md if skills are unavailable.')
    console.log('Complete only '+name+'. '+(option||'Match the atlas design to a consistent reference and state the chosen era.'))
    console.log(existing?'Refine the existing builder in place. Skip start.':'Capture a baseline before using start. Replace the neutral starter with character-specific geometry.')
    console.log('For human-like faces, open .agents/skills/create-character/references/face-proportions.md and its three images. Start with upper lids near 1/2, nose base near 3/4 and lips around 0.83 from crown to chin. Adapt to the character.')
    console.log('Preserve unrelated work. Inspect four angles and the face, verify the GLB and run the skill checks.')
    console.log('Return source and output paths, test results, assumptions and unresolved issues. Flag missing visual review.')
    console.log('')
    return brief(name,file,custom)
  }
  if(action==='start')return start(name,file,custom,option)
  if(action==='render')return render(name,option)
  requireThat(action==='check'||action==='finish',usage)
  await check(name,custom,action==='finish')
  if(action==='finish'){
    await run('tests/characters.mjs')
    await run('reference/tools/export-characters.mjs',[name])
    console.log(cast+'/models/'+name.replaceAll(' ','-')+'.glb')
  }
}
main().catch(error=>{console.error(error.message);process.exitCode=1})
