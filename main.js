const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = v => Math.min(1, Math.max(0, v));

// Una barra por asignatura
const bars = $('[data-bars]');
for (let i = 0; i < 16; i++) {
  const bar = document.createElement('i');
  bar.style.setProperty('--i', i);
  bars.append(bar);
}
$$('[data-scores] > div').forEach((row, i) => row.style.setProperty('--i', i));

// Entradas: cada bloque aparece una vez
const seen = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty('--d', `${Math.min(i, 3) * 75}ms`);
    e.target.classList.add('in');
    seen.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -10% 0px' });
$$('[data-reveal], [data-bars], [data-scores], [data-phones]').forEach(el => seen.observe(el));

// Las áreas sueltas encajan en un solo bloque según avanza el scroll.
// Desplazamiento inicial de cada pieza: x e y en tamaños de pieza, giro en grados.
const order = $('[data-order]');
const tiles = $$('.tiles li', order);
const wide = [[.12, -.1, -7], [.3, .2, 5], [-.22, -.16, 9], [-.1, .16, -5], [.28, .1, 6], [-.2, .34, -9], [.24, -.02, 4], [-.16, .3, -6]];
const narrow = [[.06, -.3, -6], [-.1, .1, 5], [.14, .12, 7], [-.04, .3, -5], [.03, .3, -4], [-.12, .16, 6], [.12, .34, 5], [-.06, .42, -7]];
const placeTiles = () => tiles.forEach(t => { t.style.setProperty('--x', `${-t.offsetLeft}px`); t.style.setProperty('--y', `${-t.offsetTop}px`); });
placeTiles();
addEventListener('resize', placeTiles);
tiles.forEach(t => { const s = document.createElement('span'); s.append(...t.childNodes); t.append(s); });

const inOut = t => t * t * (3 - 2 * t);
function drawOrder() {
  const box = order.getBoundingClientRect();
  if (box.bottom < 0 || box.top > innerHeight) return;
  const p = reduce.matches ? 1 : clamp(-box.top / (box.height - innerHeight));
  const from = innerWidth > 760 ? wide : narrow;
  tiles.forEach((tile, i) => {
    const t = inOut(clamp((p - .08 - i * .025) / .42));
    const [x, y, r] = from[i].map(v => v * (1 - t));
    tile.style.transform = t === 1 ? 'none' : `translate(${x * 100}%, ${y * 100}%) rotate(${r}deg) scale(${.8 + .2 * t})`;
    tile.style.setProperty('--on', inOut(clamp((p - .66) / .14)));
  });
  order.style.setProperty('--mosaic', clamp((p - .76) / .16));
  order.style.setProperty('--a', 1 - clamp((p - .36) / .1));
  order.style.setProperty('--b', clamp((p - .5) / .12));
}

