import {possessions} from './treasures.js'
import {designs} from '../scene/characters/designs.js'
import {crewAt} from './crew.js'
import {journey} from './places.js'

// Latest documented records, independent of the selected voyage stop.
// https://listfist.com/list-of-one-piece-haki-users
// https://onepiecewiki.org/fighting-styles/observation-haki
// https://onepiecewiki.org/fighting-styles/armament-haki
// https://onepiecewiki.org/fighting-styles/supreme-king-haki
// An empty group of types means the user is confirmed but the type isn't.
const observation='Observation', armament='Armament', conquerors='Conqueror’s'
const hakiGroups=[
  [[observation,armament,conquerors],[
    'Boa Hancock','Charlotte Katakuri','Charlotte Linlin','Chinjao','Donquixote Doflamingo',
    'Edward Newgate','Ethanbaron V. Nusjuro','Eustass Kid','Gol D. Roger','Kaido','Kozuki Oden',
    'Monkey D. Garp','Portgas D. Ace','Scopper Gaban','Sengoku','Shanks','Silvers Rayleigh','Yamato'
  ]],
  [[observation,armament],[
    'Aramaki','Ashura Doji','Bartholomew Kuma','Basil Hawkins','Bellamy','Belo Betty','Benn Beckman',
    'Black Maria','Blueno','Boa Marigold','Boa Sandersonia','Borsalino','Cavendish',
    'Charlotte Cracker','Charlotte Daifuku','Charlotte Oven','Charlotte Perospero',
    'Charlotte Smoothie','Crocodile','Denjiro','Diamante','Dracule Mihawk','Fukurou','Helmeppo',
    'Hibari','Inuarashi','Issho','Izo','Jabra','Jack','Jesus Burgess','Jozu','Kaku','Kalifa',
    'Kanjuro','Karasu','Kawamatsu','Kiku','Killer','King','Kin’emon','Koby','Kujaku','Kumadori',
    'Kuzan','Lindbergh','Lucky Roux','Marco','Marshall D. Teach','Morley','Nekomamushi','Page One',
    'Pedro','Pekoms','Pica','Prince Grus','Queen','Raizo','Rob Lucci','S-Bear','S-Hawk','S-Shark',
    'S-Snake','Sabo','Sai','Sakazuki','Sasaki','Scratchmen Apoo','Sentomaru','Smoker','Stussy',
    'Tamago','Tashigi','Trafalgar Law','Trebol','Tsuru','Ulti','Vergo','Vista','Who’s-Who','X Drake',
    'Yasopp'
  ]],
  [[observation,conquerors],[
    'Imu','Jaygarcia Saturn','Loki','Marcus Mars'
  ]],
  [[armament,conquerors],[
    'Rocks D. Xebec'
  ]],
  [[conquerors],[
    'Harald','Topman Warcury'
  ]],
  [[armament],[
    'Aphelandra','Boo','Doll','Hyogoro','Jaguar D. Saul','Jewelry Bonney','Marguerite','Ryuma',
    'Shiryu','Sweet Pea','Vice Admiral Tosa'
  ]],
  [[observation],[
    'Aisa','Crocus','Enel','Gedatsu','Kalgara','Killingham','Kozuki Momonosuke','Ohm','Otohime',
    'Rebecca','Satori','Shepherd Ju Peter','Shirahoshi','Shura'
  ]],
  [[],[
    'Bluegrass','Hototogisu','Sommers'
  ]],
]

