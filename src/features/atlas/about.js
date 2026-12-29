import {creatorLinks} from '../../ui/creator.js'
import {localizedHref,t} from '../../i18n/index.js'

export function showAbout(show){
  show('about','<h2>Straw Hat Atlas</h2>',`<div class="detail"><small>${t('One Piece fan tribute')}</small>
  <p>${t('Follow 35 stops from Foosha Village to Elbaf. The log includes story spoilers and follows Luffy when the crew splits up.')}</p>
  ${creatorLinks}
  <h3>${t('Reading the chart')}</h3>
  <p>One Piece World Map (Fanmade) · XADS181</p>
  <p>${t('The Red Line divides the Grand Line at Reverse Mountain and again at Mary Geoise. Fish-Man Island sits beneath that second crossing. The turquoise bands are the Calm Belts.')}</p>
  <p>${t('This fan reconstruction uses handcrafted 3D miniatures. Select any location to rotate its model or expand it for a closer look. Positions, scale and sailing paths are approximate. Laugh Tale’s location remains unknown.')}</p>
  <h3>${t('Navigation')}</h3><p>${t('Select an island on the globe or scroll over it to fly in. Drag to orbit, pinch or scroll to zoom, and Shift-drag to pan. Select its name to read the story. World view returns to the globe. The compass resets the view. Use / to search and the left and right keys to step through the voyage.')}</p>
  <small class="sep">${t('References')}</small>
  <a href="${localizedHref('/reference/')}">${t('Island wiki · Stories and characters')}</a>
  <a href="/guide/" lang="en">Atlas guide · Islands, characters and transformations</a>
  <a href="https://one-piece.com/story/index.html" target="_blank" rel="noopener">${t('Official story archive')}</a>
  <a href="https://one-piece.com/comics/73357/index.html" target="_blank" rel="noopener">${t('One Piece, volume 111')}</a>
  <a href="https://one-piecewiki.com/wiki/list-of-locations/" target="_blank" rel="noopener">${t('Location index')}</a>
  <a href="https://www.grandlinearchives.com/world/four-blues-and-the-red-line" target="_blank" rel="noopener">${t('Four Blues and Red Line geography')}</a>
  <p class="meta">${t('An unofficial tribute to Eiichiro Oda’s One Piece. Illustrations created for this atlas.')}</p></div>`)
}
