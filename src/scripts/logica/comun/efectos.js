/**
 * Efectos de ratón.
 *   efectoHero(): desplaza la foto de la cabecera (variables CSS --px / --py).
 *   efectoPuntos(): aparta los puntos de la ilustración «onda de puntos» al pasar el ratón.
 */

export function efectoHero() { return {
  hvmm: (e) => { const el = e.currentTarget; const r = el.getBoundingClientRect();
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3)); },
  hvml: (e) => { e.currentTarget.style.setProperty('--px', '0'); e.currentTarget.style.setProperty('--py', '0'); } }; }

export function efectoPuntos() { const thr = (el, fn) => { if (el._raf) return; el._raf = requestAnimationFrame(() => { el._raf = 0; fn(); }); };
  return {
  pvm: (e) => { const host = e.currentTarget; const svg = host.querySelector('svg'); const cx = e.clientX, cy = e.clientY;
    thr(host, () => { const r = svg.getBoundingClientRect(); const vb = svg.viewBox.baseVal; const mx = (cx - r.left) / r.width * vb.width, my = (cy - r.top) / r.height * vb.height; const R = 130;
      (host._c || (host._c = Array.from(svg.querySelectorAll('circle')))).forEach(c => { const dx = +c.dataset.x - mx, dy = +c.dataset.y - my; const d = Math.hypot(dx, dy);
        if (d < R) { const f = (1 - d / R) * 60 / (d || 1); c.style.transform = 'translate(' + (dx * f).toFixed(1) + 'px,' + (dy * f).toFixed(1) + 'px)'; } else if (c.style.transform) c.style.transform = ''; }); }); },
  pvl: (e) => { (e.currentTarget._c || []).forEach(c => { c.style.transform = ''; }); } }; }
