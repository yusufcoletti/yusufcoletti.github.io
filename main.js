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
$$('[data-reveal], [data-bars], [data-scores]').forEach(el => seen.observe(el));

// La cabecera se aparta al bajar y vuelve al subir
const top_ = $('[data-top]');
const arches = $$('[data-depth]');
let last = scrollY, queued = false;
function onScroll() {
  queued = false;
  const y = scrollY;
  // al bajar se avanza por la galería: los arcos cercanos se abren antes
  const walk = reduce.matches ? 0 : clamp(y / innerHeight);
  arches.forEach(arch => arch.style.setProperty('--z', 1 + walk * 1.5 / arch.dataset.depth ** .7));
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

// Idioma: cambia toda la página y se recuerda para la próxima visita
const hello = $('[data-hello]');
const root = document.documentElement;
let swap;
function speak(button) {
  setLanguage(button.dataset.lang);
  hello.textContent = button.dataset.text;
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b === button));
}
$$('[data-lang]').forEach(button => button.addEventListener('click', () => {
  clearTimeout(swap);
  root.classList.add('swap');
  swap = setTimeout(() => {
    // los botones se quedan donde estaban aunque cambie el alto de lo de arriba
    const before = button.getBoundingClientRect().top;
    speak(button);
    scrollBy({ top: button.getBoundingClientRect().top - before, behavior: 'instant' });
    root.classList.remove('swap');
  }, reduce.matches ? 0 : 220);
}));
try {
  const saved = $(`[data-lang="${localStorage.getItem('idioma')}"]`);
  if (saved && saved.dataset.lang !== 'es') speak(saved);
} catch {}

// Copiar el correo
const copy = $('[data-copy]');
const label = $('span', copy);
let back;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.copy);
    label.textContent = translate('Correo copiado');
  } catch {
    label.textContent = translate('No se ha podido copiar');
  }
  clearTimeout(back);
  back = setTimeout(() => { label.textContent = translate('Copiar correo'); }, 2400);
});
