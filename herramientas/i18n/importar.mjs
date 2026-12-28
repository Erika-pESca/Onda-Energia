// Importa traducciones/revision.csv (revisado por los nativos) a los diccionarios de src/i18n/ca y src/i18n/gl.
// Usa la columna «claves» para saber dónde va cada texto. Al terminar, valida los diccionarios.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { leerDiccionario, escribirDiccionario, TRADUCCIONES, RAIZ_PROYECTO } from './comun.mjs';

const origen = process.argv[2] || path.join(RAIZ_PROYECTO, 'traducciones', 'revision.csv');
const contenido = fs.readFileSync(origen, 'utf8').replace(/^﻿/, '');

/** Lee un CSV separado por «;» o «,» con campos entre comillas (admite saltos de línea dentro). */
function leerCsv(texto) {
  const separador = texto.slice(0, texto.indexOf('\n')).includes(';') ? ';' : ',';
  const filas = []; let fila = []; let campo = ''; let comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === separador) { fila.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++;
      fila.push(campo); campo = '';
      if (fila.some((x) => x !== '')) filas.push(fila);
      fila = [];
    } else campo += c;
  }
  if (campo !== '' || fila.length) { fila.push(campo); filas.push(fila); }
  return filas;
}

const [cabecera, ...filas] = leerCsv(contenido);
const col = Object.fromEntries(cabecera.map((nombre, i) => [nombre.trim(), i]));
for (const necesaria of ['claves', ...TRADUCCIONES]) {
  if (!(necesaria in col)) { console.error(`✗ Falta la columna «${necesaria}» en ${origen}`); process.exit(1); }
}

const cache = new Map();
const diccionario = (idioma, espacio) => {
  const k = `${idioma}/${espacio}`;
  if (!cache.has(k)) cache.set(k, leerDiccionario(idioma, espacio) || {});
  return cache.get(k);
};
let cambios = 0;
for (const fila of filas) {
  for (const ref of fila[col.claves].split(' | ').filter(Boolean)) {
    const separador = ref.lastIndexOf(':');
    const espacio = ref.slice(0, separador); const clave = ref.slice(separador + 1);
    for (const idioma of TRADUCCIONES) {
      const valor = (fila[col[idioma]] ?? '').trim();
      if (!valor) continue;
      const dic = diccionario(idioma, espacio);
      if (dic[clave] !== valor) { dic[clave] = valor; cambios++; }
    }
  }
}
for (const [k, datos] of cache) {
  const [idioma, ...resto] = k.split('/');
  escribirDiccionario(idioma, resto.join('/'), datos);
}
console.log(`✓ ${cambios} textos actualizados desde ${path.relative(RAIZ_PROYECTO, origen)}`);
const validacion = spawnSync(process.execPath, [fileURLToPath(new URL('./validar.mjs', import.meta.url))], { stdio: 'inherit' });
process.exit(validacion.status ?? 1);
