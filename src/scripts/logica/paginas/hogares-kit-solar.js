/**
 * Lógica de: Hogares · Kit solar (/hogares/kit-solar/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaHogaresKitSolar extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, k: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 3; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '520px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const k = this.state.k;
    for (let i = 0; i < 2; i++) { const on = i === k; v['k' + i] = () => this.setState({ k: i }); v['kS' + i] = on ? 'true' : 'false';
      v['kB' + i] = 'height:48px;padding:0 22px;border-radius:999px;border:0;cursor:pointer;font:600 15px Outfit,sans-serif;' + (on ? 'background:#16323A;color:#fff' : 'background:transparent;color:#16323A');
      v['kT' + i] = on ? 'display:block' : 'display:none'; }
    v.kBg = k === 0 ? 'linear-gradient(180deg,#FCEBDF 0%,#F2A65A 100%)' : 'linear-gradient(180deg,#16323A 0%,#26707D 100%)';
    v.kOrb = k === 0 ? '#EB701C' : '#EAF3F5'; v.kBat = k === 0 ? 0 : 1;
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["A", "E"], "pre": {"A": {"0": "0"}}, "home": false, "auto": null})); return v; } }
