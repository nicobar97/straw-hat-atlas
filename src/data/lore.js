// One record per story stop, including separate accounts of return visits.
// Characters include local flashbacks and the surrounding waters. Connections
// are people in accounts told elsewhere, without an appearance at the site.
const luffy='Monkey D. Luffy', zoro='Roronoa Zoro', chopper='Tony Tony Chopper', robin='Nico Robin'
const eastBlue=[luffy,zoro,'Nami','Usopp','Sanji']
const drum=[...eastBlue,chopper]
const merry=[...drum,robin]
const sunny=[...merry,'Franky','Brook']
const fullCrew=[...sunny,'Jinbe']
const vivi='Nefertari Vivi', law='Trafalgar Law', ace='Portgas D. Ace', garp='Monkey D. Garp'
const dragon='Monkey D. Dragon', roger='Gol D. Roger', kuma='Bartholomew Kuma', bonney='Jewelry Bonney'
const doffy='Donquixote Doflamingo', corazon='Donquixote Rosinante', teach='Marshall D. Teach'
const rayleigh='Silvers Rayleigh', whitebeard='Edward Newgate', bigMom='Charlotte Linlin'
const family=['Vinsmoke Judge','Vinsmoke Reiju','Vinsmoke Ichiji','Vinsmoke Niji','Vinsmoke Yonji']
const cp9=['Rob Lucci','Kaku','Kalifa','Blueno','Jabra','Kumadori','Fukurou','Spandam']
export const chapter=n=>'https://onepiecewiki.org/chapters/one-piece-'+n
const location=slug=>'https://onepiecewiki.org/locations/'+slug
const arc=slug=>'https://onepiecewiki.org/arcs/'+slug
const wiki=slug=>'https://one-piecewiki.com/wiki/'+slug+'/'

