/**
 * Lógica de: Administradores de fincas y multipunto (/comunidades/administradores-de-fincas/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';

export default class PaginaComunidadesAdministradoresDeFincas extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, a: 0 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 3; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '260px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const a = this.state.a;
    for (let i = 0; i < 2; i++) { const on = i === a; v['a' + i] = () => this.setState({ a: i }); v['aS' + i] = on ? 'true' : 'false';
      v['aB' + i] = 'height:48px;padding:0 22px;border-radius:999px;border:0;cursor:pointer;font:600 15px Outfit,sans-serif;transition:background .3s,color .3s;' + (on ? 'background:#16323A;color:#fff' : 'background:transparent;color:#16323A');
      v['aT' + i] = on ? 'display:block' : 'display:none'; }
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"2": "3"}}, "home": false, "auto": null})); return v; } }
