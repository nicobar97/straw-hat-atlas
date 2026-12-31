import {DatabaseSync} from 'node:sqlite'
import {createHash} from 'node:crypto'
import {mkdirSync, readFileSync, writeFileSync, existsSync, renameSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {places} from '../../src/data/places.js'
import {modelId} from '../../src/scene/models.js'
import {chromium} from 'playwright'

const root = fileURLToPath(new URL('../',import.meta.url))
const manifest = join(root,'sources.json')
const sources = JSON.parse(readFileSync(manifest,'utf8'))
const sites = places.filter(p=>p.id===modelId(p.id))
const [command='check',...args] = process.argv.slice(2)
const kinds = ['landscape','plan','detail','context']
const digest = data => createHash('sha256').update(data).digest('hex')
const https = url => new URL(url).protocol==='https:'
function requireValue(test,message) {
  if (!test) throw new Error(message)
}
function resolveSite(value) {
  const match = places.find(p=>String(p.id)===value || p.name.toLowerCase()===value?.toLowerCase())
  requireValue(match,'Use an exact atlas name or numeric stop ID')
  return sites.find(p=>p.id===modelId(match.id))
}
function checkSource(s) {
  requireValue(sites.some(p=>p.id===s.id) && kinds.includes(s.kind) && s.name.trim() &&
    (s.localOnly?s.url===null&&s.page===null:https(s.url)&&https(s.page)) && s.width>0 && s.height>0 &&
    /^[a-f0-9]{16}\.(png|webp|jpeg)$/.test(s.file) && s.file.startsWith(s.sha256.slice(0,16)),
    'Invalid reference '+s.file)
}

// A new image is imported only after visual review by the contributor.
async function add([site,kind,name,page,url,path,note]) {
  const {id} = resolveSite(site)
  requireValue(path && note?.trim() && kinds.includes(kind),
    'add ID KIND "Caption" PAGE_URL IMAGE_URL LOCAL_FILE "Modeling cue"')
  const data = readFileSync(path)
  const sha256 = digest(data)
  requireValue(!sources.some(s=>s.sha256===sha256 || s.url===url),'Already cataloged')
  const type = data.toString('ascii',1,4)==='PNG' ? 'png' :
    data.toString('ascii',8,12)==='WEBP' ? 'webp' : data.readUInt16BE()===0xffd8 ? 'jpeg' : null
  requireValue(type,'Use a PNG, JPEG or WebP')
  const browser = await chromium.launch()
  let size
  try {
    const tab = await browser.newPage()
    size = await tab.evaluate(async src=>{
      const img = new Image()
      img.src = src
      await img.decode()
      return {width:img.naturalWidth,height:img.naturalHeight}
    },'data:image/'+type+';base64,'+data.toString('base64'))
  } finally { await browser.close() }
  const file = sha256.slice(0,16)+'.'+type
  const source = {id,name,page,url,file,sha256,...size,kind,note}
  checkSource(source)
  writeFileSync(join(root,'images',file),data,{flag:'wx'})
  sources.push(source)
  sources.sort((a,b)=>a.id-b.id)
  writeFileSync(manifest+'.tmp',JSON.stringify(sources,null,2)+'\n')
  renameSync(manifest+'.tmp',manifest)
  console.log('Added',file)
}

if (command==='add') await add(args)
mkdirSync(join(root,'.work'),{recursive:true})
const db = new DatabaseSync(process.env.ATLAS_TEST_DB || join(root,'.work','atlas.sqlite'))
db.exec(`
  CREATE TABLE IF NOT EXISTS sites(id INTEGER PRIMARY KEY,name TEXT,region TEXT);
  CREATE TABLE IF NOT EXISTS images(file TEXT PRIMARY KEY,id INTEGER REFERENCES sites(id),
    caption TEXT,kind TEXT,page TEXT,url TEXT,sha256 TEXT UNIQUE,width INTEGER,height INTEGER,note TEXT);
  CREATE TABLE IF NOT EXISTS revisions(id INTEGER,pass TEXT,status TEXT,note TEXT,
    recorded TEXT DEFAULT CURRENT_TIMESTAMP);
  BEGIN IMMEDIATE;
  DELETE FROM images;
  DELETE FROM sites;
`)
const insertSite = db.prepare('INSERT INTO sites VALUES(?,?,?)')
const insertImage = db.prepare('INSERT INTO images VALUES(?,?,?,?,?,?,?,?,?,?)')
for(const p of sites) insertSite.run(p.id,p.name,p.region)
for(const s of sources) {
  checkSource(s)
  insertImage.run(s.file,s.id,s.name,s.kind,s.page,s.url,s.sha256,s.width,s.height,s.note||'')
}
db.exec('COMMIT')
const refs = id => sources.filter(s=>s.id===id)
const coverage = id => {
  const list=refs(id)
  return !list.length ? 'missing' : list.every(s=>s.kind==='context') ? 'context only' : list.length+' refs'
}
switch(command) {
  case 'add': break
  case 'check': {
    for(const s of sources) requireValue(digest(readFileSync(join(root,'images',s.file)))===s.sha256,'Changed file '+s.file)
    for(const p of sites) for(const angle of ['front','overhead','back','overview']) {
      requireValue(existsSync(join(root,'models',p.id+'-'+angle+'.png')),'Missing preview for '+p.name)
    }
    console.log(sites.length+' models, '+sources.length+' images, '+new Set(sources.map(s=>s.id)).size+' sites with references')
    for(const p of sites) if(!coverage(p.id).endsWith('refs')) console.log(p.id,p.name,coverage(p.id))
    break
  }
  case 'show': {
    const p = resolveSite(args[0])
    console.log(p.id,p.name,p.region,coverage(p.id),'\n'+p.story)
    console.log('http://localhost:4187/reference/#'+p.id,'\nreference/models/'+p.id+'-{front,overhead,back,overview}.png')
    for(const s of refs(p.id)) console.log('reference/images/'+s.file,s.name,'['+s.kind+']',s.note||'',s.page)
    console.table(db.prepare('SELECT pass,status,note,recorded FROM revisions WHERE id=? ORDER BY rowid DESC LIMIT 10').all(p.id))
    break
  }
  case 'queue': {
    requireValue(args[0]?.trim(),'queue PASS')
    const latest=db.prepare('SELECT status FROM revisions WHERE id=? AND pass=? ORDER BY rowid DESC LIMIT 1')
    const rows=sites.map(p=>({id:p.id,name:p.name,coverage:coverage(p.id),status:latest.get(p.id,args[0])?.status||'pending'}))
    console.log(JSON.stringify(rows.filter(row=>row.status!=='done'),null,2))
    break
  }
  case 'record': {
    const [site,pass,status,note]=args
    const {id}=resolveSite(site)
    requireValue(pass?.trim() && ['done','blocked','pending'].includes(status) && note?.trim(),'record ID PASS done|blocked|pending "Notes and evidence"')
    db.prepare('INSERT INTO revisions(id,pass,status,note) VALUES(?,?,?,?)').run(id,pass,status,note)
    console.log('Recorded',id,pass,status)
    break
  }
  default: throw new Error('Use check, show, add, queue or record')
}
db.close()