// Last published World Government amounts, including former and shared posters.
// null means the poster exists but its amount has not been disclosed.
// https://www.logpose.space/bounties
// https://listfist.com/list-of-one-piece-bounties
// https://onepiecewanted.com/en/trivia/unknown-bounty-amounts
const posters=[
  ['Alvida',5_000_000], // One Piece Red: Grand Characters
  ['Arlong',20_000_000], // Chapter 69
  ['Avalo Pizarro',null], // Vivre Card 0651
  ['Bartholomew Kuma',296_000_000], // Chapter 234
  ['Bartolomeo',200_000_000], // Chapter 801
  ['Basil Hawkins',320_000_000], // Chapter 677
  ['Bellamy',195_000_000], // Chapter 706
  ['Belo Betty',457_000_000], // Vivre Card 1187
  ['Benn Beckman',null], // Vivre Card 0020
  ['Bepo',1_500], // Vivre Card 0520
  ['Black Maria',480_000_000], // Vivre Card 1553
  ['Bluejam',14_300_000], // Vivre Card 0661
  ['Boa Hancock',1_659_000_000], // Chapter 1059
  ['Boa Marigold',40_000_000], // Vivre Card 0559
  ['Boa Sandersonia',40_000_000], // Vivre Card 0558
  ['Bon Clay',32_000_000], // Cover of chapter 372
  ['Brogy',1_800_000_000], // Chapter 1130
  ['Brownbeard',80_060_000], // Chapter 661
  ['Buchi',7_000_000], // Vivre Card 0067
  ['Buggy',3_189_000_000], // Chapter 1058
  ['Caesar Clown',300_000_000], // Chapter 664
  ['Capone Bege',350_000_000], // Cover of chapter 966
  ['Caribou',210_000_000], // Chapter 600
  ['Catarina Devon',null], // Vivre Card 0650
  ['Cavendish',330_000_000], // Chapter 801
  ['Charlotte Cracker',860_000_000], // Chapter 836
  ['Charlotte Daifuku',300_000_000], // Vivre Card 1087
  ['Charlotte Katakuri',1_057_000_000], // Chapter 860
  ['Charlotte Linlin',4_388_000_000], // Chapter 957
  ['Charlotte Mont-d’Or',120_000_000], // Vivre Card 1033
  ['Charlotte Oven',300_000_000], // Vivre Card 1088
  ['Charlotte Perospero',700_000_000], // Chapter 877
  ['Charlotte Smoothie',932_000_000], // Chapter 846
  ['Chew',5_500_000], // Vivre Card 0102
  ['Chinjao',542_000_000], // Vivre Card 0838
  ['Coribou',190_000_000], // Chapter 600
  ['Crocodile',1_965_000_000], // Chapter 1058
  ['Crocus',null], // Vivre Card 0127
  ['Curly Dadan',7_800_000], // Vivre Card 0656
  ['Dellinger',15_000_000], // Vivre Card 0902
  ['Demalo Black',26_000_000], // Chapter 601
  ['Diamante',99_000_000], // Vivre Card 0908
  ['Doc Q',72_000_000], // Vivre Card 0275
  ['Don Krieg',17_000_000], // Chapter 96
  ['Donquixote Doflamingo',340_000_000], // Chapter 234
  ['Dorry',1_800_000_000], // Chapter 1130
  ['Dracule Mihawk',3_590_000_000], // Chapter 1058
  ['Edward Newgate',5_046_000_000], // Chapter 957
  ['Emporio Ivankov',null], // ListFist
  ['Eustass Kid',3_000_000_000], // Chapter 1053
  ['Fisher Tiger',230_000_000], // Chapter 622
  ['Foxy',24_000_000], // Chapter 305
  ['Gecko Moria',320_000_000], // Chapter 455
  ['Gin',12_000_000], // Vivre Card 0081
  ['Ginny',190_000_000], // Vivre Card 1792
  ['Gladius',31_000_000], // Vivre Card 0901
  ['Gol D. Roger',5_564_800_000], // Chapter 957
  ['Gotti',90_000_000], // Vivre Card 0984
  ['Hatchan',8_000_000], // Vivre Card 0095
  ['Higuma',8_000_000], // Chapter 1
  ['Inazuma',null], // ListFist
  ['Izo',510_000_000], // Vivre Card 0614
  ['Jack',1_000_000_000], // Chapter 809
  ['Jango',9_000_000], // Cover of chapter 136
  ['Jesus Burgess',20_000_000], // Vivre Card 0272
  ['Jewelry Bonney',320_000_000], // Chapter 1060
  ['Jozu',null], // Vivre Card 0447
  ['Kaido',4_611_100_000], // Chapter 957
  ['Karasu',400_000_000], // Vivre Card 1189
  ['Killer',200_000_000], // Chapter 677
  ['King',1_390_000_000], // Vivre Card 1308
  ['Koala',null], // Vivre Card 0747
  ['Kozuki Oden',null], // Chapter 965
  ['Kuro',16_000_000], // One Piece Red: Grand Characters
  ['Kuroobi',9_000_000], // Vivre Card 0103
  ['Laffitte',42_200_000], // Vivre Card 0268
  ['Lao G',61_000_000], // Vivre Card 0907
  ['Lindbergh',316_000_000], // Vivre Card 1188
  ['Little Oars Jr.',550_000_000], // Vivre Card 0627
  ['Loki',2_600_000_000], // Chapter 1131
  ['Lola',24_000_000], // Vivre Card 0477
  ['Lucky Roux',null], // Vivre Card 0018
  ['Machvise',11_000_000], // Vivre Card 0906
  ['Marco',1_374_000_000], // Vivre Card 0446
  ['Marshall D. Teach',3_996_000_000], // Chapter 1059
  ['Masira',23_000_000], // Chapter 219
  ['Miss Doublefinger',35_000_000], // Vivre Card 0181
  ['Miss Goldenweek',29_000_000], // Vivre Card 0148
  ['Miss Merry Christmas',14_000_000], // Vivre Card 0179
  ['Miss Valentine',7_500_000], // Vivre Card 0140
  ['Monkey D. Dragon',null], // Vivre Card 0125
  ['Mont Blanc Cricket',25_000_000], // Vivre Card 0252
  ['Morley',293_000_000], // Vivre Card 1186
  ['Mr. 1',75_000_000], // Vivre Card 0182
  ['Mr. 3',24_000_000], // Vivre Card 0147
  ['Mr. 4',3_200_000], // Vivre Card 0180
  ['Mr. 5',10_000_000], // Vivre Card 0139
  ['Nico Olvia',79_000_000], // Vivre Card 0431
  ['Orlumbus',148_000_000], // Vivre Card 0848
  ['Page One',290_000_000], // Vivre Card 1343
  ['Pedro',382_000_000], // Chapter 850
  ['Pekoms',330_000_000], // Chapter 652
  ['Pica',99_000_000], // Vivre Card 0914
  ['Porchemy',3_400_000], // Vivre Card 0660
  ['Portgas D. Ace',550_000_000], // One Piece Exhibition, 2012
  ['Queen',1_320_000_000], // Chapter 935
  ['Rocks D. Xebec',null], // Chapter 1155
  ['Sabo',null], // Vivre Card 0659
  ['Sai',210_000_000], // Vivre Card 0839
  ['Sanjuan Wolf',null], // Vivre Card 0648
  ['Sarquiss',38_000_000], // Chapter 223
  ['Sasaki',472_000_000], // Vivre Card 1554
  ['Scopper Gaban',null], // Roger Pirates
  ['Scratchmen Apoo',350_000_000], // Chapter 677
  ['Senor Pink',58_000_000], // Vivre Card 0904
  ['Sham',7_000_000], // Vivre Card 0067
  ['Shanks',4_048_900_000], // Chapter 957
  ['Shiki',null], // ListFist
  ['Shiryu',null], // Vivre Card 0591
  ['Shoujou',36_000_000], // Chapter 226
  ['Silvers Rayleigh',null], // Chapter 512
  ['Squard',210_000_000], // Vivre Card 0600
  ['Tamago',429_000_000], // Chapter 850
  ['Trafalgar Law',3_000_000_000], // Chapter 1053
  ['Trebol',99_000_000], // Vivre Card 0909
  ['Ulti',400_000_000], // Vivre Card 1551
  ['Urouge',108_000_000], // Chapter 498
  ['Van Augur',64_000_000], // Vivre Card 0273
  ['Vasco Shot',null], // Vivre Card 0649
  ['Vista',null], // Vivre Card 0606
  ['Vito',95_000_000], // Vivre Card 0976
  ['Who’s-Who',546_000_000], // Vivre Card 1552
  ['X Drake',222_000_000], // Chapter 498
  ['Yasopp',null], // Vivre Card 0019
  ['Yorki',null], // Chapter 487
  ['Zeff',null], // Vivre Card 0076
]

