// Stops are story links. Only the two playable ships use a voyage crewStop.
export const fleet=[
  ['moby-dick','Moby Dick',[24],['Edward Newgate','Marco','Jozu','Vista'],'Whitebeard Pirates'],
  ['polar-tang','Polar Tang',[24,32,65],['Trafalgar Law','Bepo','Shachi','Penguin','Jean Bart','Hakugan'],'Heart Pirates'],
  ['red-force','Red Force',[24],['Shanks','Benn Beckman','Lucky Roux','Yasopp'],'Red Hair Pirates'],
  ['coffin-boat','Coffin Boat',[5],['Dracule Mihawk'],'Hitsugibune'],
  ['maxim','Maxim',[15],['Enel'],'Ark Maxim'],
  ['queen-mama-chanter','Queen Mama Chanter',[30,31,32],['Charlotte Linlin','Charlotte Perospero','Charlotte Smoothie','Tamago','Pekoms'],'Big Mom Pirates'],
  ['big-top','Big Top',[2],['Buggy','Cabaji','Mohji','Richie'],'Buggy Pirates'],
  ['bezan-black','Bezan Black',[4],['Jango','Sham','Buchi'],'Black Cat Pirates'],
  ['dreadnaught-sabre','Dreadnaught Sabre',[5],['Don Krieg','Gin','Pearl'],'Krieg Pirates'],
  ['mini-merry-ii','Mini-Merry II',[20],['Nami','Usopp','Tony Tony Chopper'],'Mini Merry 2'],
  ['perfume-yuda','Perfume Yuda',[22,26],['Boa Hancock','Boa Sandersonia','Boa Marigold','Marguerite'],'Kuja Pirates'],
  ['jewelry-margherita','Jewelry Margherita',[24],['Jewelry Bonney','Gyogyo'],'Bonney Pirates'],
  ['flying-dutchman','Flying Dutchman',[27],['Vander Decken IX','Wadatsumi'],'Flying Pirates'],
  ['noah','Noah',[27],[],'Ship of Promise'],
  ['mammoth','Mammoth',[30],['Jack','Sheepshead'],'Beasts Pirates'],
  ['nostra-castello','Nostra Castello',[31],['Capone Bege','Vito','Gotti','Charlotte Chiffon','Capone Pez'],'Fire Tank Pirates'],
  ['great-eirik','Great Eirik',[33],['Dorry','Brogy','Oimo','Kashii'],'Great Erik'],
  ['victoria-punk','Victoria Punk',[34],['Eustass Kid','Killer'],'Kid Pirates'],
  ['baratie','Baratie',[5],['Zeff','Sanji','Patty','Carne'],'Sea restaurant'],
  ['thriller-bark','Thriller Bark',[20],['Gecko Moria','Perona','Absalom','Hogback','Kumashi'],'Thriller Bark Pirates'],
  ['st-briss','St. Briss',[52,14],[],'Briss Kingdom','Reconstruction'],
  ['oro-jackson','Oro Jackson',[17,32],['Gol D. Roger','Silvers Rayleigh','Kozuki Oden','Crocus'],'Roger Pirates'],
  ['numancia-flamingo','Numancia Flamingo',[39,40],['Donquixote Doflamingo','Trebol','Diamante','Pica','Baby 5'],'Donquixote Pirates'],
  ['saber-of-xebec','Saber of Xebec',[63,65],['Marshall D. Teach','Jesus Burgess','Van Augur','Doc Q','Laffitte'],'Blackbeard Pirates','Interpretation'],
  ['liberal-hind','Liberal Hind',[24],['X Drake'],'Drake Pirates'],
  ['grudge-dolph','Grudge Dolph',[24],['Basil Hawkins'],'Hawkins Pirates'],
  ['stay-tune','Stay Tune',[24],['Scratchmen Apoo'],'On-Air Pirates'],
  ['hanjomaru','Hanjomaru',[24],['Urouge'],'Fallen Monk Pirates'],
  ['marine-battleship','Marine Battleship',[21,23,24,26],['Borsalino','Sentomaru'],'Marines Kizaru'],
  ['pluton','Pluton',[32,17,13],[],'Ancient Weapon','Concept']
].map(([key,name,stops,deck,alias,study])=>({id:'ship-'+key,key,name,stops,deck,alias,study}))

export const ships=[
  {id:'ship-going-merry',name:'Going Merry',crewStop:18,stops:[4,15,17,18]},
  {id:'ship-thousand-sunny',name:'Thousand Sunny',crewStop:32,stops:[19,20,21,31,32,33,34]},
  ...fleet
]
