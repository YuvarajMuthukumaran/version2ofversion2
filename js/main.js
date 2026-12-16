/* Tulasi Healthcare app launch, v2: menu, word-by-word headlines, reveals, loops that rest off screen, scroll depth, the hero tilt, videos that play only while seen. */
(() => {
  // Add the store URLs here once the app is public. Until then the badges point to the download section.
  const STORE_LINKS = { 'app-store': '', 'google-play': '' };
  const root = document.documentElement;
  const motion = root.classList.contains('motion');
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  window.__tulasi = true;
  if ((navigator.hardwareConcurrency || 8) <= 4 && (navigator.deviceMemory || 8) <= 4) root.classList.add('lite');

  document.querySelectorAll('[data-store]').forEach(a => {
    const url = STORE_LINKS[a.dataset.store];
    if (url) { a.href = url; a.rel = 'noopener'; }
  });

  // Menu
  const toggle = document.querySelector('.nav-toggle');
  const sheet = document.getElementById('sheet');
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    sheet.hidden = !open;
  };
  if (toggle && sheet) {
    toggle.addEventListener('click', () => setMenu(sheet.hidden));
    sheet.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); toggle.focus(); } });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
  }

  // Headlines arrive word by word. The heading keeps its full text as its name.
  if (motion) {
    $$('.h1[data-words], [data-rv] .h2, [data-rv] .h3, [data-rv].h2').forEach(h => {
      const label = h.textContent.replace(/\s+/g, ' ').trim();
      let i = 0;
      const frag = document.createDocumentFragment();
      Array.from(h.childNodes).forEach(n => {
        if (n.nodeType !== 3) { frag.appendChild(n); return; }
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'w';
          w.setAttribute('aria-hidden', 'true');
          const inner = document.createElement('span');
          inner.style.setProperty('--i', i++);
          inner.textContent = part;
          w.appendChild(inner);
          frag.appendChild(w);
        });
      });
      h.textContent = '';
      h.appendChild(frag);
      h.setAttribute('aria-label', label);
    });
    $$('[data-st]').forEach(l => Array.from(l.children).forEach((c, i) => c.style.setProperty('--i', i)));
    $$('.hero-index li').forEach((c, i) => c.style.setProperty('--i', i));
    let k = 0;
    $$('.perms .on').forEach(li => li.style.setProperty('--i', k++));
  }

  // Reveals
  if (motion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('[data-rv], [data-st]').forEach(el => io.observe(el));

    // Loops run only while on screen
    const lio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('play', e.isIntersecting)), { threshold: 0 });
    $$('[data-loop]').forEach(el => lio.observe(el));
  } else {
    $$('[data-rv], [data-st]').forEach(el => el.classList.add('in'));
  }

  // Scroll depth: the hero copy lifts away, the hero phone trails, and section phones drift against the scroll
  if (motion && !root.classList.contains('lite')) {
    const hero = document.querySelector('.hero');
    const copy = document.querySelector('.hero-copy');
    const vis = document.querySelector('.hero-visual');
    const drifters = [];
    const small = window.matchMedia('(max-width: 900px)');
    let queued = false;
    const frame = () => {
      queued = false;
      const vh = window.innerHeight;
      const y = window.scrollY;
      if (hero && y < hero.offsetHeight) {
        const f = small.matches ? .5 : 1;
        copy.style.translate = '0 ' + (y * .22 * f).toFixed(1) + 'px';
        copy.style.opacity = Math.max(0, 1 - y / (vh * .9)).toFixed(3);
        vis.style.translate = '0 ' + (y * .1 * f).toFixed(1) + 'px';
      }
      const k = small.matches ? .05 : .09;
      drifters.forEach(p => {
        const r = p.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        p.style.translate = '0 ' + (((r.top + r.height / 2) - vh / 2) * -k).toFixed(1) + 'px';
      });
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    frame();

    // The hero phone leans toward the cursor, on devices with a mouse
    const phone = document.querySelector('.hv .phone');
    if (phone && hero && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let tx = 0, ty = 0, cx = 0, cy = 0, run = false;
      const loop = () => {
        cx += (tx - cx) * .08; cy += (ty - cy) * .08;
        phone.style.setProperty('--rx', cy.toFixed(2) + 'deg');
        phone.style.setProperty('--ry', cx.toFixed(2) + 'deg');
        if (Math.abs(tx - cx) + Math.abs(ty - cy) > .01) requestAnimationFrame(loop); else run = false;
      };
      const go = () => { if (!run) { run = true; requestAnimationFrame(loop); } };
      hero.addEventListener('pointermove', e => {
        const r = phone.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2))) * 7;
        ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2))) * -5;
        go();
      });
      hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; go(); });
    }
  }

  // Recordings play only while on screen, never with reduced motion, and never while the visitor has paused animations
  const videos = $$('video[data-play]');
  const seen = new Set();
  const playIfAllowed = v => { if (root.classList.contains('paused') || !seen.has(v)) return; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  if (motion && 'IntersectionObserver' in window) {
    const vio = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { seen.add(v); playIfAllowed(v); } else { seen.delete(v); v.pause(); }
    }), { threshold: .35 });
    videos.forEach(v => vio.observe(v));
  }

  // Pause and resume every loop on the page (CSS loops and recordings)
  const toggles = $$('[data-motion-toggle]');
  toggles.forEach(btn => btn.addEventListener('click', () => {
    const paused = root.classList.toggle('paused');
    toggles.forEach(b => {
      b.setAttribute('aria-pressed', String(paused));
      b.querySelector('span').textContent = paused ? 'Resume animations' : 'Pause animations';
    });
    videos.forEach(v => (paused ? v.pause() : playIfAllowed(v)));
  }));

  // Booking: one phone, four moments. It plays through once when it comes into view (motion allowed),
  // then rests on Confirm. The chapters, the arrow keys and a swipe on the phone move between moments,
  // and the round button pauses, resumes or replays. Every change is a class change, so CSS transitions
  // pick up from wherever they are and rapid clicks never stack.
  const bk2 = document.querySelector('[data-bk2]');
  if (bk2) {
    const go = $$('[data-bk2-go]', bk2);
    const lines = $$('[data-bk2-line]', bk2);
    const seg = bk2.querySelector('.bk2-seg');
    const screen = bk2.querySelector('.bk2-screen');
    const phone = bk2.querySelector('.bk2-phone');
    const play = bk2.querySelector('[data-bk2-play]');
    const LABEL = [
      'Find a doctor in the app: a search field, filters for all doctors, psychiatrists and psychology, and a list of doctors',
      'A psychiatrist’s profile in the app: specialty, the concerns they treat, patients seen, years of experience and an About Doctor section',
      'Booking in the app: consultation type (video, audio or in clinic), a date, a duration and the available times',
      'Before you confirm: the consultation type, date, duration and time on one screen, with the Confirm button'
    ];
    const DWELL = [4600, 4800, 5200];
    let s = 0, timer = 0, mode = 'idle', seen = false;
    const setMode = m => {
      mode = m;
      if (!play) return;
      play.dataset.mode = m === 'idle' ? 'ended' : m;
      play.setAttribute('aria-label', m === 'playing' ? 'Pause the walkthrough' : m === 'paused' ? 'Play the walkthrough' : 'Replay the walkthrough');
    };
    const show = k => {
      s = k;
      bk2.dataset.s = k;
      seg.style.setProperty('--i', k);
      go.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
      lines.forEach((el, i) => { el.classList.toggle('is-on', i === k); if (i === k) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true'); });
      screen.setAttribute('aria-label', LABEL[k]);
    };
    const halt = () => clearTimeout(timer);
    const schedule = () => {
      halt();
      if (s >= go.length - 1) { setMode('ended'); return; }
      timer = setTimeout(() => {
        if (mode !== 'playing') return;
        if (root.classList.contains('paused') || document.hidden || !seen) { schedule(); return; }
        show(s + 1); schedule();
      }, DWELL[s]);
    };
    const start = from => { setMode('playing'); if (from != null) show(from); schedule(); };
    const pick = k => { halt(); show(k); setMode(k === go.length - 1 ? 'ended' : 'paused'); };
    go.forEach((b, i) => b.addEventListener('click', () => pick(i)));
    seg.addEventListener('keydown', e => {
      const i = go.indexOf(document.activeElement);
      if (i < 0) return;
      let n = -1;
      if (e.key === 'ArrowRight') n = Math.min(i + 1, go.length - 1);
      else if (e.key === 'ArrowLeft') n = Math.max(i - 1, 0);
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = go.length - 1;
      if (n < 0) return;
      e.preventDefault(); go[n].focus(); pick(n);
    });
    if (play) play.addEventListener('click', () => {
      if (mode === 'playing') { halt(); setMode('paused'); }
      else if (mode === 'paused') start();
      else start(0);
    });
    // Swipe on the phone: left for the next moment, right for the one before. Vertical scrolling stays native.
    let x0 = null, y0 = 0;
    phone.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY; } });
    phone.addEventListener('pointerup', e => {
      if (x0 == null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      pick(Math.max(0, Math.min(go.length - 1, s + (dx < 0 ? 1 : -1))));
    });
    phone.addEventListener('pointercancel', () => { x0 = null; });
    show(0);
    if (motion && 'IntersectionObserver' in window) {
      if (play) play.hidden = false;
      setMode('paused');
      let first = true;
      const io = new IntersectionObserver(es => es.forEach(e => {
        seen = e.isIntersecting;
        if (seen && first) { first = false; bk2.classList.add('in'); timer = setTimeout(() => start(), 900); }
      }), { threshold: .4 });
      io.observe(bk2.querySelector('.bk2-stage'));
    } else {
      bk2.classList.add('in');
    }
  }
})();
