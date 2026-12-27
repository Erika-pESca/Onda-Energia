/**
 * El diseño está maquetado a 1440 px de ancho y se escala (CSS zoom) al ancho de la ventana,
 * igual que en el original. BaseLayout.astro hace lo mismo en línea antes del primer pintado.
 */
export const ANCHO_DISENO = 1440;

export function ajustarEscala(app = document.getElementById('app')) {
  if (app) app.style.zoom = document.documentElement.clientWidth / ANCHO_DISENO;
}
