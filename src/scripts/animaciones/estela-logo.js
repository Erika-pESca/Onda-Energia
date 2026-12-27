/* Onda Energía · «La estela que enciende la marca» (v3.1, con paletas)
   Una estela de energía recorre la onda del isotipo, cruza el hueco hacia «onda» y sigue el canal
   de la n, la d y la a. Cada pieza del logotipo se enciende cuando la estela pasa a su lado:
   primero se dibuja su contorno luminoso y después se llena con su color exacto.
   - Sirve para el logo principal (color) y para el negativo (blanco): misma geometría a otra escala.
   - No redibuja el logo: los contornos usan los mismos trazados oficiales. Al terminar se retira
     todo lo añadido y el SVG vuelve a ser idéntico al original. */
export const OndaLogoIgnite = (function (global) {
  var NS = 'http://www.w3.org/2000/svg';
  var GESTURE = 'M3.5,113 C4.33,110.58 6.42,102.58 8.5,98.5 C10.58,94.42 12.92,90.83 16,88.5 C19.08,86.17 22.50,84.50 27,84.5 C31.50,84.50 37.50,87.42 43,88.5 C48.50,89.58 55.25,91.00 60,91 C64.75,91.00 68.17,90.17 71.5,88.5 C74.83,86.83 77.67,84.17 80,81 C82.33,77.83 83.83,73.25 85.5,69.5 C87.17,65.75 88.42,62.00 90,58.5 C91.58,55.00 93.00,51.33 95,48.5 C97.00,45.67 99.17,43.42 102,41.5 C104.83,39.58 108.33,37.67 112,37 C115.67,36.33 120.00,37.08 124,37.5 C128.00,37.92 132.33,38.25 136,39.5 C139.67,40.75 143.00,42.75 146,45 C149.00,47.25 151.67,50.17 154,53 C156.33,55.83 158.00,59.17 160,62 C162.00,64.83 164.00,67.33 166,70 C168.00,72.67 169.83,75.17 172,78 C174.17,80.83 175.67,84.00 179,87 C182.33,90.00 187.33,93.50 192,96 C196.67,98.50 201.83,100.58 207,102 C212.17,103.42 218.33,104.33 223,104.5 C227.67,104.67 231.33,103.67 235,103 C238.67,102.33 242.00,101.75 245,100.5 C248.00,99.25 250.33,97.25 253,95.5 C255.67,93.75 258.00,92.08 261,90 C264.00,87.92 267.50,85.33 271,83 C274.50,80.67 277.50,78.17 282,76 C286.50,73.83 292.33,71.33 298,70 C303.67,68.67 310.50,68.08 316,68 C321.50,67.92 326.67,68.33 331,69.5 C335.33,70.67 338.50,72.75 342,75 C345.50,77.25 348.83,80.33 352,83 C355.17,85.67 357.83,88.42 361,91 C364.17,93.58 367.67,96.25 371,98.5 C374.33,100.75 377.00,102.83 381,104.5 C385.00,106.17 390.17,107.67 395,108.5 C399.83,109.33 404.50,109.92 410,109.5 C415.50,109.08 422.17,107.83 428,106 C433.83,104.17 440.00,101.50 445,98.5 C450.00,95.50 454.17,91.33 458,88 C461.83,84.67 464.83,81.50 468,78.5 C471.17,75.50 475.50,71.42 477,70';                  // en coordenadas del logo principal (478.95 de ancho)
  var REF_W = 478.95;
  var BASE = 2.7;
  var T = { t0: 0.1, t1: 1.95, fadeIn: 0.3, out0: 1.9, out1: 2.3, settle0: 2.42, settle1: 2.58, clean: 2.64 };
  var IGN = { draw: 0.4, fillDelay: 0.08, fill: 0.34, glowHold: 0.22, glowFade: 0.3, wordDelay: 0.12 };
  var TAIL = 70;
  var RGB = { orange: [235, 112, 28], celeste: [62, 173, 199] };
  // Colores de marca de cada pieza, en el orden de los trazados del logo (idéntico en color y negativo)
  var BRAND = ['#318b9c','#318b9c','#318b9c','#318b9c','#318b9c','#318b9c','#318b9c','#318b9c','#318b9c','#eb701c','#3eadc7','#318b9c','#b03f0e','#5f6672','#5f6672','#5f6672','#5f6672','#5f6672','#5f6672','#5f6672'];
  function hex(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }

  function clamp01(p) { return p < 0 ? 0 : p > 1 ? 1 : p; }
  function easeIO(p) { p = clamp01(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function easeOut(p) { p = clamp01(p); return 1 - Math.pow(1 - p, 3); }
  function mix(a, b, k) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  var uid = 0;

  function OndaLogoIgnite(svg, opts) {
    opts = opts || {};
    this.svg = svg;
    this.original = svg.innerHTML;
    this.root = svg.querySelector(':scope > g');
    // Paleta (todas opcionales; por defecto, la v3 aprobada)
    this.trail = (opts.trail || [['#eb701c', 0.07], ['#3eadc7', 0.26]]).map(function (st) { return [hex(st[0]), st[1]]; });
    this.outline = opts.outline || '#3eadc7';      // color del contorno, o 'brand' = color de marca de cada pieza
    this.core = opts.core || '#ffffff';            // núcleo de la estela
    this.strands = opts.strands || [null, null];   // colores de las dos hebras (null = color de la estela)
    this.haloColor = opts.halo || null;            // halo de la cabeza (null = color de la estela)
    this.glow = opts.glow || 1;                    // intensidad del brillo de la estela
    this.outlineGlow = opts.outlineGlow || 1;      // brillo del contorno
    this.tint = !!opts.tint;                       // destello en el color de marca antes del color final
    this.brand = opts.brand || BRAND;
    this.mounted = false; this.raf = 0; this.speed = 1;
    this.onDone = null; this.onFrame = null;
  }

  OndaLogoIgnite.prototype.mount = function () {
    if (this.mounted) return;
    var id = 'oi' + (++uid), svg = this.svg, self = this;
    var vb = svg.getAttribute('viewBox').split(/\s+/).map(Number);
    var sc = vb[2] / REF_W; this.sc = sc;
    var k = (svg.getBoundingClientRect().height || vb[3]) / vb[3];       // px por unidad del SVG
    var kg = k * sc;                                                      // px por unidad del gesto
    function pxS(u, minPx) { return Math.max(u, minPx / k); }
    function pxG(u, minPx) { return Math.max(u, minPx / kg); }
    this.kg = kg;

    var defs = el('defs', { 'data-anim': '' }); svg.insertBefore(defs, svg.firstChild);
    var big = { filterUnits: 'userSpaceOnUse', x: '-60', y: '-60', width: String(vb[2] / sc + 120), height: String(vb[3] / sc + 120) };
    var glow = el('filter', Object.assign({ id: id + 'g' }, big), defs);
    el('feGaussianBlur', { stdDeviation: (pxG(2.6, 1.6) * this.glow).toFixed(2) }, glow);
    var glowS = el('filter', { id: id + 'h', filterUnits: 'userSpaceOnUse', x: String(vb[0] - 40), y: String(vb[1] - 40), width: String(vb[2] + 80), height: String(vb[3] + 80) }, defs);
    el('feGaussianBlur', { stdDeviation: (pxS(0.8, 0.6) * this.outlineGlow).toFixed(2), result: 'b' }, glowS);
    var fm = el('feMerge', {}, glowS); el('feMergeNode', { in: 'b' }, fm); el('feMergeNode', { in: 'SourceGraphic' }, fm);

    // Contornos luminosos (mismos trazados oficiales, solo trazo)
    this.outG = el('g', { 'data-anim': '', filter: 'url(#' + id + 'h)', 'pointer-events': 'none' });
    this.tintG = el('g', { 'data-anim': '', 'pointer-events': 'none' });
    svg.appendChild(this.tintG);
    svg.appendChild(this.outG);
    // Capa de la estela, en coordenadas del gesto
    this.fx = el('g', { 'data-anim': '', transform: 'scale(' + sc + ')', 'pointer-events': 'none' });
    svg.appendChild(this.fx);
    this.probe = el('path', { d: GESTURE, fill: 'none', stroke: 'none' }, this.fx);
    this.L = this.probe.getTotalLength();

    // Muestreo del gesto para saber cuándo pasa la estela junto a cada pieza
    var samples = [];
    for (var s = 0; s <= this.L; s += 2) { var q = this.probe.getPointAtLength(s); samples.push([s, q.x * sc, q.y * sc]); }
    var word = this.root.lastElementChild;                          // grupo «energía»
    var paths = Array.prototype.slice.call(this.root.querySelectorAll('path'));
    this.pieces = paths.map(function (p, idx) {
      var bc = self.brand[idx % self.brand.length];
      var b = p.getBBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2, best = 0, bd = 1e9;
      samples.forEach(function (sm) { var d = (sm[1] - cx) * (sm[1] - cx) + (sm[2] - cy) * (sm[2] - cy); if (d < bd) { bd = d; best = sm[0]; } });
      var t = self.timeAt(best) + (word && word.contains(p) ? IGN.wordDelay : 0);
      var tn = self.tint ? el('path', { d: p.getAttribute('d'), fill: bc, opacity: '0' }, self.tintG) : null;
      var o = el('path', { d: p.getAttribute('d'), fill: 'none', stroke: self.outline === 'brand' ? bc : self.outline, 'stroke-width': pxS(0.6, 0.55).toFixed(2), 'stroke-linejoin': 'round', pathLength: '1', 'stroke-dasharray': '0 1', opacity: '0' }, self.outG);
      p.setAttribute('opacity', '0');
      return { path: p, outline: o, tint: tn, t: t, peak: word && word.contains(p) ? 0.55 : 0.9 };
    });

    this.halo = el('g', { filter: 'url(#' + id + 'g)' }, this.fx);
    this.line = el('g', {}, this.fx);
    this.N = 14; this.segGlow = []; this.segCore = [];
    for (var i = 0; i < this.N; i++) {
      this.segGlow.push(el('polyline', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': pxG(5.5, 3).toFixed(2) }, this.halo));
      this.segCore.push(el('polyline', { fill: 'none', stroke: this.core, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, this.line));
    }
    this.strandA = el('polyline', { fill: 'none', 'stroke-width': pxG(0.8, 0.5).toFixed(2), 'stroke-linecap': 'round' }, this.line);
    this.strandB = el('polyline', { fill: 'none', 'stroke-width': pxG(0.8, 0.5).toFixed(2), 'stroke-linecap': 'round' }, this.line);
    this.headHalo = el('circle', { r: pxG(8, 4).toFixed(2) }, this.halo);
    this.head = el('circle', { r: pxG(2.6, 1.5).toFixed(2), fill: this.core }, this.line);
    this.coreW = [pxG(2.2, 1.1), pxG(0.5, 0.35)];
    this.mounted = true;
  };

  // Instante en que la cabeza de la estela llega a la longitud s del gesto
  OndaLogoIgnite.prototype.timeAt = function (s) {
    var p = s / this.L, lo = 0, hi = 1;
    for (var i = 0; i < 30; i++) { var m = (lo + hi) / 2; if (easeIO(m) < p) lo = m; else hi = m; }
    return T.t0 + (lo + hi) / 2 * (T.t1 - T.t0);
  };

  // Color de la estela según el punto del recorrido (paradas de la paleta)
  OndaLogoIgnite.prototype.colorAt = function (f) {
    var st = this.trail;
    if (st.length === 1 || f <= st[0][1]) return mix(st[0][0], st[0][0], 0);
    for (var i = 1; i < st.length; i++) {
      if (f <= st[i][1]) return mix(st[i - 1][0], st[i][0], (f - st[i - 1][1]) / (st[i][1] - st[i - 1][1]));
    }
    return mix(st[st.length - 1][0], st[st.length - 1][0], 0);
  };

  OndaLogoIgnite.prototype.unmount = function () {
    if (!this.mounted) return;
    var nodes = this.svg.querySelectorAll('[data-anim]');
    for (var i = 0; i < nodes.length; i++) nodes[i].parentNode.removeChild(nodes[i]);
    this.pieces.forEach(function (pc) { pc.path.removeAttribute('opacity'); });
    this.mounted = false;
  };

  OndaLogoIgnite.prototype.pt = function (s) { return this.probe.getPointAtLength(Math.max(0, Math.min(this.L, s))); };

  OndaLogoIgnite.prototype.render = function (t) {
    if (t >= T.clean) { this.unmount(); return; }
    this.mount();
    var L = this.L, p = easeIO((t - T.t0) / (T.t1 - T.t0)), s = L * p;
    var settle = easeOut((t - T.settle0) / (T.settle1 - T.settle0));

    // Ignición de cada pieza: contorno que se dibuja y relleno exacto
    this.pieces.forEach(function (pc) {
      var u = t - pc.t;
      var draw = easeOut(u / IGN.draw);
      var fill = Math.max(easeOut((u - IGN.fillDelay) / IGN.fill), settle);
      var glowOp = pc.peak * clamp01(u * 8) * (1 - clamp01((u - IGN.glowHold) / IGN.glowFade)) * (1 - settle);
      pc.outline.setAttribute('stroke-dasharray', draw.toFixed(4) + ' 1');
      pc.outline.setAttribute('opacity', (u > 0 ? glowOp : 0).toFixed(3));
      pc.path.setAttribute('opacity', (u > 0 || settle > 0 ? fill : 0).toFixed(3));
      if (pc.tint) {
        var tOp = fill * (1 - easeOut((u - IGN.fillDelay - IGN.fill * 0.5) / 0.5)) * (1 - settle);
        pc.tint.setAttribute('opacity', (u > 0 ? tOp : 0).toFixed(3));
      }
    });

    // Estela
    var a = Math.min(easeOut(t / T.fadeIn), 1 - easeOut((t - T.out0) / (T.out1 - T.out0)));
    var col = this.colorAt(s / L);
    var tail = Math.min(TAIL, s) * (1 - 0.6 * clamp01((t - T.out0) / (T.out1 - T.out0)));
    var N = this.N, i, j;
    for (i = 0; i < N; i++) {
      var s0 = s - tail * (i + 1) / N, s1 = s - tail * i / N, pts = [];
      for (j = 0; j <= 3; j++) { var q = this.pt(s1 + (s0 - s1) * j / 3); pts.push(q.x.toFixed(2) + ',' + q.y.toFixed(2)); }
      var f = Math.pow(1 - i / N, 1.6);
      this.segGlow[i].setAttribute('points', pts.join(' ')); this.segGlow[i].setAttribute('stroke', col);
      this.segGlow[i].setAttribute('opacity', (a * 0.55 * f).toFixed(3));
      this.segCore[i].setAttribute('points', pts.join(' '));
      this.segCore[i].setAttribute('stroke-width', (this.coreW[1] + (this.coreW[0] - this.coreW[1]) * f).toFixed(2));
      this.segCore[i].setAttribute('opacity', (a * f).toFixed(3));
    }
    var ph = t * 18, A = Math.max(2.2, 1.1 / this.kg), wl = 16, nA = [], nB = [], M = 28;
    for (i = 0; i <= M; i++) {
      var d = s - tail * i / M, q1 = this.pt(d), q2 = this.pt(d - 0.8);
      var dx = q1.x - q2.x, dy = q1.y - q2.y, m = Math.hypot(dx, dy) || 1;
      var w = Math.sin(d / wl * 2 * Math.PI - ph) * A * Math.sin(Math.PI * i / M) * (1 - i / M * 0.5);
      nA.push((q1.x - dy / m * w).toFixed(2) + ',' + (q1.y + dx / m * w).toFixed(2));
      nB.push((q1.x + dy / m * w).toFixed(2) + ',' + (q1.y - dx / m * w).toFixed(2));
    }
    this.strandA.setAttribute('points', nA.join(' ')); this.strandB.setAttribute('points', nB.join(' '));
    this.strandA.setAttribute('stroke', this.strands[0] || col); this.strandB.setAttribute('stroke', this.strands[1] || col);
    this.strandA.setAttribute('opacity', (a * 0.75).toFixed(3)); this.strandB.setAttribute('opacity', (a * 0.45).toFixed(3));
    var h = this.pt(s);
    this.head.setAttribute('cx', h.x.toFixed(2)); this.head.setAttribute('cy', h.y.toFixed(2)); this.head.setAttribute('opacity', a.toFixed(3));
    this.headHalo.setAttribute('cx', h.x.toFixed(2)); this.headHalo.setAttribute('cy', h.y.toFixed(2));
    this.headHalo.setAttribute('fill', this.haloColor || col); this.headHalo.setAttribute('opacity', (a * 0.6).toFixed(3));
  };

  OndaLogoIgnite.prototype.prepare = function () { this.stop(); this.render(0); };
  OndaLogoIgnite.prototype.play = function (speed) {
    var self = this; this.stop(); this.speed = speed || 1;
    var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { this.render(T.clean); this.finish(); return; }
    var start = null; this.render(0);
    function frame(now) {
      if (start === null) start = now;
      var t = (now - start) / 1000 * self.speed;
      self.render(t); if (self.onFrame) self.onFrame(t);
      if (t < BASE) self.raf = requestAnimationFrame(frame);
      else { self.raf = 0; self.render(BASE); self.finish(); }
    }
    this.raf = requestAnimationFrame(frame);
  };
  OndaLogoIgnite.prototype.stop = function () { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; };
  OndaLogoIgnite.prototype.seek = function (t) { this.stop(); this.render(t); if (this.onFrame) this.onFrame(t); };
  OndaLogoIgnite.prototype.isPristine = function () { return !this.mounted && this.svg.innerHTML === this.original; };
  OndaLogoIgnite.prototype.finish = function () { if (this.onDone) this.onDone(this.isPristine()); };
  /* Compara por píxeles el logo animado (ya terminado) con el SVG oficial.
     Devuelve una promesa con el número de píxeles distintos (0 = idéntico). */
  OndaLogoIgnite.prototype.pixelDiff = function (width) {
    var svg = this.svg, vb = svg.getAttribute('viewBox').split(/\s+/).map(Number);
    var w = width || 960, h = Math.round(w * vb[3] / vb[2]);
    function toImg(inner) {
      return new Promise(function (ok, ko) {
        var c = svg.cloneNode(false);
        c.setAttribute('width', w); c.setAttribute('height', h); c.removeAttribute('class'); c.removeAttribute('style');
        c.innerHTML = inner;
        var img = new Image();
        img.onload = function () { ok(img); }; img.onerror = ko;
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c));
      });
    }
    function pixels(img) {
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      var cx = cv.getContext('2d'); cx.drawImage(img, 0, 0);
      return cx.getImageData(0, 0, w, h).data;
    }
    return Promise.all([toImg(this.original), toImg(svg.innerHTML)]).then(function (r) {
      var a = pixels(r[0]), b = pixels(r[1]), diff = 0;
      for (var i = 0; i < a.length; i += 4) {
        if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || a[i + 3] !== b[i + 3]) diff++;
      }
      return { diff: diff, total: w * h };
    });
  };

  OndaLogoIgnite.DURATION = BASE;
  OndaLogoIgnite.GESTURE = GESTURE;
  return OndaLogoIgnite;
})(typeof window !== 'undefined' ? window : globalThis);
