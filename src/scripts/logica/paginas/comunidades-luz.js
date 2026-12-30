/**
 * Lógica de: Comunidades · Tarifas de luz (/comunidades/luz/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaComunidadesLuz extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, o: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 3; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '520px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const o = this.state.o;
    for (let i = 0; i < 4; i++) { const on = i === o; v['o' + i] = () => { if (this.state.o !== i) this.setState({ o: i }); }; v['oS' + i] = on ? 'true' : 'false';
      v['oZ' + i] = on ? 'background:#fff;box-shadow:0 24px 48px -30px rgba(22,50,58,.45),inset 4px 0 0 #318B9C' : 'background:#F4F9FA';
      v['oN' + i] = on ? 'background:#16323A;color:#fff' : 'background:#fff;color:#26707D'; v['oH' + i] = on ? '520px' : '0px'; }
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"0": "0", "2": "3"}}, "home": false, "auto": null})); return v; } }
