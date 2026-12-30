import {possessions} from './treasures.js'
import {shapeGroup} from './shapes.js'
import {journey} from './places.js'
import {lore} from './lore.js'
import {characterStats} from './character-stats.js'
import {crewProgress} from './crew.js'
import {formsFor} from './transformations.js'
import {sceneLooks,storyAppearance} from './wardrobe.js'

// Keys are visits, not terrain IDs. These are local scenes, including named
// flashbacks, rather than a list of every technique a person could use.
// The first form doubles as the pose of the miniature on the island.
// See each visit's chapter ranges in lore.js, especially 418 and 1069.
const luffy='Monkey D. Luffy',zoro='Roronoa Zoro',chopper='Tony Tony Chopper'
const robin='Nico Robin',law='Trafalgar Law',ace='Portgas D. Ace',lucci='Rob Lucci'
const forms={
  2:{Buggy:'chop'},
  7:{Buggy:'chop',Smoker:'smoke'},
  11:{'Mr. 3':'wax'},
  12:{[chopper]:'heavy walk jump arm guard horn',Dalton:'hybrid',Wapol:'house'},
  13:{[chopper]:'horn heavy walk jump guard arm',Pell:'beast hybrid',Chaka:'hybrid',
    'Miss Merry Christmas':'hybrid','Mr. 1':'blade','Miss Doublefinger':'spike','Bon Clay':'copy',
    Lassoo:'gun',Crocodile:'sand',Smoker:'smoke',[ace]:'fire'},
  14:{Bellamy:'spring',[chopper]:'walk heavy'},
  15:{[luffy]:'goldenrifle',Enel:'amaru',Pierre:'horse bird',[chopper]:'arm heavy walk guard'},
  16:{Kuzan:'ice',[chopper]:'walk heavy'},
  17:{[lucci]:'hybrid',Kokoro:'land',[chopper]:'heavy walk'},
  18:{[luffy]:'g2 g3',[zoro]:'asura',Sanji:'diable',[chopper]:'monster heavy arm jump guard horn walk',
    [lucci]:'hybrid beast',Kaku:'hybrid beast',Jabra:'hybrid',Kokoro:'land',Funkfreed:'sword','Very Good':'berry'},
  19:{[chopper]:'walk heavy',Kokoro:'land'},
  20:{[luffy]:'nightmare g2 g3',[chopper]:'heavy walk',Sanji:'diable',Perona:'spectral',
    Absalom:'invisible','Gecko Moria':'asgard'},
  21:{[luffy]:'g2 g3',[zoro]:'asura',Sanji:'diable',[chopper]:'monster heavy',
    'Basil Hawkins':'straw','X Drake':'beast',Urouge:'karma',Borsalino:'light','Jewelry Bonney':'child'},
  22:{[luffy]:'g2 g3','Boa Sandersonia':'anaconda','Boa Marigold':'cobra'},
  23:{[luffy]:'g2 g3',Buggy:'chop','Mr. 3':'wax','Bon Clay':'copy','Emporio Ivankov':'wink female',
    Inazuma:'female',Magellan:'venom',Crocodile:'sand','Mr. 1':'blade',Laffitte:'wings'},
  24:{[luffy]:'g2 g3',[ace]:'fire',Sengoku:'buddha',Marco:'beast hybrid',Jozu:'diamond',
    'Emporio Ivankov':'wink',Buggy:'chop','Mr. 3':'wax',Smoker:'smoke',Kuzan:'ice',Sakazuki:'magma',
    Borsalino:'light',Crocodile:'sand'},
  26:{[luffy]:'g2',Sanji:'diable',[chopper]:'heavy walk',Caribou:'swamp'},
  27:{[luffy]:'g3 g2',[chopper]:'monster kungfu horn heavy guard walk',Sanji:'diable',Franky:'general',
    Brook:'soul',Caribou:'swamp',Wadatsumi:'inflate','Hody Jones':'overdose',Hyouzou:'overdose',
    Zeo:'overdose',Daruma:'overdose','Ikaros Much':'overdose',Dosun:'overdose'},
  28:{[luffy]:'g3 g2',Sanji:'diable',[chopper]:'monster heavy kungfu',Franky:'general',Brook:'soul',
    'Kozuki Momonosuke':'young','Caesar Clown':'shinokuni gas',Smoker:'smoke',Monet:'snow',Vergo:'haki',
    'Baby 5':'weapon',Smiley:'axolotl',Kuzan:'ice'},
  29:{[luffy]:'g4 g2 g3',Sanji:'diable',[chopper]:'guard','Kozuki Momonosuke':'young',Pica:'stone',
    'Baby 5':'weapon',Kyros:'soldier',Cavendish:'hakuba',Gladius:'rupture',Dellinger:'fangs',
    'Lao G':'battle',Bellamy:'spring',Trebol:'revealed',Sabo:'fire'},
  30:{[chopper]:'heavy walk','Kozuki Momonosuke':'young',Sheepshead:'ram',Jack:'beast',Pekoms:'turtle','Caesar Clown':'gas'},
  31:{[luffy]:'g4 g2 g3',[chopper]:'monster guard heavy kungfu',Sanji:'diable',Brook:'soul',
    Carrot:'sulong',Pekoms:'sulong turtle','Charlotte Linlin':'hunger','Charlotte Brûlée':'mirror',
    'Charlotte Cracker':'biscuit','Charlotte Oven':'heat','Charlotte Smoothie':'juice','Charlotte Katakuri':'mochi',
    'Capone Bege':'fortress',Tamago:'hiyoko niwatori',Prometheus:'blaze',Zeus:'storm',Napoleon:'saber','Caesar Clown':'gas'},
  32:{[luffy]:'g5 g4 g2 g3',[zoro]:'asura',Sanji:'ifrit raid diable',[robin]:'demonio gigante',
    [chopper]:'monster baby heavy guard kungfu',Franky:'general',Brook:'soul',Carrot:'sulong',Wanda:'sulong',Sicilian:'sulong',Inuarashi:'sulong',
    Nekomamushi:'sulong','Kozuki Momonosuke':'dragon young adult',Kaido:'hybrid dragon',Yamato:'hybrid beast',
    'Eustass Kid':'punk','Scratchmen Apoo':'music','Basil Hawkins':'straw','X Drake':'hybrid beast',
    Jack:'hybrid beast',King:'hybrid beast',Queen:'hybrid beast',Ulti:'hybrid beast','Page One':'hybrid beast',
    Sasaki:'hybrid beast','Who’s-Who':'hybrid beast','Black Maria':'spider','Kurozumi Orochi':'orochi',
    Hyogoro:'restored',Shinobu:'drained','Charlotte Linlin':'empowered',Marco:'hybrid beast',Aramaki:'forest',[ace]:'fire'},
  33:{[luffy]:'g5 g4 g3',[lucci]:'awakened hybrid',Kaku:'awakened',Stussy:'bat',
    Sanji:'ifrit diable',[chopper]:'guard heavy','Jewelry Bonney':'nika distorted child elder',Borsalino:'light',
    'Jaygarcia Saturn':'gyuki','Marcus Mars':'itsumade','Topman Warcury':'fengxi',
    'Ethanbaron V. Nusjuro':'bakotsu','Shepherd Ju Peter':'worm',Caribou:'swamp'},
  34:{[luffy]:'g5 g4 g3',Sanji:'ifrit diable',[chopper]:'heavy walk',Loki:'beast hybrid',Imu:'devil',
    Killingham:'beast hybrid',Dorry:'reversi',Brogy:'reversi',Gunko:'reversi','Rocks D. Xebec':'reversi'},
  35:{Kuzan:'ice'},46:{'Rocks D. Xebec':'reversi'},56:{Perona:'spectral'},
  62:{'Jewelry Bonney':'elder',Sabo:'fire',Karasu:'soot',Aramaki:'forest'},
  63:{Shiryu:'invisible',Kuzan:'ice','Avalo Pizarro':'island','Sanjuan Wolf':'colossus',Perona:'spectral'},
  65:{[law]:'disease',Penguin:'disease',Shachi:'disease',Bepo:'sulong',Stronger:'pegasus'}
}

