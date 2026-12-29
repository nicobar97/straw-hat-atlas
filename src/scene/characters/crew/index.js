import {luffy,zoro,sanji} from './east-blue.js'
import {voyager,usopp} from './voyagers.js'
import {chopper,brook} from './doctor-musician.js'
import {franky,jinbe} from './heavyweights.js'

export const crew={
  'Monkey D. Luffy':luffy,
  'Roronoa Zoro':zoro,
  Nami:(p,parts)=>voyager(p,parts,'Nami'),
  Usopp:usopp,
  Sanji:sanji,
  'Tony Tony Chopper':chopper,
  'Nico Robin':(p,parts)=>voyager(p,parts,'Robin'),
  Franky:franky,
  Brook:brook,
  Jinbe:jinbe
}
