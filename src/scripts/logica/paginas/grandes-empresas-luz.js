/**
 * Lógica de: Grandes empresas · Tarifas de luz (/grandes-empresas/luz/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaGrandesEmpresasLuz extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, k: 0, o: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 2; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '260px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const k = this.state.k;
    for (let i = 0; i < 3; i++) { const on = i === k; v['k' + i] = () => this.setState({ k: i }); v['kS' + i] = on ? 'true' : 'false';
      v['kB' + i] = 'height:48px;padding:0 22px;border-radius:999px;border:0;cursor:pointer;font:600 15px Outfit,sans-serif;transition:background .3s,color .3s;' + (on ? 'background:#16323A;color:#fff' : 'background:transparent;color:#16323A');
      v['kT' + i] = on ? 'display:block' : 'display:none'; v['kO' + i] = on ? 1 : 0; }
    const o = this.state.o;
    for (let i = 0; i < 5; i++) { const on = i === o; v['o' + i] = () => { if (this.state.o !== i) this.setState({ o: i }); }; v['oS' + i] = on ? 'true' : 'false';
      v['oZ' + i] = on ? 'background:#fff;box-shadow:0 24px 48px -30px rgba(22,50,58,.45),inset 4px 0 0 #318B9C' : 'background:rgba(255,255,255,.55)';
      v['oN' + i] = on ? 'background:#16323A;color:#fff' : 'background:#fff;color:#26707D'; v['oH' + i] = on ? '160px' : '0px'; }
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"0": "0", "2": "2"}}, "home": false, "auto": null})); return v; } }
