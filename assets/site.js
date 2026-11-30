{
  const WA = 'https://wa.me/5531996589729?text=';

  // Menu
  const btn = document.querySelector('.menu-btn');
  const drawer = document.getElementById('drawer');
  if (btn && drawer) {
    btn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  // Reveal
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  // Catalog filter
  const chips = document.querySelectorAll('.chips button');
  chips.forEach(b => b.addEventListener('click', () => {
    chips.forEach(c => c.setAttribute('aria-pressed', c === b));
    const f = b.dataset.f;
    document.querySelectorAll('.price li').forEach(li => {
      li.hidden = !(f === 'todos' || li.dataset.c === f);
    });
  }));

  // Castings picker
  const picks = document.querySelectorAll('.pick');
  const out = document.getElementById('picked-list');
  const send = document.getElementById('picked-send');
  const sync = () => {
    const sel = [...picks].filter(p => p.getAttribute('aria-pressed') === 'true').map(p => p.dataset.name);
    if (!out) return;
    out.textContent = sel.length ? 'Selecionados: ' + sel.join(', ') : 'Nenhum perfil selecionado ainda';
    const msg = 'Olá! Sou contratante e gostaria de solicitar um casting' + (sel.length ? ' com estes perfis: ' + sel.join(', ') + '.' : '.');
    send.href = WA + encodeURIComponent(msg);
  };
  picks.forEach(p => {
    const b = p.querySelector('button');
    b.addEventListener('click', () => {
      const on = p.getAttribute('aria-pressed') !== 'true';
      p.setAttribute('aria-pressed', on);
      b.textContent = on ? 'Selecionado ✓' : 'Selecionar perfil';
      b.classList.toggle('line', !on);
      sync();
    });
  });
  if (picks.length) sync();

  // Contato -> WhatsApp
  const form = document.getElementById('contato-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      const lines = [
        'Olá! Vim pelo site da Anne Models.',
        'Nome: ' + (d.get('nome') || ''),
        d.get('idade') ? 'Idade: ' + d.get('idade') : '',
        d.get('cidade') ? 'Cidade: ' + d.get('cidade') : '',
        d.get('email') ? 'E-mail: ' + d.get('email') : '',
        'Assunto: ' + d.get('assunto'),
        '',
        d.get('msg') || ''
      ].filter((l, i) => l !== '' || i === 6);
      const url = WA + encodeURIComponent(lines.join('\n'));
      const a = document.getElementById('contato-go');
      a.href = url; a.hidden = false;
      document.getElementById('contato-status').textContent = 'Mensagem pronta. Toque no botão para abrir o WhatsApp.';
      a.focus();
    });
  }
}
