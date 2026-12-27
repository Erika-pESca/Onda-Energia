/**
 * Lógica de: Colaboradores · Empresas de servicios (/colaboradores/empresas-de-servicios/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaColaboradoresEmpresasDeServicios extends ComponenteBase { renderVals() { const v = {}; Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E", "K"], "pre": {"K": {"0": "5"}}, "home": false, "auto": null})); return v; } }
