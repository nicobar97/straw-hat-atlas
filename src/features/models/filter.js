import {mainAppearance} from '../../data/shapes.js'
import {normalize,characterFor} from '../../data/lore-search.js'
import {lookFor} from '../../data/wardrobe.js'
import {t} from '../../i18n/index.js'
import {collections,models} from '../../catalog/models.js'

const index=new Map(models.map(item=>{
  const terms=[item.category,item.name,item.label,item.subtitle,!item.form&&['people','animals'].includes(item.type)?t('Standard'):item.title,item.originalTitle,item.form,item.region,item.waters,
    ...item.affiliations.flatMap(g=>[g.label,t(g.label),g.category,t(g.category)])]
  if(item.history)terms.push(item.alias,...item.relations.map(h=>h.owner))
  if(item.deck)terms.push(item.alias,...item.deck)
  const look=lookFor(item.character,item.form)
  if(look){
    terms.push(look.early?'pre-timeskip':'post-timeskip','outfit')
  }
  const shape=item.form&&mainAppearance(item.character,item.form)!==item.form
  const kind=item.category==='Story appearances'?'scenes':shape?'shapes':look?'outfits':item.form?'forms':'base'
  terms.push(kind,kind==='forms'?'transformations':null)
  // Some techniques also belong to a specific outfit and era.
  const modes=[]
  if(kind!=='base'&&kind!=='outfits')modes.push(kind)
  if(look)modes.push('outfits',look.early?'early':'late')
  return [item,{modes,paired:look&&look.power!=='base',terms:terms.filter(Boolean).map(normalize)}]
}))

export function filterModels({q='',type='',wardrobe=''}){
  const person=characterFor(q)
  const words=q.split(/\s+/).map(normalize)
  const hits=new Set()
  const counts={'':0}
  const groups=[]
  const appearances={'':0,forms:0,shapes:0,scenes:0,outfits:0,early:0,late:0}
  for(const {base,entries} of collections){
    const exact=person&&base.character===person
    let found=false
    const selected=entries.filter(entry=>{
      const {terms,modes,paired}=index.get(entry)
      const hit=words.every(word=>terms.some(term=>term.includes(word)))
      if(hit){
        found=true
        if(q&&!person)hits.add(entry)
      }
      if(base.type!=='people')return true
      if(!exact&&!hit)return !wardrobe
      // Count choices before applying the appearance filter so switching stays possible.
      appearances['']++
      for(const mode of modes)appearances[mode]++
      if(wardrobe==='pairs')return paired
      return !wardrobe||modes.includes(wardrobe)
    })
    if(!exact&&!found)continue
    // Leaving Characters clears wardrobe, so All predicts that destination.
    counts['']++
    if(!selected.length)continue
    counts[base.type]=(counts[base.type]??0)+1
    if(!type||base.type===type)groups.push({base,entries:selected})
  }
  if(person)groups.sort((a,b)=>Number(b.base.character===person)-Number(a.base.character===person))
  return {groups,counts,appearances,hits,total:groups.reduce((sum,g)=>sum+g.entries.length,0)}
}
