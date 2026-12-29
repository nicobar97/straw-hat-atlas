import './creator.css'

function link(url, label, style = '') {
  return `<a class="${style}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
}

export const creatorLinks = `<div class="creator">
  <strong>Nicolò Bartelucci</strong>
  ${link('https://github.com/nicobar97', 'GitHub')}
  ${link('https://x.com/_Nicobar_', 'X')}
  ${link('https://buymeacoffee.com/nicobar', '☕ Buy Me a Coffee', 'coffee')}
</div>`
