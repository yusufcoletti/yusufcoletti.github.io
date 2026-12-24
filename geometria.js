// Fondo de la página: una trama de figuras nazaríes. Cada sección tiene la suya
// y el scroll transforma una en otra: cambia el contorno de la figura y, a la vez,
// la red en la que se repite. Si la página no se mueve, el fondo tampoco.
{
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = t => t * t * (3 - 2 * t);
  const mix = (a, b, t) => a + (b - a) * t;
  const TAU = Math.PI * 2, R3 = Math.sqrt(3);

  // ---------- Contornos: vértices alrededor del origen, en una celda de lado 1 ----------
  const polar = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
  const star = (points, inner) =>
    Array.from({ length: points * 2 }, (_, k) => polar(k * Math.PI / points, k % 2 ? inner / 2 : .5));

  // Pajarita: triángulo con cada lado curvado hacia fuera y hacia dentro
  function bird() {
    const c = R3 / 6, v = [[-.5, c], [.5, c], [0, -R3 / 3]], out = [];
    v.forEach(([x, y], i) => {
      const [x2, y2] = v[(i + 1) % 3], a = Math.atan2(y2 - y, x2 - x);
      for (const [t, side] of [[.25, 1], [.75, -1]]) {   // arco de 60° sobre medio lado
        const q = R3 / 4 * side, from = a - side * Math.PI / 2;
        const cx = x + (x2 - x) * t - Math.sin(a) * q, cy = y + (y2 - y) * t + Math.cos(a) * q;
        for (let k = 0; k < 10; k++) {
          const [px, py] = polar(from + side * (k / 10 - .5) * Math.PI / 3, .5);
          out.push([cx + px, cy + py]);
        }
      }
    });
    return out;
  }
  // Flor de seis pétalos, trazada con compás
  const flower = () => Array.from({ length: 72 }, (_, k) => {
    const off = Math.abs((k + 6) % 12 - 6) * TAU / 72;
    return polar(k * TAU / 72, Math.cos(off + Math.PI / 6) / R3);
  });

  // Distancia del centro al borde en cada dirección
  function outline(points) {
    const v = points.map(([x, y]) => ({ x, y, a: (Math.atan2(y, x) + TAU) % TAU })).sort((p, q) => p.a - q.a);
    const reach = a => {
      let k = v.findIndex(p => p.a > a + 1e-9);
      if (k < 0) k = 0;
      const p = v[(k + v.length - 1) % v.length], q = v[k];
      const dx = q.x - p.x, dy = q.y - p.y;
      return (p.x * dy - p.y * dx) / (Math.cos(a) * dy - Math.sin(a) * dx);
    };
    return { angles: v.map(p => p.a), reach };
  }

  // size: separación entre figuras; hex: red de triángulos en vez de cuadrados;
  // round: su contorno no comparte simetría con las demás y se transforma pasando por el círculo
  const MOTIFS = {
    ocho: { size: 128, hex: 0, ...outline(star(8, .765)) },
    dieciseis: { size: 158, hex: 0, ...outline(star(16, .78)) },
    lucero: { size: 150, hex: 0, ...outline(star(8, .56)) },
    cuatro: { size: 118, hex: 0, ...outline(star(4, .54)) },
    doce: { size: 164, hex: 1, ...outline(star(12, .7)) },
    seis: { size: 132, hex: 1, ...outline(star(6, 1 / R3)) },
    pajarita: { size: 144, hex: 1, round: 1, ...outline(bird()) },
    flor: { size: 150, hex: 1, ...outline(flower()) },
    rayos: { size: 160, hex: 1, ...outline(star(12, .52)) },
  };
  const PLACES = [
    ['#sistemas', 'seis'], ['#experiencia', 'pajarita'], ['#formacion', 'flor'], ['#herramientas', 'rayos'],
    ['#forma-de-trabajar', 'lucero'], ['#contacto', 'dieciseis'],
  ].map(([place, motif]) => ({ el: document.querySelector(place), motif: MOTIFS[motif] }));
  // En las demás páginas, cada bloque dice qué figura lleva
  if (!PLACES[0].el) PLACES.splice(0, PLACES.length,
    ...[...document.querySelectorAll('[data-motif]')].map(el => ({ el, motif: MOTIFS[el.dataset.motif] })));

  // Para pasar de una figura a otra se miden las dos en las mismas direcciones
  const steps = PLACES.slice(1).map(({ motif: b }, i) => {
    const a = PLACES[i].motif;
    const all = [...a.angles, ...b.angles, ...Array.from({ length: 96 }, (_, k) => k * TAU / 96)].sort((p, q) => p - q);
    return all.filter((v, k) => !k || v - all[k - 1] > 1e-6)
      .map(v => [Math.cos(v), Math.sin(v), a.reach(v), b.reach(v)]);
  });

  // Punto del recorrido: 0 es la primera figura, 1 la segunda, 1,5 a medio camino...
  function position() {
    const vh = innerHeight, y = scrollY, max = document.documentElement.scrollHeight - vh;
    const line = y + vh * (.5 + .5 * clamp(y / Math.max(1, max)));
    const tops = PLACES.map(p => p.el.getBoundingClientRect().top + y);
    tops.push(max + vh);
    let at = 0;
    for (let i = 1; i < PLACES.length; i++) {
      const from = tops[i] - Math.min(.35 * (tops[i] - tops[i - 1]), .45 * vh);
      const to = tops[i] + Math.min(.35 * (tops[i + 1] - tops[i]), .45 * vh);
      at += clamp((line - from) / (to - from));
    }
    return still.matches ? Math.round(at) : at;
  }

  // Trama completa para un punto del recorrido, centrada en la ventana
  function weave(at, W, H) {
    const i = Math.min(steps.length - 1, Math.floor(at)), t = ease(at - i);
    const a = PLACES[i].motif, b = PLACES[i + 1].motif;
    const s = mix(a.size, b.size, t) * (W > 760 ? 1 : .72), hex = mix(a.hex, b.hex, t);
    const row = s * mix(1, R3 / 2, hex);
    const circle = a.round || b.round ? 1 - (2 * t - 1) ** 2 : 0;
    const shape = steps[i].map(([x, y, p, q]) => { const r = mix(mix(p, q, t), .43, circle) * s; return [x * r, y * r]; });
    const path = new Path2D();
    const nx = Math.ceil(W / s / 2) + 1, ny = Math.ceil(H / row / 2) + 1;
    for (let j = -ny; j <= ny; j++) for (let k = -nx; k <= nx; k++) {
      const x = W / 2 + (k + (j % 2 ? hex / 2 : 0)) * s, y = H / 2 + j * row;
      shape.forEach((p, n) => n ? path.lineTo(x + p[0], y + p[1]) : path.moveTo(x + p[0], y + p[1]));
      path.closePath();
    }
    return path;
  }

  const page = document.querySelector('[data-field]'), dark = document.querySelector('[data-field-dark]');
  function fit(canvas) {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight;
    const cw = Math.round(w * dpr), ch = Math.round(h * dpr);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    const pen = canvas.getContext('2d');
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.clearRect(0, 0, w, h);
    return [pen, w, h];
  }

  function draw(at) {
    const [pen, W, H] = fit(page), path = weave(at, W, H);
    // en la portada la trama es más suave detrás del nombre
    const hero = 1 - clamp(scrollY / (innerHeight * .7)), wide = W > 760;
    const from = document.documentElement.dir === 'rtl' ? x => W - x : x => x;
    const shade = wide ? pen.createLinearGradient(from(W * .05), H, from(W * .75), H * .7) : pen.createLinearGradient(0, H * .75, 0, H * .1);
    shade.addColorStop(0, `rgb(201 138 88 / ${mix(.16, .07, hero)})`);
    shade.addColorStop(1, `rgb(201 138 88 / ${mix(.16, .27, hero)})`);
    pen.fillStyle = shade;
    pen.fill(path);
    // en el pie sigue la misma trama, en claro sobre oscuro
    if (!dark) return;
    const top = dark.getBoundingClientRect().top;
    if (top < innerHeight) {
      const [ink] = fit(dark);
      ink.translate(0, -top);
      ink.fillStyle = 'rgb(214 146 114 / .06)';
      ink.fill(path);
    }
  }

  // El fondo sigue al scroll con un poco de inercia y se para con él
  let now = position(), before = 0, frame = 0;
  function step(ms) {
    frame = 0;
    const goal = position(), dt = Math.min(50, ms - before);
    before = ms;
    now = still.matches || Math.abs(goal - now) < .002 ? goal : mix(now, goal, 1 - Math.exp(-dt / 90));
    draw(now);
    if (now !== goal) ask();
  }
  const ask = () => { if (!frame) frame = requestAnimationFrame(step); };
  addEventListener('scroll', ask, { passive: true });
  still.addEventListener('change', ask);
  const size = new ResizeObserver(ask);
  [page, dark, document.body].filter(Boolean).forEach(el => size.observe(el));
}