// Featured scenes by visit. Gear availability alone would carry earlier
// attacks (including Jump Rope against Kaido) into unrelated fights.
const scenes={
  18:'jetgatling jetbazooka jetpistol giantballoon giantaxe giantwhip small',
  20:'jetpistol jetshell small',
  21:'jetpistol small',
  22:'jetbazooka',
  23:'jetpistol jetbazooka small',
  24:'jetpistol jetbazooka small',
  26:'jetpistol',
  27:'redhawk elephantgatling',
  28:'grizzly',
  29:'redhawk hawkgatling thor kingkong rhino culverin spent',
  31:'redhawk tankman snakeman kingcobra kongorgan blackmamba spent',
  32:'redroc snakeman kongorgan spent giant muscle balloon silhouette flat lightning bajrang rope runner aged',
  33:'snakeman giant baseball goggles star cymbal whip rocket dawngatling runner dawnballoon aged',
  34:'partial giant feral feralbolt'
}

// Extra locations are indexed geographically. Use the story period of the
// scene, never the numerical order of those entries.
const era={
  35:0,36:0,37:0,38:0,39:0,40:0,41:0,44:30,46:0,47:0,48:25,49:0,
  53:0,54:25,55:0,56:25,57:25,58:25,59:25,60:25,61:25,62:31,63:33,65:33
}

