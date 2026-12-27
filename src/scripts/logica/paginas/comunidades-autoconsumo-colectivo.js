/**
 * Lógica de: Comunidades · Autoconsumo colectivo (/comunidades/autoconsumo-colectivo/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaComunidadesAutoconsumoColectivo extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, r: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 2; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '260px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const SH = [[100, 100, 100, 100, 100, 100], [80, 140, 60, 120, 90, 110], [170, 90, 90, 80, 80, 90]]; const r = this.state.r;
    for (let i = 0; i < 3; i++) { const on = i === r; v['r' + i] = () => this.setState({ r: i }); v['rS' + i] = on ? 'true' : 'false';
      v['rB' + i] = 'height:42px;padding:0 18px;border-radius:999px;cursor:pointer;font:600 14.5px Outfit,sans-serif;border:1.5px solid ' + (on ? '#16323A;background:#16323A;color:#fff' : '#D5E3E6;background:#fff;color:#16323A'); }
    for (let i = 0; i < 6; i++) v['rh' + i] = SH[r][i];
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["A", "E"], "pre": {"A": {"0": "1"}}, "home": false, "auto": null})); return v; } }
