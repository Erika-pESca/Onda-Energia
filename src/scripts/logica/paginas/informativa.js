/**
 * Lógica de: Atención al cliente (/atencion-al-cliente/), 404 · página no encontrada (/404.html), Gracias · autoconsumo (/gracias/autoconsumo/), Gracias · CAEs (/gracias/caes/), Gracias · colaboradores (/gracias/colaboradores/), Gracias · energía (/gracias/energia/), Gracias · Zona Onda (/gracias/zona-onda/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero, efectoPuntos } from '../comun/efectos.js';

export default class PaginaInformativa extends ComponenteBase { renderVals() { const v = {}; Object.assign(v, efectoHero(), efectoPuntos()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {}, "home": false, "auto": null})); return v; } }