// Earliest supported checkpoints for recurring non-crew users. A confirmation
// is not a claim that the person first learned the skill on that island.
const firstHaki={
  Shanks:24,'Benn Beckman':24,'Lucky Roux':24,Yasopp:24,'Dracule Mihawk':24,
  'Gol D. Roger':32,Smoker:28,Tashigi:28,'Portgas D. Ace':24,Crocodile:24,Bellamy:29,
  'Marshall D. Teach':23,'Jesus Burgess':29,Kuzan:24,'Monkey D. Garp':19,
  [lucci]:26,Kaku:26,Kalifa:26,Blueno:26,Jabra:26,Kumadori:26,Fukurou:26,
  'Bartholomew Kuma':33,[law]:28,'Eustass Kid':32,Killer:32,'Jewelry Bonney':33,
  'X Drake':32,'Basil Hawkins':32,'Scratchmen Apoo':32,Borsalino:24,Shiryu:33,
  'Donquixote Doflamingo':28,'Kozuki Momonosuke':30,'Kozuki Oden':32,
  'Jaguar D. Saul':34,'Jaygarcia Saturn':33,'Marcus Mars':33,'Topman Warcury':33,
  'Ethanbaron V. Nusjuro':33,'Shepherd Ju Peter':33,Koby:33,Helmeppo:33,
  Sabo:29,Inuarashi:30,Nekomamushi:30,Stussy:33
}
const observation='Observation',armament='Armament',conqueror='Conqueror’s'
function localHaki(name,id,stop,crew,latest){
  if(id===46)return ['Rocks D. Xebec','Gol D. Roger','Monkey D. Garp'].includes(name)?[armament,conqueror]:[]
  if(name==='Jinbe'&&stop<32)return stop>=27?[armament]:[]
  if(crew)return crew.haki
  if(name==='Shanks'&&stop<24)return id===0||id===55?[conqueror]:[]
  if(name==='Koby'&&id===24)return [observation]
  if(name==='Silvers Rayleigh'&&stop===21)return [armament,conqueror]
  if(name==='Monkey D. Garp'&&stop<33)return stop>=19?[armament]:[]
  if(name===ace&&id===55)return [conqueror]
  if(id===34&&name==='Charlotte Linlin')return []
  if(id>=35&&stop===0)return []
  if(stop<(firstHaki[name]??0))return []
  return latest.haki.types
}