// Marine rewards use a separate issuer. Distinguish individual awards from
// the standard rank schedule in SBS 108. A former pirate can have both.
// https://onepiecewiki.org/organizations/cross-guild
const guildAwards=[
  [3_000_000_000,['Monkey D. Garp']],
  [500_000_000,['Koby','Kujaku','Prince Grus']],
  [200_000_000,['Hibari']]
]
const guildRanks=[
  [5_000_000_000,['Sakazuki']],
  [3_000_000_000,['Borsalino','Issho','Aramaki']],
  [500_000_000,['Bluegrass','Doll','Hototogisu','Smoker','Tsuru','Vice Admiral Tosa']],
  [200_000_000,['Hina']],
  [100_000_000,['Nezumi','Shu','Tashigi','Very Good']],
  [1_000_000,['Fullbody','Helmeppo','Jango']]
]

export const characterStats=new Map(Object.keys(designs).map(name=>[name,{
  name,...possessions(name),
  haki:{status:'unconfirmed',types:[]},
  bounty:{status:'unconfirmed',amount:null},
  crossGuild:null
}]))

for(const [types,names] of hakiGroups){
  for(const name of names)characterStats.get(name).haki={status:types.length?'known':'unknown',types}
}
for(const [name,amount] of posters){
  characterStats.get(name).bounty={status:amount===null?'unknown':'known',amount}
}
characterStats.get('Sham').bounty.sharedWith='Buchi'
characterStats.get('Buchi').bounty.sharedWith='Sham'
// The newer card omits the amount published in One Piece Magazine Vol. 3.
characterStats.get('Sabo').bounty.previousAmount=602_000_000
for(const [amount,names] of guildAwards){
  for(const name of names)characterStats.get(name).crossGuild={amount,rankBased:false}
}
for(const [amount,names] of guildRanks){
  for(const name of names)characterStats.get(name).crossGuild={amount,rankBased:true}
}

// Use the same milestones as the ship. Keep earlier stops spoiler-free.
for(const {name,bounty,haki} of crewAt(journey.length-1)){
  const record=characterStats.get(name)
  record.bounty={status:'known',amount:bounty}
  if(haki.length)record.haki={status:'known',types:haki}
}
