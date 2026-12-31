import revisions from '../catalog/story-sources.json' with {type:'json'}

// Pass the canonical English MediaWiki page title, including any disambiguator.
export const wiki=title=>'https://onepiece.fandom.com/wiki/'+encodeURIComponent(title.replaceAll(' ','_')).replaceAll('%2F','/')

export function storySource(title){
  if(!Object.hasOwn(revisions,title))throw new Error('Unreviewed story source '+title)
  return wiki(title)+'?oldid='+revisions[title]
}
