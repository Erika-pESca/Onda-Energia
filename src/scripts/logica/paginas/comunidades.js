/**
 * Lógica de: Comunidades (/comunidades/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaComunidades extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, b: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 4; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '260px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const b = this.state.b;
    for (let i = 0; i < 4; i++) { const on = i === b; v['b' + i] = () => { if (this.state.b !== i) this.setState({ b: i }); };
      v['bs' + i] = on ? 'background:linear-gradient(135deg,#EB701C,#B03F0E)' : 'background:rgba(38,112,125,.85)';
      v['bt' + i] = on ? 'display:block' : 'display:none';
      v['bb' + i] = 'height:40px;padding:0 16px;border-radius:999px;font:600 14px Outfit,sans-serif;cursor:pointer;border:1.5px solid ' + (on ? '#fff;background:#fff;color:#16323A' : 'rgba(255,255,255,.4);background:transparent;color:#fff'); }
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"2": "3"}}, "home": false, "auto": null})); return v; } }
