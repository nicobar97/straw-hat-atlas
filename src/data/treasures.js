// Ranges include the acquisition stop and exclude the loss stop.
// Keyed studies follow the manga and ONE PIECE magazine, vols. 6–21.
// Unkeyed fruits keep the separate interpretation label and seeded model.
const entries=[]
function add(kind,name,study,holders,style){
  const id=kind+'-'+name.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
  const history=holders.split('|').map(row=>{
    const [owner,start=0,end=Infinity]=row.split('@')
    // The voyage stop marks story context, not a calendar date.
    const relation=(name==='Nidai Kitetsu'&&owner==='Monkey D. Luffy'||name==='Shusui'&&owner==='Ryuma')?'Temporary use':
      name.endsWith('· Seiryu')&&owner==='Kaido'?'Last known user':
      Number.isFinite(+end)?'Past holders':'Current holders'
    return {owner,start:+start,end:+end,relation}
  })
  entries.push({id,name,label:name,kind,study,history,style,refs:[],appearances:[],related:[]})
}
function fruits(type,rows){
  for(const row of rows.trim().split('\n')){
    const [key,holders,style]=row.split(':')
    const [root,...model]=key.split(' ')
    const name=root.includes('-')?key.replaceAll('-',' '):root+' '+root+' no Mi'+(model.length?' · '+model.join(' '):'')
    add('fruit',name,type+' · '+(style?'Design study':'Artist’s interpretation'),holders,style)
  }
}
fruits('Paramecia',`
Zushi:Issho
Bara:Buggy:bara
Sube:Alvida@7:sube
Bomu:Mr. 5:bomu
Kiro:Miss Valentine:kiro
Hana:Nico Robin:hana
Doru:Mr. 3:doru
Baku:Wapol:baku
Mane:Kurozumi Higurashi@0@1|Bon Clay:mane
Supa:Mr. 1:supa
Toge:Miss Doublefinger
Ori:Hina
Bane:Bellamy
Noro:Foxy
Doa:Blueno
Awa:Kalifa@18:awa
Beri:Very Good
Sabi:Shu
Shari:Sharinguru
Yomi:Brook:yomi
Kage:Gecko Moria:kage
Horo:Perona:horo
Suke:Absalom@0@32|Shiryu@32
Nikyu:Bartholomew Kuma:nikyu
Toshi:Jewelry Bonney
Jiki:Eustass Kid:jiki
Ope:Trafalgar Law:ope
Shiro:Capone Bege
Wara:Basil Hawkins
Oto:Scratchmen Apoo
Mero:Boa Hancock:mero
Doku:Magellan
Horu:Emporio Ivankov
Choki:Inazuma
Gura:Edward Newgate@0@25|Marshall D. Teach@24:gura
Ito:Donquixote Doflamingo:ito
Woshu:Tsuru
Kira:Jozu
Fuwa:Shiki
Mato:Vander Decken IX
Fuku:Kin’emon
Buki:Baby 5
Guru:Buffalo
Bari:Kurozumi Semimaru@0@1|Bartolomeo
Nui:Leo:nui
Giro:Viola
Ato:Giolla
Jake:Kelly Funk
Pamu:Gladius
Sui:Senor Pink
Ton:Machvise
Hira:Diamante
Ishi:Pica
Beta:Trebol
Hobi:Sugar:hobi
Nagi:Donquixote Rosinante@0@1
Chiyu:Mansherry
Fude:Kanjuro@0@33:fude
Soru:Mother Carmel@0@1|Charlotte Linlin:soru
Mira:Charlotte Brûlée
Pero:Charlotte Perospero
Bisu:Charlotte Cracker
Buku:Charlotte Mont-d’Or
Kuri:Charlotte Opera
Bata:Charlotte Galette
Shibo:Charlotte Smoothie
Memo:Charlotte Pudding:memo
Mochi:Charlotte Katakuri:mochi
Hoya:Charlotte Daifuku
Netsu:Charlotte Oven
Kuku:Streusen
Gocha:Charlotte Newshi
Oshi:Morley
Kobu:Belo Betty
Kibi:Tama
Toki:Kozuki Toki@0@1
Juku:Shinobu
Maki:Raizo
Shiku:Doc Q@33
Wapu:Van Augur@33
Riki:Jesus Burgess@33
Nomi:Dr. Vegapunk@0@34
Shima:Avalo Pizarro@33
Gabu:Vasco Shot@33
Deka:Sanjuan Wolf
Muchi:Kujaku
Nori:Bluegrass
Tsutsu:Urban
Iku:Biblo
Aro:Gunko
Iba:Sommers
Unnamed-(damage-conversion):Urouge
`)
fruits('Unknown type', 'Gunyo:Prince Grus')
fruits('Logia',`
Moku:Smoker:moku
Suna:Crocodile:suna
Mera:Portgas D. Ace@1@25|Sabo@29:mera
Goro:Enel:goro
Hie:Kuzan
Yami:Marshall D. Teach@12:yami
Pika:Borsalino
Magu:Sakazuki
Numa:Caribou
Gasu:Caesar Clown
Yuki:Monet@0@29
Mori:Aramaki@31
Susu:Karasu
`)
fruits('Zoan',`
Ushi Bison:Dalton:bison
Hito:Tony Tony Chopper:hito
Tori Falcon:Pell
Inu Dachshund:Lassoo
Mogu:Miss Merry Christmas
Inu Jackal:Chaka
Uma:Pierre
Neko Leopard:Rob Lucci:neko
Inu Wolf:Jabra
Zou:Funkfreed
Ushi Giraffe:Kaku@18:giraffe
Hebi King Cobra:Boa Marigold
Hebi Anaconda:Boa Sandersonia
Tama:Tamago
Kame:Pekoms
Sara Axolotl:Smiley@0@29:sara
Mushi Rhinoceros Beetle:Kabu
Mushi Hornet:Bian
Tori Albatross:Morgans
Inu Tanuki:Bunbuku
Batto:Stussy
Rako:Pomsky
Inu Hound:Hound
`)
fruits('Ancient Zoan',`
Ryu Allosaurus:X Drake
Zou Mammoth:Jack
Ryu Spinosaurus:Page One
Ryu Pteranodon:King
Ryu Brachiosaurus:Queen
Ryu Pachycephalosaurus:Ulti
Ryu Triceratops:Sasaki
Kumo Rosamygale grauvogeli:Black Maria
Neko Saber Tiger:Who’s-Who
`)
fruits('Mythical Zoan',`
Hito Nika:Monkey D. Luffy:gomu
Tori Phoenix:Marco:phoenix
Hito Daibutsu:Sengoku
Uo Seiryu:Kaido:uo
Inu Kyubi no Kitsune:Catarina Devon@32
Hebi Yamata no Orochi:Kurozumi Orochi@0@33:hebi
Hito Onyudo:Onimaru
Inu Okuchi no Makami:Yamato:inu
Uma Pegasus:Stronger@33
Ryu Kirin:Killingham
Risu Ratatoskr:Ragnir
Ryu Nidhöggr:Loki
`)
fruits('Artificial',`
Artificial-Seiryu:Kozuki Momonosuke@28:artificial
Sheep-SMILE:Sheepshead:smile
Elephant-SMILE:Babanuki:smile
`)
add('sword','Wado Ichimonji','Great Grade','Kuina@0@1|Roronoa Zoro','fff6df katana')
add('sword','Sandai Kitetsu','Grade','Ipponmatsu@0@7|Roronoa Zoro@7','a42d30 katana')
add('sword','Yubashiri','Skillful Grade','Ipponmatsu@0@7|Roronoa Zoro@7@18','262838 katana')
add('sword','Shusui','Great Grade','Ryuma@0@21|Roronoa Zoro@20@32','472338 black')
add('sword','Enma','Great Grade','Kozuki Oden@0@1|Kozuki Hiyori@0@32|Roronoa Zoro@32','783ca8 clover')
add('sword','Ame no Habakiri','Great Grade','Kozuki Oden@0@1|Kozuki Momonosuke@32','f0ece9 clover')
add('sword','Yoru','Supreme Grade','Dracule Mihawk','402622 cross')
add('sword','Ace','Supreme Grade','Gol D. Roger@0@1','992f26 saber')
add('sword','Gryphon','Saber','Shanks','312936 saber')
add('sword','Kikoku','Cursed sword','Trafalgar Law','252433 nodachi')
add('sword','Shigure','Grade','Tashigi','4672ac katana')
add('sword','Nidai Kitetsu','Great Grade','Kozuki Sukiyaki|Monkey D. Luffy@32@33','5941ac katana')
add('sword','Soul Solid','Cane sword','Brook@26','497a9b cane')
add('sword','Funkfreed','Elephant sword','Spandam','cf8047 saber')
add('sword','Napoleon','Homie','Charlotte Linlin','ee9dba saber')
add('sword','Raiu','Nodachi','Shiryu','8f2936 nodachi')
add('sword','Gram','Saber','Imu@34','351d4c great')
add('sword','Flower Room saber','Unnamed saber','Imu@31','38334a saber')
// No published design or class. A wiki record does not imply a rendered fruit.
entries.push({id:'fruit-akuma-no-mi',name:'Akuma no Mi',label:'Akuma no Mi',kind:'fruit',
  textOnly:true,study:'Unknown type',refs:[],appearances:[],related:[],
  history:[{owner:'Imu',start:33,end:Infinity,relation:'Current holders'}]})
