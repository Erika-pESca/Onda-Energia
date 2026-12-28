/**
 * Formularios emergentes de varios pasos:
 *   E = Revisa tu factura · A = Calcula tu tejado · C = CAEs · K = Quiero colaborar.
 * CFG.forms: formularios presentes en la página · CFG.pre: respuestas preseleccionadas ·
 * CFG.home: selector de segmento del inicio · CFG.auto: formulario abierto al cargar.
 */
import { temas } from '../../../data/temas.js';
import { textoLogica } from '../../../i18n/logica.js';

export function logicaFormularios(c, CFG, tema = 'luz') {
  const color = temas[tema];
  const META = {"E": [{"kind": "choice", "n": 3}, {"kind": "choice", "n": 2}, {"kind": "choice", "n": 4, "sub": ["1", "2"]}, {"kind": "upload"}, {"kind": "data"}], "A": [{"kind": "choice", "n": 4}, {"kind": "choice", "n": 3}, {"kind": "upload"}, {"kind": "map"}, {"kind": "data"}], "C": [{"kind": "choice", "n": 3}, {"kind": "choice", "groups": [5, 5, 5]}, {"kind": "choice", "n": 3, "date": true}, {"kind": "upload"}, {"kind": "data"}], "K": [{"kind": "choice", "n": 6}, {"kind": "choice", "n": 2}, {"kind": "data"}]};
  if (!c._fm) { c._fm = { open: null, s: 0, a: {}, done: 0, err: 0, top: 120, fn: '' }; c._hs = '0';
    if (CFG.auto) { c._fm.open = CFG.auto; c._fm.top = 150; } }
  const fm = c._fm; const R = () => c.setState({ _fmr: Date.now() });
  const firstStep = (F, a) => { const M = META[F]; for (let i = 0; i < M.length; i++) { if (M[i].kind !== 'choice') return i; if (a[i] == null) return i; if (M[i].sub && M[i].sub.indexOf(a[i]) >= 0 && a[i + 's'] == null) return i; } return 0; };
  const v = { fmTop: fm.top + 'px' };
  const zf = (el) => (el && el.currentCSSZoom) || parseFloat(getComputedStyle(document.getElementById('app') || document.body).zoom) || 1; const showDlg = (root) => setTimeout(() => { try { const d = Array.from(root.querySelectorAll('[role=dialog]')).find(x => x.offsetParent !== null); if (d) { const b = d.getBoundingClientRect(); if (b.top < 0 || b.bottom > window.innerHeight) d.scrollIntoView({ behavior: 'smooth', block: 'center' }); } } catch (x) {} }, 60); const openF = (F) => (e) => { let top = 120; let rootEl = null; try { const r = e.currentTarget.getBoundingClientRect(); const root = e.currentTarget.closest('[data-root]'); rootEl = root; const rr = root.getBoundingClientRect(); top = Math.max(110, (r.top - rr.top) / zf(root) - 260); } catch (x) {}
    const a = Object.assign({}, (CFG.pre || {})[F] || {}); if (F === 'E' && CFG.home) a[0] = c._hs;
    c._fm = { open: F, s: firstStep(F, a), a, done: 0, err: 0, top, fn: '' }; R(); if (rootEl) showDlg(rootEl); };
  v.fmClose = () => { c._fm.open = null; R(); };
  ['E','A','C','K'].forEach(F => { v['fmOpen' + F] = openF(F); });
  (CFG.forms || []).forEach(F => { const M = META[F]; const on = fm.open === F; const a = fm.a; const s = fm.s; const N = M.length;
    v[F + '_ov'] = on ? 'display:block' : 'display:none'; v[F + '_fm'] = on && !fm.done ? 'display:block' : 'display:none'; v[F + '_dn'] = on && fm.done ? 'display:block' : 'display:none';
    v[F + '_pb'] = fm.done ? 'display:none' : 'display:block'; v[F + '_ps'] = fm.done ? 'display:none' : 'font-size:17px;color:' + color.textoSecundario;
    v[F + '_n'] = s + 1; v[F + '_pw'] = Math.round((s + 1) / N * 100) + '%';
    for (let i = 0; i < N; i++) { const m = M[i]; v[F + '_st' + i] = s === i ? 'display:block' : 'display:none';
      const keys = []; if (m.groups) m.groups.forEach((g, gi) => { for (let j = 0; j < g; j++) keys.push('' + gi + j); }); else for (let j = 0; j < (m.n || 0); j++) keys.push('' + j);
      keys.forEach(k => { const sel = a[i] === k; v[F + '_oc' + i + '_' + k] = () => { const na = Object.assign({}, c._fm.a); na[i] = k; if (!(m.sub && m.sub.indexOf(k) >= 0)) delete na[i + 's']; c._fm.a = na; R(); };
        v[F + '_op' + i + '_' + k] = sel ? 'true' : 'false';
        v[F + '_os' + i + '_' + k] = 'display:flex;align-items:center;gap:18px;width:100%;min-height:118px;padding:20px 24px;border-radius:22px;cursor:pointer;background:' + (sel ? color.fondoSeleccion : '#fff') + ';border:2px solid ' + (sel ? color.acento : color.bordeSuave) + ';box-shadow:' + (sel ? '0 0 0 4px ' + color.halo : 'none') + ';transition:border-color .2s,background .2s';
        v[F + '_rd' + i + '_' + k] = 'flex:none;width:30px;height:30px;border-radius:50%;box-sizing:border-box;border:2px solid ' + (sel ? color.acento : color.interruptorApagado) + ';background:' + (sel ? 'radial-gradient(circle,' + color.acento + ' 42%,#fff 46%)' : '#fff'); });
      if (m.sub) { v[F + '_sb' + i] = m.sub.indexOf(a[i]) >= 0 ? 'display:block' : 'display:none';
        for (let j = 0; j < 3; j++) { const k = 's' + j; const sel = a[i + 's'] === k; v[F + '_oc' + i + '_' + k] = () => { const na = Object.assign({}, c._fm.a); na[i + 's'] = k; c._fm.a = na; R(); };
          v[F + '_op' + i + '_' + k] = sel ? 'true' : 'false'; v[F + '_os' + i + '_' + k] = 'height:50px;border-radius:14px;cursor:pointer;font:700 15px Outfit,sans-serif;color:' + color.tinta + ';background:#fff;border:2px solid ' + (sel ? '#B03F0E' : 'rgba(176,63,14,.25)'); } }
      if (m.groups) m.groups.forEach((g, gi) => { v[F + '_gr' + i + '_' + gi] = (a[0] === '' + gi) ? 'display:block' : 'display:none'; });
      if (m.date) v[F + '_dt' + i] = (a[i] && a[i] !== '0') ? 'display:block' : 'display:none'; }
    const cur = M[s] || {}; let ok = true; if (cur.kind === 'choice') { ok = a[s] != null; if (ok && cur.sub && cur.sub.indexOf(a[s]) >= 0) ok = a[s + 's'] != null; }
    const isData = cur.kind === 'data';
    v[F + '_nx'] = () => { const ff = c._fm; const mm = M[ff.s]; let okk = true; if (mm.kind === 'choice') { okk = ff.a[ff.s] != null; if (okk && mm.sub && mm.sub.indexOf(ff.a[ff.s]) >= 0) okk = ff.a[ff.s + 's'] != null; } if (!okk) return; ff.s = Math.min(ff.s + 1, N - 1); R(); };
    v[F + '_bk'] = () => { c._fm.s = Math.max(0, c._fm.s - 1); R(); };
    v[F + '_bkS'] = 'background:none;border:0;padding:0;cursor:pointer;font:600 16px Outfit,sans-serif;color:' + color.tinta + ';visibility:' + (s > 0 ? 'visible' : 'hidden');
    v[F + '_nxS'] = isData ? 'display:none' : 'display:inline-flex;align-items:center;height:60px;padding:0 34px;border-radius:999px;border:0;cursor:' + (ok ? 'pointer' : 'not-allowed') + ';font:800 18px Sora,sans-serif;' + (ok ? 'background:#B03F0E;color:#fff;box-shadow:0 14px 30px -14px rgba(176,63,14,.7)' : 'background:' + color.bordeSuave + ';color:#8A9A9F');
    v[F + '_sdS'] = isData ? 'display:inline-flex;align-items:center;height:60px;padding:0 36px;border-radius:999px;border:0;cursor:pointer;font:800 18px Sora,sans-serif;background:#B03F0E;color:#fff' : 'display:none';
    v[F + '_send'] = (e) => { const root = e.currentTarget.closest('[role=dialog]'); const p = root && root.querySelector('input[data-priv]'); if (p && !p.checked) { c._fm.err = 1; R(); return; } c._fm.done = 1; c._fm.err = 0; R(); };
    v[F + '_err'] = fm.err ? 'display:block;margin:2px 0 0;font-size:14px;font-weight:700;color:#B03F0E' : 'display:none';
    v[F + '_file'] = (e) => { const f = e && e.target && e.target.files && e.target.files[0]; c._fm.fn = f ? f.name : ''; R(); };
    v[F + '_fn'] = fm.fn ? textoLogica(c.props.idioma, 'formularios.archivo').replace('{nombre}', fm.fn) : ''; v[F + '_fnS'] = fm.fn ? 'display:inline-block;margin-top:14px;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid ' + color.bordeArchivo + ';font-size:14.5px;font-weight:600;color:' + color.tinta : 'display:none';
    v[F + '_emp'] = a[2] === '0' ? 'display:none' : 'display:block'; v[F + '_rs2'] = a[1] === '1' ? 'display:block' : 'display:none';
  });
  if (CFG.home) { ['0','1','2'].forEach(k => { const on = c._hs === k; v['hs' + k] = () => { c._hs = k; R(); };
    v['hsS' + k] = 'display:inline-flex;align-items:center;gap:9px;height:48px;padding:0 18px;border-radius:999px;cursor:pointer;font:500 15.5px Outfit,sans-serif;' + (on ? 'background:' + color.tinta + ';color:#fff;border:1.5px solid ' + color.tinta : 'background:#fff;color:' + color.tinta + ';border:1.5px solid ' + color.grisBoton);
    v['hsD' + k] = 'width:14px;height:14px;border-radius:50%;box-sizing:border-box;' + (on ? 'border:2px solid #fff;background:radial-gradient(circle,#EB701C 45%,transparent 50%)' : 'border:2px solid ' + color.grisBoton); v['hsP' + k] = on ? 'true' : 'false'; }); }
  return v; }
