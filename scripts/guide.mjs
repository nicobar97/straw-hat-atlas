import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {creatorLinks} from '../src/ui/creator.js'
import {citations} from '../src/catalog/wiki.js'
import {places,journey,modelId} from '../src/data/places.js'
import {lore} from '../src/data/lore.js'
import {cast,memberships} from '../src/catalog/index.js'
import {models} from '../src/catalog/models.js'
import {detailsFor,formsFor} from '../src/data/transformations.js'

const origin='https://straw-hat-atlas.vercel.app'
const urls=new Set()
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slug=name=>name.normalize('NFKD').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const island=p=>'/guide/locations/'+slug(p.name)+'/'
const person=name=>'/guide/characters/'+slug(name)+'/'
const link=(url,label)=>`<a href="${escape(url)}">${escape(label)}</a>`
const list=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
const canonical=path=>`<link rel="canonical" href="${origin+path}">`
const description=text=>`<meta name="description" content="${escape(text)}">`
const modelKeys=new Set(models.map(m=>m.key))

for(const [path,summary] of Object.entries({
  '/':'',
  '/models/':'Explore 3D models of One Piece characters, transformations, ships and islands.',
  '/reference/':'Read the island stories and meet the crews of the One Piece world.'
})){
  const file='dist'+path+'index.html'
  const html=readFileSync(file,'utf8')
  writeFileSync(file,html.replace('</head>',canonical(path)+(summary?description(summary):'')+'</head>'))
  urls.add(path)
}

function page(path,title,summary,content){
  if(urls.has(path)||path.includes('//'))throw Error('Invalid guide URL '+path)
  urls.add(path)
  mkdirSync('dist'+path,{recursive:true})
  writeFileSync('dist'+path+'index.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · One Piece | Straw Hat Atlas</title>
${canonical(path)}${description(summary)}
<link rel="icon" href="/icons/flag.svg"><link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/guide.css"><link rel="stylesheet" href="/creator.css"></head>
<body><header><a href="/"><img src="/icons/flag.svg" width="36" height="36" alt="">Straw Hat Atlas</a>
<nav><a href="/guide/">Guide</a> <a href="/reference/">References</a> <a href="/models/">Models</a></nav></header>
<main><h1>${escape(title)}</h1>${content}</main>
<footer>${creatorLinks}Unofficial One Piece fan atlas · Contains spoilers · <a href="/">Explore the map</a></footer></body></html>`)
}

const people=[...cast.values()].sort((a,b)=>a.name.localeCompare(b.name,'en'))
const forms=c=>Object.entries(formsFor(c.name))
const sources=item=>[...citations(item)].map(([url,title])=>link(url,title+' · Fandom ↗')).join(' · ')
const visitName=p=>p.name+([17,21].includes(p.id)?' · First visit':modelId(p.id)!==p.id?' · Return':'')
const regions=[...new Set(journey.map(p=>p.region))]
page('/guide/','Atlas guide','Follow the Straw Hats’ route and explore One Piece islands, characters and transformations.',`
<p>Follow the crew from the East Blue to the New World. This guide contains story spoilers.</p>
<h2>The voyage</h2>
<nav>${regions.map(region=>link('#'+slug(region),region)).join(' ')}</nav>
${regions.map(region=>'<h3 id="'+slug(region)+'">'+escape(region)+'</h3><ol>'+journey.filter(p=>p.region===region).map(p=>'<li value="'+(p.id+1)+'">'+link(island(p),visitName(p))+'</li>').join('')+'</ol>').join('')}
<h2>Beyond the route</h2>${list(places.filter(p=>p.extra).map(p=>link(island(p),p.name)))}
<h2>Transformations</h2>${list(people.filter(c=>forms(c).length).map(c=>link(person(c.name)+'#forms',c.name)))}
<h2>Characters and companions</h2>${list(people.map(c=>link(person(c.name),c.name)))}`)

for(const p of places){
  const story=lore[p.name]
  page(island(p),visitName(p),p.story,`
  <small>${escape(p.region)} · ${escape(story.reading||'Story guide')}</small>
  <p>${escape(p.story)}</p><nav>${link('/?place='+p.id,'Show on map')} ${link('/reference/#'+p.id,'Open references')}</nav>
  ${p.extra?'':'<nav>'+[journey[p.id-1],journey[p.id+1]].filter(Boolean).map(next=>link(island(next),(next.id<p.id?'← ':'')+visitName(next)+(next.id>p.id?' →':''))).join(' ')+'</nav>'}
  <p>${sources(places[modelId(p.id)])}</p>
  <h2>${escape(story.title)}</h2>${story.events.map(e=>'<p>'+escape(e)+'</p>').join('')}
  ${story.characters?.length?'<h2>Characters</h2>'+list(story.characters.map(n=>link(person(n),n))):''}`)
}

for(const c of people){
  const stops=[...c.appearances,...c.related]
  const summary=c.name+' in One Piece · '+stops.slice(0,4).map(p=>p.name).join(', ')
  const groups=(memberships.get(c.name)??[]).map(g=>g.label).filter(Boolean)
  const section=(title,rows)=>rows.length?'<h2>'+title+'</h2>'+rows.map(p=>{
    const names=[c.name,...c.name.split(' ').filter(part=>part.length>=4)]
    const event=lore[p.name].events.find(text=>names.some(name=>text.includes(name)))
    return '<h3>'+link(island(p),p.name)+'</h3><p>'+escape(event||p.story)+'</p>'
  }).join(''):''
  const variants=forms(c).map(([key,label])=>{
    const detail=detailsFor(c.name,key)
    const id=c.id+'-'+key
    if(!modelKeys.has(id))throw Error('Missing model '+id)
    return '<h3>'+link('/models/#'+id,label)+'</h3><p>'+escape(detail.description)+'</p>'
  })
  page(person(c.name),c.name,summary,`
  <small>${escape(groups.join(' · ')||'One Piece')}</small>
  ${modelKeys.has(c.id)?'<p>'+link('/models/#'+c.id,'View 3D model')+'</p>':''}
  ${c.stats?.bounty?.minimum?'<p>Bounty · At least '+c.stats.bounty.minimum.toLocaleString('en-US')+' berries</p>':''}
  ${c.stats?.bounty?.amount?'<p>Bounty · '+c.stats.bounty.amount.toLocaleString('en-US')+' berries</p>':''}
  <p>${sources(c)}</p>
  ${variants.length?'<h2 id="forms">Transformations and techniques</h2>'+variants.join(''):''}
  ${section('Appearances',c.appearances)}${section('Related stories',c.related)}`)
}

for(const path of urls){
  const html=readFileSync('dist'+path+'index.html','utf8')
  for(const [,href] of html.matchAll(/href="(\/guide\/[^"#]*)/g)){
    if(!urls.has(href)||!existsSync('dist'+href+'index.html'))throw Error('Missing page '+href)
  }
}
writeFileSync('dist/tokens.css',readFileSync('src/ui/tokens.css'))
writeFileSync('dist/creator.css',readFileSync('src/ui/creator.css'))
writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls].map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')}
</urlset>\n`)
console.log('Sitemap:',urls.size,'URLs')
