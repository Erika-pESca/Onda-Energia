/**
 * Delegación de eventos: los elementos declaran qué manejador quieren con
 * data-ev-click, data-ev-input, data-ev-change, data-ev-mousemove, data-ev-focus,
 * data-ev-mouseenter y data-ev-mouseleave. El nombre se busca en los valores de la lógica.
 */

/** Evento reducido que reciben los manejadores (igual que en el diseño original). */
function envolver(e, el) {
  return {
    currentTarget: el, target: e.target, clientX: e.clientX, clientY: e.clientY, relatedTarget: e.relatedTarget,
    preventDefault() { e.preventDefault(); }, stopPropagation() { e.stopPropagation(); },
  };
}

/**
 * Enlaces internos:
 *   - "#ancla" de la misma página: desplazamiento suave hasta la sección;
 *   - enlace a la página en la que ya estás: no hace nada (como en el original).
 */
function enlaceInterno(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const enlace = e.target.closest('a[href]');
  if (!enlace || enlace.target) return;
  const href = enlace.getAttribute('href');
  if (href.startsWith('#')) {
    const destino = href.length > 1 && document.getElementById(decodeURIComponent(href.slice(1)));
    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }
  const url = new URL(enlace.href, location.href);
  if (url.origin === location.origin && url.pathname === location.pathname && !url.hash) e.preventDefault();
}

/** Conecta los eventos a #app. Devuelve una función que los desconecta. */
export function conectarEventos(app, obtenerValores) {
  const control = new AbortController();
  const opciones = { signal: control.signal };
  const llamar = (nombre, e, el) => {
    const manejador = obtenerValores()[nombre];
    if (typeof manejador !== 'function') return;
    try { manejador(envolver(e, el)); } catch (error) { console.error(error); }
  };
  const delegar = (tipo, atributo = `data-ev-${tipo}`) => app.addEventListener(tipo, (e) => {
    const el = e.target.closest(`[${atributo}]`);
    if (el && app.contains(el)) llamar(el.getAttribute(atributo), e, el);
  }, opciones);

  delegar('click');
  delegar('input');
  delegar('change');
  delegar('mousemove');
  delegar('focusin', 'data-ev-focus');
  app.addEventListener('mouseover', (e) => {
    const el = e.target.closest('[data-ev-mouseenter]');
    if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) llamar(el.getAttribute('data-ev-mouseenter'), e, el);
  }, opciones);
  app.addEventListener('mouseout', (e) => {
    const el = e.target.closest('[data-ev-mouseleave]');
    if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) llamar(el.getAttribute('data-ev-mouseleave'), e, el);
  }, opciones);
  app.addEventListener('click', enlaceInterno, opciones);

  return () => control.abort();
}
