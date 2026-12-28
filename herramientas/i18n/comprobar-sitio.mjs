// Comprueba el sitio compilado (dist/) en los tres idiomas (npm run i18n:comprobar; también tras npm run build):
//  · cada página tiene <html lang> de su idioma y enlaces hreflang a las otras versiones;
//  · ningún enlace interno saca al visitante de su idioma (salvo el selector de idioma);
//  · el selector de idioma lleva a la misma página en el otro idioma;
//  · todos los enlaces internos apuntan a páginas que existen.
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ_PROYECTO } from './comun.mjs';

const DIST = path.join(RAIZ_PROYECTO, 'dist');
if (!fs.existsSync(DIST)) { console.error('✗ No existe dist/: ejecuta antes npm run build'); process.exit(1); }

const paginas = [];
(function recorrer(dir) {
  for (const nombre of fs.readdirSync(dir)) {
    const ruta = path.join(dir, nombre);
    if (fs.statSync(ruta).isDirectory()) { if (nombre !== '_astro') recorrer(ruta); }
    else if (nombre.endsWith('.html')) paginas.push(ruta);
  }
})(DIST);

const urlDe = (archivo) => {
  const rel = '/' + path.relative(DIST, archivo).replace(/\\/g, '/');
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
};
const idiomaDe = (url) => (/^\/(ca|gl)\//.test(url) ? url.slice(1, 3) : 'es');
const existe = (url) => {
  const limpia = url.split('#')[0].split('?')[0];
  const ruta = path.join(DIST, limpia);
  return limpia.endsWith('/') ? fs.existsSync(path.join(ruta, 'index.html')) : fs.existsSync(ruta);
};
const sinIdioma = (url) => url.replace(/^\/(ca|gl)\//, '/');

const errores = [];
let enlaces = 0;
for (const archivo of paginas) {
  const url = urlDe(archivo);
  const idioma = idiomaDe(url);
  const html = fs.readFileSync(archivo, 'utf8');
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
  if (lang !== idioma) errores.push(`${url}: <html lang="${lang}"> debería ser "${idioma}"`);
  const esError = /\/404(\.html|\/)$/.test(url);
  if (!esError) {
    const alternativas = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => m[1]);
    for (const h of ['es', 'ca', 'gl', 'x-default']) if (!alternativas.includes(h)) errores.push(`${url}: falta <link rel="alternate" hreflang="${h}">`);
  }
  for (const m of html.matchAll(/<a\s[^>]*?href="(\/[^"]*)"[^>]*>/g)) {
    const etiqueta = m[0]; const destino = m[1];
    if (destino.startsWith('/_astro/') || destino === '/favicon.svg') continue;
    enlaces++;
    const hreflang = etiqueta.match(/\shreflang="([^"]+)"/)?.[1];
    if (!existe(destino)) errores.push(`${url}: enlace roto → ${destino}`);
    if (hreflang) {
      if (idiomaDe(destino) !== hreflang && !(hreflang === 'es' && destino === '/404.html')) errores.push(`${url}: el selector «${hreflang}» lleva a ${destino}`);
      const misma = esError ? true : sinIdioma(destino) === sinIdioma(url);
      if (!misma) errores.push(`${url}: el selector «${hreflang}» no lleva a la misma página (${destino})`);
    } else if (idiomaDe(destino) !== idioma && destino !== '/404.html') {
      errores.push(`${url}: enlace fuera de su idioma → ${destino}`);
    }
  }
}

if (errores.length) {
  console.error(`\n✗ El sitio tiene ${errores.length} problemas de idioma o enlaces:`);
  for (const e of errores.slice(0, 60)) console.error('  · ' + e);
  if (errores.length > 60) console.error(`  … y ${errores.length - 60} más`);
  process.exit(1);
}
console.log(`✓ Sitio correcto: ${paginas.length} páginas y ${enlaces} enlaces internos revisados en los tres idiomas.`);