// Fondo: lacerías nazaríes trazadas con el método clásico de polígonos en contacto.
// Se parte de un mosaico de polígonos regulares y, desde el centro de cada lado,
// salen dos líneas con el mismo ángulo hasta cruzarse con las de los lados vecinos.
// Al bajar la página cambian el ángulo y el mosaico de partida.
const lattice = $('[data-lattice]');
const pen = lattice.getContext('2d');
const R3 = Math.sqrt(3);
// Cada polígono: lados, x, y, giro, y a cuántos lados llega cada línea
const hexCell = (side, list) => {           // red hexagonal en una celda de L x L·√3
  const L = side, cells = [[0, 0], [L, 0], [0, L * R3], [L, L * R3], [L / 2, L * R3 / 2]];
  return { w: L, h: L * R3, polys: cells.flatMap(([x, y]) => list(L).map(([n, dx, dy, a, k]) => [n, x + dx, y + dy, a, k])) };
};
const mids = L => [0, 1, 2].map(i => [Math.cos(i * Math.PI / 3) * L / 2, Math.sin(i * Math.PI / 3) * L / 2, i * Math.PI / 3]);
const thirds = L => [0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 6 + i * Math.PI / 3; return [Math.cos(a) * L / R3, Math.sin(a) * L / R3, a + Math.PI]; });
const TILINGS = [
  // octógonos y cuadrados: estrellas de ocho
  () => { const P = 1 + Math.SQRT2, c = [[0, 0], [P, 0], [0, P], [P, P]];
    return { w: P, h: P, polys: [[4, P / 2, P / 2, Math.PI / 4, 1], ...c.map(([x, y]) => [8, x, y, 0, 3])] }; },
  // dodecágonos, hexágonos y cuadrados: estrellas de doce y de seis
  () => hexCell(3 + R3, L => [[12, 0, 0, 0, 4], ...mids(L).map(([x, y, a]) => [4, x, y, a, 1]), ...thirds(L).map(([x, y, a]) => [6, x, y, a, 2])]),
  // hexágonos, cuadrados y triángulos: estrellas de seis
  () => hexCell(1 + R3, L => [[6, 0, 0, 0, 2], ...mids(L).map(([x, y, a]) => [4, x, y, a, 1]), ...thirds(L).map(([x, y, a]) => [3, x, y, a + Math.PI / 3, 1])]),
  // dodecágonos y triángulos: estrellas de doce
  () => hexCell(2 + R3, L => [[12, 0, 0, 0, 4], ...thirds(L).map(([x, y, a]) => [3, x, y, a, 1])]),
].map(make => make());
const SIZE = [74, 47, 78, 62];                        // lado del polígono en píxeles
const PLACE = [['.hero', 0], ['#proyectos', 1], ['#experiencia', 2], ['#formacion', 3], ['#herramientas', 1], ['#idiomas', 0]];

function strokes(tiling, angle) {
  const path = new Path2D(), sin = Math.sin(angle), cos = Math.cos(angle);
  for (const [n, x, y, turn, k] of tiling.polys) {
    const inner = .5 / Math.tan(Math.PI / n);
    const tan = Math.tan(k * Math.PI / n);
    const reach = k * 2 === n ? inner / sin : inner * tan / (cos + sin * tan);
    for (let i = 0; i < n; i++) {
      const a = turn + i * 2 * Math.PI / n, c = Math.cos(a), s = Math.sin(a);
      const at = (u, v) => [x + u * c - v * s, y + u * s + v * c];
      for (const side of [1, -1]) {
        path.moveTo(...at(inner, 0));
        path.lineTo(...at(inner - reach * sin, side * reach * cos));
      }
    }
  }
  return path;
}

// Una celda que se repite: cinta de dos líneas finas
function cell(index, angle) {
  const t = TILINGS[index], dpr = Math.min(devicePixelRatio || 1, 2);
  const px = SIZE[index] * (innerWidth > 760 ? 1 : .72);
  const c = document.createElement('canvas');
  c.width = Math.round(t.w * px * dpr); c.height = Math.round(t.h * px * dpr);
  const g = c.getContext('2d');
  g.scale(c.width / t.w, c.height / t.h);
  const path = strokes(t, angle);
  g.lineCap = 'round';
  g.lineWidth = 5.4 / px; g.stroke(path);
  g.globalCompositeOperation = 'destination-out';
  g.lineWidth = 3.4 / px; g.stroke(path);
  const p = pen.createPattern(c, 'repeat');
  p.setTransform(new DOMMatrix().scale(1 / dpr));
  return p;
}

