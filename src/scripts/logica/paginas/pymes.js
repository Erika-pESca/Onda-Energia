/**
 * Lógica de: Pymes (/pymes/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaPymes extends ComponenteBase {
  constructor(props){ super(props); this.state = { s: 0, f: 0 }; }
  renderVals() {
    const v = {}; const s = this.state.s;
    for (let i = 0; i < 4; i++) { const on = i === s;
      v['sgo' + i] = () => { if (this.state.s !== i) this.setState({ s: i }); };
      v['ssel' + i] = on ? 'true' : 'false'; v['sfx' + i] = on ? '3 1 0' : '1 1 0';
      v['smh' + i] = on ? '200px' : '0px'; v['sop' + i] = on ? 1 : 0; v['stz' + i] = on ? '30px' : '21px'; v['sbx' + i] = '50%';
    }
    for (let i = 0; i < 5; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '260px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }

    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"2": "1"}}, "home": false, "auto": null})); return v;
  }
}