export const lore={
  'Foosha Village': {
    title:'The price of a straw hat', reading:'Ch. 1',
    characters:[luffy,'Shanks','Makino','Woop Slap','Higuma','Benn Beckman','Lucky Roux','Yasopp','Lord of the Coast'],
    events:[
      'At Makino’s bar, Luffy eats a fruit from Shanks’s haul. His arms stretch like rubber, but he’s lost the ability to swim. When the bandit Higuma takes him out to sea, that discovery nearly costs him his life.',
      'Shanks pulls Luffy out of the jaws of the Lord of the Coast and loses an arm. He lends Luffy his hat until the boy becomes a great pirate. Ten years later, Luffy’s first punch at sea sends the same monster flying.'
    ],
    sources:[location('foosha-village'),arc('romance-dawn')]
  },
  'Shells Town': {
    title:'Rice balls in the Marine yard', reading:'Ch. 3–7',
    characters:[luffy,zoro,'Koby','Rika','Ririka','Helmeppo','Morgan'],
    events:[
      'Zoro agrees to go a month without food after protecting Rika from Helmeppo’s wolf. Helmeppo tramples the rice balls she brings him. Zoro eats them anyway and asks Luffy to tell her they were delicious.',
      'Helmeppo plans to execute Zoro early. Luffy retrieves the swords, and together they topple Captain Morgan. The freed Marines salute the departing pirates while Koby stays to enlist.'
    ],
    sources:[location('shells-town'),arc('romance-dawn')]
  },
  'Orange Town': {
    title:'What Chouchou guards', reading:'Ch. 8–21',
    characters:[luffy,zoro,'Nami','Buggy','Boodle','Chouchou','Mohji','Richie','Cabaji'],
    events:[
      'Nami steals a Grand Line chart from Buggy’s crew and tries to trade Luffy for her own safety. When Buggy orders her to fire a cannon at him, she puts out the fuse with her hands.',
      'Richie burns the pet shop that Chouchou guards for his late master. Luffy brings the dog the last bag of food. Later Nami ties up pieces of Buggy’s split body, giving Luffy an opening to launch him out of town.'
    ],
    sources:[location('orange-town'),arc('orange-town')]
  },
  'Island of Rare Animals': {
    title:'Five empty chests', reading:'Ch. 22',
    characters:[luffy,'Nami',zoro,'Gaimon','Buggy','Sarfunkel'],
    events:[
      'While Zoro sleeps aboard the boat, a voice in the forest warns Luffy and Nami of a curse. The speaker is Gaimon, a stranded pirate wedged inside a chest since a fall twenty years ago.',
      'Luffy scales the cliff Gaimon can no longer climb. When he refuses to toss down the treasure, Gaimon guesses why. Every chest is empty. He turns down a berth with Luffy to protect the animals. Later, he helps a stranded Buggy put together a raft and finds a new companion in Sarfunkel.'
    ],
    sources:[location('island-of-rare-animals'),chapter(22)]
  },
  'Syrup Village': {
    title:'The day Usopp told the truth', reading:'Ch. 23–41',
    characters:[luffy,zoro,'Nami','Usopp','Kaya','Merry','Kuro','Jango','Sham','Buchi','Ninjin','Piiman','Tamanegi','Banchina'],
    events:[
      'Every morning Usopp announces a pirate invasion. When he overhears Kaya’s butler Klahadore plotting her murder with Jango, nobody believes his warning. The butler is Captain Kuro, who intends to inherit Kaya’s fortune.',
      'Usopp and the visitors hold the Black Cat Pirates at the slope. The village sleeps through a real invasion, just as Usopp hoped. Kaya gives the pirates the Going Merry, and Usopp disbands his little crew to join them.'
    ],
    sources:[location('syrup-village'),arc('syrup-village')]
  },
  'Baratie': {
    title:'A meal for an enemy', reading:'Ch. 42–68',
    characters:[...eastBlue,'Zeff','Gin','Don Krieg','Pearl','Patty','Carne','Dracule Mihawk','Johnny','Yosaku','Fullbody'],
    events:[
      'Sanji serves a plate of fried rice to the starving Gin. Gin returns with Don Krieg, who eats his fill and tries to seize the restaurant. Sanji knows what hunger does to a person. Zeff once gave him all their food when they were stranded.',
      'Mihawk shatters two of Zoro’s swords. Bleeding from the duel, Zoro promises Luffy he’ll never lose again. Nami slips away with the Merry, and after Krieg falls, Sanji kneels to thank Zeff before leaving to find the All Blue.'
    ],
    sources:[wiki('baratie'),arc('baratie')]
  },
  'Arlong Park': {
    title:'The map room falls', reading:'Ch. 69–95',
    characters:[...eastBlue,'Arlong','Nojiko','Genzo','Bell-mère','Nezumi','Hatchan','Kuroobi','Chew','Johnny','Yosaku','Nako','Momoo'],
    events:[
      'After killing Bell-mère, Arlong forces Nami to draw his charts. He promises to sell her back Cocoyasi Village for a hundred million berries, then sends a Marine to confiscate her savings when she gets close.',
      'Nami asks for help. Luffy leaves his hat with her and marches on the compound. Upstairs he finds the desk where she spent years working for Arlong. He smashes it, then brings the building down on Arlong. Nami sails away as the crew’s navigator.'
    ],
    sources:[location('arlong-park'),location('cocoyasi-village'),arc('arlong-park')]
  },
  'Loguetown': {
    title:'A smile on the scaffold', reading:'Ch. 96–100',
    characters:[...eastBlue,roger,'Shanks','Buggy','Alvida','Cabaji','Smoker','Tashigi','Ipponmatsu',dragon],
    events:[
      'Roger’s last words here sent a generation to sea. Years later, Buggy pins Luffy on the same scaffold. Luffy grins as the blade comes down, and a bolt of lightning shatters the platform.',
      'Across town Zoro tests a cursed blade against his luck and leaves the sword shop with Sandai Kitetsu and Yubashiri. Smoker nearly stops Luffy at the docks, but Dragon intervenes and a gale sweeps through the streets.'
    ],
    sources:[location('loguetown'),arc('loguetown'),chapter(0)]
  },
  'Reverse Mountain': {
    title:'The uphill current', reading:'Ch. 101–102',
    characters:[...eastBlue,'Laboon'],
    events:[
      'A detour into the windless Calm Belt leaves the Merry surrounded by Sea Kings. Back in the storm, Nami steers for a narrow channel where the sea runs straight up the mountain.',
      'The rudder snaps. Luffy wedges his inflated body between the hull and the gate, bouncing the ship back on course. Four currents meet at the summit. The fifth carries them down toward what looks like a wall until they hear a whale’s cry.'
    ],
    sources:[location('reverse-mountain'),arc('reverse-mountain')]
  },
  'Twin Cape': {
    title:'A rematch for Laboon', reading:'Ch. 102–105',
    characters:[...eastBlue,'Laboon','Crocus',vivi,'Mr. 9','Brook','Yorki'],
    events:[
      'The Merry disappears into Laboon’s mouth. Inside the whale, lighthouse keeper Crocus has built a place to treat him. Laboon has spent decades ramming the Red Line, trying to reach the Rumbar Pirates who left him here.',
      'Luffy picks a fight, calls it a draw and paints his flag on Laboon’s head. If the whale keeps hitting the cliff he’ll erase their promise of another bout. Crocus explains the Log Pose, and the crew take two stranded whale hunters aboard.'
    ],
    sources:[location('twin-cape'),arc('reverse-mountain'),arc('thriller-bark')]
  },
  'Whisky Peak': {
    title:'A town of bounty hunters', reading:'Ch. 106–114',
    characters:[...eastBlue,vivi,'Karoo','Igaram','Mr. 9','Miss Monday','Mr. 5','Miss Valentine',robin],
    events:[
      'The townspeople throw a feast to put the pirates to sleep. Zoro stays awake and cuts through the Baroque Works ambush. Luffy wakes up, sees their hosts on the ground and attacks his own swordsman.',
      'Two assassins arrive for Miss Wednesday. She’s Princess Vivi, working undercover to save Alabasta from Crocodile. Igaram sails off as a decoy, but his ship explodes. Miss All Sunday, Crocodile’s partner, is already aboard the Merry.'
    ],
    sources:[location('whisky-peak'),arc('whisky-peak')]
  },
  'Little Garden': {
    title:'A duel measured in eruptions', reading:'Ch. 115–129',
    characters:[...eastBlue,vivi,'Karoo','Dorry','Brogy','Mr. 3','Miss Goldenweek','Mr. 5','Miss Valentine','Mr. 13','Miss Friday'],
    events:[
      'Each volcanic eruption summons Dorry and Brogy to another round of a century-long duel. Usopp longs to become a warrior like them. Baroque Works rigs the contest with explosives and traps Brogy, Zoro, Nami and Vivi in wax.',
      'Fire melts Mr. 3’s trap. Elsewhere Sanji answers a call meant for the agent, fools Crocodile and secures an Eternal Pose to Alabasta. The giants punch a passage through a colossal goldfish for the departing Merry.'
    ],
    sources:[location('little-garden'),arc('little-garden')]
  },
  'Drum Island': {
    title:'Cherry blossoms in the snow', reading:'Ch. 130–154',
    characters:[...drum,vivi,'Karoo','Kureha','Hiriluk','Dalton','Wapol','Chess','Kuromarimo','Chessmarimo'],
    events:[
      'Wapol drove away the country’s doctors to control access to medicine. With Nami burning up and Sanji injured, Luffy carries both of them up a sheer cliff to Dr. Kureha’s castle.',
      'Her apprentice Chopper once tried to cure his mentor Hiriluk with a poisonous mushroom. When Wapol returns, Chopper fights to defend Hiriluk’s flag. Kureha fires the doctor’s powder into the sky as Chopper sets sail, turning the snow pink.'
    ],
    sources:[location('drum-island'),arc('drum-island')]
  },
  'Alabasta': {
    title:'Rain over Alubarna', reading:'Ch. 155–217',
    characters:[...merry,vivi,'Karoo','Nefertari Cobra','Koza','Pell','Chaka','Igaram','Toto','Kappa',ace,'Smoker','Tashigi','Crocodile','Mr. 1','Miss Doublefinger','Bon Clay','Mr. 3','Mr. 4','Miss Merry Christmas','Lassoo','Hina'],
    events:[
      'Crocodile frames the king for stealing rain. Vivi chases the rebels across a desert of abandoned towns, while Luffy insists they go after the man engineering the war. Crocodile leaves him buried in the sand, and Robin saves him.',
      'In the capital, Pell carries a bomb away from the crowds. Beneath the palace Luffy uses his own blood to strike Crocodile’s sand body. Rain finally lets Vivi make herself heard. She stays to rebuild, and the crew answer her farewell by raising the crosses on their arms.'
    ],
    sources:[location('arabasta-kingdom'),arc('arabasta')]
  },
  'Jaya': {
    title:'The other half of the house', reading:'Ch. 218–236',
    characters:[...merry,'Mont Blanc Cricket','Masira','Shoujou','Bellamy','Sarquiss',teach,'Jesus Burgess','Van Augur','Doc Q','Stronger','Mont Blanc Noland','Kalgara'],
    events:[
      'In Mock Town, Bellamy beats up Luffy and Zoro for believing in sky islands. Outside, a stranger who turns out to be Blackbeard agrees that some dreams are worth chasing.',
      'Mont Blanc Cricket dives for evidence that his ancestor Noland really saw a city of gold. When Bellamy steals the gold Cricket recovered, Luffy takes it back with one punch. Cricket’s allies guide the Merry into the rising Knock Up Stream.'
    ],
    sources:[location('jaya'),arc('jaya'),location('shandora')]
  },
  'Skypiea': {
    title:'The bell above the clouds', reading:'Ch. 237–302',
    characters:[...merry,'Conis','Pagaya','Gan Fall','Pierre','Wyper','Aisa','Raki','Kamakiri','Enel','Satori','Shura','Gedatsu','Ohm','Nola',roger,'Kozuki Oden','McKinley'],
    events:[
      'Upper Yard is the missing piece of Jaya, thrown into the sky with the city of Shandora. The Shandians have fought for generations to reclaim it. Enel turns the struggle into a contest to decide who can board his flying ark.',
      'Lightning can’t stop Luffy’s rubber body. He punches Enel into the golden bell, sending its voice down to Cricket. Beside the bell Robin finds a Poneglyph about Poseidon and a message Oden carved on Roger’s behalf.'
    ],
    sources:[location('skypiea'),location('shandora'),arc('skypiea'),chapter(966)]
  },
  'Long Ring Long Land': {
    title:'A crew at stake', reading:'Ch. 303–321',
    characters:[...merry,'Tonjit','Shelly','Foxy','Porche','Hamburg','Pickles','Big Pan','Itomimizu','Kuzan'],
    events:[
      'The crew free Tonjit from his towering stilts. Foxy wounds the nomad’s horse and draws Luffy into a Davy Back Fight. The first loss costs the Straw Hats their doctor, until Zoro and Sanji cooperate long enough to win Chopper back.',
      'Luffy defeats Foxy in the boxing ring. Then Admiral Kuzan freezes a path across the sea for Tonjit. The same power nearly kills Robin and Luffy, leaving the crew with a glimpse of what pursuing Robin means to the Marines.'
    ],
    sources:[location('long-ring-long-land'),arc('long-ring-long-land')]
  },
  'Water 7': {
    title:'A ship beyond repair', reading:'Ch. 322–374',
    characters:[...merry,'Franky','Iceburg','Paulie','Rob Lucci','Hattori','Kaku','Kalifa','Blueno','Kokoro','Chimney','Gonbe','Yokozuna','Zambai','Mozu','Kiwi','Tilestone','Peepley Lulu','Tom','Spandam',roger,'Kozuki Oden','Inuarashi','Nekomamushi'],
    events:[
      'Kaku finds a broken keel on the Going Merry. Usopp, already blaming himself for losing the repair money to the Franky Family, challenges Luffy for the ship. Luffy wins the duel but leaves the Merry with him.',
      'An attempt on Mayor Iceburg’s life exposes CP9 agents hidden among the shipwrights. They want the blueprints for Pluton. Robin agrees to go with them to spare her friends a Buster Call. As Aqua Laguna floods the city, the crew board a runaway sea train to get her back.'
    ],
    sources:[location('water-7'),arc('water-7'),chapter(967)]
  },
  'Enies Lobby': {
    title:'A flag goes up in flames', reading:'Ch. 375–430',
    characters:[...merry,'Franky',...cp9,'Hattori','Kokoro','Chimney','Gonbe','Yokozuna','Paulie','Tilestone','Peepley Lulu','Zambai','Oimo','Kashii','Baskerville','Funkfreed','Very Good','Shu'],
    events:[
      'From the courthouse roof, Luffy orders Sogeking to shoot down the World Government flag. Robin finally asks her friends to take her back to sea. Franky burns the plans for Pluton in front of Spandam.',
      'Spandam accidentally triggers a Buster Call on his own island. The crew recover the keys to Robin’s cuffs and Luffy brings down Lucci. Surrounded by warships, the rescuers hear a familiar voice below the bridge. The Merry has come for them one last time.',
      'On the way back the hull breaks apart. Iceburg explains how the ship left Water 7 on its own. Luffy gives the Merry a funeral at sea.'
    ],
    sources:[location('enies-lobby'),arc('enies-lobby')]
  },
  'Back to Water 7': {
    title:'The first flight of the Sunny', reading:'Ch. 431–441',
    characters:[...merry,'Franky','Iceburg','Paulie','Tilestone','Peepley Lulu','Kokoro','Chimney','Zambai','Mozu','Kiwi',garp,'Koby','Helmeppo','Kuzan','Bogard'],
    events:[
      'Garp punches through a wall to visit his grandson and casually tells Luffy that Dragon is his father. Down at the docks, Franky and the Galley-La shipwrights turn the Adam wood bought with the stolen money into a new ship.',
      'Iceburg names her the Thousand Sunny. Franky comes aboard to see his creation sail around the world. Usopp’s apology reaches the crew just in time for Luffy to haul him aboard before the first Coup de Burst carries them beyond Garp’s cannonballs.'
    ],
    sources:[location('water-7'),arc('post-enies-lobby')]
  },
  'Thriller Bark': {
    title:'Shadows before sunrise', reading:'Ch. 442–489',
    characters:[...sunny,'Gecko Moria','Perona','Absalom','Hogback','Cindry','Ryuma','Oars','Lola','Kumashi','Tararan','Hildon','Cerberus',kuma],
    events:[
      'Brook has spent years without a shadow. On Moria’s enormous ship the crew discover where it went. A samurai zombie uses Brook’s swordsmanship, and the giant Oars wakes up with Luffy’s personality.',
      'The crew topple Oars and defeat Moria just as daylight starts burning the shadowless survivors. Then Kuma arrives. Zoro offers his life for Luffy’s and silently takes on all his captain’s pain.',
      'Brook plays a recording of the Rumbar Pirates’ last song. Knowing Laboon still waits at Twin Cape, he joins the Sunny to carry their music back to the whale.'
    ],
    sources:[wiki('thriller-bark'),arc('thriller-bark')]
  },
  'Sabaody Archipelago': {
    title:'Three days at the mangroves', reading:'Ch. 490–513',
    characters:[...sunny,rayleigh,'Shakuyaku','Camie','Pappag','Hatchan','Duval','Charlos','Shalria','Rosward','Disco','Byron','Jean Bart',law,'Bepo','Eustass Kid','Killer',bonney,'Capone Bege','X Drake','Basil Hawkins','Scratchmen Apoo','Urouge','Borsalino','Sentomaru',kuma],
    events:[
      'The crew need a coating to sail underwater. Instead they find Camie up for sale in the auction house. When Charlos shoots Hatchan, Luffy punches the Celestial Dragon in front of the assembled bidders.',
      'Rayleigh offers to coat the Sunny in three days. An admiral and the Pacifistas close in before the crew can regroup. One by one Kuma touches the pirates with his paws. Luffy vanishes last, believing he’s lost everyone.'
    ],
    sources:[location('sabaody-archipelago'),arc('sabaody-archipelago')]
  },
  'Amazon Lily': {
    title:'A secret in the arena', reading:'Ch. 514–524, 591–597',
    characters:[luffy,'Boa Hancock','Boa Sandersonia','Boa Marigold','Marguerite','Sweet Pea','Aphelandra','Gloriosa','Salome','Bacura','Jinbe',rayleigh,law,'Bepo'],
    events:[
      'The Kuja bring a stranger with mushroom poisoning into their village. Sentenced to fight Hancock’s sisters for entering the island, Luffy covers Sandersonia’s exposed back to hide the brand left by her enslavers.',
      'Hancock trusts him with her past and helps him infiltrate Impel Down when he learns of Ace’s execution. After the war, back on the island’s coast, Jinbe asks Luffy to remember who he still has. Luffy counts his eight crewmates.'
    ],
    sources:[location('amazon-lily'),arc('amazon-lily'),arc('post-war')]
  },
  'Impel Down': {
    title:'A jailbreak in reverse', reading:'Ch. 525–549',
    characters:[luffy,ace,'Boa Hancock','Buggy','Mr. 3','Bon Clay','Emporio Ivankov','Inazuma','Jinbe','Crocodile','Mr. 1','Magellan','Hannyabal','Domino','Sadi','Saldeath','Shiryu',teach,'Shiki','Jesus Burgess','Van Augur','Doc Q','Laffitte',garp],
    events:[
      'Hancock smuggles Luffy past the entrance. Buggy, Mr. 3 and Bon Clay help him descend, but Magellan’s poison leaves him dying in the freezing fifth level. Bon Clay drags him through the snow until they find Ivankov’s hidden refuge.',
      'Ace has already left by the time Luffy reaches Level Six. He frees Jinbe and Crocodile and races back up through the prison. Bon Clay stays behind disguised as Magellan to open the Gates of Justice for the escapees.'
    ],
    sources:[location('impel-down'),arc('impel-down'),chapter(0)]
  },
  'Marineford': {
    title:'The last stand of Whitebeard', reading:'Ch. 550–580, 594',
    characters:[luffy,ace,whitebeard,'Marco','Jozu','Vista','Squard','Little Oars Jr.','Jinbe','Crocodile','Buggy','Mr. 3','Emporio Ivankov','Inazuma',garp,'Sengoku','Sakazuki','Kuzan','Borsalino','Koby','Helmeppo','Smoker','Tashigi','Dracule Mihawk','Boa Hancock','Gecko Moria',doffy,kuma,teach,'Shiryu','Shanks','Benn Beckman',law,'Bepo',rayleigh,'Shiki'],
    events:[
      'Sengoku reveals that Ace is Roger’s son. Whitebeard’s ships surface inside the bay, and Luffy drops into the battle with the escapees from Impel Down. A wax key from Mr. 3 finally frees Ace.',
      'Ace shields Luffy from Akainu and dies in his arms. Whitebeard stays behind to let his family escape. Blackbeard’s crew kill him and their captain takes his earthquake power. Koby pleads for the fighting to stop. Shanks arrives to end the war.',
      'Luffy returns with Jinbe and Rayleigh to ring the Ox Bell. A photograph of the crossed-out three days on his arm tells his friends to meet in two years.'
    ],
    sources:[location('marineford'),arc('marineford'),arc('post-war'),chapter(0)]
  },
  'Rusukaina': {
    title:'Two years without the hat', reading:'Ch. 597–598',
    characters:[luffy,rayleigh,'Boa Hancock','Jinbe'],
    events:[
      'Rayleigh chooses an island with forty-eight seasons and hundreds of beasts stronger than Luffy. He turns a charging elephant into a lesson in sensing attacks, defending with Haki and overwhelming an opponent’s will.',
      'Luffy leaves his hat on a rock while he trains. By the time Hancock comes to collect him, the beasts have become his friends. He puts the hat back on and heads for Sabaody.'
    ],
    sources:[location('rusukaina'),chapter(597),arc('return-to-sabaody')]
  },
  'Return to Sabaody': {
    title:'The real Straw Hats', reading:'Ch. 598–602',
    characters:[...sunny,rayleigh,'Shakuyaku','Duval','Camie','Pappag','Hatchan',kuma,'Demalo Black','Chocolat','Caribou','Coribou','Sentomaru','Perona','Heracles','Haredas','Boa Hancock'],
    events:[
      'A fake Luffy recruits pirates under the Straw Hat flag. The real one walks straight past him. Two years after a single Pacifista exhausted the entire crew, Luffy drops one with a punch and Zoro and Sanji dispatch another.',
      'The Sunny is still waiting, protected through the separation by friends and a final order programmed into Kuma. As their teachers hold off the Marines, all nine Straw Hats board the coated ship and dive.'
    ],
    sources:[location('sabaody-archipelago'),arc('return-to-sabaody')]
  },
  'Fish-Man Island': {
    title:'Blood across the divide', reading:'Ch. 603–653',
    characters:[...fullCrew,'Shirahoshi','Neptune','Otohime','Fukaboshi','Ryuboshi','Manboshi','Hody Jones','Vander Decken IX','Zeo','Daruma','Ikaros Much','Dosun','Hyouzou','Wadatsumi','Camie','Pappag','Hatchan','Shyarly','Caribou','Fisher Tiger','Arlong','Mjosgard','Pekoms','Tamago','Megalo',roger,'Kozuki Oden',whitebeard],
    events:[
      'Jinbe tells the crew how Fisher Tiger and Queen Otohime fought for a future with humans. Hody Jones, who murdered the queen and blamed a human, seizes the plaza and threatens to execute the royal family.',
      'Vander Decken sends the ark Noah hurtling toward Shirahoshi. The Sea Kings answer her call and catch it. After the battle Jinbe gives Luffy blood in public, breaking a law that kept their peoples apart. Robin learns that the princess is Poseidon.'
    ],
    sources:[location('fish-man-island'),arc('fish-man-island'),chapter(967)]
  },
  'Punk Hazard': {
    title:'Children in the laboratory', reading:'Ch. 654–699',
    characters:[...sunny,law,'Caesar Clown','Monet','Vergo','Smoker','Tashigi','Kin’emon','Kozuki Momonosuke','Brownbeard','Mocha','Sind','Smiley','Baby 5','Buffalo',doffy,'Kuzan','Sakazuki'],
    events:[
      'A duel between admirals left one coast burning and the other frozen. Inside a government lab, Nami and Chopper find children addicted to the candy Caesar uses in his experiments to create giants.',
      'Law proposes an alliance to bring down Kaido. As poison gas fills the facility, the crew rescue the children, reunite Kin’emon with Momonosuke and capture Caesar. Taking the scientist cuts off the supply of a key ingredient in artificial Devil Fruits.'
    ],
    sources:[location('punk-hazard'),arc('punk-hazard')]
  },
  'Dressrosa': {
    title:'The day the toys turned back', reading:'Ch. 700–801',
    characters:[...sunny,law,'Caesar Clown','Kin’emon','Kozuki Momonosuke','Kanjuro',doffy,'Sugar','Trebol','Diamante','Pica','Senor Pink','Gladius','Baby 5','Buffalo','Lao G','Dellinger','Machvise','Giolla','Kyros','Rebecca','Scarlett','Viola','Riku Doldo III','Leo','Mansherry','Sabo','Koala','Hack','Bartolomeo','Cavendish','Sai','Boo','Chinjao','Hajrudin','Ideo','Orlumbus','Bellamy','Jesus Burgess','Issho','Sengoku','Tsuru'],
    events:[
      'Luffy enters the colosseum for Ace’s fruit and finds Sabo alive. His brother takes his place in the ring and inherits Ace’s flames. Underground, Usopp scares Sugar unconscious. Thousands of toys become people again, and families suddenly remember who was taken.',
      'Doflamingo closes a cage of razor wire around the city. Citizens and pirates push back while Luffy recovers enough strength to land the final blow. Seven captains later pledge their crews to Luffy over his objections.'
    ],
    sources:[location('dressrosa'),arc('dressrosa')]
  },
  'Zou': {
    title:'The secret in the whale tree', reading:'Ch. 802–824',
    characters:[...sunny,law,'Bepo','Shachi','Penguin','Jean Bart','Kin’emon','Kozuki Momonosuke','Kanjuro','Raizo','Inuarashi','Nekomamushi','Wanda','Carrot','Pedro','Sicilian','Tristan','Miyagi','Bariete','Zunesha','Jack','Sheepshead','Caesar Clown','Pekoms','Capone Bege','Vito',roger,'Kozuki Oden'],
    events:[
      'Jack poisons the Mink Tribe when they refuse to surrender a ninja. Chopper and Caesar neutralize the gas, and Sanji helps nurse the survivors. By the time Luffy arrives, Bege has taken Sanji away to a wedding.',
      'The samurai bow to the wounded rulers and ask after Raizo. To the crew’s astonishment, the Minks have kept him safe all along. Inside the whale tree Robin finds a red stone marking one of four points needed to locate Laugh Tale.',
      'When Jack attacks again, Momonosuke hears Zunesha asking permission to fight. At his command the elephant sweeps away Jack’s fleet.'
    ],
    sources:[location('zou'),arc('zou'),chapter(967)]
  },
  'Whole Cake Island': {
    title:'A lunch box in the rain', reading:'Ch. 825–902',
    characters:[luffy,'Nami',chopper,'Sanji','Brook','Jinbe','Carrot','Pedro','Pekoms','Kingbaum','Pound',bigMom,'Charlotte Pudding','Charlotte Katakuri','Charlotte Brûlée','Charlotte Cracker','Charlotte Perospero','Charlotte Smoothie','Charlotte Chiffon','Charlotte Oven','Charlotte Daifuku','Charlotte Mont-d’Or','Zeus','Prometheus','Napoleon','Tamago','Capone Bege','Vito','Gotti','Capone Pez','Caesar Clown','Du Feld','Morgans','Stussy',...family],
    events:[
      'Threats against Zeff force Sanji to push Luffy away. Luffy refuses to eat until his cook returns. In the rain Sanji finally hands him a ruined lunch and admits he wants to go home, but can’t leave his family to be murdered at the wedding.',
      'Pudding falters when Sanji calls her third eye beautiful. The assassination plots unravel, and an exploding treasure box brings down the château. Brook escapes with copies of Big Mom’s Poneglyphs.',
      'Pedro sacrifices himself to free the Sunny. Luffy draws Katakuri into the mirror world, while Sanji, Pudding and Chiffon prepare a cake to stop Big Mom’s rampage across Totto Land.'
    ],
    sources:[location('whole-cake-island'),arc('whole-cake-island')]
  },
  'Wano Country': {
    title:'Dawn over the Flower Capital', reading:'Ch. 909–1057',
    characters:[...fullCrew,law,'Bepo','Shachi','Penguin','Eustass Kid','Killer','Kozuki Momonosuke','Kozuki Hiyori','Kozuki Oden','Kozuki Toki','Kozuki Sukiyaki','Kin’emon','Denjiro','Kiku','Raizo','Kanjuro','Ashura Doji','Kawamatsu','Inuarashi','Nekomamushi','Shinobu','Yamato','Tama','Toko','Shimotsuki Yasuie','Hyogoro','Carrot','Wanda','Sicilian','Marco','Izo',ace,roger,whitebeard,'Kaido','Kurozumi Orochi',bigMom,'Charlotte Perospero','King','Queen','Jack','Ulti','Page One','Black Maria','Sasaki','Who’s-Who','X Drake','Basil Hawkins','Scratchmen Apoo','Babanuki','Aramaki','Shanks','Benn Beckman'],
    events:[
      'Tama shares her precious birthday rice with Luffy in a country where weapons factories have poisoned the rivers. In the capital the people of Ebisu Town laugh through Yasuie’s execution. Failed SMILE fruits have taken away their ability to cry.',
      'Twenty years after Oden’s death, his retainers lead a raid on Onigashima during the Fire Festival. Jinbe returns as helmsman. Law and Kid bring down Big Mom while Momonosuke struggles to keep the floating island from crushing the capital.',
      'Luffy’s heartbeat changes rhythm as his fruit awakens. In Gear Five he drives Kaido into the earth. Momonosuke lands Onigashima safely and steps forward as shogun.'
    ],
    sources:[location('wano-country'),arc('wano-country'),chapter(1054),chapter(1055)]
  },
  'Egghead': {
    title:'A message to the world', reading:'Ch. 1058–1125',
    characters:[...fullCrew,bonney,kuma,'Dr. Vegapunk','Shaka','Lilith','Edison','Pythagoras','Atlas','York','Emet','Sentomaru','Rob Lucci','Kaku','Stussy','S-Hawk','S-Snake','S-Bear','S-Shark','Borsalino','Jaygarcia Saturn','Marcus Mars','Topman Warcury','Ethanbaron V. Nusjuro','Shepherd Ju Peter','Dorry','Brogy','Doll','Bluegrass','Vice Admiral Tosa','Catarina Devon','Van Augur','Caribou'],
    events:[
      'Vegapunk asks the crew to help him escape the island he built. One of his six satellites, York, has betrayed the others for a chance to become a Celestial Dragon. Bonney finds a bubble containing her father’s memories and learns what Kuma gave up to cure her.',
      'Kuma reaches the island in time to shield Bonney from Saturn. Vegapunk’s death starts a broadcast warning that the world is sinking. As the Five Elders hunt for the transmitter, the ancient robot Emet releases Haki stored by Joy Boy, giving the survivors a way out with the giants.'
    ],
    sources:[location('egghead'),arc('egghead')]
  },
  'Elbaf': {
    title:'The books that survived Ohara', reading:'Ch. 1079 · From ch. 1126',
    characters:[...fullCrew,'Dorry','Brogy','Hajrudin','Gerd','Goldberg','Road','Stansen','Oimo','Kashii','Jaguar D. Saul','Biblo','Lilith',bonney,kuma,'Loki','Harald','Ida','Estrid','Scopper Gaban','Ripley','Colon','Shanks','Yasopp','Eustass Kid','Killer','Figarland Shamrock','Gunko','Sommers','Killingham','Imu','Rocks D. Xebec',bigMom,'Mother Carmel'],
    events:[
      'Before the Sunny arrives, Kid turns his railgun on Shanks’s fleet. Shanks sees the destruction a moment before it happens and cuts down Kid and Killer. Dorry and Brogy sink the Victoria Punk.',
      'Part of the crew wakes in a castle made of blocks. Their entire kingdom fits inside the giant Road’s room. Beyond its walls Luffy finds Prince Loki chained beneath the branches of Treasure Tree Adam, accused of killing his father.',
      'Robin heads to the shore before the welcome feast. Saul lies there pretending to be washed up, just as he was when they first met. Twenty-two years after Ohara burned, she can finally tell him she found friends. The books the scholars saved fill the Owl Library.',
      'The Knights of God target the giants’ children. Their demands put the school and library in danger, and Loki’s account of King Harald’s death calls the kingdom’s version of his crime into question.'
    ],
    sources:[location('elbaph'),arc('elbaph'),chapter(1079)]
  },
  'Ohara': {
    title:'A library in the lake', reading:'Ch. 391–398, 1066',
    characters:[robin,'Nico Olvia','Clover','Jaguar D. Saul','Spandine','Kuzan','Sakazuki','Roji','Oran',dragon,'Dr. Vegapunk','Hajrudin','Gerd','Goldberg'],
    events:[
      'Eight-year-old Robin passes the archaeologists’ exam just as the government closes in on their investigation of the Void Century. Her mother Olvia returns in time for one embrace. During the Buster Call, the scholars throw their books into the lake to save them from the fire.',
      'Saul fights the bombardment and Kuzan leaves Robin a path across the sea. Months later Dragon and Vegapunk meet among the ruins. Giants are already hauling the soaked books to safety on Elbaf.'
    ],
    sources:[location('ohara'),arc('enies-lobby'),arc('egghead')]
  },
  'Germa Kingdom': {
    title:'The son Judge erased', reading:'Ch. 832–841',
    characters:['Sanji',...family,'Vinsmoke Sora','Cosette'],
    events:[
      'Judge’s experiments give his sons extraordinary bodies. Sanji still feels pain and cooks for his sick mother. Ashamed of him, Judge declares him dead and locks him below the castle. Reiju breaks him out when the moving kingdom crosses into the East Blue.',
      'Years later the snail ships dock together in Big Mom’s territory. Judge needs the son he disowned for a political marriage. During their duel, he puts a soldier between himself and Sanji’s kick.'
    ],
    sources:[location('germa-kingdom'),arc('whole-cake-island')]
  },
  'Flevance': {
    title:'The cost of the White City', reading:'Ch. 762',
    characters:[law,'Lami'],
    events:[
      'Amber Lead makes Flevance rich while slowly poisoning the families who mine it. Neighboring countries mistake the illness for an infection and seal the borders. Law stays behind with his sick sister Lami when the other children try to leave.',
      'Soldiers shoot his parents and the hospital burns with Lami inside. Law escapes by hiding among the dead. Outside Flevance, even doctors recoil at the white patches on his skin.'
    ],
    sources:[location('flevance')]
  },
  'Lvneel': {
    title:'The execution of a truth teller', reading:'Ch. 292–293',
    characters:['Mont Blanc Noland','Aruyutayan V'],
    events:[
      'Noland returns from Jaya with news of a golden city. When the king finally sails with him, part of the island is gone. The expedition comes home empty-handed and Noland is executed as a liar.',
      'His last guess is that Shandora sank beneath the waves. Generations later his descendant Cricket searches the seabed, unaware that the city went in the opposite direction.'
    ],
    sources:[wiki('lvneel-kingdom'),location('shandora')]
  },
  'Spider Miles': {
    title:'A boy with three years left', reading:'Ch. 761–763',
    characters:[law,corazon,doffy,'Trebol','Diamante','Pica','Baby 5','Buffalo','Giolla'],
    events:[
      'Wearing a belt of explosives, ten-year-old Law walks into the Donquixote Pirates’ scrap-yard base and asks to join. He expects to die within three years and wants to destroy as much as he can first.',
      'Corazon throws him through a window into the scrap below. Law strikes back with a blade. When Corazon keeps the wound a secret, Law gets his first reason to doubt the man’s cruelty.'
    ],
    sources:[location('spider-miles'),chapter(762),chapter(763)]
  },
  'Minion Island': {
    title:'The silence around a chest', reading:'Ch. 765–767',
    characters:[law,corazon,doffy,'Diez Barrels','X Drake','Vergo','Trebol','Diamante','Pica','Baby 5','Buffalo','Tsuru'],
    events:[
      'Corazon steals the Op-Op Fruit from Diez Barrels and makes Law swallow it. Looking for a Marine to help the wounded Corazon, Law accidentally hands a secret report to Vergo, Doflamingo’s man inside the Navy.',
      'Corazon hides Law in a treasure chest and uses his power to silence the boy’s cries. Doflamingo shoots his brother. By the time sound returns, Law has made it far enough away to weep without being heard.'
    ],
    sources:[location('minion-island'),arc('dressrosa')]
  },
  'Swallow Island': {
    title:'The first Heart Pirates', reading:'Ch. 765 · SBS vol. 84',
    characters:[law,'Bepo','Shachi','Penguin','Tsuru','Hototogisu'],
    events:[
      'Marine ships spoil Doflamingo’s plan to gather here before the fruit exchange. Law reaches the island after escaping Minion.',
      'In the reader questions for volume 84, Oda tells what happened next. Shachi and Penguin are picking on a young polar bear named Bepo. Law beats them both. All three follow him, forming the beginnings of the Heart Pirates.'
    ],
    sources:[location('swallow-island'),wiki('sbs-volume-84')]
  },
  'Rubeck Island': {
    title:'The exchange that never happened', reading:'Ch. 765',
    connections:['Diez Barrels','Sengoku',corazon,doffy,law],
    events:[
      'The Marines agree to buy the Op-Op Fruit from Diez Barrels for five billion berries. Rubeck is the rendezvous point. Sengoku shares the details with his undercover officer Corazon.',
      'The fruit never reaches the meeting. Corazon raids the pirates’ base on Minion Island first, gambling that Law can use its power to cure himself.'
    ],
    sources:[location('rubeck-island'),location('minion-island')]
  },
  'Ilusia Kingdom': {
    title:'Two kings at the Levely', reading:'Ch. 142, 823',
    connections:['Thalassa Lucas','Cezar',dragon],
    events:[
      'King Thalassa Lucas warns the assembled rulers at Mary Geoise to pay closer attention to Dragon’s growing movement. Eight years later, the name Ilisia appears on a royal ship bound for the council. A new king, Cezar, represents the country.'
    ],
    sources:[location('ilisia-kingdom')]
  },
  'Kano Country': {
    title:'An engagement broken', reading:'Ch. 823 · Grand Fleet cover story',
    characters:['Ramen','Sai','Baby 5','Uholisia','Chinjao','Boo'],
    events:[
      'Kano sends the Happo Navy to trace the weapons reaching its enemy. The search leads Chinjao and his grandsons to Dressrosa, where Sai takes over the family’s fighting tradition and meets Baby 5.',
      'Back in Kano, Sai faces the consequences of promising to marry her. He breaks his arranged engagement to Uholisia and marries Baby 5.'
    ],
    sources:[location('kano-country'),wiki('kano-country')]
  },
  'Toroa': {
    title:'A musician on the auction block', reading:'Ch. 501',
    connections:['Byron'],
    events:[
      'The auctioneer at Sabaody introduces the captive pirate Byron by naming his West Blue home and the generations of musicians in his family. That sales pitch gives us a glimpse of Toroa through the life of someone who left it.'
    ],
    sources:[location('toroa')]
  },
  'God Valley': {
    title:'The island erased from the charts', reading:'Ch. 957, 1095–1096 · Elbaf flashback',
    characters:[kuma,'Ginny','Emporio Ivankov','Figarland Garling','Jaygarcia Saturn','Rocks D. Xebec','Eris',teach,whitebeard,bigMom,'Kaido','Shiki','Gloriosa','Shakuyaku',roger,rayleigh,'Scopper Gaban',garp,'Shanks'],
    events:[
      'The Celestial Dragons turn the island into a hunting ground and offer Devil Fruits as prizes. Ginny leaks word of the contest. In the chaos Kuma eats the Paw-Paw Fruit and starts sending people to safety.',
      'Roger and Garp fight against Rocks, the Rocks Pirates break apart and the island disappears from the charts. For the children who escape together, the next refuge is a little church in the Sorbet Kingdom.'
    ],
    sources:[location('god-valley'),wiki('god-valley'),arc('elbaph')]
  },
  'Baterilla': {
    title:'Twenty months', reading:'Ch. 550–551',
    characters:['Portgas D. Rouge',roger,ace,garp],
    events:[
      'After Roger’s execution the government searches Baterilla for a child who might carry his blood. Portgas D. Rouge holds her pregnancy for twenty months, outlasting the search.',
      'With Garp nearby, Rouge names her son Ace and dies after the birth. Garp takes responsibility for the child, honoring a promise he made to Roger in prison.'
    ],
    sources:[location('baterilla'),arc('marineford')]
  },
  'Torino Kingdom': {
    title:'What the birds were guarding', reading:'Ch. 524, 591–597',
    characters:[chopper,'Shanba',kuma],
    events:[
      'Chopper tumbles from a nest into a village whose people want to cook him. Once he can speak to both sides, he realizes the birds think the plant collectors climbing their tree are coming for their eggs.',
      'With the misunderstanding settled, Chopper gets a ride out. Luffy’s message sends him straight back to study the islanders’ medical library and the plants growing above it.'
    ],
    sources:[location('torino-kingdom'),arc('post-war'),chapter(1099)]
  },
  'Sorbet Kingdom': {
    title:'Sundays at Kuma’s church', reading:'Ch. 1095–1101',
    characters:[kuma,'Clapp','Ginny','Emporio Ivankov',dragon,bonney,'Bekori','Bulldog','Conney','Alpha','Gyogyo'],
    events:[
      'After escaping God Valley, Kuma and Ginny grow up beside a church. On Sundays Kuma draws the pain out of elderly neighbors. Once everyone leaves, he takes the pain into his own body.',
      'Ginny dies leaving an infant, Bonney, whom Kuma raises as his daughter. He overthrows King Bekori, then gives up his crown in search of a cure for her Sapphire Scales. After treatment, Bonney escapes government surveillance at the church and sets out to find him.'
    ],
    sources:[location('sorbet-kingdom'),chapter(1101)]
  },
  'Centaurea': {
    title:'News from the South Blue', reading:'Ch. 440',
    connections:[dragon,'Terry Gilteo'],
    events:[
      'After Enies Lobby, word reaches Revolutionary Army headquarters on Baltigo that Centaurea has fallen to the revolutionaries. Some officers are ready to move on to another sea. Dragon reminds them the war is still underway. The report leaves the fighters on the ground unnamed.'
    ],
    sources:[location('centaurea'),arc('post-enies-lobby')]
  },
  'Karate Island': {
    title:'A boxer’s credentials', reading:'Ch. 362',
    connections:['Jerry','Sanji'],
    events:[
      'CP6 agent Jerry names Karate Island as the place he mastered boxing. We hear his boast aboard the Puffing Tom, where the low ceiling forces him to fold himself up to fight. Sanji gets past him on the way to Robin.'
    ],
    sources:[location('karate-island'),arc('water-7')]
  },
  'Briss Kingdom': {
    title:'The ship that fell from the sky', reading:'Ch. 219',
    connections:[robin,luffy,'Sanji',chopper,'Usopp','Nami'],
    events:[
      'The kingdom sent the St. Briss exploring 208 years before its wreck fell beside the Merry near Jaya. Robin examines a sailor’s remains and recognizes a South Blue custom of coating teeth. A history book gives her the ship’s identity.',
      'Luffy brings back a map of Skypiea. Suddenly the needle on Nami’s Log Pose, pointing straight up, seems worth trusting.'
    ],
    sources:[location('briss-kingdom'),arc('jaya')]
  },
  'Shimotsuki Village': {
    title:'The 2,001st duel', reading:'Ch. 5, 589, 1033',
    characters:[zoro,'Kuina','Koushirou','Shimotsuki Kozaburo',dragon,'Sabo','Emporio Ivankov'],
    events:[
      'After two thousand losses at the dojo, Zoro challenges Kuina with real swords. She wins again, then confides her fear that growing up will end her chances of becoming the greatest swordsman. They promise each other that one of them will do it.',
      'Kuina dies the next day. Zoro asks her father for her sword, Wado Ichimonji. Years later in Wano, he realizes the old man he used to talk to in the village forged it.'
    ],
    sources:[location('shimotsuki-village'),chapter(1033)]
  },
  'Tequila Wolf': {
    title:'Seven centuries of forced labor', reading:'Ch. 524 · Separation cover story',
    characters:[robin,'Bunny Joe',kuma],
    events:[
      'The bridge keeps growing while abandoned camps crumble behind it. Sent here by Kuma, Robin finds prisoners and people from unaffiliated nations forced to continue a project the World Nobles ordered seven centuries ago.',
      'The Revolutionary Army frees the workers. Bunny Joe tells Robin that Dragon has been looking for her. When Luffy delays the reunion, she accepts the revolutionaries’ invitation.'
    ],
    sources:[location('tequila-wolf'),arc('post-war')]
  },
  'Dawn Island': {
    title:'Brothers of the Gray Terminal', reading:'Ch. 582–589',
    characters:[luffy,ace,'Sabo',garp,'Curly Dadan','Dogra','Magura','Bluejam','Porchemy','Stelly','Outlook III','Saint Jalmack',dragon,'Emporio Ivankov',kuma,'Makino','Woop Slap','Shanks'],
    events:[
      'Garp leaves Luffy with Dadan’s mountain bandits. Luffy earns Ace and Sabo’s trust by refusing to give up their hidden savings under torture. Over three cups of sake, the boys become brothers.',
      'Goa’s nobles arrange to burn Gray Terminal before a royal visit. Dragon opens an escape route through the flames. When Sabo tries to leave on his own boat, a Celestial Dragon fires on him. His brothers spend years believing he died.'
    ],
    sources:[location('dawn-island'),location('goa-kingdom'),arc('post-war'),chapter(1101)]
  },
  'Kuraigana Island': {
    title:'A bow to his rival', reading:'Ch. 524, 592–597',
    characters:[zoro,'Perona','Dracule Mihawk',kuma,'Abdullah','Jeet'],
    events:[
      'Perona tends to a wounded Zoro among the ruins of the Shikkearu Kingdom. The Humandrills outside Mihawk’s castle learned swordsmanship by watching humans wage war.',
      'After cutting through the Humandrills, Zoro bows to the very man he swore to defeat. Mihawk realizes why his rival would swallow his pride and agrees to train him for Luffy’s sake.'
    ],
    sources:[location('kuraigana-island'),arc('post-war'),chapter(1099)]
  },
  'Boin Archipelago': {
    title:'The forest eats last', reading:'Ch. 524, 591–597',
    characters:['Usopp','Heracles',kuma],
    events:[
      'Usopp finds a forest with food everywhere, right down to a river of ramen. Heracles saves him from giant insects, but the biggest predator is the island itself. Its petals fold up to swallow the animals fattened by the feast.',
      'Determined to become stronger for Luffy, Usopp asks Heracles to train him. He learns to turn seeds called Pop Greens into instant traps and weapons for his slingshot.'
    ],
    sources:[location('boin-archipelago'),arc('post-war'),chapter(1099)]
  },
  'Karakuri Island': {
    title:'The nightmare of Baldimore', reading:'Ch. 523, 592–596',
    characters:['Franky','Kitton','Taroimo','Dr. Tsukimi','Spacey','Cosmo','Galaxy','Macro',kuma],
    connections:['Dr. Vegapunk'],
    events:[
      'Franky searches Vegapunk’s childhood laboratory for an icebreaker. Delighted by a button with a pirate skull, he presses it and blows up the lab. His attempt to hide his burns under a tiger rug ends with a flaming beast terrifying the Marines.',
      'The blast exposes another laboratory full of designs. Over the next two years Franky studies the blueprints and rebuilds his body.'
    ],
    sources:[location('karakuri-island'),arc('post-war'),chapter(1099)]
  },
  'Momoiro Island': {
    title:'Ninety-nine recipes', reading:'Ch. 523, 595, 904, 1082–1086',
    characters:['Sanji','Emporio Ivankov',dragon,'Sabo','Koala','Belo Betty','Karasu','Morley','Lindbergh',kuma,'Inazuma','Hack'],
    events:[
      'Sanji wants to learn the Kamabakka Kingdom’s cooking techniques to strengthen his crew. Ivankov offers him a challenge. He must wrest ninety-nine recipes from the masters of Newkama Kenpo. Constant pursuit helps him learn to run on air.',
      'After Baltigo falls, the Revolutionary Army makes the island its headquarters. Here Sabo returns with refugees and tells Dragon and Ivankov what he saw in the throne room at Mary Geoise.'
    ],
    sources:[location('momoiro-island'),arc('post-war'),arc('egghead')]
  },
  'Namakura Island': {
    title:'The skeleton at the séance', reading:'Ch. 524, 592 · Covers 557–558',
    characters:['Brook','Pekkori','Sancrin'],
    events:[
      'The people of Harahettania are summoning a devil to punish the Longarm raiders when a living skeleton drops into their circle. Brook’s music gives the villagers the courage to capture the raiders themselves.',
      'Brook persuades the villagers to release their prisoners. The Longarms repay his kindness by carrying him off to exhibit as a curiosity, the unlikely start of his career as Soul King.'
    ],
    sources:[location('namakura-island'),wiki('namakura-island')]
  },
  'Weatheria': {
    title:'Lessons in bottled weather', reading:'Ch. 523, 592–596',
    characters:['Nami','Haredas',kuma],
    events:[
      'Haredas tries to cheer Nami up by untying a Wind Knot and promptly blows her over. The scientists on this wandering island can carry weather with them and sell rainfall to drought-stricken towns.',
      'Nami tries to steal their equipment to reach Luffy. His message changes her plans. She stays to study the New World’s weather and work the island’s inventions into her Clima-Tact.'
    ],
    sources:[location('weatheria'),arc('post-war'),chapter(1099)]
  },
  'Mary Geoise': {
    title:'The occupied throne', reading:'Ch. 903–908, 1083–1086',
    characters:[vivi,'Nefertari Cobra','Pell','Chaka','Shirahoshi','Neptune','Rebecca','Viola','Riku Doldo III','Sai','Leo','Dalton','Kureha','Wapol','Charlos','Mjosgard','Rosward','Rob Lucci','Kaku','Stussy',bonney,kuma,'Sabo','Karasu','Morley','Lindbergh','Issho','Aramaki','Imu','Jaygarcia Saturn','Marcus Mars','Topman Warcury','Ethanbaron V. Nusjuro','Shepherd Ju Peter','Figarland Garling','Thalassa Lucas','Cezar','Ramen'],
    events:[
      'At the Levely, Mjosgard stops Charlos from taking Shirahoshi as a slave. While the kings debate the Warlord system, Sabo and the revolutionary commanders infiltrate the Holy Land to free Kuma and declare war on the Celestial Dragons.',
      'Cobra asks the Five Elders about Queen Lili. Imu sits on the supposedly empty throne in front of him. Cobra dies helping Sabo escape with a message for Luffy and Vivi. Another witness, Wapol, flees with Vivi in tow.'
    ],
    sources:[location('mary-geoise'),arc('levely'),arc('egghead')]
  },
  'Hachinosu': {
    title:'The trainees take the ship home', reading:'Ch. 1080–1088',
    characters:['Koby',garp,'Helmeppo','Hibari','Kujaku','Prince Grus','Tashigi','Perona','Gecko Moria',teach,'Kuzan','Shiryu','Avalo Pizarro','Vasco Shot','Sanjuan Wolf','Charlotte Pudding','Rocks D. Xebec','Ochoku'],
    connections:[law],
    events:[
      'Perona helps Koby out of his cell on Pirate Island in return for freeing Moria. Koby draws bounty hunters away from escaping prisoners until Garp’s ship comes crashing into town.',
      'Kuzan faces his former teacher. Wounded protecting Koby, Garp leaves the evacuation to his students. Koby shatters the giant stone hand Pizarro extends over the ship, and the survivors sail away with Garp still on the island.'
    ],
    sources:[location('hachinosu'),arc('egghead'),chapter(1080)]
  },
  'Lodestar Island': {
    title:'Where the needles stop', reading:'Ch. 820, 966',
    connections:[roger,'Inuarashi','Kozuki Oden','Nami'],
    events:[
      'Roger tells Oden that his crew reached the end of the Log Pose routes thirteen years earlier. On Lodestar they realized there was one more island. No compass would take them there.',
      'On Zou, Inuarashi explains to Nami that most crews would only discover the importance of the Poneglyphs at this point. The Straw Hats have a head start on the search for Laugh Tale.'
    ],
    sources:[location('lodestar-island'),wiki('lodestar-island')]
  },
  'Winner Island': {
    title:'The last dive of the Polar Tang', reading:'Ch. 1063–1064, 1081',
    characters:[law,'Bepo','Shachi','Penguin','Hakugan','Jean Bart',teach,'Doc Q','Stronger','Jesus Burgess','Van Augur','Charlotte Pudding'],
    events:[
      'Blackbeard waits on one of the routes out of Wano to seize a rival’s Road Poneglyph copies. Law draws that course. His crew fight from the water, intercepting explosives and trying to sink Blackbeard’s ship.',
      'The Polar Tang goes down and Law lies defeated. Bepo takes medicine from Chopper that lets him transform into Sulong without a full moon. He knocks Blackbeard back and swims away carrying his captain.'
    ],
    sources:[location('winner-island'),arc('egghead'),chapter(1064)]
  }
}
