/**
 * Idiomas del sitio. El español va sin prefijo (/pymes/luz/); catalán y gallego llevan
 * el suyo (/ca/pymes/luz/, /gl/pymes/luz/).
 */
export const idiomas = ['es', 'ca', 'gl'];
export const idiomaPorDefecto = 'es';

/** Nombre de cada idioma en su propia lengua (selector de idioma). */
export const nombresIdioma = { es: 'Español', ca: 'Català', gl: 'Galego' };

/** Código regional para el sitemap y los metadatos. */
export const codigosRegion = { es: 'es-ES', ca: 'ca-ES', gl: 'gl-ES' };

/**
 * Idioma de una URL: el primer segmento si es /ca/ o /gl/; si no, español.
 * @param {URL} url
 */
export function idiomaDeUrl(url) {
  const primero = url.pathname.split('/')[1];
  return idiomas.includes(primero) && primero !== idiomaPorDefecto ? primero : idiomaPorDefecto;
}
