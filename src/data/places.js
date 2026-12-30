import {chartPoint,reverseMountain} from './chart.js'
const east='East Blue',north='North Blue',west='West Blue',south='South Blue',p='Paradise',n='New World',r='Red Line',c='Calm Belt'
/** @typedef {[string, number, number, string, string, string?]} PlaceRow */
/** @type {PlaceRow[]} */
const rows=[
['Foosha Village',3604,397,east,'On Dawn Island, Shanks leaves his straw hat with Luffy. Ten years later, Luffy pushes a tiny boat out from this shore to find a crew of his own.','Windmill Village · Romance Dawn'],
['Shells Town',3465,327,east,'A swordsman tied to a post in Morgan’s Marine yard becomes Luffy’s first crewmate. His name is Roronoa Zoro.','Yotsuba Islands'],
['Orange Town',3196,446,east,'Luffy and Zoro cross paths with Nami. Buggy’s cannon levels buildings, but a little dog named Chouchou still stands guard outside a pet shop.','Organ Islands'],
['Island of Rare Animals',3110,496,east,'Luffy and Nami meet Gaimon, a pirate who has spent twenty years guarding treasure chests on a cliff. He decides to stay with the animals he has befriended.','Chapter 22 · Manga order'],
['Syrup Village',2916,490,east,'Usopp’s warnings finally come true. After the fight with Kuro, Kaya gives the crew a caravel with a sheep’s head, the Going Merry.','Gecko Islands'],
['Baratie',2866,651,east,'At Zeff’s floating restaurant, Sanji feeds a starving pirate. He sets sail with Luffy in search of the All Blue.','Sea restaurant'],
['Arlong Park',2550,439,east,'Nami asks Luffy for help. He places his hat on her head before the crew march to the stronghold overlooking her home.','Cocoyasi Village · Conomi Islands'],
['Loguetown',2258,703,east,'The crew stock up in the town where Roger was born and executed. A storm and a mysterious intervention help them escape Smoker.','Polestar Islands'],
['Reverse Mountain',reverseMountain.x,reverseMountain.y,r,'Four currents climb the Red Line and meet at its summit. The Merry shoots down the fifth channel into the first half of the Grand Line.','Grand Line entrance · Chapter 101'],
['Twin Cape',2250,1074,p,'At the lighthouse, Crocus explains the Log Pose. Luffy paints a mark on Laboon and promises the whale a rematch.'],
['Whisky Peak',2348,999,p,'A lavish welcome hides an island of bounty hunters. Vivi’s secret changes the course of the Merry.','Whiskey Peak · Cactus Island'],
['Little Garden',2462,963,p,'Dorry and Brogy have been dueling here for a century. The giants inspire Usopp to visit their homeland someday.'],
['Drum Island',2596,947,p,'The search for a doctor takes the crew up a frozen mountain. Chopper boards the Merry as pink snow blooms over the island.','Sakura Kingdom'],
['Alabasta',2802,933,p,'Vivi races to stop a civil war while Luffy confronts Crocodile. At the coast the crew raise their marked arms in a silent goodbye.','Arabasta · Sandy Island · Nanohana · Rainbase · Alubarna'],
['Jaya',2979,1018,p,'In Mock Town, people laugh at the idea of an island in the sky. Mont Blanc Cricket helps the crew find the Knock Up Stream.'],
['Skypiea',3080,1009,'White-White Sea','The Merry rides a column of water into the sky. Luffy rings the golden bell of Shandora so Cricket can hear it all the way down on the Blue Sea.','Sky Island · Upper Yard'],
['Long Ring Long Land',3186,1085,p,'A string of islands is really one ring of land at low tide. The crew put their friendships on the line in Foxy’s Davy Back Fight.'],
['Water 7',3489,1077,p,'The shipwrights of this canal city deliver bad news about the Merry. Robin disappears as a huge tide approaches.','Water Seven · Galley-La · Dock One'],
['Enies Lobby',3670,1141,p,'Across a chasm, Robin cries out that she wants to live. The Straw Hats challenge the World Government to bring her home.','Judicial Island'],
['Back to Water 7',3489,1077,p,'After saying goodbye to the Merry at sea, the crew return to Water 7. Franky builds the Thousand Sunny from Adam wood and joins as shipwright.'],
['Thriller Bark',3653,1039,p,'In the Florian Triangle, a floating island swallows the Sunny. Brook, a musician with a promise to Laboon, joins the crew.'],
['Sabaody Archipelago',3877,1067,p,'Bubbles float between huge mangrove roots. The crew seek a ship coater, but Kuma scatters them across the world.'],
['Amazon Lily',3652,1255,c,'Separated from his crew, Luffy lands on the island of the Kuja. Boa Hancock helps him try to reach his brother Ace.','Luffy alone'],
['Impel Down',3790,1239,c,'Luffy descends through the underwater prison to find Ace. His escape brings together old enemies and unexpected allies.','Luffy alone'],
['Marineford',3894,1149,p,'Luffy fights alongside the Whitebeard Pirates at Marine headquarters. Losing Ace changes his plans for the reunion.','Luffy alone · Summit War'],
['Rusukaina',3593,1231,c,'Near Amazon Lily, Rayleigh teaches Luffy the foundations of Haki while the other Straw Hats train in their own corners of the world.','Two years apart · 3D2Y'],
['Return to Sabaody',3877,1067,p,'Two years later, the crew gather at the mangroves. The coated Sunny dives beneath the waves.'],
['Fish-Man Island',4015,1063,'Under the Red Line','Ten thousand meters below the surface, the crew reach the Ryugu Kingdom inside a double bubble. Beyond it lies the New World.','Ryugu Palace · Mermaid Cove · Noah'],
['Punk Hazard',260,1136,n,'A distress call draws the crew to an island split between fire and ice. Luffy and Law form an alliance.'],
['Dressrosa',615,1093,n,'Living toys walk the streets under Doflamingo’s rule. The battle for the kingdom leads to the formation of the Straw Hat Grand Fleet.'],
['Zou',1041,1118,n,'The Mink Tribe live on the back of Zunesha, a wandering elephant. Here the crew learn how four Road Poneglyphs point toward Laugh Tale.','Moving island'],
['Whole Cake Island',927,985,n,'Part of the crew sails into Big Mom’s territory to bring Sanji back. A wedding becomes a desperate escape.','Totto Land · Sweet City · Seducing Woods'],
['Wano Country',1274,921,n,'The alliance climbs a waterfall to enter Wano. The raid on Onigashima brings the fight against Kaido to its climax.','Land of Wano · Kuri · Flower Capital · Onigashima'],
['Egghead',1306,1049,n,'On the island of the future, the crew meet Dr. Vegapunk and his satellites. Giant allies help them escape a Marine siege.','Future Island · Labophase · Fabriophase'],
['Elbaf',1463,975,n,'The giants guide the Sunny to their homeland, the island Usopp dreamed of visiting ever since Little Garden.','Elbaph · Land of Giants · Treasure Tree Adam']
]
export const journey=rows.map(([name,x,y,region,story,hint],id)=>({name,...chartPoint(x,y),region,story,hint,id}))
/** @type {PlaceRow[]} */
const more=[
['Ohara',821,1434,west,'Robin’s home. Scholars in the Tree of Knowledge studied the history hidden in the Poneglyphs.'],
['Germa Kingdom',1613,283,north,'Sanji’s family rules a mobile kingdom assembled from giant snail ships. Its position changes.'],
['Flevance',951,327,north,'Trafalgar Law’s hometown was known as the White City because of its deposits of Amber Lead.'],
['Lvneel',1393,471,north,'The kingdom that sent the explorer Mont Blanc Noland on his voyages.'],
['Spider Miles',791,410,north,'A port of scrap heaps where Law encountered the Donquixote family.'],
['Minion Island',874,408,north,'On this snowy island, Corazon gave Law the Op-Op Fruit.'],
['Swallow Island',787,473,north,'Law lived here after his escape from the Donquixote family.'],
['Rubeck Island',719,390,north,'Diez Barrels planned to sell the Op-Op Fruit to the Marines here. Corazon intercepted it on Minion Island before the exchange.'],
['Ilusia Kingdom',556,1559,west,'A West Blue kingdom represented by Thalassa Lucas at the Levely.'],
['Kano Country',1525,1770,west,'The home of Chinjao, Sai and the Happo Navy.'],
['Toroa',862,1807,west,'A West Blue kingdom known for its musicians.'],
['God Valley',1130,1612,west,'An island that vanished after the confrontation between the Rocks Pirates, Roger and Garp. Its position is illustrative.'],
['Baterilla',2530,1810,south,'Portgas D. Rouge gave birth to Ace here, far from the eyes of the World Government.'],
['Torino Kingdom',3163,1424,south,'Chopper landed among giant birds and discovered a remarkable library of medicinal knowledge.'],
['Sorbet Kingdom',3657,1614,south,'Kuma and Bonney’s home, where Kuma once cared for the sick in a church.'],
['Centaurea',3207,1711,south,'A South Blue island where the Revolutionary Army helped rebels win their fight.'],
['Karate Island',3750,1438,south,'A South Blue island known for its martial artists, including the boxer Jerry.'],
['Briss Kingdom',2541,1511,south,'The lost ship St. Briss, which drops from the sky near Jaya, came from this kingdom.'],
['Shimotsuki Village',3695,617,east,'Zoro and Kuina trained together in Koushirou’s dojo here.'],
['Tequila Wolf',3131,160,east,'Kuma sent Robin to this enormous bridge construction project. Revolutionaries helped free its prisoners.'],
['Dawn Island',3574,379,east,'The Goa Kingdom, Gray Terminal, Mount Colubo and Foosha Village share this island.'],
['Kuraigana Island',3741,939,p,'Zoro spends the time skip training at Mihawk’s castle.'],
['Boin Archipelago',2392,1188,p,'Usopp trains with Heracles among giant carnivorous plants.'],
['Karakuri Island',3373,968,p,'Franky finds the childhood laboratory of Vegapunk in the winter country of Baldimore.'],
['Momoiro Island',2636,1174,p,'Sanji trains with the inhabitants of the Kamabakka Kingdom.'],
['Namakura Island',3268,1159,p,'Brook is mistaken for a summoned spirit by the people of Harahettania.'],
['Weatheria',2868,1077, 'Sky Island','Nami studies weather science on this traveling sky island. Its position changes.'],
['Mary Geoise',53,1038,r,'The Holy Land sits atop the Red Line, above the underwater passage through Fish-Man Island.'],
['Hachinosu',1529,1083,n,'Pirate Island was once the birthplace of the Rocks Pirates. A huge skull formation dominates the harbor.'],
['Lodestar Island',1804,1046,n,'The last destination reached by following the Log Pose. Laugh Tale requires the Road Poneglyphs.'],
['Winner Island',1528,903,n,'The Heart Pirates encounter Blackbeard after leaving Wano.']
]
/** @type {Array<Omit<typeof journey[number], 'hint'> & {hint?: string, extra?: boolean}>} */
export const places=journey.concat(more.map(([name,x,y,region,story],i)=>({name,...chartPoint(x,y),region,story,id:journey.length+i,extra:true})))

export const modelId=id=>id===19?17:id===26?21:id
