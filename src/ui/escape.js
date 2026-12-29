const escapeCharacters={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}
export const escapeText=text=>text.replace(/[&<>"']/g,char=>escapeCharacters[char])
