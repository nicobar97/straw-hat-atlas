// Pick a defender at the instant of this blow. A character can appear
// several times in one arc with different clothing, weapons and powers.
const luffy='Monkey D. Luffy',zoro='Roronoa Zoro',sanji='Sanji'
function vs(hero,enemy,move,strike,defender,key='base',costume,opponent=enemy){
  return {hero,enemy,move,strike,defender,key,costume,opponent}
}
export const fights={
  0:[vs(luffy,'Lord of the Coast','Gum-Gum Pistol','punch','base','base~move-gum-gum-pistol','breaker')],
  1:[vs(zoro,'Morgan','Sword strike','cut','base','base','axe-hand')],
  2:[vs(luffy,'Buggy','Gum-Gum Bazooka','push','chop')],
  4:[vs(luffy,'Kuro','Gum-Gum Bell','head','base','base','cat-claws')],
  5:[
    vs('Dracule Mihawk',zoro,'Mihawk defeats Zoro','cut','look-east','base','duelist'),
    vs(luffy,'Don Krieg','Gum-Gum Giant Gavel','throw','base','base','iron-net')
  ],
  6:[
    vs(zoro,'Hatchan','Dragon Twister','spin','base','base~move-dragon-twister','six-swords'),
    vs(sanji,'Kuroobi','Mouton Shot','kick','base','base','karate'),
    vs(luffy,'Arlong','Gum-Gum Axe','drop','base','base~move-gum-gum-axe','map-room')
  ],
  10:[vs(zoro,'Miss Monday','Skull grip','grip','base','base','knuckles')],
  // Mr. 3 has abandoned the wax suit by the time Luffy picks him out
  // of a forest of doubles. Wapol's last shot comes from his mouth.
  11:[vs(luffy,'Mr. 3','Gum-Gum Stamp','kick','base','base','decoys')],
  12:[vs(luffy,'Wapol','Gum-Gum Bazooka','push','base','base','cannon')],
  13:[
    vs(sanji,'Bon Clay','Veau Shot','kick','base','base','swan-shoes'),
    vs(zoro,'Mr. 1','Lion’s Song','cut','blade'),
    vs(luffy,'Crocodile','Gum-Gum Storm','rise','sand')
  ],
  14:[vs(luffy,'Bellamy','One punch','punch','spring')],
  15:[
    vs(sanji,'Satori','Concassé','kick','base','base~move-concasse','ordeal'),
    vs(luffy,'Enel','Gum-Gum Golden Rifle','punch','amaru','goldenrifle')
  ],
  16:[vs(luffy,'Foxy','Gum-Gum Flail','spin','base','base','boxing')],
  17:[vs(luffy,'Usopp','Gum-Gum Bullet','punch','look-east','base','duel')],
  18:[
    vs(luffy,'Blueno','Jet Bazooka','push','base','jetbazooka','tekkai'),
    vs(sanji,'Jabra','Diable Jambe · Flambage Shot','kick','hybrid','diable~move-diable-jambe-flambage-shot'),
    vs(zoro,'Kaku','Asura · Ichibugin','cut','hybrid','asura'),
    vs(luffy,'Rob Lucci','Jet Gatling','barrage','hybrid','jetgatling')
  ],
  20:[
    vs(zoro,'Ryuma','Flying Dragon Blaze','cut','base','base','shusui'),
    vs(luffy,'Gecko Moria','Gigant Jet Shell','rush','asgard','jetshell')
  ],
  21:[vs(luffy,'Charlos','One punch','punch','base','base','auction')],
  22:[vs(luffy,'Boa Marigold','Jet Bazooka','push','cobra','jetbazooka')],
  23:[vs(luffy,'Hannyabal','Jet Gatling','barrage','base','jetgatling','warden')],
  24:[vs(luffy,'Monkey D. Garp','Gear Second · Punch','punch','base','g2','family')],
  26:[vs(luffy,'Bartholomew Kuma','Jet Pistol','punch','base','jetpistol','pacifista','PX-5')],
  27:[
    vs(sanji,'Wadatsumi','Hell Memories','kick','inflate','base~move-hell-memories'),
    vs(zoro,'Hyouzou','Purgatory Oni Giri','cut','overdose'),
    vs(luffy,'Hody Jones','Elephant Gatling','barrage','overdose','elephantgatling')
  ],
  28:[vs(luffy,'Caesar Clown','Grizzly Magnum','push','shinokuni','grizzly')],
  29:[
    vs(zoro,'Pica','Ichidai Sanzen Daisen Sekai','spin','stone'),
    vs(luffy,'Donquixote Doflamingo','King Kong Gun','drop','base','kingkong','god-thread')
  ],
  31:[vs(luffy,'Charlotte Katakuri','King Cobra','punch','mochi','kingcobra','mirror-world')],
  32:[
    vs(luffy,'Kaido','Red Roc · Ryuo','punch','base','redroc','rooftop'),
    vs('Nico Robin','Black Maria','Demonio Fleur · Grand Jacuzzi Clutch','clutch','spider','demonio'),
    vs(sanji,'Queen','Ifrit Jambe · Bœuf Burst','kick','hybrid','ifrit~move-ifrit-jambe-boeuf-burst'),
    vs(zoro,'King','King of Hell · Dragon Damnation','cut','base','base~move-king-of-hell-dragon-damnation','unmasked'),
    vs(luffy,'Kaido','Bajrang Gun','drop','dragon','bajrang','flaming-drum')
  ],
  33:[
    vs(luffy,'Rob Lucci','Dawn Rocket','punch','awakened','rocket'),
    vs(luffy,'Borsalino','White Star Gun','spin','light','star'),
    vs(zoro,'Rob Lucci','Hahava Hunt','cut','awakened')
  ]
}
