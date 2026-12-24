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

$$('[data-tiles] li').forEach((tile, i) => tile.style.setProperty('--i', i));

// Entradas: cada bloque aparece una vez
const seen = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty('--d', `${Math.min(i, 3) * 75}ms`);
    e.target.classList.add('in');
    seen.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -10% 0px' });
$$('[data-reveal], [data-bars], [data-scores], [data-phones], [data-tiles]').forEach(el => seen.observe(el));

// Portada: azulejo nazarí de estrellas y cruces.
// Las estrellas crecen hasta tocarse y después su geometría va cambiando
// despacio. Cerca del ratón se tiñen de terracota.
const stars = $('[data-stars]');
const pen = stars.getContext('2d');
const NOTCH = Math.SQRT1_2 / Math.cos(Math.PI / 8);      // dos cuadrados cruzados
function starPath(notch) {
  const path = new Path2D();
  // estrella, aro calado y estrella interior girada
  for (const [size, turn] of [[1, 0], [.7, Math.PI / 8], [.58, Math.PI / 8]]) {
    for (let k = 0; k < 16; k++) {
      const a = k * Math.PI / 8 + turn, r = size * (k % 2 ? notch : 1);
      path[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    path.closePath();
  }
  return path;
}
const BASE = [248, 242, 236], OCHRE = [201, 138, 88], CLAY = [168, 80, 54];
let start = 0, starFrame = 0, starsOn = true, mouse = null, glow = 0;

function drawStars(now) {
  starFrame = 0;
  if (!start) start = now;
  const age = reduce.matches ? 9 : (now - start) / 1000;
  const W = stars.clientWidth, H = stars.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
  if (stars.width !== Math.round(W * dpr)) stars.width = Math.round(W * dpr);
  if (stars.height !== Math.round(H * dpr)) stars.height = Math.round(H * dpr);
  const step = W > 760 ? Math.max(120, W / 11) : W / 4;
  const target = mouse ? 1 : 0;
  glow += (target - glow) * .1;
  pen.setTransform(dpr, 0, 0, dpr, 0, 0);
  pen.clearRect(0, 0, W, H);
  const calm = clamp((age - 1.6) / 2);
  const star = starPath(NOTCH - (reduce.matches ? 0 : .13 * calm * (.5 - .5 * Math.cos((age - 1.6) * .55))));
  for (let y = 0; y <= H + step; y += step) for (let x = W; x >= -step; x -= step) {
    const wait = (Math.hypot(W - x, y) / Math.hypot(W, H)) * .9;
    const grow = 1 - (1 - clamp((age - wait) / 1)) ** 3;
    if (!grow) continue;
    // más suave detrás del nombre
    const quiet = W > 760 ? clamp((x / W - .12) / .6 + (1 - y / H) * .25) : clamp(1.1 - y / H * 1.6);
    const near = mouse ? clamp(1 - Math.hypot(mouse[0] - x, mouse[1] - y) / (step * 2.2)) * glow : 0;
    pen.save();
    pen.translate(x, y);
    pen.scale(grow * step / 2, grow * step / 2);
    // color opaco entre el fondo y el ocre; el rojizo aparece junto al ratón
    const tone = (.09 + .19 * quiet) * grow;
    pen.fillStyle = `rgb(${BASE.map((v, n) => { const o = v + (OCHRE[n] - v) * tone; return Math.round(o + (CLAY[n] - o) * near * .45); })})`;
    pen.fill(star, 'evenodd');
    pen.restore();
  }
  if (starsOn && !reduce.matches) askStars();
}
const askStars = () => { if (!starFrame) starFrame = requestAnimationFrame(drawStars); };
new ResizeObserver(askStars).observe(stars);
new IntersectionObserver(([e]) => { starsOn = e.isIntersecting; askStars(); }).observe(stars);
$('.hero').addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || reduce.matches) return;
  const box = stars.getBoundingClientRect();
  mouse = [e.clientX - box.left, e.clientY - box.top];
  askStars();
});
$('.hero').addEventListener('pointerleave', () => { mouse = null; glow = 0; askStars(); });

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
