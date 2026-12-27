/**
 * Lógica de: Declaración de accesibilidad (/legal/accesibilidad/), Aviso legal (/legal/aviso-legal/), Condiciones generales de contratación (/legal/condiciones-de-contratacion/), Política de cookies (/legal/cookies/), Política de privacidad (/legal/privacidad/), Condiciones y fichas de tarifas (/legal/condiciones-de-tarifas/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';

export default class PaginaLegal extends ComponenteBase { renderVals() { const v = {}; Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {}, "home": false, "auto": null})); return v; } }
