/**
 * Lógica de: Inicio (/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';

export default class PaginaInicio extends ComponenteBase {
  constructor(props){ super(props); this.state = { a: 0, p: 0, q: 0, r: -1 }; }
  renderVals() {
    const a = this.state.a; const v = {};
    for (let i = 0; i < 4; i++) {
      const on = i === a;
      v['go' + i] = () => { if (this.state.a !== i) this.setState({ a: i }); };
      v['sel' + i] = on ? 'true' : 'false';
      v['fx' + i] = on ? '3.4 1 0' : '1 1 0';
      v['mh' + i] = on ? '520px' : '0px';
      v['op' + i] = on ? 1 : 0;
      v['dim' + i] = on ? 0 : 0.18;
      v['tsz' + i] = on ? '32px' : '22px';
    }
    const p = this.state.p; const POS = ["6% 62%", "48% 56%", "94% 56%"];
    for (let i = 0; i < 3; i++) {
      const on = i === p;
      v['pgo' + i] = () => { if (this.state.p !== i) this.setState({ p: i }); };
      v['psel' + i] = on ? 'true' : 'false';
      v['pbar' + i] = on ? '#3EADC7' : 'rgba(255,255,255,.25)';
      v['pto' + i] = on ? 1 : 0.72;
      v['pmh' + i] = on ? '520px' : '0px';
      v['pop' + i] = on ? 1 : 0;
      v['pdot' + i] = 'display:block;height:8px;border-radius:999px;transition:width .3s;' + (on ? 'width:28px;background:#fff' : 'width:8px;background:rgba(255,255,255,.55)');
    }
    v.ppos = POS[p];
    for (let i = 0; i < 4; i++) { const on = this.state.q === i;
      v['qt' + i] = () => this.setState({ q: this.state.q === i ? -1 : i });
      v['qx' + i] = on ? 'true' : 'false';
      v['qh' + i] = on ? '520px' : '0px';
      v['qi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    for (let i = 0; i < 3; i++) { const on = this.state.r === i;
      v['rt' + i] = () => this.setState({ r: this.state.r === i ? -1 : i });
      v['rx' + i] = on ? 'true' : 'false';
      v['rh' + i] = on ? '520px' : '0px';
      v['ri' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }

    Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["A", "E", "K"], "pre": {}, "home": false, "auto": null})); return v;
  }
}
