/**
 * Lógica de: Pymes · Tarifas de gas (/pymes/gas/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaPymesGas extends ComponenteBase {
  constructor(props){ super(props); this.state = { m: 0, f: 0 }; }
  renderVals() { const v = {};
    const m = this.state.m;
    for (let i = 0; i < 2; i++) { const on = i === m;
      v['m' + i] = () => this.setState({ m: i }); v['mS' + i] = on ? 'true' : 'false';
      v['mB' + i] = 'height:48px;padding:0 22px;border-radius:999px;border:0;cursor:pointer;font:600 15px Outfit,sans-serif;transition:background .3s,color .3s;' + (on ? 'background:#3D2213;color:#fff' : 'background:transparent;color:#3D2213');
      v['mT' + i] = on ? 'display:block' : 'display:none'; v['mO' + i] = on ? 1 : 0;
    }

    for (let i = 0; i < 2; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '260px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#EB701C 0%,#C9521A 45%,#B03F0E 100%);color:#fff;transform:rotate(45deg)' : 'background:#FCEBDF;color:#B03F0E';
    }

    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this, 'gas')); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"0": "1", "2": "1"}}, "home": false, "auto": null}, 'gas')); return v; } }
