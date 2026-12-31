import profiles from '../../reference/tools/form-sources.json' with {type:'json'}
import {lore} from './lore.js'
import {characterName,placeCopy,placeName,t} from '../i18n/index.js'

const aliases={
  'Monkey D. Luffy':['Luffy','Straw Hat Luffy'], 'Roronoa Zoro':['Zoro'],
  'Portgas D. Ace':['Ace','Fire Fist Ace'], 'Tony Tony Chopper':['Chopper'],
  'Bartholomew Kuma':['Kuma'], 'Monkey D. Garp':['Garp'], 'Monkey D. Dragon':['Dragon'],
  'Jewelry Bonney':['Bonney'], 'Donquixote Doflamingo':['Doflamingo','Doffy'],
  'Silvers Rayleigh':['Rayleigh'], 'Dracule Mihawk':['Mihawk'],
  'Boa Hancock':['Hancock'], 'Dr. Vegapunk':['Vegapunk'],
  'Trafalgar Law':['Law','Trafalgar D. Water Law'],
  'Donquixote Rosinante':['Corazon','Corazón','Rosinante'],
  'Edward Newgate':['Whitebeard'], 'Marshall D. Teach':['Blackbeard'],
  'Charlotte Linlin':['Big Mom'], 'Nefertari Vivi':['Vivi','Miss Wednesday'],
  'Nico Robin':['Robin','Miss All Sunday'], 'Crocodile':['Mr. 0'],
  'Mr. 1':['Daz Bones'], 'Bon Clay':['Mr. 2','Bentham','Bon Kurei'], 'Mr. 3':['Galdino'],
  'Usopp':['Sogeking','Sniper King'], 'Sanji':['Vinsmoke Sanji','Black Leg'],
  'Brook':['Soul King'], 'Jinbe':['Jimbei','Jinbei'], 'Koby':['Coby'],
  'Kuzan':['Aokiji'], 'Sakazuki':['Akainu'], 'Borsalino':['Kizaru'],
  'Issho':['Fujitora'], 'Aramaki':['Ryokugyu'], 'Kuro':['Klahadore'],
  'Kozuki Hiyori':['Komurasaki'], 'Shakuyaku':['Shakky'], 'Enel':['Eneru'],
  'Camie':['Keimi'], 'Kaido':['Kaidou'], 'Gol D. Roger':['Roger','Gold Roger']
}
export const normalize=s=>s.toLowerCase().normalize('NFKD').replace(/(?<=\p{Script=Latin})\p{M}+/gu,'').normalize('NFC').replace(/[^\p{L}\p{N}]/gu,'').replace(/seven/g,'7').replace(/elbaph/g,'elbaf')
const names=new Map()
for(const entry of Object.values(lore)){
  for(const name of [...(entry.characters??[]),...(entry.connections??[])]){
    const profile=profiles[name]
    if(profile&&profile!=='Mozu and Kiwi'&&!names.has(normalize(profile)))names.set(normalize(profile),name)
    for(const variant of [name,characterName(name),...(aliases[name]??[])]) names.set(normalize(variant),name)
  }
}
export const characterFor=query=>names.get(normalize(query))
export const relatedOnly=(place,person)=>lore[place.name].connections?.includes(person)

// An exact character search follows the cast index, so e.g. Ace doesn't
// match "palace" or include every island where Luffy talks about him.
export function matchPlace(p,query){
  const q=normalize(query)
  const {characters=[],connections=[],title,events,reading}=lore[p.name]
  const person=names.get(q)
  if(person) return characters.includes(person)?3:connections.includes(person)?2:0
  const copy=placeCopy(p)
  const includes=text=>text&&normalize(text).includes(q)
  if([p.name,placeName(p)].some(includes)) return 4
  if([...characters,...connections].some(name=>[name,characterName(name),...(aliases[name]??[])].some(includes))) return 3
  if([p.hint,p.region,copy.hint,t(p.region)].some(includes)) return 2
  return [p.story,title,reading,...events,copy.story,copy.title,...(copy.events??[])].some(includes)?1:0
}
