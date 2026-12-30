/** Menú plegable de la cabecera (móvil y tablet): abre, cierra con Escape, al tocar fuera o al elegir una página. */
export function conectarMenu(app) {
  const cabecera = app.querySelector('header.cab');
  const boton = cabecera && cabecera.querySelector('[data-menu]');
  if (!boton) return null;
  const control = new AbortController();
  const opciones = { signal: control.signal };
  const poner = (abierto) => {
    cabecera.classList.toggle('abierta', abierto);
    boton.setAttribute('aria-expanded', String(abierto));
  };
  boton.addEventListener('click', () => poner(!cabecera.classList.contains('abierta')), opciones);
  document.addEventListener('click', (e) => {
    if (!cabecera.contains(e.target) || e.target.closest('.menu-movil a')) poner(false);
  }, opciones);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cabecera.classList.contains('abierta')) { poner(false); boton.focus(); }
  }, opciones);
  return () => control.abort();
}
