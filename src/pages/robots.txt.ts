/** robots.txt: abierto en la web pública y cerrado en las copias de revisión. */
export function GET({ site }: { site?: URL }) {
  const lineas = import.meta.env.PUBLIC_SITE_NOINDEX === '1'
    ? ['User-agent: *', 'Disallow: /']
    : ['User-agent: *', 'Disallow: /api/', ...(site ? ['', `Sitemap: ${new URL('sitemap-index.xml', site).href}`] : [])];
  return new Response(`${lineas.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
