import {luffy,zoro,sanji} from './east-blue.js'
import {voyager,usopp} from './voyagers.js'
import {chopper,brook} from './doctor-musician.js'
import {franky,jinbe} from './heavyweights.js'

export const crew={
  'Monkey D. Luffy':luffy,
  'Roronoa Zoro':zoro,
  Nami:(p,parts,form,look)=>voyager(p,parts,'Nami',look),
  Usopp:usopp,
  Sanji:sanji,
  'Tony Tony Chopper':chopper,
  'Nico Robin':(p,parts,form,look)=>voyager(p,parts,'Robin',look,form),
  Franky:franky,
  Brook:brook,
  Jinbe:jinbe
}
