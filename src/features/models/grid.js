import {ownerLink} from './owners.js'
import {cascade} from '../../ui/motion.js'
import {collections} from '../../catalog/models.js'
import {mainAppearance} from '../../data/shapes.js'
import {lookFor} from '../../data/wardrobe.js'
import {thumbnail} from '../../viewer/thumbnail.js'
import {t} from '../../i18n/index.js'

export function createGrid(grid,onChange){
  const expanded=new Set()
  const cards=new Map()
  const sections=new Map(collections.map(({base,entries})=>{
    const grouped=base.type==='people'||base.type==='animals'
    const section=document.createElement('section')
    const variants=document.createElement('div')
    if(grouped){
      section.className='character'
      section.style.setProperty('--size',entries.length)
      const heading=document.createElement('h2')
      heading.id='heading-'+base.key
      const name=document.createElement('span')
      name.textContent=base.label
      heading.append(name)
      section.setAttribute('aria-labelledby',heading.id)
      variants.className='variants'
      section.append(heading,variants)
    }
    for(const item of entries){
      const card=document.createElement('a')
      card.className='card ui-card '+(item.form?'forms':item.type)
      card.href='#'+item.key
      const title=document.createElement('strong')
      title.textContent=grouped&&!item.form?t('Standard'):item.title
      card.title=title.textContent
      card.append(thumbnail(item),title)
      if(grouped)card.setAttribute('aria-label',base.label+' · '+title.textContent)
      else{
        const subtitle=document.createElement('small')
        subtitle.textContent=item.subtitle
        card.append(subtitle)
      }
      const look=lookFor(item.character,item.form)
      if(look){
        card.classList.add('outfit')
        if(look.power!=='base')card.classList.add('powered')
      }
      cards.set(item,{card})
      if(item.kind==='fruit'){
        // Keep owner links outside the model link for keyboard and touch users.
        const panel=document.createElement('div')
        panel.className='fruit-card ui-card'
        const names=document.createElement('small')
        item.history.forEach(({owner},index)=>{
          if(index)names.append(' · ')
          names.append(ownerLink(owner))
        })
        panel.append(card,names)
        variants.append(panel)
      }else variants.append(card)
    }
    // Match the viewer's standard-outfit form picker, keeping shapes under their parent.
    const primary=base.type==='people'?entries.filter(item=>item===base||
      !lookFor(item.character,item.form)&&mainAppearance(item.character,item.form)===item.form):[base]
    return [base,{grouped,variants,primary,node:grouped?section:variants.firstElementChild}]
  }))

  function render({groups,hits},compact){
    const results=[]
    const nodes=groups.map(({base,entries})=>{
      const {grouped,node,variants,primary}=sections.get(base)
      if(!grouped){
        cards.get(base).card.classList.toggle('match',hits.has(base))
        results.push(base)
        return node
      }
      const collapsed=compact==='subjects'?[base]:primary
      const collapsible=compact&&entries.length>collapsed.length
      const open=expanded.has(base)
      const visible=collapsible&&!open?collapsed:entries
      results.push(...visible)
      variants.replaceChildren(...visible.map(item=>{
        const {card}=cards.get(item)
        card.classList.toggle('match',hits.has(item))
        return card
      }))
      node.style.setProperty('--size',visible.length)
      const heading=node.querySelector('h2')
      heading.querySelector('button')?.remove()
      if(collapsible){
        const toggle=document.createElement('button')
        toggle.textContent=open?t('Collapse'):t('Show all appearances')+' ('+entries.length+')'
        toggle.setAttribute('aria-expanded',open)
        toggle.setAttribute('aria-label',base.label+' · '+toggle.textContent)
        toggle.onclick=()=>{
          const top=heading.getBoundingClientRect().top
          if(open)expanded.delete(base)
          else expanded.add(base)
          onChange()
          cascade(variants,4)
          window.scrollBy(0,heading.getBoundingClientRect().top-top)
          heading.querySelector('button')?.focus({preventScroll:true})
        }
        heading.append(toggle)
      }
      return node
    })
    grid.replaceChildren(...nodes)
    cascade(grid,5)
    return results
  }
  function reveal(item){
    const base=collections.find(group=>group.entries.includes(item))?.base
    if(!base||expanded.has(base)||cards.get(item).card.isConnected)return
    expanded.add(base)
    onChange()
  }
  return {cards,render,reveal}
}
