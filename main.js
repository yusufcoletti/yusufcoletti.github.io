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

// Navaja: el scroll de la página recorre las publicaciones y los pasos de la cita
const phones = $('[data-phones]'), feed = $('[data-feed]'), steps = $('[data-steps]');
const plane = $('[data-plane]');
function movePhones() {
  const { top, bottom, height } = phones.getBoundingClientRect();
  if (bottom < 0 || top > innerHeight) return;
  const p = reduce.matches ? 0 : clamp((innerHeight * .75 - top) / (innerHeight * .55 + height * .6));
  feed.style.setProperty('--p', p.toFixed(4));
  steps.dataset.step = reduce.matches ? 1 : Math.min(2, Math.floor(p * 3));
}

// MuseoMóvil: el avión gira con el scroll (24 vistas en una sola imagen, 6 por fila)
function turnPlane() {
  const { top, bottom, height } = plane.getBoundingClientRect();
  if (bottom < 0 || top > innerHeight) return;
  const view = reduce.matches ? 12 : Math.round(clamp((innerHeight - top) / (innerHeight + height)) * 23);
  plane.style.setProperty('--x', view % 6);
  plane.style.setProperty('--y', Math.floor(view / 6));
}

// La cabecera se aparta al bajar y vuelve al subir
const top_ = $('[data-top]');
let last = scrollY, queued = false;
function onScroll() {
  queued = false;
  const y = scrollY;
  movePhones();
  turnPlane();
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
const hello = $$('[data-hello]');
const root = document.documentElement;
let swap;
function speak(button) {
  setLanguage(button.dataset.lang);
  button.dataset.text.split('|').forEach((text, i) => { hello[i].textContent = text; });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b === button));
  document.dispatchEvent(new Event('idioma'));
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

// Formulario de contacto. FormSubmit reenvía cada mensaje a este buzón
const MAILBOX = 'https://formsubmit.co/ajax/yusufcoletti@gmail.com';
const form = $('[data-form]');
const status = $('[data-status]');
let state = '';
const say = text => { state = text; status.textContent = translate(text); };
form.addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const send = $('button', form);
  if (data._honey) return;
  send.disabled = true;
  say('Enviando…');
  try {
    const reply = await fetch(MAILBOX, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: `Mensaje de ${data.name} desde tu web`, _template: 'box' }),
    });
    const result = await reply.json();
    if (!reply.ok || String(result.success) !== 'true') throw new Error(result.message);
    form.reset();
    say('Mensaje enviado. Te respondo pronto.');
  } catch {
    say('No se ha podido enviar. Prueba más tarde o escríbeme por LinkedIn.');
  }
  send.disabled = false;
});
document.addEventListener('idioma', () => { if (state) say(state); });
