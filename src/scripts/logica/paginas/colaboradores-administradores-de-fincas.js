/**
 * Lógica de: Colaboradores · Administradores de fincas (/colaboradores/administradores-de-fincas/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaColaboradoresAdministradoresDeFincas extends ComponenteBase { renderVals() { const v = {}; Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E", "K"], "pre": {"K": {"0": "1"}}, "home": false, "auto": null})); return v; } }
