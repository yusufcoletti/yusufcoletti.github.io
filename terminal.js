// Terminal de la portada: el visitante escribe órdenes y esta le responde
{
  const term = $('[data-term]'), screen = $('[data-screen]');
  const line = $('[data-line]'), input = $('input', line);
  const CV = 'assets/yusuf-coletti-cv.pdf';

  // Cada orden: su nombre en cada idioma (en árabe, el inglés), otras formas de escribirla y la respuesta.
  // La respuesta es una lista de [texto, clase, enlace].
  const COMMANDS = {
    hello: {
      names: {},
      also: 'hola ciao hi hey salut bonjour hallo مرحبا whoami',
      reply: () => [[$$('[data-hello]').map(el => el.textContent).join(' '), 'strong'], [translate('Consultor informático'), 'dim']],
    },
    cv: {
      names: {},
      also: 'curriculum resume lebenslauf',
      open: CV,
      reply: () => [[translate('Abriendo mi currículum en otra pestaña.')], ['yusuf-coletti-cv.pdf', 'name', CV]],
    },
    projects: {
      names: { es: 'proyectos', it: 'progetti', fr: 'projets', de: 'projekte' },
      also: 'proyecto project ls',
      reply: () => [
        ['Mauaid', 'name', 'https://mauaid.com'], [translate('Proyecto propio, en desarrollo.'), 'dim'],
        ['GuiaMe', 'name', 'https://github.com/suliman-mimon/guiame'], [translate('Proyecto en equipo, Universidad de Granada, 2026'), 'dim'],
        ['MuseoMóvil', 'name', 'https://github.com/yusufcoletti/MuseoMovil'], [translate('Proyecto en equipo, 2025 y 2026'), 'dim'],
      ],
    },
    experience: {
      names: { es: 'experiencia', it: 'esperienza', de: 'erfahrung' },
      also: 'trabajo work',
      reply: () => [
        [translate('Consultor informático'), 'strong'], [translate('Coletti Consulting, desde enero de 2025'), 'dim'],
        [translate('Administrador'), 'strong'], [translate('Natuhal S.L., desde diciembre de 2024'), 'dim'],
      ],
    },
    studies: {
      names: { es: 'estudios', it: 'studi', fr: 'etudes', de: 'studium' },
      also: 'formacion education',
      reply: () => [[translate('Doble Grado en Ingeniería Informática y ADE'), 'strong'], [translate('Universidad de Granada, 2022–2027'), 'dim'], [translate('Con dos menciones: Inteligencia Artificial y Sistemas de Información.')]],
    },
    tools: {
      names: { es: 'herramientas', it: 'strumenti', fr: 'outils', de: 'werkzeuge' },
      also: 'skills',
      reply: () => [['Python, Java, C, C++, CLIPS'], ['JavaScript, PHP, Ruby, HTML, CSS'], ['Odoo, Linux, Bash']],
    },
    contact: {
      names: { es: 'contacto', it: 'contatti', de: 'kontakt' },
      also: 'email mail github linkedin',
      reply: () => [[translate('Formulario de contacto'), 'name', '#contacto'], ['github.com/yusufcoletti', 'name', 'https://github.com/yusufcoletti'], ['linkedin.com/in/yusuf-luigi-coletti', 'name', 'https://www.linkedin.com/in/yusuf-luigi-coletti-12b86b238/']],
    },
    help: { names: { es: 'ayuda', it: 'aiuto', fr: 'aide', de: 'hilfe' }, also: '', reply: () => [] },
    clear: { names: {}, also: 'cls', reply: () => [] },
  };
  const nameOf = id => COMMANDS[id].names[root.lang] || id;
  const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  // vale "cv", "open cv" o "cat cv.pdf"
  function find(text) {
    const word = plain(text).replace(/^(open|cat|cd|ls|abrir|ver)\s+/, '').replace(/^\.?\//, '').replace(/(\.\w+|\/)$/, '');
    return Object.keys(COMMANDS).find(id => [id, ...Object.values(COMMANDS[id].names), ...COMMANDS[id].also.split(' ')].includes(word));
  }

  const add = (parent, tag, className, text = '') => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = text;
    parent.append(el);
    return el;
  };
  let entries = [], recall = 0, demo = true;

  function print({ text, id }, slow) {
    const box = document.createElement('div');
    box.className = 'term-entry';
    const typed = add(box, 'p', 'term-typed');
    add(typed, 'span', 'term-prompt', '~ ').setAttribute('aria-hidden', 'true');
    typed.append(text);
    const rows = id ? COMMANDS[id].reply() : [[translate('Ese comando no existe.')]];
    rows.forEach(([words, kind, href]) => {
      const row = add(box, 'p', kind ? `term-${kind}` : '', href ? '' : words);
      row.dir = 'auto';
      if (!href) return;
      const link = add(row, 'a', '', words);
      link.href = href;
      if (href === CV) link.target = '_blank';
    });
    // tras el saludo, la ayuda o un error se enseñan las órdenes; también se pueden tocar
    if (!id || id === 'hello' || id === 'help') {
      add(box, 'p', 'term-dim', translate('Escribe un comando:')).dir = 'auto';
      const menu = add(box, 'p', 'term-menu');
      Object.keys(COMMANDS).filter(key => !['hello', 'help', 'clear'].includes(key)).forEach(key => {
        const button = add(menu, 'button', '', nameOf(key));
        button.type = 'button';
        button.addEventListener('click', () => run(button.textContent));
      });
    }
    if (slow) [...box.children].slice(1).forEach((row, n) => { row.style.animation = `term-in .35s ${n * 60}ms both`; });
    line.before(box);
  }
  function run(text) {
    const id = find(text);
    input.value = '';
    if (!text.trim()) return;
    if (id === 'clear') {
      entries = [];
      $$('.term-entry', screen).forEach(el => el.remove());
      return;
    }
    entries.push({ text: text.trim(), id });
    recall = entries.length;
    print(entries.at(-1), !reduce.matches);
    screen.scrollTop = screen.scrollHeight;
    if (id && COMMANDS[id].open) window.open(COMMANDS[id].open, '_blank', 'noopener');
  }

  line.addEventListener('submit', event => {
    event.preventDefault();
    run(input.value);
  });
  input.addEventListener('keydown', event => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    recall = Math.max(0, Math.min(entries.length, recall + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = entries[recall]?.text || '';
  });
  // pulsar en cualquier parte de la terminal, o empezar a teclear, lleva a la línea de órdenes
  term.addEventListener('click', event => {
    if (!event.target.closest('a, button') && !String(getSelection())) input.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    const box = term.getBoundingClientRect();
    if (event.ctrlKey || event.metaKey || event.altKey || !/^\p{L}$/u.test(event.key)) return;
    if (document.activeElement.matches('input') || box.bottom < 120 || box.top > innerHeight - 120) return;
    input.focus({ preventScroll: true });
  });

  // al cargar se escribe sola la primera orden, salvo que el visitante se adelante
  function first() {
    if (!demo) return;
    demo = false;
    run('hello');
  }
  input.addEventListener('focus', first);
  async function greet() {
    const wait = ms => new Promise(done => setTimeout(done, ms));
    if (!reduce.matches) {
      await wait(800);
      for (let n = 1; n <= 5 && demo; n++) {
        input.value = 'hello'.slice(0, n);
        await wait(120);
      }
      await wait(260);
    }
    first();
  }
  const label = () => input.setAttribute('aria-label', translate('Escribe un comando:'));
  document.addEventListener('idioma', () => {
    label();
    $$('.term-entry', screen).forEach(el => el.remove());
    entries.forEach(entry => print(entry, false));
    screen.scrollTop = screen.scrollHeight;
  });
  label();
  greet();
}
