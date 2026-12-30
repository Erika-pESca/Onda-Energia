/**
 * Lógica de: Pymes · Tarifas de luz (/pymes/luz/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaPymesLuz extends ComponenteBase {
  constructor(props){ super(props); this.state = { m: 0, t: 0, r: 0, f: 0 }; }
  renderVals() { const v = {};
    const m = this.state.m;
    for (let i = 0; i < 2; i++) { const on = i === m;
      v['m' + i] = () => this.setState({ m: i }); v['mS' + i] = on ? 'true' : 'false';
      v['mB' + i] = 'height:48px;padding:0 22px;border-radius:999px;border:0;cursor:pointer;font:600 15px Outfit,sans-serif;transition:background .3s,color .3s;' + (on ? 'background:#16323A;color:#fff' : 'background:transparent;color:#16323A');
      v['mT' + i] = on ? 'display:block' : 'display:none'; v['mO' + i] = on ? 1 : 0;
    }

    const t = this.state.t;
    for (let i = 0; i < 2; i++) { const on = i === t;
      v['t' + i] = () => { if (this.state.t !== i) this.setState({ t: i }); }; v['tS' + i] = on ? 'true' : 'false';
      v['tZ' + i] = on ? 'background:#F4F9FA' : 'background:#fff'; v['tC' + i] = on ? '#26707D' : '#6A8B93'; v['tH' + i] = on ? '520px' : '0px';
    }
    const r = this.state.r;
    for (let i = 0; i < 4; i++) { const on = i === r;
      v['r' + i] = () => { if (this.state.r !== i) this.setState({ r: i }); }; v['rS' + i] = on ? 'true' : 'false';
      v['rZ' + i] = on ? 'background:#EAF3F5;box-shadow:inset 3px 0 0 #318B9C' : 'background:transparent';
      v['rN' + i] = on ? 'background:#16323A;color:#fff' : 'background:#EAF3F5;color:#26707D'; v['rT' + i] = on ? 'display:block' : 'display:none';
    }
    for (let i = 0; i < 3; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '520px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }

    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["A", "E"], "pre": {"E": {"0": "0", "2": "1"}}, "home": false, "auto": null})); return v; } }
