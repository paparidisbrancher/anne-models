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

  // ---------- Motion ----------
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header encolhe ao rolar
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', window.scrollY > 24);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Quebra títulos em palavras para a entrada mascarada
  const split = el => {
    let n = 0;
    const walk = node => {
      [...node.childNodes].forEach(ch => {
        if (ch.nodeType === 3) {
          const parts = ch.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const s = document.createElement('span'); s.textContent = p; s.style.setProperty('--d', n++);
            w.appendChild(s); frag.appendChild(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && !ch.classList.contains('w')) walk(ch);
      });
    };
    walk(el); el.classList.add('split');
  };

  const targets = [];
  if (!reduce) {
    document.querySelectorAll('h1.display, h2.h2, h2.display').forEach(h => { split(h); targets.push(h); });
    document.querySelectorAll('.ph').forEach(p => { p.classList.remove('reveal'); p.classList.add('fx'); targets.push(p); });
    // grupos entram em sequência
    const groups = '.g3>*, .g4>*, .stats>div, .facts>div, .mods>div, .rows>li, .price>li, .tl>li, .steps>li, .ticks>li, .foot-cols>div, details, .head p, .lead, .phead .btns, .cta .btns';
    document.querySelectorAll(groups).forEach(el => {
      if (el.classList.contains('reveal') || el.closest('.reveal')) return;
      el.classList.add('reveal');
      const sibs = [...el.parentElement.children];
      el.style.setProperty('--i', Math.min(sibs.indexOf(el), 8));
    });
  }
  document.querySelectorAll('.reveal').forEach(el => targets.push(el));

  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    targets.forEach(el => io.observe(el));
    // o que já está na primeira tela entra logo
    requestAnimationFrame(() => targets.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) el.classList.add('in');
    }));
  }

  // Parallax suave na foto principal
  const heroImg = document.querySelector('.hero .ph img');
  if (heroImg && !reduce) {
    let ticking = false;
    const move = () => {
      const r = heroImg.parentElement.getBoundingClientRect();
      const lim = r.height * 0.035;
      const off = Math.max(-lim, Math.min(lim, window.scrollY * 0.1));
      heroImg.style.setProperty('--py', off.toFixed(1) + 'px');
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
    move();
  }

  // Contadores nos números
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    const co = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, start = +(el.dataset.from || 0), t0 = performance.now(), dur = 1600;
      const tick = t => {
        const k = Math.min(1, (t - t0) / dur), v = Math.round(start + (end - start) * (1 - Math.pow(1 - k, 3)));
        el.textContent = v; if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick); co.unobserve(el);
    }), { threshold: 0.6 });
    counters.forEach(c => co.observe(c));
  }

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
