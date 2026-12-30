/**
 * Lógica de: Hogares · Tarifas de luz (/hogares/luz/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';
import { textoLogica } from '../../../i18n/logica.js';

export default class PaginaHogaresLuz extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, m: 0, d: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 2; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '520px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const m = this.state.m;
    for (let i = 0; i < 2; i++) { const on = i === m;
      v['m' + i] = () => this.setState({ m: i }); v['mS' + i] = on ? 'true' : 'false';
      v['mB' + i] = 'height:48px;padding:0 22px;border-radius:999px;border:0;cursor:pointer;font:600 15px Outfit,sans-serif;transition:background .3s,color .3s;' + (on ? 'background:#16323A;color:#fff' : 'background:transparent;color:#16323A');
      v['mT' + i] = on ? 'display:block' : 'display:none'; v['mO' + i] = on ? 1 : 0;
    }
    const d = this.state.d;
    for (let i = 0; i < 2; i++) { const on = i === d; v['d' + i] = () => this.setState({ d: i }); v['dS' + i] = on ? 'true' : 'false';
      v['dB' + i] = 'height:40px;padding:0 16px;border-radius:999px;border:0;cursor:pointer;font:600 13.5px Outfit,sans-serif;' + (on ? 'background:#16323A;color:#fff' : 'background:transparent;color:#16323A');
      v['dO' + i] = on ? 1 : 0; }
    v.dL = d === 0 ? textoLogica(this.props.idioma, 'hogares-luz.de-lunes-a-viernes') : textoLogica(this.props.idioma, 'hogares-luz.todo-el-dia-en-valle');
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"0": "0", "2": "0"}}, "home": false, "auto": null})); return v; } }