// Historical and indirect links have no acquisition stop. These rows belong
// in the directory and viewer, never in the voyage inventory.
const earlierHolders={
  'Bomu Bomu no Mi':['Ganzui'],
  'Horo Horo no Mi':['Gill Bastar'],
  'Jiki Jiki no Mi':['John'],
  'Ope Ope no Mi':['Unnamed doctor'],
  'Hito Hito no Mi · Nika':['Joy Boy'],
  'Ryu Ryu no Mi · Nidhöggr':['Warrior God'],
  'Wado Ichimonji':['Shimotsuki Kozaburo','Koushirou'],
  Shusui:['Shimotsuki Ryuma'],
  'Sandai Kitetsu':['Kozuki Sukiyaki'],
  Enma:['Shimotsuki Kozaburo'],
  'Ame no Habakiri':['Kozuki Sukiyaki'],
  'Nidai Kitetsu':['Kotetsu']
}
const copies={
  'Supa Supa no Mi':'S-Hawk',
  'Nikyu Nikyu no Mi':'S-Bear',
  'Mero Mero no Mi':'S-Snake',
  'Doku Doku no Mi':'S-Wani',
  'Ito Ito no Mi':'S-Flamingo',
  'Sui Sui no Mi':'S-Shark',
  'Uo Uo no Mi · Seiryu':'Kozuki Momonosuke'
}
for(const item of entries){
  item.relations=[
    ...(earlierHolders[item.name]??[]).map(owner=>({owner,relation:'Past holders'})),
    ...item.history
  ]
  if(copies[item.name])item.relations.push({owner:copies[item.name],relation:'Artificial copy'})
  if(item.name==='Gram')item.relations.push({owner:'Sommers',relation:'Granted access'})
  if(item.name==='Shusui')item.relations.push({owner:'Wano Country',relation:'Returned to'})
}
export const holderRelations=['Current holders','Last known user','Granted access','Temporary use','Past holders','Artificial copy','Returned to']
export const devilFruits=entries.filter(item=>item.kind==='fruit')
devilFruits.find(item=>item.name.endsWith('· Nika')).alias='Gomu Gomu no Mi'
export const swords=entries.filter(item=>item.kind==='sword')
export function swordFinish(name){
  const [hex,guard]=swords.find(item=>item.name===name).style.split(' ')
  return {color:parseInt(hex,16),guard}
}
export function possessions(name,stop,id){
  // The catalog shows a deceased character's last equipment. Local scenes
  // retain that equipment during retrospective appearances.
  const finalStop={'Portgas D. Ace':24,'Edward Newgate':24,'Kozuki Oden':0,'Gol D. Roger':0,
    'Kozuki Toki':0,'Mother Carmel':0,'Donquixote Rosinante':0,Kuina:0,Ryuma:20,
    Absalom:20,Monet:28,Smiley:28,'Dr. Vegapunk':33,Kanjuro:32,'Kurozumi Orochi':32}
  stop=Math.min(stop??34,finalStop[name]??Infinity)
  function has(item){
    if(id===53&&name==='Roronoa Zoro')return item.name==='Wado Ichimonji'
    if(name==='Trafalgar Law'&&[37,39].includes(id))return false
    if(name==='Brook'&&id===9)return false
    if(id===46&&['Shanks','Kaido','Emporio Ivankov'].includes(name))return false
    if(name==='Trafalgar Law'&&[40,41].includes(id)&&item.kind==='sword')return false
    return item.history.some(h=>h.owner===name&&stop>=h.start&&stop<h.end)
  }
  return {fruits:devilFruits.filter(has),swords:swords.filter(has)}
}
