// A future approval must be reviewed in source. No deployment variable or CLI flag can opt in.
export const searchApproved = false;

const publicPages = ['home', 'anodising', 'hard', 'inquiry'];
const noindex = '  X-Robots-Tag: noindex, nofollow';

export function searchPolicy(mode, site, routePairs, headers) {
  if (!headers.split(/\r?\n/).includes(noindex)) throw new Error('Missing default noindex header');
  if (mode !== 'production' || searchApproved !== true) {
    return { headers, robots: 'User-agent: *\nDisallow: /\n', indexable: () => false };
  }
  if (site !== 'https://www.step2elox.de/') throw new Error('Review the approved search origin');
  const indexable = page => publicPages.includes(page);
  const restricted = Object.entries(routePairs).filter(([page]) => !indexable(page)).flatMap(([, pair]) => pair);
  const blockedPaths = [...restricted, '/legal/terms/*'];
  const rules = blockedPaths.map(path => path + '\n' + noindex + '\n').join('');
  const sitemap = publicPages.flatMap(page => routePairs[page]).map(path =>
    `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return {
    indexable,
    headers: headers.replace(/^  X-Robots-Tag: noindex, nofollow\r?\n/m, '').trimEnd() + '\n' + rules,
    robots: [
      'User-agent: Googlebot', 'User-agent: Bingbot', 'User-agent: OAI-SearchBot', 'Allow: /', '',
      'User-agent: *', 'Disallow: /', '', 'Sitemap: ' + site + 'sitemap.xml', ''
    ].join('\n'),
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap}
</urlset>
`
  };
}
