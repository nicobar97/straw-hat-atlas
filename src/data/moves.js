// Selectable stills from the move audit. Keys are scoped to a character.
// Parent, stable slug, picker label, sculpture, first compatible crew outfit.
const rows={
  'Monkey D. Luffy':[
    ['base','gum-gum-pistol','Gum-Gum Pistol','pistol',0],
    ['base','gum-gum-gatling','Gum-Gum Gatling','gatling',3],
    ['base','gum-gum-balloon','Gum-Gum Balloon','balloon',4],
    ['base','gum-gum-axe','Gum-Gum Axe','axe',6],
    ['g4','kong-gun','Kong Gun','kong',29],
  ],
  'Shanks':[
    ['base','divine-departure','Divine Departure','slash ink',33],
  ],
  'Higuma':[
    ['base','smoke-bomb-escape','Smoke bomb escape','smoke gray',1],
  ],
  'Roronoa Zoro':[
    ['base','oni-giri','Oni Giri','oni',2],
    ['base','three-thousand-worlds','Three Thousand Worlds','worlds',6],
    ['base','dragon-twister','Dragon Twister','twister',13],
    ['asura','dead-mans-game','Dead Man’s Game','asura',32],
    ['base','king-of-hell-dragon-damnation','King of Hell • Dragon Damnation','hell',32],
    ['base','enma-test-cut','Enma test cut','enma',32],
    ['base','enma-drain','Enma • Withered arm','wither',32],
  ],
  'Koby':[
    ['base','honesty-impact','Honesty Impact','impact sky',33],
  ],
  'Nami':[
    ['base','thunderbolt-tempo','Thunderbolt Tempo','storm',13],
    ['base','mirage-tempo','Mirage Tempo','mirage',13],
    ['base','zeus-breeze-tempo','Zeus Breeze Tempo','zeus-cloud',31],
    ['base','zeus-mace','Zeus mace','mace',32],
  ],
  'Buggy':[
    ['chop','detached-knife-volley','Detached knife volley','knives',2],
    ['base','mini-buggy','Mini Buggy','mini',2],
  ],
  'Usopp':[
    ['base','firebird-star','Firebird Star','firebird',18],
    ['base','green-star-devil','Green Star • Devil','plant',27],
    ['base','dressrosa-sniper-shot','Dressrosa sniper shot','sniper',29],
    ['base','usopp-pound','Usopp Pound','hammer',13],
  ],
  'Kuro':[
    ['base','shakushi','Shakushi','claws',4],
  ],
  'Jango':[
    ['base','hypnosis','Hypnosis','hypnosis',4],
  ],
  'Sanji':[
    ['diable','diable-jambe-flambage-shot','Diable Jambe • Flambage Shot','kick orange',18],
    ['ifrit','ifrit-jambe-boeuf-burst','Ifrit Jambe • Bœuf Burst','kick sky',32],
    ['base','concasse','Concassé','heel',6],
    ['base','hell-memories','Hell Memories','inferno',27],
  ],
  'Gin':[
    ['base','tonfa-swing','Tonfa swing','tonfa',5],
  ],
  'Don Krieg':[
    ['base','battle-spear','Battle spear','spear',5],
    ['base','mh5','MH5','gas green',5],
  ],
  'Pearl':[
    ['base','burning-shields','Burning shields','shield orange',5],
  ],
  'Dracule Mihawk':[
    ['base','yoru-slash','Yoru slash','slash green',5],
    ['base','pocket-knife-duel','Pocket knife duel','knife gold',5],
  ],
  'Arlong':[
    ['base','shark-on-darts','Shark on Darts','dart',6],
    ['base','kiribachi','Kiribachi','saw',6],
  ],
  'Hatchan':[
    ['base','six-sword-style','Six Sword Style','six',6],
  ],
  'Chew':[
    ['base','water-shot','Water shot','spray',6],
  ],
  'Gol D. Roger':[
    ['base','divine-departure','Divine Departure','slash red',32],
  ],
  'Smoker':[
    ['smoke','white-blow','White Blow','punch white',7],
  ],
  'Nefertari Vivi':[
    ['base','peacock-slashers','Peacock Slashers','peacock',9],
  ],
  'Brook':[
    ['base','hanauta-sancho-yahazu-giri','Hanauta Sancho • Yahazu Giri','draw',20],
    ['base','soul-solid','Soul Solid','frost',27],
  ],
  'Igaram':[
    ['base','hair-guns','Hair guns','guns',9],
  ],
  'Mr. 5':[
    ['base','nose-fancy-cannon','Nose Fancy Cannon','pellet',9],
  ],
  'Miss Valentine':[
    ['base','ten-thousand-kilo-press','Ten thousand kilo press','parasol',9],
  ],
  'Nico Robin':[
    ['base','clutch','Clutch','clutch',13],
    ['base','mil-fleur-gigantesco-mano-stomp','Mil Fleur • Gigantesco Mano • Stomp','stomp',27],
    ['base','cien-fleur-wing','Cien Fleur • Wing','wings skin',20],
    ['demonio','grand-jacuzzi-clutch','Grand Jacuzzi Clutch','clutch purple',32],
  ],
  'Dorry':[
    ['base','hakoku-sovereignty','Hakoku Sovereignty','blast sky',11],
  ],
  'Brogy':[
    ['base','hakoku-sovereignty','Hakoku Sovereignty','blast gold',11],
  ],
  'Mr. 3':[
    ['base','candle-service','Candle Service','wax',11],
  ],
  'Miss Goldenweek':[
    ['base','colors-trap','Colors Trap','paint',11],
  ],
  'Tony Tony Chopper':[
    ['arm','cloven-hoof-roseo','Cloven Hoof • Roseo','roseo',12],
    ['monster','baby-geezer','Baby Geezer','baby',32],
    ['monster','monster-point-palm-strike','Monster Point palm strike','palm brown',27],
  ],
  'Wapol':[
    ['base','munch-munch-factory','Munch-Munch Factory','factory',0],
  ],
  'Kuromarimo':[
    ['base','static-hair','Static hair','tufts',0],
  ],
  'Chessmarimo':[
    ['base','combined-attack','Combined attack','arrows orange',0],
  ],
  'Pell':[
    ['beast','bomb-evacuation','Bomb evacuation','bomb',0],
  ],
  'Portgas D. Ace':[
    ['fire','fire-fist','Fire Fist','punch orange',0],
    ['fire','great-flame-commandment-flame-emperor','Great Flame Commandment • Flame Emperor','sun',0],
    ['base','fire-gun','Fire Gun','bullets orange',0],
  ],
  'Crocodile':[
    ['sand','sables','Sables','tornado sand',0],
    ['sand','desert-spada','Desert Spada','blade sand',0],
    ['base','ground-secco','Ground Secco','crack sand',0],
  ],
  'Mr. 1':[
    ['blade','spiral-blades','Spiral blades','drill silver',0],
  ],
  'Miss Doublefinger':[
    ['spike','spike-fingers','Spike fingers','spikes',0],
  ],
  'Bon Clay':[
    ['base','swan-arabesque','Swan Arabesque','swan',0],
  ],
  'Mr. 4':[
    ['base','explosive-baseball','Explosive baseball','baseball',0],
  ],
  'Miss Merry Christmas':[
    ['hybrid','mole-tunnels','Mole tunnels','tunnel',0],
  ],
  'Lassoo':[
    ['base','ball-launch','Ball launch','shell',0],
  ],
  'Hina':[
    ['base','black-cage','Black Cage','cage ink',0],
  ],
  'Shoujou':[
    ['base','sonar','Sonar','rings white',0],
  ],
  'Bellamy':[
    ['spring','spring-hopper','Spring Hopper','spring',0],
  ],
  'Marshall D. Teach':[
    ['base','black-hole','Black Hole','pool',0],
    ['base','black-vortex','Black Vortex','vortex',0],
    ['base','dual-powers','Dual powers','dual',0],
  ],
  'Jesus Burgess':[
    ['base','mountain-throw','Mountain throw','mountain',0],
  ],
  'Van Augur':[
    ['base','warp','Warp','warp',0],
  ],
  'Doc Q':[
    ['base','feminization-disease','Feminization Disease','disease',0],
  ],
  'Wyper':[
    ['base','reject-dial','Reject Dial','dial',0],
  ],
  'Enel':[
    ['base','el-thor','El Thor','bolt',0],
    ['base','raigo','Raigo','thunderball',0],
  ],
  'Satori':[
    ['base','ball-cloud-trap','Ball cloud trap','bubbles',0],
  ],
  'Shura':[
    ['base','heat-lance','Heat lance','lance',0],
  ],
  'Gedatsu':[
    ['base','jet-punch','Jet Punch','jet',0],
  ],
  'Ohm':[
    ['base','iron-cloud','Iron Cloud','whip white',0],
  ],
  'Foxy':[
    ['base','slow-slow-beam','Slow-Slow Beam','rings pink',0],
  ],
  'Porche':[
    ['base','flower-baton','Flower baton','flowers',0],
  ],
  'Kuzan':[
    ['ice','ice-age','Ice Age','glacier',0],
    ['base','ice-saber','Ice Saber','saber ice',0],
  ],
  'Franky':[
    ['base','radical-beam','Radical Beam','laser yellow',27],
    ['base','strong-right','Strong Right','chain',17],
    ['base','coup-de-vent','Coup de Vent','air',17],
    ['general','general-cannon','General Cannon','laser sky',27],
    ['base','cola-depletion','Cola depletion','depleted',17],
  ],
  'Paulie':[
    ['base','rope-action','Rope Action','rope',0],
  ],
  'Rob Lucci':[
    ['hybrid','rokuogan','Rokuogan','shock',0],
    ['awakened','finger-pistol','Finger Pistol','finger',0],
  ],
  'Kaku':[
    ['hybrid','pasta-machine','Pasta Machine','pasta',0],
    ['hybrid','rankyaku-amane-dachi','Rankyaku • Amane Dachi','disc',0],
  ],
  'Kalifa':[
    ['base','golden-hour','Golden Hour','foam',0],
  ],
  'Blueno':[
    ['base','air-door','Air Door','door',0],
  ],
  'Jabra':[
    ['hybrid','ten-finger-pistol','Ten Finger Pistol','fingers',0],
  ],
  'Kumadori':[
    ['base','life-return','Life Return','hair',0],
  ],
  'Funkfreed':[
    ['base','elephant-sword-thrust','Elephant sword thrust','trunk',0],
  ],
  'Shu':[
    ['base','rust-touch','Rust touch','rust',0],
  ],
  'Monkey D. Garp':[
    ['base','galaxy-impact','Galaxy Impact','galaxy',0],
    ['base','cannonball-throw','Cannonball throw','cannonball',0],
  ],
  'Gecko Moria':[
    ['base','doppelman','Doppelman','shadow',0],
    ['base','brick-bat','Brick Bat','bats',0],
  ],
  'Perona':[
    ['base','negative-hollow','Negative Hollow','ghost',0],
    ['base','ghost-rap','Ghost Rap','ghosts',0],
  ],
  'Absalom':[
    ['invisible','invisible-cannons','Invisible cannons','cannons',0],
  ],
  'Cindry':[
    ['base','plate-barrage','Plate barrage','plates',0],
  ],
  'Ryuma':[
    ['base','flying-slash','Flying slash','slash ice',0],
  ],
  'Oars':[
    ['base','shadow-driven-punch','Shadow-driven punch','pistol',0],
  ],
  'Tararan':[
    ['base','spider-net','Spider net','web',0],
  ],
  'Bartholomew Kuma':[
    ['base','ursus-shock','Ursus Shock','ursus',0],
    ['base','pain-extraction','Pain extraction','pain',0],
    ['base','pad-cannon','Pad cannon','pads',0],
  ],
  'Trafalgar Law':[
    ['base','room-shambles','ROOM • Shambles','room',0],
    ['base','gamma-knife','Gamma Knife','gamma',0],
    ['base','k-room-puncture-wille','K-ROOM • Puncture Wille','puncture',0],
    ['base','counter-shock','Counter Shock','shockbolt',0],
  ],
  'Bepo':[
    ['sulong','sulong-rescue','Sulong rescue','rescue',0],
  ],
  'Eustass Kid':[
    ['base','damned-punk','Damned Punk','railgun',0],
    ['base','punk-gibson','Punk Gibson','scrap',0],
    ['base','assign','Assign','magnet',0],
  ],
  'Killer':[
    ['base','sonic-scyther','Sonic Scyther','scythes',0],
  ],
  'Jewelry Bonney':[
    ['distorted','distorted-future-nika-like-punch','Distorted Future • Nika-like punch','punch skin',0],
    ['nika','liberation-nika-punch','Liberation Nika Punch','punch ink',0],
    ['base','age-manipulation','Age manipulation','jewels',0],
  ],
  'Capone Bege':[
    ['base','castle-firing-line','Castle firing line','ports',0],
  ],
  'Basil Hawkins':[
    ['base','straw-doll-substitution','Straw doll substitution','straw',0],
  ],
  'Scratchmen Apoo':[
    ['music','sound-explosion','Sound explosion','sound',0],
  ],
  'Borsalino':[
    ['light','yasakani-no-magatama','Yasakani no Magatama','bullets yellow',0],
    ['base','light-kick','Light kick','lightkick',0],
    ['base','ama-no-murakumo','Ama no Murakumo','saber yellow',0],
  ],
  'Boa Hancock':[
    ['base','love-love-beam','Love-Love Beam','hearts',0],
    ['base','slave-arrow','Slave Arrow','arrows pink',0],
    ['base','perfume-femur','Perfume Femur','stonekick',0],
  ],
  'Boa Sandersonia':[
    ['anaconda','snake-hair','Snake hair','snakes green',0],
  ],
  'Boa Marigold':[
    ['cobra','burning-snake-hair','Burning snake hair','snakes orange',0],
  ],
  'Marguerite':[
    ['base','snake-bow','Snake bow','bow',0],
  ],
  'Jinbe':[
    ['base','fish-man-karate-vagabond-drill','Fish-Man Karate • Vagabond Drill','waterpunch',23],
    ['base','ocean-current-shoulder-throw','Ocean Current Shoulder Throw','wave',23],
    ['base','shark-brick-fist','Shark Brick Fist','waterfist',32],
  ],
  'Emporio Ivankov':[
    ['wink','hell-wink','Hell Wink','wink',0],
    ['base','hormone-injection','Hormone injection','needles',0],
  ],
  'Inazuma':[
    ['base','scissor-road','Scissor road','scissors',0],
  ],
  'Magellan':[
    ['base','hydra','Hydra','hydra',0],
  ],
  'Shiryu':[
    ['invisible','invisible-cut','Invisible cut','slash lilac',0],
  ],
  'Edward Newgate':[
    ['base','quake-punch','Quake punch','quake',0],
    ['base','sea-tilt','Sea tilt','tilt',0],
    ['base','quake-blade','Quake blade','quakesword',0],
  ],
  'Marco':[
    ['hybrid','phoenix-brand','Phoenix Brand','talons',0],
    ['base','healing-flames','Healing flames','healing',0],
  ],
  'Jozu':[
    ['diamond','brilliant-punk','Brilliant Punk','diamond',0],
  ],
  'Sengoku':[
    ['buddha','buddha-shock-wave','Buddha shock wave','shock gold',0],
  ],
  'Sakazuki':[
    ['magma','great-eruption','Great Eruption','punch red',0],
    ['base','meteor-volcano','Meteor Volcano','meteor red',0],
    ['base','inugami-guren','Inugami Guren','hound',0],
  ],
  'Donquixote Doflamingo':[
    ['base','birdcage','Birdcage','cage white',0],
    ['base','sixteen-holy-bullets-god-thread','Sixteen Holy Bullets • God Thread','threads',0],
    ['base','parasite','Parasite','puppet',0],
    ['base','overheat','Overheat','whip orange',0],
  ],
  'Caribou':[
    ['swamp','swamp-storage','Swamp storage','swamp',0],
  ],
  'Haredas':[
    ['base','weather-knot','Weather knot','knot',0],
  ],
  'Shirahoshi':[
    ['base','sea-king-call','Sea King call','eyes',0],
  ],
  'Hody Jones':[
    ['overdose','water-shot','Water shot','spray',0],
    ['overdose','energy-steroid-aftermath','Energy Steroid aftermath','aged',0],
  ],
  'Vander Decken IX':[
    ['base','target-throw','Target throw','throw',0],
  ],
  'Zeo':[
    ['base','camouflage','Camouflage','camo',0],
    ['overdose','energy-steroid-aftermath','Energy Steroid aftermath','aged',0],
  ],
  'Daruma':[
    ['base','tunnel-bite','Tunnel bite','bite',0],
    ['overdose','energy-steroid-aftermath','Energy Steroid aftermath','aged',0],
  ],
  'Ikaros Much':[
    ['base','dried-squid-spear','Dried squid spear','spears',0],
    ['overdose','energy-steroid-aftermath','Energy Steroid aftermath','aged',0],
  ],
  'Dosun':[
    ['overdose','energy-steroid-aftermath','Energy Steroid aftermath','aged',0],
  ],
  'Hyouzou':[
    ['overdose','poison-swords','Poison swords','eight',0],
    ['overdose','energy-steroid-aftermath','Energy Steroid aftermath','aged',0],
  ],
  'Pekoms':[
    ['turtle','shell-defense','Shell defense','turtle',0],
  ],
  'Caesar Clown':[
    ['gas','gastanet','Gastanet','gas violet',0],
  ],
  'Monet':[
    ['base','snow-hut','Snow hut','igloo',0],
  ],
  'Vergo':[
    ['haki','bamboo-strike','Bamboo strike','staff',0],
  ],
  'Kin’emon':[
    ['base','foxfire-style','Foxfire Style','firecut',0],
  ],
  'Kozuki Momonosuke':[
    ['dragon','blast-breath','Blast Breath','breath orange',0],
  ],
  'Smiley':[
    ['axolotl','slime-division','Slime division','slime',0],
  ],
  'Baby 5':[
    ['weapon','missile-body','Missile body','missile',0],
  ],
  'Buffalo':[
    ['base','propeller-flight','Propeller flight','propeller',0],
  ],
  'Kanjuro':[
    ['base','ink-drawing','Ink drawing','dragon ink',0],
    ['base','kazenbo','Kazenbo','spirit',0],
  ],
  'Sugar':[
    ['base','toy-conversion','Toy conversion','toy',0],
  ],
  'Trebol':[
    ['base','sticky-launcher','Sticky launcher','glue',0],
  ],
  'Diamante':[
    ['base','fluttering-sword','Fluttering sword','ribbon',0],
  ],
  'Pica':[
    ['stone','stone-fist','Stone fist','punch gray',0],
  ],
  'Senor Pink':[
    ['base','swim-through-ground','Swim through ground','ripples',0],
  ],
  'Gladius':[
    ['base','rupture','Rupture','rupture',0],
  ],
  'Machvise':[
    ['base','heavy-drop','Heavy drop','press',0],
  ],
  'Giolla':[
    ['base','art-transformation','Art transformation','art',0],
  ],
  'Viola':[
    ['base','clairvoyance','Clairvoyance','vision',0],
  ],
  'Leo':[
    ['base','stitch','Stitch','stitch',0],
  ],
  'Mansherry':[
    ['base','healing-tears','Healing tears','tears',0],
  ],
  'Sabo':[
    ['base','dragon-claw-dragon-breath','Dragon Claw • Dragon Breath','ground',0],
    ['fire','fire-fist','Fire Fist','punch orange',0],
  ],
  'Bartolomeo':[
    ['base','barrier','Barrier','wall',0],
    ['base','barrier-crash','Barrier Crash','walltilt',0],
    ['base','barrier-pistol','Barrier Pistol','bubblefist',0],
  ],
  'Sai':[
    ['base','drill-dragon-nail','Drill Dragon Nail','drillkick',0],
  ],
  'Chinjao':[
    ['base','drill-headbutt','Drill headbutt','headbutt',0],
  ],
  'Hajrudin':[
    ['base','gungnir','Gungnir','uppercut',0],
  ],
  'Ideo':[
    ['base','explosion-punch','Explosion punch','impact orange',0],
  ],
  'Issho':[
    ['base','meteor-call','Meteor call','meteor purple',0],
    ['base','gravity-blade-raging-tiger','Gravity Blade • Raging Tiger','gravity',0],
    ['base','rubble-lift','Rubble lift','rubble',0],
  ],
  'Tsuru':[
    ['base','wash','Wash','wash',0],
  ],
  'Raizo':[
    ['base','scroll-release','Scroll release','scroll',0],
  ],
  'Inuarashi':[
    ['sulong','sulong-sword-leg','Sulong sword leg','legbolt',0],
  ],
  'Nekomamushi':[
    ['sulong','sulong-claw','Sulong claw','pawbolt',0],
  ],
  'Carrot':[
    ['sulong','sulong-electro','Sulong Electro','electro',0],
  ],
  'Zunesha':[
    ['base','trunk-sweep','Trunk sweep','sweep',0],
  ],
  'Jack':[
    ['beast','mammoth-charge','Mammoth charge','tusks',0],
  ],
  'Sheepshead':[
    ['ram','horn-arm','Horn arm','horns',0],
  ],
  'Charlotte Linlin':[
    ['base','ikoku-sovereignty','Ikoku Sovereignty','blast orange',0],
    ['base','maser-cannon','Maser Cannon','laser pink',0],
    ['base','soul-pocus','Soul Pocus','soul',0],
    ['base','hakai','Hakai','blast violet',0],
  ],
  'Charlotte Pudding':[
    ['base','memory-edit','Memory edit','film',0],
  ],
  'Charlotte Katakuri':[
    ['mochi','buzz-cut-mochi','Buzz Cut Mochi','punch black',0],
    ['base','power-mochi','Power Mochi','mochi',0],
    ['base','grilled-mochi','Grilled Mochi','punch ochre',0],
  ],
  'Charlotte Brûlée':[
    ['base','mirror-passage','Mirror passage','mirror',0],
  ],
  'Charlotte Cracker':[
    ['biscuit','biscuit-army','Biscuit army','army',0],
  ],
  'Charlotte Perospero':[
    ['base','candy-wall','Candy wall','candy',0],
    ['base','candy-prosthesis','Candy prosthesis','prosthesis',0],
  ],
  'Charlotte Smoothie':[
    ['juice','wringing','Wringing','wring',0],
  ],
  'Charlotte Oven':[
    ['heat','boiling-sea','Boiling sea','boil',0],
  ],
  'Charlotte Daifuku':[
    ['base','genie','Genie','genie',0],
  ],
  'Charlotte Mont-d’Or':[
    ['base','book-prison','Book prison','book',0],
  ],
  'Zeus':[
    ['storm','thunder-strike','Thunder strike','zeus-strike',0],
  ],
  'Prometheus':[
    ['blaze','heavenly-fire','Heavenly Fire','flame',0],
  ],
  'Stussy':[
    ['bat','sleep-bite','Sleep bite','fangs',0],
  ],
  'Vinsmoke Reiju':[
    ['base','poison-pink','Poison Pink','wings rose',0],
  ],
  'Vinsmoke Ichiji':[
    ['base','sparking-valkyrie','Sparking Valkyrie','bullets red',0],
  ],
  'Vinsmoke Niji':[
    ['base','henry-blazer','Henry Blazer','saber sky',0],
  ],
  'Vinsmoke Yonji':[
    ['base','winch-danton','Winch Danton','winch',0],
  ],
  'Kozuki Oden':[
    ['base','paradise-totsuka','Paradise Totsuka','cross',0],
  ],
  'Kawamatsu':[
    ['base','river-of-retribution','River of Retribution','wave',0],
  ],
  'Shinobu':[
    ['base','ripe-ripe-touch','Ripe-Ripe touch','decay',0],
  ],
  'Yamato':[
    ['hybrid','thunder-bagua','Thunder Bagua','club ice',0],
    ['beast','ice-breath','Ice breath','breath ice',0],
    ['hybrid','mirror-mountain','Mirror Mountain','icetomb',0],
  ],
  'Tama':[
    ['base','millet-dumpling','Millet dumpling','dumpling',0],
  ],
  'Kaido':[
    ['dragon','blast-breath','Blast Breath','breath orange',0],
    ['base','thunder-bagua','Thunder Bagua','club ink',0],
    ['dragon','flaming-drum-dragon','Flaming Drum Dragon','aura',0],
    ['dragon','demolition-gust','Demolition Gust','gust',0],
    ['base','hakai','Hakai','blast purple',0],
  ],
  'King':[
    ['base','flaming-dragon-slash','Flaming dragon slash','dragon red',0],
    ['beast','slingshot-head','Slingshot head','slingshot',0],
  ],
  'Queen':[
    ['beast','brachiosnakeus','Brachiosnakeus','brachio',0],
    ['hybrid','black-coffee','Black Coffee','breath yellow',0],
  ],
  'Ulti':[
    ['hybrid','ulti-mortar','Ulti Mortar','headbutt',0],
  ],
  'Black Maria':[
    ['spider','flaming-wheel','Flaming wheel','wheel',0],
  ],
  'Sasaki':[
    ['hybrid','triceracopter','Triceracopter','rotor',0],
  ],
  'Who’s-Who':[
    ['hybrid','fang-pistol','Fang Pistol','fangshot',0],
  ],
  'Babanuki':[
    ['base','elephant-launcher','Elephant launcher','trunk',0],
  ],
  'Aramaki':[
    ['forest','root-drain','Root drain','roots',0],
  ],
  'Dr. Vegapunk':[
    ['base','brain-storage','Brain storage','brain',0],
  ],
  'Atlas':[
    ['base','light-pressure-gloves','Light-pressure gloves','gloves',0],
  ],
  'Emet':[
    ['base','stored-haki-release','Stored Haki release','release',0],
  ],
  'S-Hawk':[
    ['base','blade-arms','Blade arms','blades',0],
  ],
  'S-Snake':[
    ['base','love-love-beam','Love-Love Beam','hearts',0],
  ],
  'S-Bear':[
    ['base','paw-blast','Paw blast','pads',0],
  ],
  'S-Shark':[
    ['base','floor-dive','Floor dive','fin',0],
  ],
  'Jaygarcia Saturn':[
    ['gyuki','venom-strike','Venom strike','venom',0],
  ],
  'Marcus Mars':[
    ['itsumade','aerial-blast','Aerial blast','breath rose',0],
  ],
  'Topman Warcury':[
    ['fengxi','roar','Roar','rings gold',0],
  ],
  'Ethanbaron V. Nusjuro':[
    ['bakotsu','freezing-cut','Freezing cut','slash sky',0],
  ],
  'Shepherd Ju Peter':[
    ['worm','vacuum','Vacuum','vacuum',0],
  ],
  'Catarina Devon':[
    ['base','face-copy','Face copy','mask',0],
  ],
  'Biblo':[
    ['base','book-enlargement','Book enlargement','books',0],
  ],
  'Scopper Gaban':[
    ['base','twin-axes','Twin axes','axes',0],
  ],
  'Gunko':[
    ['base','arrow-paths','Arrow paths','paths',0],
  ],
  'Sommers':[
    ['base','thorn-trap','Thorn trap','thorns',0],
  ],
  'Mother Carmel':[
    ['base','fire-homie','Fire homie','homie',0],
  ],
  'Donquixote Rosinante':[
    ['base','silent','Silent','silent',0],
  ],
  'Belo Betty':[
    ['base','rally','Rally','flag',0],
  ],
  'Karasu':[
    ['soot','crow-swarm','Crow swarm','crows',0],
  ],
  'Morley':[
    ['base','push','Push','fold',0],
  ],
  'Lindbergh':[
    ['base','freeze-shooter','Freeze shooter','freeze',0],
  ],
  'Hibari':[
    ['base','flower-bullets','Flower bullets','flowershot',0],
  ],
  'Kujaku':[
    ['base','whip-control','Whip control','whip violet',0],
  ],
  'Prince Grus':[
    ['base','clay-golems','Clay golems','golems',0],
  ],
  'Avalo Pizarro':[
    ['island','island-hand','Island hand','island',0],
  ],
  'Vasco Shot':[
    ['base','alcohol-flame','Alcohol flame','breath red',0],
  ]
}

const recovery=new Set(['baby','aged','depleted','wither','prosthesis'])
export const moves=new Map(Object.entries(rows).map(([name,list])=>[name,
  list.map(([parent,slug,label,recipe,start])=>{
    const [sculpt,color]=recipe.split(' ')
    const category=recovery.has(sculpt)?'Aftereffects':'Techniques'
    return {parent,key:'move-'+slug,label,sculpt,color,start,category}
  })
]))
