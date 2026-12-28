/**
 * Textos que genera la lógica en el navegador (resultados de calculadoras, nombre del archivo adjunto…).
 * Se cargan aparte para no enviar al navegador los diccionarios completos.
 */
import es from './es/logica.json';
import ca from './ca/logica.json';
import gl from './gl/logica.json';

const textos = /** @type {Record<string, Record<string, string>>} */ ({ es, ca, gl });

/**
 * @param {string | undefined} idioma
 * @param {string} clave
 */
export function textoLogica(idioma, clave) {
  const texto = (textos[idioma || 'es'] || textos.es)[clave];
  if (typeof texto !== 'string') throw new Error(`Falta el texto de lógica «${clave}» (${idioma})`);
  return texto;
}
