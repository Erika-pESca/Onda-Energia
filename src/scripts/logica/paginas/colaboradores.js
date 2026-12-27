/**
 * Lógica de: Colaboradores (principal) (/colaboradores/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaColaboradores extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, p: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 3; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '260px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#D9621A 0%,#B03F0E 55%,#8E3209 100%);color:#fff;transform:rotate(45deg)' : 'background:rgba(255,255,255,.14);color:#FFFFFF';
    }
    const p = this.state.p;
    for (let i = 0; i < 5; i++) { const on = i === p; v['pg' + i] = () => { if (this.state.p !== i) this.setState({ p: i }); };
      v['ps' + i] = on ? 'true' : 'false'; v['pf' + i] = on ? '3 1 0' : '1 1 0'; v['pm' + i] = on ? '220px' : '0px'; v['po' + i] = on ? 1 : 0; v['pt' + i] = on ? '26px' : '18px'; }
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E", "K"], "pre": {}, "home": false, "auto": null})); return v; } }
