/**
 * Lógica de: Grandes empresas · Tarifas de gas (/grandes-empresas/gas/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaGrandesEmpresasGas extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 2; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '520px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#EB701C 0%,#C9521A 45%,#B03F0E 100%);color:#fff;transform:rotate(45deg)' : 'background:#FCEBDF;color:#B03F0E';
    }
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this, 'gas')); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"0": "1", "2": "2"}}, "home": false, "auto": null}, 'gas')); return v; } }
