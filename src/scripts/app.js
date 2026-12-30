/**
 * Punto de entrada en el navegador (lo carga BaseLayout.astro).
 * En cada página: anima el logo, conecta el menú del móvil, carga la lógica de la página,
 * repinta los enlaces de estado y conecta los eventos.
 * Con <ClientRouter /> la navegación no recarga: se monta en astro:page-load
 * y se desmonta en astro:before-swap.
 */
import { aplicarEnlaces } from './motor/enlaces.js';
import { conectarEventos } from './motor/eventos.js';
import { conectarMenu } from './motor/menu.js';
import { conectarVentanas } from './motor/ventanas.js';
import { OndaLogoIgnite } from './animaciones/estela-logo.js';
import { iniciarMapasTejado } from './componentes/mapa-tejado.js';

/** Lógica de cada página, cargada bajo demanda: { './logica/paginas/inicio.js': () => import(...) } */
const logicas = import.meta.glob('./logica/paginas/*.js');

let primeraCarga = true;
let paginaActual = null;

function marcarCookiesGuardadas() {
  try {
    if (localStorage.getItem('onda_cookies_v1')) document.documentElement.dataset.cookies = 'guardadas';
  } catch (e) { /* almacenamiento no disponible */ }
}

/** La estela recorre el logo al entrar en la web y cada vez que se vuelve al inicio. */
function animarLogo(app) {
  if (!(primeraCarga || app.dataset.pagina === 'inicio')) return;
  primeraCarga = false;
  const svg = app.querySelector('header svg.ondalogo');
  if (!svg) return;
  try { new OndaLogoIgnite(svg).play(1); } catch (error) { console.error(error); }
}

/** Onda de fondo (svg.ondabg), si la página la tiene: se repite cada 6 s. */
function animarFondo(app) {
  const svg = app.querySelector('svg.ondabg');
  if (!svg) return null;
  let temporizador = 0;
  const animacion = new OndaLogoIgnite(svg);
  animacion.onDone = () => {
    temporizador = setTimeout(() => { if (document.contains(svg)) animacion.play(0.7); }, 6000);
  };
  temporizador = setTimeout(() => animacion.play(0.7), 900);
  return () => { clearTimeout(temporizador); animacion.stop(); };
}

async function montarPagina() {
  const app = document.getElementById('app');
  if (!app) return;
  const limpiezas = [];
  paginaActual = { desmontar: () => limpiezas.forEach((limpiar) => limpiar && limpiar()) };

  limpiezas.push(conectarMenu(app));
  animarLogo(app);
  limpiezas.push(animarFondo(app));
  limpiezas.push(iniciarMapasTejado(app));

  const cargar = logicas[`./logica/paginas/${app.dataset.logica}.js`];
  if (!cargar) { console.error(`No existe la lógica «${app.dataset.logica}»`); return; }
  const { default: Logica } = await cargar();
  if (document.getElementById('app') !== app) return; // se navegó mientras cargaba

  // Como en el diseño original, cada cambio de estado devuelve los efectos de ratón
  // (foto de la cabecera y puntos de la ilustración) a su posición inicial.
  const efectosRaton = [...app.querySelectorAll('[data-ev-mousemove], [data-ev-mousemove] circle[data-x]')]
    .filter((el) => !el.hasAttribute('data-b-style'))
    .map((el) => [el, el.getAttribute('style')]);
  const reiniciarEfectosRaton = () => {
    for (const [el, estilo] of efectosRaton) {
      if (el.getAttribute('style') === estilo) continue;
      if (estilo === null) el.removeAttribute('style'); else el.setAttribute('style', estilo);
    }
  };

  const pagina = new Logica({ idioma: app.dataset.idioma });
  let valores = {};
  let pendiente = false;
  const ventanas = conectarVentanas(app);
  limpiezas.push(ventanas.desconectar);
  const pintar = () => {
    pendiente = false;
    try { valores = pagina.renderVals() || {}; } catch (error) { console.error(error); valores = {}; }
    reiniciarEfectosRaton();
    aplicarEnlaces(app, valores);
    ventanas.revisar();
  };
  pagina.alCambiar = () => {
    if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); }
  };
  pintar();
  limpiezas.push(conectarEventos(app, () => valores));
  if (pagina.componentDidMount) { try { pagina.componentDidMount(); } catch (error) { console.error(error); } }
}

document.addEventListener('astro:page-load', montarPagina);
document.addEventListener('astro:before-swap', () => {
  if (paginaActual) paginaActual.desmontar();
  paginaActual = null;
});
document.addEventListener('astro:after-swap', marcarCookiesGuardadas);
