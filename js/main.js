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

  // The journal line types itself once its card is seen
  const typeLine = card => {
    const t = card.querySelector('[data-type]');
    if (!t || t.dataset.done) return;
    t.dataset.done = '1';
    const text = t.dataset.type;
    t.textContent = '';
    let n = 0;
    const tick = () => { t.textContent = text.slice(0, ++n); if (n < text.length) setTimeout(tick, 48 + Math.random() * 60); };
    setTimeout(tick, 900);
  };

  // Reveals
  if (motion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.classList.contains('t-journal')) typeLine(e.target);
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
    const drifters = $$('.split-media .phone, .assess-media .phone, .sos-media .phone');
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

  // Consultations: on wide screens the card stays in place while the reader scrolls; how far they are through the
  // track picks the step, opens its text, fills its bar and changes the screen. A step's title takes them straight to it.
  // On phones each step is its own card, and its outline starts once the card is in view.
  const cs = document.querySelector('[data-cs]');
  if (cs) {
    const steps = $$('.cs-step', cs);
    const shots = $$('.cs-shot', cs);
    const track = cs.querySelector('.cs-track');
    const pin = cs.querySelector('.cs-pin');
    const card = cs.querySelector('.cs-card');
    const narrow = window.matchMedia('(max-width: 900px)');
    let active = -1, queued = false;
    const show = k => {
      if (k === active) return;
      active = k;
      cs.dataset.active = k;
      steps.forEach((s, i) => s.classList.toggle('is-on', i === k));
      shots.forEach((img, i) => {
        img.classList.toggle('is-on', i === k);
        if (i === k) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true');
      });
    };
    const span = () => Math.max(1, track.offsetHeight - card.offsetHeight);
    const frame = () => {
      queued = false;
      if (narrow.matches) return;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const p = Math.min(1, Math.max(0, (top - track.getBoundingClientRect().top) / span()));
      const k = Math.min(2, Math.floor(p * 3));
      show(k);
      steps.forEach((s, i) => s.style.setProperty('--sp', i < k ? 1 : i > k ? 0 : Math.min(1, p * 3 - k).toFixed(4)));
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    $$('[data-cs-go]', cs).forEach(b => b.addEventListener('click', () => {
      if (narrow.matches) return;
      const k = +b.dataset.csGo;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const y = window.scrollY + track.getBoundingClientRect().top - top + span() * (k + .5) / 3;
      window.scrollTo({ top: y, behavior: motion ? 'smooth' : 'instant' });
    }));
    // Desktop screens load with the section; the phone cards load as they come near
    const warm = () => { if (!narrow.matches) shots.forEach(img => { img.loading = 'eager'; }); };
    warm();
    narrow.addEventListener && narrow.addEventListener('change', () => { warm(); ask(); });
    if (motion && 'IntersectionObserver' in window) {
      const lo = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('play', e.isIntersecting)), { threshold: .35 });
      $$('[data-cs-fig]', cs).forEach(f => lo.observe(f));
      new IntersectionObserver(es => es.forEach(e => cs.classList.toggle('play', e.isIntersecting))).observe(track);
    }
    show(0);
    ask();
  }

  // Breathing: the recording is exactly one 16-second cycle. The square and its cue take their start time from the
  // recording whenever it starts, resumes or loops, so the two never drift apart or cut in mid-breath.
  const breath = document.querySelector('video[data-breath]');
  const box = breath && breath.closest('.tool').querySelector('.g-box');
  if (motion && breath && box) {
    const sync = () => {
      box.style.setProperty('--bt', (-breath.currentTime).toFixed(3) + 's');
      box.classList.add('resync');
      void box.offsetWidth;
      box.classList.remove('resync');
    };
    let last = 0;
    breath.addEventListener('playing', sync);
    breath.addEventListener('seeked', sync);
    breath.addEventListener('timeupdate', () => { if (breath.currentTime + .5 < last) sync(); last = breath.currentTime; });
  }



  // The phone demo: two scenes inside one phone. A tab swaps the scene at once and replays that scene's short sequence;
  // the frame stays still while the screens slide, the tab indicator follows and the light behind the phone shifts.
  const dm = document.getElementById('demo');
  if (dm) {
    const tabs = $$('[role="tab"]', dm);
    const scenes = { lib: dm.querySelector('.dm-lib'), as: dm.querySelector('.dm-as') };
    const topics = dm.querySelector('.dm-topics');
    const pill = dm.querySelector('.dm-pill');
    const panel = dm.querySelector('#dm-screen');
    const BEATS = ['seq', 'b1', 'b2', 'b3', 'b4', 'b5'];
    const side = { lib: dm.querySelector('.dm-sp-lib'), as: dm.querySelector('.dm-sp-as') };
    const STEPS = ['s1', 's2', 's3', 'sd'];
    const mark = (name, ...c) => { if (side[name]) side[name].classList.add(...c); };
    let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const place = (key, still) => {
      const c = topics.querySelector(`[data-c="${key}"]`);
      if (still) pill.style.transition = 'none';
      pill.style.setProperty('--px', c.offsetLeft + 'px');
      pill.style.setProperty('--pw', c.offsetWidth + 'px');
      topics.dataset.on = key;
      if (still) { void pill.offsetWidth; pill.style.transition = ''; }
    };
    const play = name => {
      const el = scenes[name];
      el.classList.remove(...BEATS);
      Object.values(side).forEach(sp => sp && sp.classList.remove(...STEPS));
      if (!motion) { if (name === 'lib') place('umh', true); el.classList.add('b1', 'b2', 'b3', 'b4', 'b5'); mark(name, ...STEPS); return; }
      el.classList.add('seq');
      if (name === 'lib') {
        place('all', true);
        at(80, () => el.classList.add('b1'));
        at(520, () => { place('umh'); mark('lib', 's1'); });
        at(1050, () => { el.classList.add('b2'); mark('lib', 's2'); });
        at(1750, () => { el.classList.add('b3'); mark('lib', 's3'); });
        at(3200, () => { el.classList.add('b4', 'b5'); mark('lib', 'sd'); });
      } else {
        el.classList.add('b1');
        at(420, () => el.classList.add('b2'));
        at(1150, () => { el.classList.add('b3'); mark('as', 's1'); });
        at(2050, () => { el.classList.add('b4'); mark('as', 's2'); });
        at(2950, () => { el.classList.add('b5'); mark('as', 's3', 'sd'); });
      }
    };
    const set = name => {
      dm.dataset.scene = name;
      tabs.forEach(t => {
        const on = t.dataset.go === name;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on) panel.setAttribute('aria-labelledby', t.id);
      });
      Object.entries(scenes).forEach(([k, el]) => { const on = k === name; el.setAttribute('aria-hidden', String(!on)); el.inert = !on; });
    };
    const go = name => {
      clear();
      dm.classList.add('live', 'lit');
      set(name);
      if (motion) { dm.classList.remove('dm-swept'); void dm.offsetWidth; dm.classList.add('dm-swept'); }
      play(name);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => go(t.dataset.go));
      t.addEventListener('keydown', e => {
        const k = e.key;
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(k)) return;
        e.preventDefault();
        const n = k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : (i + (k === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[n].focus();
        go(tabs[n].dataset.go);
      });
    });
    set('lib');
    if (!motion) { dm.classList.add('live', 'lit'); play('lib'); }
    else {
      scenes.lib.classList.add('seq');
      place('all', true);
      const io = new IntersectionObserver(es => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect();
        if (dm.classList.contains('live')) return;
        dm.classList.add('live', 'dm-swept');
        setTimeout(() => { if (!dm.classList.contains('lit')) { dm.classList.add('lit'); play('lib'); } }, 650);
      }, { threshold: .3 });
      io.observe(dm.querySelector('.dm-stage'));
    }
    const replace = () => place(topics.dataset.on || 'umh', true);
    window.addEventListener('resize', replace, { passive: true });
    if (document.fonts) document.fonts.ready.then(replace);
  }
})();
