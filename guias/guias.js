// La página sale en el idioma elegido en la portada
try {
  const saved = localStorage.getItem('idioma');
  if (LANGS.includes(saved)) setLanguage(saved);
} catch {}

// Entradas: cada guía aparece una vez
const seen = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach(e => {
  e.target.classList.add('in');
  seen.unobserve(e.target);
}), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => seen.observe(el));
