const { aliasRoutes, createRoutes, headers } = require('./build-site');
const config = require('../site.config.json');

const { routes } = createRoutes();
const production = process.argv.includes('--production');
const aliases = aliasRoutes(routes).map(([source, destination]) =>
  `location = ${source} { return 301 ${destination}$is_args$args; }`);
const metadata = Object.entries(headers(production, config.domainReady)).map(([key, value]) => `add_header ${key} "${value}" always;`);

console.log([
  '# Include in the TLS server block after setting its site root.',
  'index index.html;',
  ...aliases,
  'error_page 404 /404.html;',
  'location /en/ {',
  '    error_page 404 /en/404.html;',
  '    try_files $uri $uri/ =404;',
  '}',
  'location / { try_files $uri $uri/ =404; }',
  ...(production && config.domainReady !== false ? [
    'location /legal/terms/ {',
    '    try_files $uri =404;',
    ...metadata.map(line => '    ' + line),
    '    add_header X-Robots-Tag "noindex" always;',
    '}'
  ] : []),
  'location ~ ^/(?:[.]|_headers$|_redirects$) { return 404; }',
  ...metadata,
  ''
].join('\n'));
