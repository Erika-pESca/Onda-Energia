/**
 * Lógica de: Grandes empresas · Auditoría energética (/grandes-empresas/auditoria-energetica/).
 * renderVals() traduce el estado (this.state) en los valores de los {{marcadores}} del HTML
 * y en los manejadores de eventos (data-ev-click, data-ev-mousemove…).
 */
import { ComponenteBase } from '../../motor/componente-base.js';
import { logicaCookies } from '../comun/cookies.js';
import { logicaFormularios } from '../comun/formularios.js';
import { efectoHero } from '../comun/efectos.js';
import { textoLogica } from '../../../i18n/logica.js';

export default class PaginaGrandesEmpresasAuditoriaEnergetica extends ComponenteBase {
  constructor(props){ super(props); this.state = { f: 0, q0: -1, q1: -1, q2: -1 }; }
  renderVals() { const v = {};
    for (let i = 0; i < 3; i++) { const on = this.state.f === i;
      v['ft' + i] = () => this.setState({ f: this.state.f === i ? -1 : i });
      v['fx' + i] = on ? 'true' : 'false';
      v['fh' + i] = on ? '520px' : '0px';
      v['fi' + i] = on ? 'background:linear-gradient(135deg,#3EADC7 0%,#318B9C 45%,#26707D 100%);color:#fff;transform:rotate(45deg)' : 'background:#EAF3F5;color:#26707D';
    }
    const N = [2, 2, 3];
    for (let i = 0; i < 3; i++) for (let j = 0; j < N[i]; j++) { const on = this.state['q' + i] === j;
      v['q' + i + '_' + j] = () => this.setState({ ['q' + i]: j }); v['qp' + i + '_' + j] = on ? 'true' : 'false';
      v['qs' + i + '_' + j] = 'height:44px;padding:0 20px;border-radius:999px;font:600 15px Outfit,sans-serif;border:1.5px solid ' + (on ? '#fff;background:#fff;color:#16323A' : 'rgba(255,255,255,.45);background:transparent;color:#fff'); }
    const a = this.state.q0, b = this.state.q1, c = this.state.q2;
    let t = textoLogica(this.props.idioma, 'auditoria.responde-a-las-tres-preguntas'), bg = 'rgba(255,255,255,.14)';
    if (a === 0 || b === 0) { t = textoLogica(this.props.idioma, 'auditoria.probablemente-obligada'); bg = 'linear-gradient(135deg,#EB701C,#B03F0E)'; }
    else if (a === 1 && b === 1 && c === 0) { t = textoLogica(this.props.idioma, 'auditoria.te-lo-confirmamos'); bg = 'linear-gradient(135deg,#3EADC7,#26707D)'; }
    else if (a === 1 && b === 1 && c === 2) { t = textoLogica(this.props.idioma, 'auditoria.te-lo-confirmamos'); bg = 'linear-gradient(135deg,#3EADC7,#26707D)'; }
    else if (a === 1 && b === 1 && c === 1) { t = textoLogica(this.props.idioma, 'auditoria.probablemente-no'); bg = 'linear-gradient(135deg,#7FD3E4,#318B9C)'; }
    v.resT = t; v.resBg = bg;
    Object.assign(v, efectoHero()); Object.assign(v, logicaCookies(this)); Object.assign(v, logicaFormularios(this, {"forms": ["E"], "pre": {"E": {"2": "2"}}, "home": false, "auto": null})); return v; } }
