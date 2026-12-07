'use strict';

// The generators supply static HTML. Only decorate reader-visible text, never
// attributes, embedded code, select option values, or text people copy as a URL.
const tokens = /<!--[\s\S]*?-->|<span class="keep-word">[^<]*<\/span>|<(head|script|style|textarea|select|svg|math|pre|code|samp|kbd|title)\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>|<(?<closing>\/?)(?<tag>[a-z][\w:-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*>|<![^>]*>|[^<]+|</gi;
const voidElements = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const groupLabels = new Set('a button summary label dt dd li div figcaption h1 h2 h3 h4'.split(' '));
const compound = /(?:\p{N}+%|[\p{L}\p{N}]+)(?:[-\u2010][\p{L}\p{N}]+)+/gu;

function keepWords(html) {
  const elements = [];
  return html.replace(tokens, (token, protectedTag, closing, tag) => {
    if (tag) {
      const name = tag.toLowerCase();
      if (closing) {
        const index = elements.lastIndexOf(name);
        if (index >= 0) elements.length = index;
      } else if (!voidElements.has(name) && !token.endsWith('/>')) {
        elements.push(name);
      }
    }
    if (token.startsWith('<') || !/[-\u2010]/u.test(token)) return token;
    const decorated = token.replace(/[^\s]+/gu, part => {
      if (part.includes('/') || part.includes('@') || /\p{L}\.[\p{L}\p{N}]/u.test(part)) return part;
      return part.replace(compound, word => '<span class="keep-word">' + word + '</span>');
    });
    if (decorated === token) return token;
    // Keep a label together as one flex item beside its icon.
    if (groupLabels.has(elements.at(-1)) && /\s/u.test(token.trim())) return '<span>' + decorated + '</span>';
    return decorated;
  });
}

module.exports = { keepWords };
