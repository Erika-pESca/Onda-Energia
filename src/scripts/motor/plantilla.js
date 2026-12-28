/**
 * Marcadores {{clave}} del diseño original.
 * Se usa en dos sitios:
 *   - al compilar (Astro): para pintar el HTML con el estado inicial de cada página;
 *   - en el navegador (enlaces.js): para repintar cuando cambia el estado.
 */
const MARCADOR = /\{\{\s*([\w.$]+)\s*\}\}/g;

/** Lee `valores.a.b.c` a partir de la ruta 'a.b.c'. */
export function buscarValor(valores, ruta) {
  let valor = valores;
  for (const clave of ruta.split('.')) {
    if (valor == null) return '';
    valor = valor[clave];
  }
  return valor;
}

/** Sustituye cada {{clave}} por su valor (las funciones y los vacíos se quedan en ''). */
export function rellenar(plantilla, valores) {
  return plantilla.replace(MARCADOR, (_, ruta) => {
    const valor = buscarValor(valores, ruta);
    return valor == null || typeof valor === 'function' ? '' : String(valor);
  });
}

/**
 * Estado inicial de una página: instancia su lógica en el idioma indicado y devuelve renderVals().
 * @param {new (props: { idioma: string }) => { renderVals(): any }} Logica
 * @param {string} [idioma]
 */
export function valoresIniciales(Logica, idioma = 'es') {
  const pagina = new Logica({ idioma });
  return pagina.renderVals() || {};
}

/**
 * Ayudantes para las plantillas .astro:
 *   {...b('style', `…{{clave}}…`)}  pinta el atributo y guarda su plantilla en data-b-style
 *   {...bt(`…{{clave}}…`)}          guarda la plantilla del texto en data-bt
 *   {txt(`…{{clave}}…`)}            pinta el texto
 */
export function crearEnlazador(valores) {
  return {
    b: (atributo, plantilla) => ({
      [atributo]: rellenar(plantilla, valores),
      [`data-b-${atributo}`]: plantilla,
      'data-b': '',
    }),
    bt: (plantilla) => ({ 'data-bt': plantilla }),
    txt: (plantilla) => rellenar(plantilla, valores),
  };
}
