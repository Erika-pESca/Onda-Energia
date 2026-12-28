/**
 * Textos de las páginas y componentes en cada idioma.
 * Los diccionarios están en src/i18n/<idioma>/<espacio>.json, con las mismas claves en los tres idiomas.
 * Si falta un texto, la compilación se detiene: nunca se publica una página a medio traducir.
 */
const diccionarios = import.meta.glob('./*/**/*.json', { eager: true, import: 'default' });

/**
 * Devuelve t(clave) para un idioma y un espacio, por ejemplo crearTraductor('ca', 'paginas/pymes-luz').
 * @param {string} idioma
 * @param {string} espacio
 * @returns {(clave: string) => string}
 */
export function crearTraductor(idioma, espacio) {
  const diccionario = /** @type {Record<string, string> | undefined} */ (diccionarios[`./${idioma}/${espacio}.json`]);
  if (!diccionario) throw new Error(`No existe el diccionario src/i18n/${idioma}/${espacio}.json`);
  return (clave) => {
    const texto = diccionario[clave];
    if (typeof texto !== 'string' || texto.trim() === '') {
      throw new Error(`Falta el texto «${clave}» en src/i18n/${idioma}/${espacio}.json`);
    }
    return texto;
  };
}
