/**
 * Aviso y panel de cookies.
 * Devuelve los valores ({{ckB}}, {{ckP}}…) y manejadores (ckAccept, ckReject…) que usa
 * src/components/comun/Cookies.astro. La elección se guarda en localStorage («onda_cookies_v1»).
 */
import { temas } from '../../../data/temas.js';

export function logicaCookies(c, tema = 'luz') {
  const color = temas[tema];
  const K = 'onda_cookies_v1';
  if (c._ck === undefined) { let saved = null; try { saved = JSON.parse(window.localStorage.getItem(K) || 'null'); } catch (e) { saved = null; }
    c._ck = saved; c._ckOpen = false; c._ckTop = 140; c._ckA = saved ? !!saved.a : true; c._ckM = saved ? !!saved.m : true; }
  const R = () => c.setState({ _ckr: Date.now() });
  const save = (a, m) => { c._ck = { a, m }; c._ckA = a; c._ckM = m; c._ckOpen = false; try { window.localStorage.setItem(K, JSON.stringify(c._ck)); } catch (e) {} R(); };
  const sw = (on) => 'position:relative;flex:none;width:60px;height:34px;border-radius:999px;border:0;cursor:pointer;transition:background .25s;background:' + (on ? color.acento : color.interruptorApagado);
  const kn = (on) => 'position:absolute;top:3px;left:' + (on ? '29px' : '3px') + ';width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:left .25s';
  return {
    ckB: (!c._ck && !c._ckOpen) ? 'display:block' : 'display:none', ckP: c._ckOpen ? 'display:block' : 'display:none', ckTop: c._ckTop + 'px',
    ckAccept: () => save(true, true), ckReject: () => save(false, false), ckSave: () => save(c._ckA, c._ckM),
    ckOpen: (e) => { let top = 140; let rootEl = null; try { const r = e.currentTarget.getBoundingClientRect(); rootEl = e.currentTarget.closest('[data-root]'); const rr = rootEl.getBoundingClientRect(); const z = (rootEl.currentCSSZoom) || parseFloat(getComputedStyle(document.getElementById('app') || document.body).zoom) || 1; top = Math.max(110, (r.top - rr.top) / z - 560); } catch (x) {} c._ckTop = top; c._ckOpen = true; R(); if (rootEl) setTimeout(() => { try { const d = Array.from(rootEl.querySelectorAll('[role=dialog]')).find(x => x.offsetParent !== null); if (d) { const b = d.getBoundingClientRect(); if (b.top < 0 || b.bottom > window.innerHeight) d.scrollIntoView({ behavior: 'smooth', block: 'center' }); } } catch (x) {} }, 60); },
    ckClose: () => { c._ckOpen = false; R(); },
    ckTa: () => { c._ckA = !c._ckA; R(); }, ckTm: () => { c._ckM = !c._ckM; R(); },
    ckAa: c._ckA ? 'true' : 'false', ckMa: c._ckM ? 'true' : 'false', ckAs: sw(c._ckA), ckMs: sw(c._ckM), ckAk: kn(c._ckA), ckMk: kn(c._ckM) }; }