let latticeStart = 0, latticeFrame = 0, marks = [];
function sizeLattice() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  lattice.width = innerWidth * dpr; lattice.height = lattice.clientHeight * dpr;
  marks = PLACE.map(([s, i]) => [$(s).getBoundingClientRect().top + scrollY, i]);
}
function drawLattice(now) {
  latticeFrame = 0;
  if (!latticeStart) latticeStart = now;
  const still = reduce.matches, dpr = Math.min(devicePixelRatio || 1, 2);
  const W = lattice.width / dpr, H = lattice.height / dpr;
  const age = still ? 9 : (now - latticeStart) / 1000;
  const intro = 1 - (1 - clamp(age / 2.2)) ** 3;
  const page = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  // de los polígonos (ángulo pequeño) a la estrella; después, muy despacio
  const degrees = 18 + 46 * intro + (still ? 0 : 7 * Math.sin(page * Math.PI * 5) + 2.5 * Math.sin(age * .25) * intro);
  const angle = degrees * Math.PI / 180;
  const hero = 1 - clamp(scrollY / (innerHeight * .8));
  pen.setTransform(dpr, 0, 0, dpr, 0, 0);
  pen.clearRect(0, 0, W, H);
  // mosaico de la sección actual, fundido con el siguiente
  const eye = scrollY + innerHeight * .5;
  let n = 0;
  while (n < marks.length - 1 && eye > marks[n + 1][0]) n++;
  const next = marks[n + 1];
  const mix = next ? inOut(clamp((eye - next[0]) / (innerHeight * .5) + 1)) : 0;
  const level = ((W > 760 ? .12 : .09) + .12 * hero) * intro;
  for (const [i, a] of [[marks[n][1], 1 - mix], ...(next && mix ? [[next[1], mix]] : [])]) {
    if (a < .01) continue;
    pen.globalAlpha = a * level;
    pen.fillStyle = cell(i, angle);
    pen.fillRect(0, 0, W, H);
  }
  // en la portada el trazado se aclara por detrás del texto
  if (hero > 0) {
    const fade = W > 760 ? pen.createLinearGradient(W * .3, H, W * .72, H * .55) : pen.createLinearGradient(0, H * .3, 0, H * .1);
    fade.addColorStop(0, `rgba(0,0,0,${.62 * hero})`);
    fade.addColorStop(1, 'rgba(0,0,0,0)');
    pen.globalAlpha = 1;
    pen.globalCompositeOperation = 'destination-out';
    pen.fillStyle = fade;
    pen.fillRect(0, 0, W, H);
    pen.globalCompositeOperation = 'source-over';
  }
  if (!still && hero > 0) askLattice();
}
const askLattice = () => { if (!latticeFrame) latticeFrame = requestAnimationFrame(drawLattice); };
new ResizeObserver(() => { sizeLattice(); askLattice(); }).observe(document.body);
addEventListener('resize', () => { sizeLattice(); askLattice(); });
addEventListener('scroll', askLattice, { passive: true });

// La cabecera se aparta al bajar y vuelve al subir
const top_ = $('[data-top]');
let last = scrollY, queued = false;
function onScroll() {
  queued = false;
  const y = scrollY;
  top_.classList.toggle('solid', y > $('.hero').offsetHeight - 64);
  if (Math.abs(y - last) > 6) {
    top_.classList.toggle('away', y > last && y > 120);
    last = y;
  }
  drawOrder();
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
reduce.addEventListener('change', queue);
onScroll();

// Saludo en cada idioma
const hello = $('[data-hello]');
let swap;
$$('[data-lang]').forEach(button => button.addEventListener('click', () => {
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b === button));
  clearTimeout(swap);
  hello.classList.add('out');
  swap = setTimeout(() => {
    hello.textContent = button.dataset.text;
    hello.lang = button.dataset.lang;
    hello.dir = button.dataset.lang === 'ar' ? 'rtl' : 'ltr';
    hello.classList.remove('out');
  }, reduce.matches ? 0 : 220);
}));

// Copiar el correo
const copy = $('[data-copy]');
const label = $('span', copy);
let back;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.copy);
    label.textContent = 'Correo copiado';
  } catch {
    label.textContent = 'No se ha podido copiar';
  }
  clearTimeout(back);
  back = setTimeout(() => { label.textContent = 'Copiar correo'; }, 2400);
});
