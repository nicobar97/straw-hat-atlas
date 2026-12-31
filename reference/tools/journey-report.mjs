import {createHash} from 'node:crypto'
import {appendFileSync,readFileSync,renameSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {journey} from '../../src/data/places.js'
import {playbackAt,sceneKey} from '../../src/data/playback.js'
import {landmarks} from '../../src/data/sea-chart.js'
import {appearancesFor} from '../../src/data/wardrobe.js'
import {reviews,regions} from './journey-notes.js'

const folder=new URL('../.work/',import.meta.url)
const read=file=>readFileSync(new URL(file,folder))
const standalone=process.argv.includes('--standalone')
const destination=new URL(standalone?'Journey-Audit-Portable.html':'Journey-Audit.html',folder)
const temporary=new URL(destination.href+'.tmp')
const media=[]
function asset(file){
  // Use relative links by default. The portable copy contains the same
  // evidence and can be opened locally without the working directories.
  const bytes=read(file)
  assert(bytes.length>2000&&bytes[0]===255&&bytes[1]===216,'Invalid JPEG '+file)
  media.push(file)
  return standalone?'#evidence-'+media.length:file
}
function appearance(name,id){
  return !id||id==='base'?'Standard':appearancesFor(name)?.[id]||id
}
function simulation(folder){
  const prefix='journey/'+folder+'/'
  const {timeline,errors}=JSON.parse(read(prefix+'results.json'))
  assert.deepEqual(errors,[])
  const globe=timeline.filter(b=>b.globe),chart=timeline.filter(b=>!b.globe)
  assert.equal(globe.length,chart.length)
  const shots=new Set(),digests=new Set()
  const capture=beat=>beat.frames.map(({file,x,y,t})=>{
    assert(/^[gc]\d+-\d+-\d+\.jpg$/.test(file))
    assert(Number.isFinite(x+y))
    shots.add(file)
    digests.add(createHash('sha256').update(read(prefix+file)).digest('hex'))
    return {image:asset(prefix+file),t,x:Math.round(2048+x*4096/3600),y:Math.round(1042.5+y*4096/3600)}
  })
  const scenes=globe.map((beat,i)=>{
    const {stop,label,kind,key,duration,hero,opponent,enemy,defender,costume}=beat
    const pair=chart[i]
    assert.equal(pair.stop,stop)
    assert.equal(pair.label,label)
    assert.equal(pair.kind,kind)
    for(const field of ['key','duration','hero','opponent','enemy','defender','costume']){
      assert.equal(pair[field],beat[field],folder+' '+stop+' '+field)
    }
    for(const b of [beat,pair])assert.deepEqual(b.frames.map(f=>f.t),[.18,.5,.82])
    const title=label||(kind==='sail'?'Sail to '+journey[stop+1].name:kind==='visit'?'Arrive at '+journey[stop].name:kind)
    const scene={stop,title,kind,key,duration,globe:capture(beat),chart:capture(pair)}
    if(kind==='fight')Object.assign(scene,{
      opponent,hero,costume,standard:defender==='base',form:appearance(enemy,defender)
    })
    return scene
  })
  assert.equal(shots.size,scenes.length*6)
  assert.equal(new Set(scenes.map(b=>b.stop)).size,journey.length)
  const fights=scenes.filter(b=>b.kind==='fight')
  return {scenes,frames:shots.size,distinct:digests.size,fights:fights.length,
    standard:fights.filter(b=>b.standard).length}
}
const original=simulation('original'),implemented=simulation('implemented')
assert.equal(implemented.frames,implemented.distinct)
assert.equal(reviews.length,journey.length)
const stops=journey.map(({id,name})=>{
  const [request,result,focus]=reviews[id]
  const keys=implemented.scenes.filter(b=>b.stop===id).map(b=>b.key)
  assert.deepEqual(keys,playbackAt(id).map(sceneKey),name+' needs a fresh simulation')
  assert(keys.includes(focus),name+' missing recommended scene')
  return {id,name,request,result,focus}
})
// At Syrup Village the original launch became the Merry handover. The
// old and new fights at Wano must be paired by strike, not opponent alone.
const matches=new Set()
for(const b of implemented.scenes){
  const kind=b.key==='merry'&&b.stop===4?'launch':b.kind
  const i=original.scenes.findIndex((o,i)=>!matches.has(i)&&o.stop===b.stop&&o.kind===kind&&
    (b.kind!=='fight'||(o.title===b.title&&o.hero===b.hero&&o.opponent===b.opponent)))
  if(i<0)continue
  matches.add(i)
  b.before=i
}
assert.equal(matches.size,original.scenes.length,'Unmatched original scenes')
const charts={
  source:asset('maps/xads181-ch1150.jpg'),
  before:asset('journey/atlas.jpg'),
  current:asset('journey/implemented/atlas.jpg')
}
const data={original,implemented,stops,regions,charts,landmarks:landmarks.length}
const template=readFileSync(new URL('./journey-report.html',import.meta.url),'utf8')
const html=template.replace('/*AUDIT_DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
const [body,end]=html.split('<!--OFFLINE_MEDIA-->')
assert(end)
writeFileSync(temporary,body)
if(standalone)for(const [i,file] of media.entries()){
  appendFileSync(temporary,'<script type="application/octet-stream" id="evidence-'+(i+1)+'">'+read(file).toString('base64')+'</script>\n')
}
appendFileSync(temporary,end)
renameSync(temporary,destination)
console.log(stops.length,'stops,',implemented.scenes.length,'scenes,',implemented.fights,'fights,',
  media.length,'validated images. Saved',destination.pathname)
if(process.argv.includes('--check')){
  const {checkReport}=await import('./check-journey-report.mjs')
  await checkReport(destination,data)
}
