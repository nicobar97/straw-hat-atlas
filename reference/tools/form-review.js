import pages from './form-sources.json' with {type:'json'}

export const profileFor=name=>{
  const page=pages[name]
  if(!page)return null
  return page.startsWith('https://')?page:'https://onepiecewiki.org/characters/'+page
}

export const notes={
  Morgans:'The base is an albatross hybrid. A separate full bird appearance still needs confirmation.',
  'Marshall D. Teach':'Verify whether a separate darkness body is ever shown.',
  Pedro:'No Sulong depiction confirmed in the profile.',
  Tristan:'Check for an individual Sulong appearance.',
  Miyagi:'Check for an individual Sulong appearance.',
  Bariete:'Check for an individual Sulong appearance.',
  Lindbergh:'Check for an individual Sulong appearance.',
  'Monkey D. Dragon':'The profile does not establish a specific transformation.',
  Harald:'Review the Abyss covenant for a distinct physical state.',
  'Figarland Shamrock':'Separate weapon transformations from the wielder.',
  Imu:'The partial devil appearance is modeled. Other stages and possession need separate review.',
  'Charlotte Brûlée':'Luffy is the selected example of a mirrored disguise.',
  'Bon Clay':'Luffy is the selected example of an imitated appearance.',
  'Baby 5':'The gun arm is the selected weapon study.',
  Pierre:'The base already depicts the winged horse hybrid.',
  Chess:'The combined form has its own Chessmarimo entry.',
  Kuromarimo:'The combined form has its own Chessmarimo entry.',
  Chessmarimo:'The base is the combined form of Chess and Kuromarimo.',
  Babanuki:'The base already includes the elephant trunk.',
  Buffalo:'The base already includes the propeller feature.',
  'Donquixote Doflamingo':'Awakening changes his surroundings.',
  'Miss Valentine':'Weight changes alone do not establish another silhouette.',
  Machvise:'Weight changes alone do not establish another silhouette.',
  'Mr. 5':'Explosions are attacks without a sustained alternate appearance.',
  Usopp:'Sogeking is a costume and identity.',
  Denjiro:'The base represents his changed appearance.',
  'Lucky Roux':'Curling into a ball is a combat pose.',
}
export const research=new Set(['Morgans','Marshall D. Teach','Pedro','Tristan','Miyagi','Bariete',
  'Lindbergh','Monkey D. Dragon','Harald','Figarland Shamrock','Imu'])
export const official={
  'Monkey D. Luffy':['https://one-piece.com/news/62473/index.html','https://one-piece.com/news/o20190415_8937/index.html','https://one-piece.com/comics/o49/index.html'],
  'Trafalgar Law':['https://one-piece.com/anime/65154/index.html']
}
