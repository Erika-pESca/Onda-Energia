// Exporta los textos a traducciones/revision.csv para que los revisen hablantes nativos (se abre con Excel).
// Una fila por cada texto distinto en español, con su traducción al catalán y al gallego.
// Edita solo las columnas «ca» y «gl»; después ejecuta npm run i18n:importar.
import fs from 'node:fs';
import path from 'node:path';
import { espacios, leerDiccionario, IDIOMA_BASE, TRADUCCIONES, RAIZ_PROYECTO } from './comun.mjs';

const filas = new Map(); // texto en español → { claves: [], ca, gl, distintos }
for (const espacio of espacios()) {
  const base = leerDiccionario(IDIOMA_BASE, espacio);
  const traducidos = Object.fromEntries(TRADUCCIONES.map((idioma) => [idioma, leerDiccionario(idioma, espacio) || {}]));
  for (const [clave, texto] of Object.entries(base)) {
    if (!filas.has(texto)) filas.set(texto, { claves: [], ...Object.fromEntries(TRADUCCIONES.map((i) => [i, traducidos[i][clave] ?? ''])), distintos: false });
    const fila = filas.get(texto);
    fila.claves.push(`${espacio}:${clave}`);
    for (const idioma of TRADUCCIONES) if ((traducidos[idioma][clave] ?? '') !== fila[idioma]) fila.distintos = true;
  }
}

const celda = (valor) => `"${String(valor).replace(/"/g, '""')}"`;
const lineas = [['id', 'es', ...TRADUCCIONES, 'usos', 'aviso', 'claves'].map(celda).join(';')];
let n = 0;
for (const [texto, fila] of filas) {
  n++;
  lineas.push([`t${String(n).padStart(4, '0')}`, texto, ...TRADUCCIONES.map((i) => fila[i]), fila.claves.length,
    fila.distintos ? 'Traducido distinto en algunos sitios' : '', fila.claves.join(' | ')].map(celda).join(';'));
}
const destino = path.join(RAIZ_PROYECTO, 'traducciones', 'revision.csv');
fs.mkdirSync(path.dirname(destino), { recursive: true });
fs.writeFileSync(destino, '﻿' + lineas.join('\r\n') + '\r\n', 'utf8');
console.log(`✓ ${n} textos exportados a traducciones/revision.csv`);
