const { posix } = require('node:path');

function filePreviewLinks(file, html) {
  function relative(href) {
    const [, pathname, suffix] = /^\/([^?#]*)(.*)$/.exec(href);
    const target = pathname === '' || pathname.endsWith('/') ? pathname + 'index.html' : pathname;
    return posix.relative(posix.dirname(file), target) + suffix;
  }

  return html
    .replace(/(\s(?:href|src)=")(\/(?!\/)[^"]*)/g, (_, attribute, href) => attribute + relative(href))
    .replace(/\ssrcset="([^"]*)"/g, (_, srcset) =>
      ' srcset="' + srcset.replace(/(^|,\s*)(\/(?!\/)[^\s,]+)/g, (_, separator, href) => separator + relative(href)) + '"')
    .replace(/(content="0;url=)(\/(?!\/)[^"]*)/g, (_, attribute, href) => attribute + relative(href));
}

module.exports = { filePreviewLinks };