// Earlier amounts from the wanted posters and Vivre Cards.
// https://listfist.com/list-of-one-piece-bounties
const earlier={
  Buggy:[[26,15e6]],Crocodile:[[32,81e6]],'Boa Hancock':[[32,80e6]],
  'Dracule Mihawk':[[32,null]],Shanks:[[1,1040e6],[24,null]],
  'Marshall D. Teach':[[25,0],[32,2_247_600_000]],'Trafalgar Law':[[26,200e6],[29,440e6],[32,500e6]],
  'Eustass Kid':[[26,315e6],[32,470e6]],Killer:[[26,162e6]],'Jewelry Bonney':[[26,140e6]],
  'Basil Hawkins':[[26,249e6]],'Scratchmen Apoo':[[26,198e6]],'Capone Bege':[[26,138e6],[31,300e6]],
  Bepo:[[32,500]],Bellamy:[[26,55e6]],Dorry:[[34,100e6]],Brogy:[[34,100e6]],
  Jinbe:[[27,250e6],[32,438e6]],'Nico Robin':[[13,79e6]],Brook:[[20,33e6]]
}
const reward=amount=>({amount:amount||null,status:amount===null?'unknown':amount?'known':'unconfirmed'})
function localBounty(name,id,stop,crew,latest){
  if(id===35&&name===robin)return reward(79e6)
  if(id===35&&name==='Nico Olvia')return latest.bounty
  if(id===55&&['Curly Dadan','Bluejam','Porchemy','Monkey D. Dragon','Emporio Ivankov'].includes(name))return latest.bounty
  if(id===55&&name==='Shanks')return reward(1040e6)
  if(id===7&&name==='Shanks')return reward(0)
  if(id===47&&name==='Gol D. Roger')return latest.bounty
  if(id===49&&name==='Ginny')return latest.bounty
  if(id===49&&name==='Bartholomew Kuma')return reward(296e6)
  if(id===46&&['Rocks D. Xebec','Gol D. Roger','Shiki','Silvers Rayleigh','Scopper Gaban','Edward Newgate'].includes(name))return reward(null)
  if(id>=35&&stop===0)return reward(0)
  if((id===9&&name==='Brook')||(id===34&&name==='Charlotte Linlin'))return reward(0)
  if(name==='Sabo'&&stop<32)return reward(latest.bounty.previousAmount)
  const prior=earlier[name]?.find(([until])=>stop<until)
  if(prior)return reward(prior[1])
  if(crew)return reward(crew.bounty)
  return latest.bounty
}

// Distinguish mastery of a technique from unlocking another color of Haki.
// Chapters 894, 947 and 1010.
const techniques={
  31:{[luffy]:['Future sight'],'Charlotte Katakuri':['Future sight']},
  32:{[luffy]:['Advanced Armament','Conqueror’s coating'],[zoro]:['Conqueror’s coating'],
    Kaido:['Conqueror’s coating'],Yamato:['Conqueror’s coating']},
  33:{[luffy]:['Future sight','Advanced Armament','Conqueror’s coating'],[zoro]:['Conqueror’s coating']},
  34:{[luffy]:['Future sight','Advanced Armament','Conqueror’s coating'],[zoro]:['Conqueror’s coating'],
    Shanks:['Future sight','Conqueror’s coating']}
}
function record(place,name){
  const {id}=place
  // Momoiro covers both Sanji's training and the post-Levely reunion.
  const stop=id===59&&name!=='Sanji'?33:era[id]??id
  const latest=characterStats.get(name)
  const crew=crewProgress(name,stop)
  const types=localHaki(name,id,stop,crew,latest)
  const status=types.length?'known':latest.haki.status==='unknown'?'unknown':'unconfirmed'
  const base=storyAppearance(name,place)
  const featured=scenes[id]?.split(' ')??[]
  const powers=(forms[id]?.[name]?.split(' ')??[]).map(key=>{
    const appearance=sceneLooks(name,id,key)[0]?.key??key
    const group=shapeGroup(name,appearance,id)
    const shapes=group?.options.filter(option=>option.key===key||featured.includes(option.key))??[]
    return {key,label:formsFor(name)[key],appearance,shapes}
  })
  return {...possessions(name,stop,id),name,stop,base,powers,appearance:powers[0]?.appearance??base,
    haki:{types,status,techniques:techniques[id]?.[name]??[]},
    bounty:localBounty(name,id,stop,crew,latest),crossGuild:stop>=32?latest.crossGuild:null}
}

// Compare with this person's previous appearance on the route, skipping
// absences. Side stories and childhood flashbacks are outside that sequence.
function withChanges(place,member){
  if(place.extra)return member
  const previous=journey.findLast(p=>p.id<place.id&&lore[p.name].characters?.includes(member.name))
  if(!previous)return member
  const prior=record(previous,member.name)
  const skills=h=>[...h.types,...h.techniques]
  member.newHaki=skills(member.haki).filter(type=>!skills(prior.haki).includes(type))
  member.newBounty=member.bounty.status==='known'&&member.bounty.amount!==prior.bounty.amount
  for(const power of member.powers){
    power.debut=!journey.some(p=>p.id<place.id&&forms[p.id]?.[member.name]?.split(' ').includes(power.key))
  }
  if(member.newHaki.length||member.newBounty||member.powers.some(p=>p.debut))member.changedSince=previous
  return member
}

const casts=new Map()
export function islandCast(place){
  if(!casts.has(place.id)){
    const names=lore[place.name].characters??[]
    casts.set(place.id,names.map(name=>withChanges(place,record(place,name))))
  }
  return casts.get(place.id)
}
