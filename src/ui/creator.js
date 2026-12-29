function link(url, label, style = '') {
  return `<a class="${style}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
}

export const creatorLinks = `<div class="creator">
  <strong>${link('https://github.com/nicobar97', 'Nicolò Bartelucci')}</strong>
  ${link('https://github.com/nicobar97/straw-hat-atlas', 'GitHub repo')}
  ${link('https://x.com/_Nicobar_', 'X')}
  ${link('https://buymeacoffee.com/nicobar', '☕ Buy Me a Coffee', 'coffee')}
</div>`
