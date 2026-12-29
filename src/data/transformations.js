import {gearShapes,shapeTitle} from './gear-shapes.js'
import {studies,alternateDesigns} from './form-studies.js'
// Canonical atlas names. A missing entry means unclassified, not "cannot transform".
// Only forms with a renderer key are offered in the viewers.
const catalog={
  'Monkey D. Luffy':{
    g2:'Gear 2',g3:'Gear 3',small:'Gear 3 · Shrunken',g4:'Gear 4',tankman:'Gear 4 · Tankman (Stuffed)',snakeman:'Gear 4 · Snakeman',g5:'Gear 5'
  }
}
for(const name of ['Carrot','Bepo','Inuarashi','Nekomamushi','Wanda','Pekoms','Sicilian'])
  catalog[name]={sulong:'Sulong'}
catalog.Kaido={dragon:'Azure dragon'}
catalog['Kozuki Momonosuke']={dragon:'Adult dragon'}
catalog['Tony Tony Chopper']={heavy:'Heavy Point',jump:'Jumping Point',arm:'Arm Point',kungfu:'Kung Fu Point',monster:'Monster Point',walk:'Walk Point',guard:'Guard Point',horn:'Horn Point'}
catalog['Nico Robin']={gigante:'Gigante Fleur',demonio:'Demonio Fleur'}
catalog['Roronoa Zoro']={asura:'Asura'}
catalog['Monkey D. Luffy'].giant='Gear 5 · Giant'
catalog['Monkey D. Luffy'].goldenrifle='Gum-Gum Golden Rifle'
catalog['Monkey D. Luffy'].nightmare='Nightmare Luffy'

const luffy={
  goldenrifle:['Skypiea','Luffy twists his stretched right arm, then drives the gold ball around his fist into Enel and rings the golden bell.'],
  g2:['Enies Lobby','Luffy pumps blood faster to accelerate his movements. Steam rises from flushed skin as he crouches.'],
  g3:['Enies Lobby','Luffy blows air into his bones to enlarge a limb. For Elephant Gun, he coats his giant fist in Armament Haki and drives it forward.'],
  small:['Enies Lobby','Before the timeskip, releasing Gear 3 temporarily shrinks Luffy for as long as he used it.'],
  g4:['Dressrosa','Inflated muscles and Armament Haki give Boundman a bouncing stance and powerful retracting punches.'],
  tankman:['Whole Cake Island','After eating Cracker’s biscuit soldiers, Luffy uses his swollen, armored belly to absorb and repel an attack.'],
  snakeman:['Whole Cake Island','A leaner Gear 4 build accelerates punches that change direction in flight against Katakuri.'],
  g5:['Wano','Awakening gives Luffy white curls, a cloud scarf and the freedom to stretch his surroundings.'],
  giant:['Wano','In Gear 5, Luffy expands his entire body to giant size. A small ship shows the scale.'],
  nightmare:['Thriller Bark','A hundred borrowed shadows turn Luffy blue and muscular and give him a swordsman’s skill.']
}
const arcs={18:'Enies Lobby',20:'Thriller Bark',27:'Fish-Man Island',28:'Punk Hazard',29:'Dressrosa',31:'Whole Cake Island',32:'Wano',33:'Egghead',34:'Elbaf'}
for(const row of gearShapes)if(row.variant){
  catalog['Monkey D. Luffy'][row.key]=shapeTitle(row)
  luffy[row.key]=[arcs[row.start],row.description]
}
const records=new Map()
for(const name of new Set([...Object.keys(catalog),...Object.keys(studies)])){
  const rows=Object.entries(catalog[name]??{}).map(([key,label])=>{
    const [arc,description]=name==='Monkey D. Luffy'?luffy[key]:[null,{
      sulong:'The full moon triggers a white-maned Mink transformation.',
      dragon:name==='Kaido'?'A long blue dragon with horns and a pale belly.':'Momonosuke takes the shape of an adult pink dragon.',
      asura:'Three upper bodies share a single stance. Each wields two swords by hand and one in the mouth.',
      gigante:'Robin sprouts a giant duplicate of her upper body.',
      demonio:'A horned, winged giant rises behind Robin.',
      walk:'A four-legged reindeer stance.',heavy:'A broad human-shaped body.',arm:'Muscular forearms amplify his strikes.',
      jump:'Long legs give Chopper greater jumping reach.',guard:'Thick fur forms a protective sphere.',
      horn:'Large branching antlers lead a charge.',kungfu:'A compact, round martial arts build.',monster:'An enormous, long-armed reindeer with towering antlers.'
    }[key]]
    return {key,label,arc,description}
  })
  for(const [key,label,description,renderer='study'] of studies[name]??[]){
    rows.push({key,label,description,renderer,design:alternateDesigns[name]})
    if(renderer==='pending')continue
    catalog[name]??={}
    catalog[name][key]=label
  }
  records.set(name,rows)
}
export const transformationNames=[...records.keys()]
export const formsFor=name=>Object.hasOwn(catalog,name)?catalog[name]:{}
export const detailsFor=(name,key)=>records.get(name)?.find(row=>row.key===key)
export const studiesFor=name=>records.get(name)??[]
export const pendingFor=name=>studiesFor(name).filter(row=>!Object.hasOwn(formsFor(name),row.key)).map(row=>row.label)
