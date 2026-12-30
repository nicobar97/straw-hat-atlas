// Canon names and forms cross-checked against Manga Horizon's fruit list.
// Ranges include the acquisition stop and exclude the loss stop.
// Design references https://otakusnotes.com/devil-fruit-designs-in-one-piece/
// and One Piece Magazine 021 (Memo and Soru). Unreferenced designs are
// labeled as interpretations in both galleries.
const entries=[]
function add(kind,name,study,holders,style){
  const id=kind+'-'+name.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
  const history=holders.split('|').map(row=>{
    const [owner,start=0,end=Infinity]=row.split('@')
    return {owner,start:+start,end:+end}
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
Bara:Buggy:9548cf lobes
Sube:Alvida@7:ff87bc peach
Bomu:Mr. 5:512473 bomb
Kiro:Miss Valentine:f995c1 pear
Hana:Nico Robin:ff92bb flower
Doru:Mr. 3:fff5db wax
Baku:Wapol:783faa jaw
Mane:Kurozumi Higurashi@0@1|Bon Clay
Supa:Mr. 1
Toge:Miss Doublefinger
Ori:Hina
Bane:Bellamy
Noro:Foxy
Doa:Blueno
Awa:Kalifa@18:b078db bubbles
Beri:Very Good
Sabi:Shu
Shari:Sharinguru
Yomi:Brook:ffa732 skull
Kage:Gecko Moria:312338 leaves
Horo:Perona
Suke:Absalom@0@32|Shiryu@32
Nikyu:Bartholomew Kuma
Toshi:Jewelry Bonney
Jiki:Eustass Kid:758392 metal
Ope:Trafalgar Law:ec2446 heart
Shiro:Capone Bege
Wara:Basil Hawkins
Oto:Scratchmen Apoo
Mero:Boa Hancock:d62b65 heart
Doku:Magellan
Horu:Emporio Ivankov
Choki:Inazuma
Gura:Edward Newgate@0@25|Marshall D. Teach@24
Ito:Donquixote Doflamingo:e0c6ed thread
Woshu:Tsuru
Kira:Jozu
Fuwa:Shiki
Mato:Vander Decken IX
Fuku:Kin’emon
Buki:Baby 5
Guru:Buffalo
Bari:Kurozumi Semimaru@0@1|Bartolomeo
Nui:Leo
Giro:Viola
Ato:Giolla
Jake:Kelly Funk
Pamu:Gladius
Sui:Senor Pink
Ton:Machvise
Hira:Diamante
Ishi:Pica
Beta:Trebol
Hobi:Sugar
Nagi:Donquixote Rosinante@0@1
Chiyu:Mansherry
Fude:Kanjuro@0@33:292238 brush
Soru:Mother Carmel@0@1|Charlotte Linlin:a249ba souls
Mira:Charlotte Brûlée
Pero:Charlotte Perospero
Bisu:Charlotte Cracker
Buku:Charlotte Mont-d’Or
Kuri:Charlotte Opera
Bata:Charlotte Galette
Shibo:Charlotte Smoothie
Memo:Charlotte Pudding:f8b52d film
Mochi:Charlotte Katakuri:fff5ee rings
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
Nomi:Dr. Vegapunk
Shima:Avalo Pizarro@33
Gabu:Vasco Shot@33
Deka:Sanjuan Wolf
Muchi:Kujaku
Gunyo:Prince Grus
Nori:Bluegrass
Tsutsu:Urban
Iku:Biblo
Aro:Gunko
Iba:Sommers
Unnamed-(damage-conversion):Urouge
`)
fruits('Logia',`
Moku:Smoker:a3afbf bubbles
Suna:Crocodile:d89e52 cactus
Mera:Portgas D. Ace@1@25|Sabo@29:ff691c fire
Goro:Enel
Hie:Kuzan
Yami:Marshall D. Teach@12:8344c9 spikes
Pika:Borsalino
Magu:Sakazuki
Numa:Caribou
Gasu:Caesar Clown
Yuki:Monet@0@29
Mori:Aramaki@31
Susu:Karasu
`)
fruits('Zoan',`
Ushi Bison:Dalton:352d3b horns
Hito:Tony Tony Chopper:e33739 mushroom
Tori Falcon:Pell
Inu Dachshund:Lassoo
Mogu:Miss Merry Christmas
Inu Jackal:Chaka
Uma:Pierre
Neko Leopard:Rob Lucci:fcb434 spots
Inu Wolf:Jabra
Zou:Funkfreed
Ushi Giraffe:Kaku@18:ac243c bananas
Hebi King Cobra:Boa Marigold
Hebi Anaconda:Boa Sandersonia
Tama:Tamago
Kame:Pekoms
Sara Axolotl:Smiley@0@29:408def apple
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
Hito Nika:Monkey D. Luffy:9351cf round
Tori Phoenix:Marco
Hito Daibutsu:Sengoku
Uo Seiryu:Kaido@0@33:287ac8 scales
Inu Kyubi no Kitsune:Catarina Devon@32
Hebi Yamata no Orochi:Kurozumi Orochi@0@33:8c46bd cluster
Hito Onyudo:Onimaru
Inu Okuchi no Makami:Yamato:ff8a2f pear
Uma Pegasus:Stronger@33
Ryu Kirin:Killingham
Risu Ratatoskr:Ragnir
Ryu Nidhöggr:Loki
`)
fruits('Artificial',`
Artificial-Seiryu:Kozuki Momonosuke@28:ef80af dots
Sheep-SMILE:Sheepshead:e03833 dots
Elephant-SMILE:Babanuki:e34b32 dots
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
add('sword','Gram','Greatsword','Imu@34','351d4c great')
add('sword','Flower Room saber','Unnamed saber','Imu@31','38334a saber')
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
    Absalom:20,Monet:28,Smiley:28,Kanjuro:32,'Kurozumi Orochi':32}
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
