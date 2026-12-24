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

// Torre de la portada: placas con la estrella de ocho puntas de los mosaicos
// nazaríes, del rojo de las murallas de la Alhambra al blanco del yeso.
// Al mover el ratón cambia el giro y al bajar la página se van alineando.
const tower = $('[data-tower]');
const ctx = tower.getContext('2d');
const PLATES = 27;
const NOTCH = Math.SQRT1_2 / Math.cos(Math.PI / 8);      // dos cuadrados cruzados
const outline = Array.from({ length: 16 }, (_, k) => {
  const a = k * Math.PI / 8, r = k % 2 ? NOTCH : 1;
  return [Math.cos(a) * r, Math.sin(a) * r];
});
// hacia dónde mira cada cara
const faces = outline.map(([x, z], k) => {
  const [x2, z2] = outline[(k + 1) % 16], len = Math.hypot(x2 - x, z2 - z);
  return [(z2 - z) / len, (x - x2) / len];
});
const CLAY = [[92, 38, 26], [168, 80, 54], [214, 146, 114], [244, 232, 222]];
let tw = 0, th = 0, aim = 0, lean = 0, frame = 0, born = 0, towerOn = false;

function sizeTower() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  tw = tower.clientWidth; th = tower.clientHeight;
  tower.width = tw * dpr; tower.height = th * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function clay(f, light) {
  const x = f * (CLAY.length - 1), i = Math.min(CLAY.length - 2, Math.floor(x));
  return `rgb(${CLAY[i].map((v, n) => Math.round((v + (CLAY[i + 1][n] - v) * (x - i)) * light ** [.7, 1.05, 1.25][n]))})`;
}

function drawTower(time) {
  const still = reduce.matches;
  const age = still ? 9 : (time - born) / 1000;
  const scrolled = still ? 0 : clamp(scrollY / (th * .8));
  lean += (aim - lean) * .05;
  const twist = (1.05 + (still ? 0 : Math.sin(age * .28) * .22) + lean * .6) * (1 - inOut(scrolled));
  const base = .5 + (still ? 0 : age * .05);
  const size = Math.min(tw * .37, th * .345);
  const step = th * .76 / PLATES, thick = step * .62, tilt = .4;
  ctx.clearRect(0, 0, tw, th);
  for (let i = 0; i < PLATES; i++) {
    const f = i / (PLATES - 1);
    const drop = 1 - Math.min(1, Math.max(0, (age - .1 - i * .028) / 1.1));
    const fall = drop ** 4;                    // cada placa baja hasta su sitio
    if (drop === 1) continue;
    const a = base + twist * f * 1.6 + fall * .9;
    const cos = Math.cos(a), sin = Math.sin(a);
    const w = size * (1 - .2 * Math.sin(f * Math.PI));
    const x0 = tw * .54, y0 = th * 1.04 - i * step - fall * th * .3;
    const pts = outline.map(([x, z]) => [x0 + (x * cos - z * sin) * w, y0 + (x * sin + z * cos) * w * tilt]);
    ctx.globalAlpha = Math.min(1, (1 - drop) * 4);
    // cantos, de atrás adelante, con la luz desde la izquierda
    const sides = [];
    for (let k = 0; k < 16; k++) if (pts[(k + 1) % 16][0] < pts[k][0]) sides.push(k);
    sides.sort((m, n) => pts[m][1] + pts[(m + 1) % 16][1] - pts[n][1] - pts[(n + 1) % 16][1]);
    for (const k of sides) {
      const p = pts[k], q = pts[(k + 1) % 16];
      const nx = faces[k][0] * cos - faces[k][1] * sin;
      ctx.fillStyle = clay(f, .76 - nx * .2);
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]);
      ctx.lineTo(q[0], q[1] + thick); ctx.lineTo(p[0], p[1] + thick);
      ctx.closePath(); ctx.fill();
    }
    // cara superior
    const top = new Path2D();
    pts.forEach((p, k) => k ? top.lineTo(...p) : top.moveTo(...p));
    top.closePath();
    ctx.fillStyle = clay(f, 1);
    ctx.fill(top);
    // sombra de la placa siguiente
    if (i < PLATES - 1) {
      ctx.save(); ctx.clip(top);
      const a2 = base + twist * (i + 1) / (PLATES - 1) * 1.6, c2 = Math.cos(a2), s2 = Math.sin(a2);
      for (const [grow, dark] of [[1.1, .07], [1.05, .1], [1, .16]]) {
        ctx.beginPath();
        outline.forEach(([x, z], k) => {
          const px = x0 + size * .035 + (x * c2 - z * s2) * w * grow, py = y0 - step * .1 + (x * s2 + z * c2) * w * tilt * grow;
          k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        });
        ctx.fillStyle = `rgba(50,16,8,${dark})`;
        ctx.fill();
      }
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
}
function runTower(time) {
  if (!born) born = time;
  drawTower(time);
  frame = towerOn && !reduce.matches ? requestAnimationFrame(runTower) : 0;
}
new ResizeObserver(() => { sizeTower(); if (!frame && born) drawTower(performance.now()); }).observe(tower);
new IntersectionObserver(([e]) => {
  towerOn = e.isIntersecting;
  if (towerOn && !frame) frame = requestAnimationFrame(runTower);
}).observe(tower);
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') aim = e.clientX / innerWidth - .5; }, { passive: true });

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
