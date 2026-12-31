// Regenerate after changing roster membership, story routing or selectable looks.
import {writeFile} from 'node:fs/promises'
import {places} from '../../src/data/places.js'
import {lore} from '../../src/data/lore.js'
import {outfitOptions,storyAppearance} from '../../src/data/wardrobe.js'
import {collections} from '../../src/catalog/models.js'

const notes={
  'Nefertari Vivi':'Check Miss Wednesday, desert travel, Drum winter clothes and the royal gown',
  'Portgas D. Ace':'Check childhood, travel and the execution platform against the story variants',
  'Bartholomew Kuma':'Check childhood, Revolutionary, Warlord and damage over time. Separate the Pacifista',
  'Mr. 3':'Check prison stripes and the executioner disguise',
  'Bon Clay':'Check Impel Down prison stripes and swan coat',
  Shanks:'Compare the two arms and straw hat in the early flashbacks with the later captain',
  'Silvers Rayleigh':'Check Roger crew flashbacks against present day',
  'Monkey D. Garp':'Check the dog hood and younger flashback appearance',
  'Emporio Ivankov':'Check prison and flashback clothes',
  'Monkey D. Dragon':'Check the younger Revolutionary appearance',
  'Jewelry Bonney':'Check child scenes and Egghead clothing separately from age changes',
  'Boa Hancock':'Compare Amazon Lily, prison escort and war clothes',
  'Donquixote Doflamingo':'Compare younger flashbacks and Marineford with Dressrosa',
  Sabo:'Check childhood and the Colosseum disguise',
  'Caesar Clown':'Check the Gangster Gastino disguise',
  'Kozuki Momonosuke':'Check Wano age and clothing separately from dragon forms',
  Crocodile:'Check prison clothes against Alabasta and Marineford',
  Buggy:'Check Mini Buggy on the Island of Rare Animals and Marineford insignia',
  Koby:'Check Hachinosu prisoner clothes and the early civilian shirt',
  Hatchan:'Check the takoyaki vendor and Sabaody disguise',
  Smoker:'Check Punk Hazard damage and body swap',
  Tashigi:'Check Punk Hazard body swap',
  'Rob Lucci':'Compare CP9 and CP0 hybrid appearances',
  Kaku:'Check the Enies Lobby and Egghead giraffe forms'
}
const output=[['Character','Gallery key','Island appearances','Selectable outfits besides standard','Story variants','Gallery entries','Review','Follow-up']]
for(const {base,entries} of collections){
  const name=base.character
  if(!name)continue
  const stops=places.filter(p=>lore[p.name]?.characters?.includes(name))
  const outfits=outfitOptions(name).slice(1)
  const scenes=entries.filter(e=>e.category==='Story appearances')
  const review=notes[name]?'Targeted review':stops.length>1?'Compare visits':'Check reference'
  output.push([name,base.key,stops.map(p=>p.name+' = '+storyAppearance(name,p)).join(' / '),
    outfits.map(o=>o.title).join(' / '),scenes.map(e=>e.title).join(' / '),entries.length,review,notes[name]??''])
}
const csv=output.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n')
await writeFile(new URL('../../docs/character-outfits.csv',import.meta.url),csv+'\n')
console.log(output.length-1,'characters,',output.filter(r=>r[6]==='Compare visits').length,'multi-visit checks,',output.filter(r=>r[6]==='Targeted review').length,'targeted reviews')
