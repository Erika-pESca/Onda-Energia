/**
 * Lógica de: Sobre Onda · Transparencia (/sobre-onda/transparencia/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaTransparencia extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, t: 0, i: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 3; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '260px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const t = this.state.t;
    for (let k = 0; k < 3; k++) { const on = k === t; v['t' + k] = () => { if (this.state.t !== k) this.setState({ t: k }); }; v['tS' + k] = on ? 'true' : 'false';
      v['tO' + k] = on ? 1 : 0.45; v['tK' + k] = on ? 1.03 : 1; v['tT' + k] = on ? 'display:block' : 'display:none'; }
    const ii = this.state.i;
    for (let k = 0; k < 5; k++) { const on = k === ii; v['i' + k] = () => { if (this.state.i !== k) this.setState({ i: k }); }; v['iS' + k] = on ? 'true' : 'false';
      v['iO' + k] = on ? 1 : 0.55; v['iX' + k] = on ? '6px' : '0px'; v['iZ' + k] = on ? 'background:#fff;box-shadow:0 16px 30px -22px rgba(22,50,58,.5)' : 'background:transparent'; }
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {}, "home": false, "auto": null})); return v; } }
