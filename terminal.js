// Terminal de la portada: se escribe sola al cargar y responde a los botones
{
  const screen = $('[data-screen]'), menu = $('[data-commands]');
  // los nombres de los archivos, en el idioma de la página (en árabe se dejan en inglés)
  const NAMES = {
    es: ['proyectos', 'estudios', 'herramientas', 'contacto'],
    it: ['progetti', 'studi', 'strumenti', 'contatti'],
    en: ['projects', 'studies', 'tools', 'contact'],
    fr: ['projets', 'etudes', 'outils', 'contact'],
    de: ['projekte', 'studium', 'werkzeuge', 'kontakt'],
  };
  const VERBS = ['ls', 'cat', 'cat', 'open'];
  const names = () => NAMES[root.lang] || NAMES.en;
  const command = i => i ? `${VERBS[i - 1]} ${names()[i - 1]}` : 'whoami';

  // cada respuesta es una lista de [texto, clase, enlace]
  const ANSWERS = [
    () => [['Yusuf Coletti', 'strong'], [translate('Consultor informático')], [translate('Coletti Consulting y Natuhal S.L.'), 'dim']],
    () => [
      ['Navaja', 'name', '#proyectos'], [translate('Proyecto propio, en desarrollo.'), 'dim'],
      ['GuiaMe', 'name', 'https://github.com/suliman-mimon/guiame'], [translate('Proyecto en equipo, Universidad de Granada, 2026'), 'dim'],
      ['MuseoMóvil', 'name', 'https://github.com/yusufcoletti/MuseoMovil'], [translate('Proyecto en equipo, 2025 y 2026'), 'dim'],
    ],
    () => [[translate('Doble Grado en Ingeniería Informática y ADE'), 'strong'], [translate('Universidad de Granada, 2022–2027')], [translate('Con dos menciones: Inteligencia Artificial y Sistemas de Información.'), 'dim']],
    () => [['Python, Java, C, C++, CLIPS', 'strong'], ['JavaScript, PHP, Ruby, HTML, CSS'], ['Odoo, Linux, Bash']],
    () => [['yusufcoletti@gmail.com', 'name', 'mailto:yusufcoletti@gmail.com'], ['github.com/yusufcoletti', 'name', 'https://github.com/yusufcoletti'], ['linkedin.com/in/yusuf-luigi-coletti', 'name', 'https://www.linkedin.com/in/yusuf-luigi-coletti-12b86b238/']],
  ];

  const wait = ms => new Promise(done => setTimeout(done, ms));
  const add = (parent, tag, className, text = '') => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = text;
    parent.append(el);
    return el;
  };
  const down = () => { screen.scrollTop = screen.scrollHeight; };
  let run = 0, history = [];

  function prompt() {
    const line = add(screen, 'p', 'term-line');
    add(line, 'span', 'term-prompt', '~ ').setAttribute('aria-hidden', 'true');
    const typed = add(line, 'span', '');
    add(line, 'i', 'term-cursor').setAttribute('aria-hidden', 'true');
    down();
    return { line, typed };
  }
  function answer(i, slow) {
    const box = add(screen, 'div', 'term-answer');
    ANSWERS[i]().forEach(([text, kind, href], n) => {
      const row = add(box, 'p', kind ? `term-${kind}` : '', href ? '' : text);
      row.dir = 'auto';
      if (href) add(row, 'a', '', text).href = href;
      if (slow) row.style.animation = `term-in .3s ${n * 55}ms both`;
    });
  }
  // escribe las órdenes una detrás de otra; una pulsación nueva corta la anterior
  async function play(list, slow) {
    const mine = ++run;
    for (const i of list) {
      $('.term-line:last-child', screen)?.remove();
      const { line, typed } = prompt();
      const text = command(i);
      if (slow) {
        await wait(260);
        for (let n = 1; n <= text.length; n++) {
          if (mine !== run) return;
          typed.textContent = text.slice(0, n);
          await wait(48);
        }
        await wait(170);
        if (mine !== run) return;
      }
      typed.textContent = text;
      $('.term-cursor', line).remove();
      history.push(i);
      answer(i, slow);
      prompt();
      if (slow) await wait(420);
      if (mine !== run) return;
    }
  }
  function redraw() {
    const list = history.length ? history.slice(-3) : [0, 1];
    history = [];
    screen.textContent = '';
    $$('button', menu).forEach((b, i) => { b.textContent = i ? names()[i - 1] : 'whoami'; });
    play(list, false);
  }

  ANSWERS.forEach((_, i) => {
    const button = add(menu, 'button', '', i ? names()[i - 1] : 'whoami');
    button.type = 'button';
    button.addEventListener('click', () => play([i], !reduce.matches));
  });
  screen.textContent = '';
  prompt();
  document.addEventListener('idioma', redraw);
  if (reduce.matches) play([0, 1], false);
  else setTimeout(() => { if (!run) play([0, 1], true); }, 700);
}
