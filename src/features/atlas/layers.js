import {habitats} from '../../data/wildlife.js'
import {t} from '../../i18n/index.js'

export function showLayers({world,panel,show,options,findAnimal,onChange,about}){
  const $=selector=>panel.querySelector(selector)
  const layers={safe:'Hide future stops',route:'Straw Hat route',names:'Location names',regions:'Seas and regions',extra:'Other islands'}
  if(world)layers.wildlife='Sea life'
  layers.motion='World animation'
  const tip=t('Turn off for precise dragging and no spin after release.')
  show('layers',`<h2>${t('Map layers')}</h2>`,`<div class="detail">
    ${Object.entries(layers).map(([k,v])=>`<label>${t(v)}<input type="checkbox" data-key="${k}" ${options[k]?'checked':''}></label>`).join('')}
    ${world?`<label title="${tip}">${t('Globe acceleration')}<input type="checkbox" data-key="acceleration" aria-describedby="accelerationTip" ${options.acceleration?'checked':''}></label>
    <small id="accelerationTip">${tip}</small>
    <button class="surface" id="findLife"><i data-lucide="locate-fixed"></i>${t('Find sea life')}</button>`:''}
    <button class="surface" id="about"><i data-lucide="info"></i>${t('About this atlas')}</button></div>`)
  if(world)$('#findLife').onclick=()=>{
    show('wildlife',`<h2>${t('Find sea life')}</h2>`,`<div class="scroll">
      ${habitats.map(h=>`<button><span class="symbol"><i data-lucide="locate-fixed"></i></span>
        <span>${t(h.name)}<small>${t(h.waters)}</small></span></button>`).join('')}
    </div>`)
    panel.querySelectorAll('.scroll button').forEach((el,i)=>el.onclick=()=>{
      findAnimal(habitats[i])
    })
  }
  panel.querySelectorAll('input').forEach(el=>el.onchange=()=>{options[el.dataset.key]=el.checked;onChange()})
  $('#about').onclick=about
}
