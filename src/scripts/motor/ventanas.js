/**
 * Comportamiento de las ventanas (formularios y panel de cookies): al abrir llevan el foco dentro
 * y bloquean el desplazamiento de la página; Escape o un toque fuera las cierra y el foco vuelve al botón que las abrió.
 */
const ENFOCABLES = 'a[href],button:not([disabled]),input,textarea,select,[tabindex="0"]';

export function conectarVentanas(app) {
  const control = new AbortController();
  const visible = (el) => el.getClientRects().length > 0;
  let abierta = null;
  let origen = null;
  const cerrar = () => abierta && abierta.querySelector('[data-ev-click="fmClose"],[data-ev-click="ckClose"]')?.click();

  document.addEventListener('keydown', (e) => {
    if (!abierta) return;
    if (e.key === 'Escape') { cerrar(); return; }
    if (e.key !== 'Tab') return;
    const lista = [...abierta.querySelectorAll(ENFOCABLES)].filter(visible);
    if (!lista.length) return;
    const [primero, ultimo] = [lista[0], lista[lista.length - 1]];
    if (e.shiftKey && (document.activeElement === primero || document.activeElement === abierta)) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  }, { signal: control.signal });
  app.addEventListener('click', (e) => {
    if (abierta && e.target.nextElementSibling === abierta) cerrar(); // el fondo oscuro
  }, { signal: control.signal });

  return {
    /** Se llama después de cada repintado. */
    revisar() {
      const ahora = [...app.querySelectorAll('.ventana')].find(visible) || null;
      if (ahora === abierta) return;
      const previa = abierta;
      abierta = ahora;
      document.documentElement.classList.toggle('con-ventana', !!ahora);
      if (ahora) {
        if (!previa) origen = document.activeElement;
        ahora.scrollTop = 0;
        ahora.focus({ preventScroll: true });
      } else if (origen && document.contains(origen)) {
        origen.focus({ preventScroll: true });
        origen = null;
      }
    },
    desconectar() {
      control.abort();
      document.documentElement.classList.remove('con-ventana');
    },
  };
}
