// Fondo de la página: geometría nazarí y, entre las figuras, una red de
// nodos y circuitos. Cada sección tiene una sola figura que se repite. Al pasar
// de una a otra, las figuras se recogen hasta ser puntos y crecen las nuevas.
{
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = t => t * t * (3 - 2 * t);
  const TAU = Math.PI * 2, R3 = Math.sqrt(3);

  // ---------- Figuras, en una celda de lado 1 y centradas en el origen ----------
  function star(points, inner) {
    const p = new Path2D();
    for (let k = 0; k < points * 2; k++) {
      const a = k * Math.PI / points, r = k % 2 ? inner / 2 : .5;
      p.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    p.closePath();
    return p;
  }
  // Pajarita: triángulo con cada lado curvado hacia fuera y hacia dentro
  function bird() {
    const p = new Path2D(), c = R3 / 6;
    const v = [[-.5, c], [.5, c], [0, -R3 / 3]];
    v.forEach(([x, y], i) => {
      const [x2, y2] = v[(i + 1) % 3], a = Math.atan2(y2 - y, x2 - x);
      const arc = (t, side) => {                       // arco de 60° sobre medio lado
        const mx = x + (x2 - x) * t, my = y + (y2 - y) * t, q = R3 / 4 * side;
        const cx = mx - Math.sin(a) * q, cy = my + Math.cos(a) * q;
        const from = a - side * Math.PI / 2;
        p.arc(cx, cy, .5, from - side * Math.PI / 6, from + side * Math.PI / 6, side < 0);
      };
      arc(.25, 1); arc(.75, -1);
    });
    p.closePath();
    return p;
  }
  // Hueso: cuadrado con dos lados hacia dentro y dos hacia fuera
  function bone() {
    const p = new Path2D(), t = .25;
    [[0, 0], [t, -t], [1 - t, -t], [1, 0], [1 - t, t], [1 - t, 1 - t], [1, 1], [1 - t, 1 + t], [t, 1 + t], [0, 1], [t, 1 - t], [t, t]]
      .forEach(([x, y]) => p.lineTo(x - .5, y - .5));
    p.closePath();
    return p;
  }
  // Flor de seis pétalos, trazada solo con compás
  function flower() {
    const p = new Path2D(), r = .5 / R3;
    for (let k = 0; k < 6; k++) {
      const a = k * TAU / 6, x = Math.cos(a) / 4, y = Math.sin(a) / 4;
      for (const s of [1, -1]) {
        const cx = x - Math.sin(a) * r / 2 * s, cy = y + Math.cos(a) * r / 2 * s, from = a - s * Math.PI / 2;
        if (s === 1) p.moveTo(0, 0);
        p.arc(cx, cy, r, from - Math.PI / 3, from + Math.PI / 3);
      }
      p.closePath();
    }
    return p;
  }

  // red: cuadrada o hexagonal; size: separación entre figuras en píxeles
  const MOTIFS = {
    ocho: { net: 'square', size: 128, path: star(8, .765) },
    pajarita: { net: 'hex', size: 150, path: bird() },
    lucero: { net: 'square', size: 150, path: star(8, .56) },
    seis: { net: 'hex', size: 122, path: star(6, 1 / R3) },
    doce: { net: 'hex', size: 176, path: star(12, .7) },
    hueso: { net: 'square', size: 74, path: bone(), checker: true },
    dieciseis: { net: 'square', size: 168, path: star(16, .78) },
    rayos: { net: 'hex', size: 164, path: star(12, .52) },
    flor: { net: 'hex', size: 150, path: flower() },
  };
  const PLACES = [
    ['#inicio', 'ocho'], ['#sobre-mi', 'pajarita'], ['#proyectos', 'lucero'], ['.details', 'flor'], ['.project-list', 'seis'],
    ['#sistemas', 'doce'], ['#experiencia', 'hueso'], ['#formacion', 'dieciseis'], ['#herramientas', 'rayos'],
    ['#forma-de-trabajar', 'pajarita'], ['#idiomas', 'lucero'],
  ];

  // Azar con semilla: la red sale igual en cada visita
  const random = seed => () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  function layout(name, W, H) {
    const m = MOTIFS[name], s = m.size * (W > 760 ? 1 : .72), hex = m.net === 'hex';
    const row = hex ? s * R3 / 2 : s, figures = [];
    const ox = W / 2, oy = H / 2;
    const nx = Math.ceil(W / s / 2) + 1, ny = Math.ceil(H / row / 2) + 1;
    for (let j = -ny; j <= ny; j++) for (let i = -nx; i <= nx; i++) {
      if (m.checker && (i + j) % 2) continue;
      figures.push([ox + (i + (hex && j % 2 ? .5 : 0)) * s, oy + j * row]);
    }
    // Circuitos: caminos por los huecos, que pasan justo donde se tocan las figuras.
    // En la red hexagonal dibujan los anillos de una molécula.
    const next = random(name.length * 97 + name.charCodeAt(0));
    const len = hex ? s / R3 : s, used = new Set(), key = (x, y) => `${Math.round(x)},${Math.round(y)}`;
    const wires = [], total = Math.max(5, Math.round(W * H / 95000));
    for (let tries = 0; wires.length < total && tries < total * 8; tries++) {
      const i = Math.round((next() * 2 - 1) * nx), j = Math.round((next() * 2 - 1) * ny);
      let x = ox + (i + .5 + (hex && j % 2 ? .5 : 0)) * s, y = oy + (hex ? j * row + s * R3 / 6 : (j + .5) * s);
      if (used.has(key(x, y))) continue;
      const pts = [[x, y]], steps = Math.round((hex ? 5 : 3) + next() * (hex ? 8 : 4));
      let flip = 0, dir = -9;
      used.add(key(x, y));
      for (let n = 0; n < steps; n++) {
        const options = (hex ? [30, 150, 270].map(a => a + flip * 180) : [0, 90, 180, 270])
          .map(a => a % 360).filter(a => a !== (dir + 180) % 360)
          .map(a => [a, x + Math.cos(a * Math.PI / 180) * len, y + Math.sin(a * Math.PI / 180) * len])
          .filter(o => !used.has(key(o[1], o[2])));
        if (!options.length) break;
        const straight = options.find(o => o[0] === dir);
        const pick = !hex && straight && next() < .5 ? straight : options[Math.floor(next() * options.length)];
        [dir, x, y] = pick; flip = 1 - flip;
        used.add(key(x, y)); pts.push([x, y]);
      }
      if (pts.length > 2) wires.push({ pts, len, phase: next(), pace: 70 + next() * 50 });
    }
    return { path: m.path, s, figures, wires };
  }

  // Renglones de texto que se ven ahora mismo, respecto al lienzo
  const texts = [...document.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,a,button,figcaption')];
  const range = document.createRange();
  function words(box) {
    const found = [], top = Math.max(0, box.top), bottom = Math.min(innerHeight, box.bottom);
    for (const el of texts) {
      const r = el.getBoundingClientRect();
      if (r.bottom < top || r.top > bottom) continue;
      range.selectNodeContents(el);
      for (const q of range.getClientRects()) found.push([q.left - box.left, q.top - box.top, q.width, q.height]);
    }
    return found;
  }

  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const rgb = c => `rgb(${c.map(Math.round)})`;

  function field(canvas, look, wanted) {
    const pen = canvas.getContext('2d');
    let W = 0, H = 0, dpr = 1, frame = 0, on = false, tick = 0;
    let now = null, old = null, name = '', since = -9;
    let mouse = null, inside = false, warm = 0;

    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (w === W && h === H) return false;
      W = w; H = h;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      if (name) now = layout(name, W, H);
      old = null;
      return true;
    }

    function figures(set, grow) {
      const { quiet, tone } = look.level(W, H);
      for (const [x, y] of set.figures) {
        // la transición recorre la pantalla en diagonal
        const g = grow((x / W + y / H) / 2);
        if (g <= .01) continue;
        const near = mouse ? clamp(1 - Math.hypot(mouse[0] - x, mouse[1] - y) / 260) * warm : 0;
        const c = mix(mix(look.base, look.fill, tone * quiet(x / W, y / H)), look.accent, near * .4);
        const k = set.s * g * dpr;
        pen.setTransform(k, 0, 0, k, x * dpr, y * dpr);
        pen.fillStyle = rgb(c);
        pen.fill(set.path);
      }
      pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function wires(set, drawn, time) {
      const { quiet } = look.level(W, H);
      pen.lineWidth = 1.2; pen.lineJoin = 'round'; pen.lineCap = 'round';
      for (const w of set.wires) {
        const all = (w.pts.length - 1) * w.len, end = all * drawn;
        if (end < 1) continue;
        const at = d => {
          const i = Math.min(w.pts.length - 2, Math.floor(d / w.len)), t = d / w.len - i, [a, b] = [w.pts[i], w.pts[i + 1]];
          return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        };
        const [mx, my] = w.pts[w.pts.length >> 1];
        const line = rgb(mix(look.base, look.wire, look.wireTone * (.45 + .55 * quiet(mx / W, my / H))));
        pen.strokeStyle = pen.fillStyle = line;
        pen.beginPath();
        w.pts.forEach((p, i) => { if (i * w.len <= end) i ? pen.lineTo(...p) : pen.moveTo(...p); });
        const tip = at(end);
        pen.lineTo(...tip);
        pen.stroke();
        // nodos: uno en cada giro, y un borne abierto al final
        w.pts.forEach((p, i) => {
          if (i * w.len > end || i === w.pts.length - 1) return;
          pen.beginPath(); pen.arc(...p, i ? 2.2 : 4, 0, TAU); pen.fill();
        });
        pen.beginPath(); pen.arc(...tip, 4.2, 0, TAU);
        pen.fillStyle = rgb(look.base); pen.fill(); pen.stroke();
        // impulso que recorre el circuito
        if (still.matches || drawn < 1) continue;
        const d = (time * w.pace + w.phase * 900) % (all + 420);
        if (d < all) {
          pen.strokeStyle = pen.fillStyle = rgb(mix(look.base, look.accent, .7));
          pen.lineWidth = 1.8;
          pen.beginPath();
          for (let q = Math.max(0, d - 46); q < d; q += 6) pen.lineTo(...at(q));
          pen.lineTo(...at(d)); pen.stroke();
          pen.beginPath(); pen.arc(...at(d), 2.8, 0, TAU); pen.fill();
          pen.lineWidth = 1.2;
        }
      }
    }

    function draw(ms) {
      frame = 0;
      const resized = size();
      const time = ms / 1000;
      const want = wanted();
      const done = still.matches || time - since > 1.7;
      if (want !== name && done && W) {
        old = now; name = want; now = layout(name, W, H); since = time;
      }
      const busy = !still.matches && time - since < 1.7;
      const t = busy ? (time - since) / 1.7 : 1;
      // en reposo basta con la mitad de fotogramas
      if (resized || still.matches || busy || inside || tick++ % 2 === 0) {
        warm += ((inside ? 1 : 0) - warm) * .12;
        pen.setTransform(dpr, 0, 0, dpr, 0, 0);
        pen.clearRect(0, 0, W, H);
        const leave = 1 - ease(clamp(t * 2.2)), enter = ease(clamp(t * 1.8 - .8));
        if (old && busy) wires(old, leave, time);
        if (now) wires(now, enter, time);
        // los circuitos se cortan alrededor de las palabras
        const box = canvas.getBoundingClientRect();
        for (const [x, y, w, h] of words(box)) pen.clearRect(x - 8, y - 1, w + 16, h + 2);
        // y las figuras van por debajo
        pen.globalCompositeOperation = 'destination-over';
        if (old && busy) figures(old, d => 1 - ease(clamp(t * 2.6 - d * .8)));
        if (now) figures(now, d => ease(clamp(t * 2.6 - .8 - d * .8)));
        pen.globalCompositeOperation = 'source-over';
      }
      if (on && !still.matches) ask();
    }
    const ask = () => { if (!frame) frame = requestAnimationFrame(draw); };
    new ResizeObserver(ask).observe(canvas);
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) ask(); }).observe(canvas);
    addEventListener('scroll', ask, { passive: true });
    still.addEventListener('change', ask);
    if (matchMedia('(hover: hover)').matches) {
      addEventListener('pointermove', e => {
        const box = canvas.getBoundingClientRect();
        mouse = [e.clientX - box.left, e.clientY - box.top];
        inside = true;
      }, { passive: true });
      document.documentElement.addEventListener('pointerleave', () => { inside = false; });
    }
  }

  // Motivo de la sección que ocupa el centro de la pantalla
  const marks = PLACES.map(([s, motif]) => [document.querySelector(s), motif]);
  const current = () => {
    let motif = marks[0][1];
    for (const [el, m] of marks) if (el.getBoundingClientRect().top < innerHeight * .55) motif = m;
    return motif;
  };

  const OCHRE = [201, 138, 88], CLAY = [168, 80, 54], BRICK = [122, 52, 35];
  field(document.querySelector('[data-field]'), {
    base: [248, 242, 236], fill: OCHRE, accent: CLAY, wire: BRICK, wireTone: .32,
    level: (W, H) => {
      // en la portada, más suave detrás del nombre; después, igual en toda la pantalla
      const hero = 1 - clamp(scrollY / (innerHeight * .7)), wide = W > 760;
      const soft = (x, y) => wide ? .3 + .7 * clamp((x - .12) / .6 + (1 - y) * .2) : .3 + .7 * clamp(1.1 - y * 1.7);
      return { tone: .15 + .11 * hero, quiet: (x, y) => 1 - hero * (1 - soft(x, y)) };
    },
  }, current);
  field(document.querySelector('[data-field-dark]'), {
    base: [82, 35, 26], fill: [214, 146, 114], accent: [240, 196, 168], wire: [230, 180, 150], wireTone: .4,
    level: () => ({ tone: .1, quiet: () => 1 }),
  }, () => 'doce');
}
