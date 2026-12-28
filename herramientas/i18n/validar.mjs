// Valida los diccionarios de src/i18n antes de compilar (npm run i18n:validar; también se ejecuta con npm run build).
// Errores (detienen la compilación): archivos o claves que faltan o sobran, textos vacíos, etiquetas HTML
// o marcadores {{…}} / {nombre} distintos del español, espacios al principio o al final.
// Avisos (no la detienen): textos que siguen idénticos al español.
import { espacios, leerDiccionario, IDIOMA_BASE, TRADUCCIONES, etiquetas, marcadores, iguales } from './comun.mjs';

// Textos que pueden coincidir con el español: marcas, siglas, nombres propios, cifras…
const PUEDEN_COINCIDIR = new Set(['WhatsApp', 'Onda', 'Onda Energía', 'Zona Onda', 'PPA', 'CAEs', 'Vigo', 'Barcelona', 'Madrid', 'Galicia', 'Kit solar', 'Gas', 'gas', 'Email', 'Ok']);

const errores = [];
const avisos = [];
let revisados = 0;

for (const espacio of espacios()) {
  const base = leerDiccionario(IDIOMA_BASE, espacio);
  for (const idioma of TRADUCCIONES) {
    const dic = leerDiccionario(idioma, espacio);
    const archivo = `src/i18n/${idioma}/${espacio}.json`;
    if (!dic) { errores.push(`${archivo}: no existe`); continue; }
    for (const clave of Object.keys(dic)) if (!(clave in base)) errores.push(`${archivo}: sobra la clave «${clave}»`);
    for (const [clave, original] of Object.entries(base)) {
      revisados++;
      const texto = dic[clave];
      const donde = `${archivo} › ${clave}`;
      if (typeof texto !== 'string' || texto.trim() === '') { errores.push(`${donde}: falta la traducción`); continue; }
      if (texto !== texto.trim()) errores.push(`${donde}: espacios al principio o al final`);
      if (!iguales(etiquetas(texto), etiquetas(original))) errores.push(`${donde}: las etiquetas HTML no coinciden con el español\n      es: ${original}\n      ${idioma}: ${texto}`);
      if (!iguales(marcadores(texto), marcadores(original))) errores.push(`${donde}: los marcadores no coinciden con el español\n      es: ${original}\n      ${idioma}: ${texto}`);
      const soloTexto = original.replace(/<[^>]+>/g, '').trim();
      if (texto === original && !PUEDEN_COINCIDIR.has(soloTexto) && /[a-záéíóúñ]{3,}.*\s+.*[a-záéíóúñ]{3,}/i.test(soloTexto)) {
        avisos.push(`${donde}: igual que en español → «${soloTexto.slice(0, 80)}»`);
      }
    }
  }
}

if (avisos.length) {
  console.log(`\nAvisos (${avisos.length}) — textos que siguen en español; revisa si es correcto:`);
  for (const a of avisos.slice(0, 40)) console.log('  · ' + a);
  if (avisos.length > 40) console.log(`  … y ${avisos.length - 40} más`);
}
if (errores.length) {
  console.error(`\n✗ Traducciones con errores (${errores.length}):`);
  for (const e of errores.slice(0, 60)) console.error('  · ' + e);
  if (errores.length > 60) console.error(`  … y ${errores.length - 60} más`);
  process.exit(1);
}
console.log(`\n✓ Traducciones correctas: ${espacios().length} diccionarios, ${revisados} textos revisados en ${TRADUCCIONES.join(' y ')}.`);
