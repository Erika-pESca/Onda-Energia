// Compila una copia para revisión que los buscadores no indexan: npm run build:revision -- https://new.dominio.com
// Igual que la web pública, más: meta robots noindex, robots.txt cerrado y cabecera X-Robots-Tag.
import { execSync } from 'node:child_process';
import { appendFileSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const url = process.argv[2];
if (url && !/^https:\/\/[a-z0-9.-]+$/i.test(url)) { console.error('La dirección va así: https://new.dominio.com'); process.exit(1); }
execSync('npm run build', { stdio: 'inherit', env: { ...process.env, SITE_NOINDEX: '1', ...(url ? { SITE_URL: url } : {}) } });

appendFileSync('dist/.htaccess', '\n# Copia de revisión: no se indexa\n<IfModule mod_headers.c>\n  Header always set X-Robots-Tag "noindex, nofollow"\n</IfModule>\n');
for (const archivo of readdirSync('dist')) if (/^sitemap.*\.xml$/.test(archivo)) rmSync(join('dist', archivo));

const paginas = readdirSync('dist', { recursive: true }).filter((archivo) => String(archivo).endsWith('.html'));
const abiertas = paginas.filter((archivo) => !readFileSync(join('dist', String(archivo)), 'utf8').includes('content="noindex, nofollow"'));
if (abiertas.length) { console.error('✗ Páginas sin noindex:', abiertas.slice(0, 5)); process.exit(1); }
console.log(`\n✓ Copia de revisión lista en dist/: ${paginas.length} páginas, ninguna indexable.`);
