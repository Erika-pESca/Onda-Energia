// Utilidades compartidas por las herramientas de traducción.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ_PROYECTO = fileURLToPath(new URL('../../', import.meta.url));
export const RAIZ_I18N = path.join(RAIZ_PROYECTO, 'src', 'i18n');
export const IDIOMA_BASE = 'es';
export const TRADUCCIONES = ['ca', 'gl'];

/** Espacios de traducción: 'paginas/pymes-luz', 'componentes/cookies', 'meta'… */
export function espacios() {
  const base = path.join(RAIZ_I18N, IDIOMA_BASE);
  const salida = [];
  const recorrer = (dir) => {
    for (const nombre of fs.readdirSync(dir).sort()) {
      const ruta = path.join(dir, nombre);
      if (fs.statSync(ruta).isDirectory()) recorrer(ruta);
      else if (nombre.endsWith('.json')) salida.push(path.relative(base, ruta).replace(/\\/g, '/').slice(0, -5));
    }
  };
  recorrer(base);
  return salida;
}

export function leerDiccionario(idioma, espacio) {
  const ruta = path.join(RAIZ_I18N, idioma, `${espacio}.json`);
  if (!fs.existsSync(ruta)) return null;
  return JSON.parse(fs.readFileSync(ruta, 'utf8'));
}

export function escribirDiccionario(idioma, espacio, datos) {
  const ruta = path.join(RAIZ_I18N, idioma, `${espacio}.json`);
  fs.mkdirSync(path.dirname(ruta), { recursive: true });
  fs.writeFileSync(ruta, `${JSON.stringify(datos, null, 2)}\n`, 'utf8');
}

export const etiquetas = (texto) => (texto.match(/<[^>]+>/g) || []).sort();
export const marcadores = (texto) => (texto.match(/\{\{[^}]+\}\}|\{[a-z]+\}/g) || []).sort();
export const iguales = (a, b) => JSON.stringify(a) === JSON.stringify(b);
