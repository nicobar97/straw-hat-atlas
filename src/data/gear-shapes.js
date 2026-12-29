// The stop is the first story availability. The standard outfit also
// provides an unrestricted gallery outside the voyage.
const body='Body shapes',move='Techniques',recoil='Aftereffects'
const rows=[
  ['g2',body,'g2','Standard',18],
  ['g2',move,'redhawk','Red Hawk',27,'A stretched, armored fist ignites as Luffy drives it forward.'],
  ['g2',move,'jetgatling','Jet Gatling',18,'Rapid punches leave a fan of overlapping fists.'],
  ['g2',move,'jetbazooka','Jet Bazooka',18,'Both open palms thrust forward together.'],
  ['g2',move,'jetpistol','Jet Pistol',18,'A single fist shoots out of the steam.'],
  ['g2',move,'hawkgatling','Hawk Gatling',29,'Armament hardens the fists in a high-speed barrage.'],
  ['g3',body,'g3','Standard',18],
  ['g3',body,'giantballoon','Giant Balloon',18,'Luffy swells his torso into a defensive cushion.'],
  ['g3',move,'grizzly','Grizzly Magnum',28,'Two enormous armored fists strike together.'],
  ['g3',move,'redroc','Red Roc',32,'An enlarged fist trails fire through an overhead strike.'],
  ['g3',move,'elephantgatling','Elephant Gatling',27,'Repeated Elephant Gun punches form an armored barrage.'],
  ['g3',move,'giantaxe','Giant Axe',18,'One inflated foot rises overhead for a downward blow.'],
  ['g3',move,'giantwhip','Giant Whip',18,'An enlarged leg sweeps sideways.'],
  ['g3',move,'thor','Thor Elephant Gun',29,'Lightning crackles around an enlarged armored punch.'],
  ['g3',move,'jetshell','Gigant Jet Shell',20,'Gear 2 propulsion launches an inflated body at the target.'],
  ['g3',recoil,'small','Shrunken',18,null,25],
  ['g4',body,'g4','Boundman',29],
  ['g4',body,'tankman','Tankman',31,null,31],
  ['g4',body,'snakeman','Snakeman',31],
  ['g4',body,'partial','Partial Gear 4',34,'Only the attacking arm expands into Gear 4.'],
  ['g4',move,'kingkong','King Kong Gun',29,'Boundman further inflates a single fist.'],
  ['g4',move,'kingcobra','King Cobra',31,'Snakeman winds a long arm into a massive finishing punch.'],
  ['g4',move,'kongorgan','Kong Organ',31,'Compressed arms release a volley of heavy blows.'],
  ['g4',move,'blackmamba','Black Mamba',31,'Snakeman sends punches along multiple winding paths.'],
  ['g4',move,'rhino','Rhino Schneider',29,'Boundman kicks forward with both feet.'],
  ['g4',move,'culverin','Culverin',29,'An extended arm turns sharply to chase its target.'],
  ['g4',recoil,'spent','Exhausted',29,'Luffy slumps during the recovery period after Gear 4.'],
  ['g5',body,'g5','Standard',32],
  ['g5',body,'giant','Giant',32],
  ['g5',body,'muscle','Muscle',32,'Luffy flexes dramatically inflated shoulders and arms.'],
  ['g5',body,'balloon','Balloon',32,'Luffy expands into a buoyant sphere.'],
  ['g5',body,'feral','Feral Nika',34,'A dark monkey-like body with a curling tail, fangs and white mane. Feral Nika is a descriptive Atlas label.'],
  ['g5',body,'silhouette','Nika Silhouette',32,'A dark dancing figure leaps against the moon.'],
  ['g5',body,'flat','Flattened',32,'An impact compresses Luffy into a wide, flat shape.'],
  ['g5',move,'baseball','Baseballer',33,'Luffy swings a painted tree trunk like a baseball bat.'],
  ['g5',move,'goggles','Goggles',33,'Luffy fashions goggles from his white hair.'],
  ['g5',move,'lightning','Lightning',32,'Luffy seizes a lightning bolt like a spear.'],
  ['g5',move,'bajrang','Bajrang Gun',32,'An immense Haki-coated fist towers over Luffy.'],
  ['g5',move,'star','White Star Gun',33,'A twisting punch erupts in fire and stars.'],
  ['g5',move,'cymbal','Dawn Cymbal',33,'Enlarged palms close together like cymbals.'],
  ['g5',move,'whip','Dawn Whip',33,'The torso twists into a sweeping kick.'],
  ['g5',move,'rocket','Dawn Rocket',33,'Luffy slings himself forward with a cocked fist.'],
  ['g5',move,'dawngatling','Dawn Gatling',33,'A cloud-framed volley of rapid punches.'],
  ['g5',move,'rope','Jump Rope',32,'Giant Luffy swings Kaido’s dragon body like a skipping rope.'],
  ['g5',move,'runner','Road Runner',32,'Luffy races ahead with spinning feet and a wake of dust.'],
  ['g5',move,'dawnballoon','Dawn Balloon',33,'Luffy spreads his arms to shield others with his inflated torso.'],
  ['g5',move,'feralbolt','Feral Nika · Lightning',34,'Feral Nika grips a lightning bolt in one hand and raises a swirling cloud shield with the other.'],
  ['g5',recoil,'aged','Exhausted',32,'When Gear 5 runs out, Luffy briefly resembles an old man with white hair, a beard and a deeply lined face.']
]
// These original appearances already have dedicated builders and metadata.
const existing=new Set(['g2','g3','small','g4','snakeman','tankman','g5','giant'])
export const gearShapes=rows.map(([parent,category,key,label,start,description,end=Infinity])=>
  ({parent,category,key,label,start,description,end,variant:!existing.has(key)}))
export const gearByKey=new Map(gearShapes.map(row=>[row.key,row]))
export const shapeTitle=row=>'Gear '+row.parent[1]+' · '+row.label
