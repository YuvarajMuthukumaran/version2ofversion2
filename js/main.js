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
    $$('.h1[data-words], [data-rv] .h2, [data-rv] .h3, [data-rv].h2, [data-rv] .lj-h, [data-rv] .lj-t').forEach(h => {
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

  // Consultations: the reader's scroll picks the step. On wide screens the pinned device follows it: the screen changes,
  // and that step's close-ups lift out of it. --p (0 to 1) is how far through the steps the reader is; it drives the rail
  // and a slight turn of the device. On phones each step has its own panel, whose close-ups lift once it is well in view.
  const story = document.querySelector('[data-story]');
  if (story) {
    const chs = $$('.st-ch', story);
    const shots = $$('.st-shot', story);
    const pieces = $$('.st-dev-main .sp, .st-dev-main .sk', story);
    const tabs = $$('[data-st-tab]', story);
    const ind = story.querySelector('.st-tabs-ind');
    const stage = story.querySelector('.st-stage');
    const narrow = window.matchMedia('(max-width: 900px)');
    const calm = !motion;
    let active = -1, queued = false, seen = false, live = !('IntersectionObserver' in window);
    const place = () => {
      const t = tabs[Math.max(0, active)];
      if (!t || !ind) return;
      ind.style.left = t.offsetLeft + 'px';
      ind.style.width = t.offsetWidth + 'px';
    };
    const lift = () => pieces.forEach(sp => sp.classList.toggle('up', seen && +sp.dataset.for === active));
    const show = k => {
      if (k === active) return;
      active = k;
      story.dataset.active = k;
      chs.forEach((c, i) => c.classList.toggle('is-on', i === k));
      shots.forEach((img, i) => {
        img.classList.toggle('is-active', i === k);
        img.classList.toggle('is-past', i < k);
        if (i === k) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true');
      });
      tabs.forEach((t, i) => { if (i === k) t.setAttribute('aria-current', 'step'); else t.removeAttribute('aria-current'); });
      place();
      lift();
    };
    const measure = () => {
      queued = false;
      if (narrow.matches) return;
      const vh = window.innerHeight;
      // A step takes over once its middle passes 70% of the screen (about when its title reaches the middle)
      let k = 0;
      chs.forEach((c, i) => { const r = c.getBoundingClientRect(); if (r.top + r.height / 2 < vh * .7) k = i; });
      show(k);
      if (!seen) {
        const r = stage.getBoundingClientRect();
        if (r.top < vh * .55 && r.bottom > vh * .4) { seen = true; lift(); }
      }
      const mid = c => { const r = c.getBoundingClientRect(); return r.top + r.height / 2; };
      const a = mid(chs[0]), z = mid(chs[chs.length - 1]);
      const p = Math.min(1, Math.max(0, (vh * .55 - a) / Math.max(1, z - a)));
      story.style.setProperty('--p', p.toFixed(4));
    };
    const ask = () => { if (live && !queued) { queued = true; requestAnimationFrame(measure); } };
    if (!live) new IntersectionObserver(es => es.forEach(e => { live = e.isIntersecting; if (live) ask(); })).observe(story);
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', () => { place(); ask(); });
    // Tabs: go to a step. Its middle lands a little above the centre of the screen, so it becomes the active step.
    tabs.forEach(t => t.addEventListener('click', e => {
      const c = chs[+t.dataset.stTab];
      if (!c || narrow.matches) return;
      e.preventDefault();
      const r = c.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - window.innerHeight * .5, behavior: calm ? 'auto' : 'smooth' });
      c.querySelector('.st-title').setAttribute('tabindex', '-1');
      c.querySelector('.st-title').focus({ preventScroll: true });
    }));
    // Load the stage's screens and close-ups early on wide screens, so a change never waits on the network
    const warm = () => { if (!narrow.matches) story.querySelectorAll('.st-dev-main img').forEach(img => { img.loading = 'eager'; }); };
    warm();
    narrow.addEventListener('change', () => { warm(); ask(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    // Phones: each step's close-ups lift once its panel is well in view
    const figs = $$('.st-fig', story);
    if (calm || !('IntersectionObserver' in window)) figs.forEach(f => f.classList.add('lift'));
    else {
      const fio = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('lift'); fio.unobserve(e.target); }
      }), { threshold: .45 });
      figs.forEach(f => fio.observe(f));
    }
    if (calm) seen = true;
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


  // Learning library: the index follows the reader, its stem fills with progress, a switch changes the titles and the
  // screen beside them, lifted rows drift at their own depth, and screen windows scroll their capture as you read.
  const lj = document.querySelector('[data-lj]');
  if (lj) {
    const scenes = $$('[data-lj-scene]', lj);
    const links = $$('[data-lj-link]', lj);
    const rail = lj.querySelector('.lj-rail');
    const btns = $$('[data-lj-type]', lj);
    const setType = t => {
      btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ljType === t)));
      $$('[data-lj-list]', lj).forEach(l => {
        const on = l.dataset.ljList === t;
        l.classList.toggle('is-on', on);
        if (on) l.removeAttribute('aria-hidden'); else l.setAttribute('aria-hidden', 'true');
        Array.from(l.querySelectorAll('li')).forEach((li, i) => li.style.setProperty('--i', i));
      });
      $$('[data-lj-shot]', lj).forEach(img => {
        const on = img.dataset.ljShot === t;
        img.classList.toggle('is-on', on);
        if (on) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true');
      });
      ask();
    };
    btns.forEach(b => b.addEventListener('click', () => setType(b.dataset.ljType)));

    const depth = motion && !root.classList.contains('lite') ? $$('[data-depth]', lj) : [];
    const pans = motion ? $$('[data-pan]', lj) : [];
    const lift = motion ? lj.querySelector('[data-lift]') : null;
    let queued = false, active = -1;
    const frame = () => {
      queued = false;
      const vh = window.innerHeight;
      // Which scene the reader is in: the last one whose top has passed 55% of the screen
      let k = 0;
      scenes.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .55) k = i; });
      if (k !== active) {
        active = k;
        links.forEach((a, i) => { a.classList.toggle('is-on', i === k); if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      }
      if (rail) {
        const a = scenes[0].getBoundingClientRect(), z = scenes[scenes.length - 1].getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * .55 - a.top) / Math.max(1, z.bottom - a.top - vh * .3)));
        rail.style.setProperty('--lp', p.toFixed(4));
      }
      // For you: the two rows lift out of the screen as the scene comes up, and are fully out by mid-screen
      if (lift) {
        const r = lift.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * .95 - r.top) / (vh * .6)));
        lift.style.setProperty('--lp1', (p * p * (3 - 2 * p)).toFixed(4));
      }
      depth.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        el.style.translate = '0 ' + (((r.top + r.height / 2) - vh / 2) * -parseFloat(el.dataset.depth)).toFixed(1) + 'px';
      });
      pans.forEach(w => {
        const r = w.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const img = w.querySelector('img.is-on') || w.querySelector('img');
        const room = img.offsetHeight - w.clientHeight;
        if (room <= 0) { img.style.setProperty('--pan', '0px'); return; }
        const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (vh * .85)));
        img.style.setProperty('--pan', (-room * p * .85).toFixed(1) + 'px');
      });
    };
    function ask() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    setType('articles');

    // The breathing ring and cue take their start from the app's recording, so they always show the same step
    const v = lj.querySelector('video[data-lj-breath]');
    const s3 = v && v.closest('.lj-s3');
    if (motion && v && s3) {
      const sync = () => { s3.style.setProperty('--bt', (-v.currentTime).toFixed(3) + 's'); s3.classList.add('resync'); void s3.offsetWidth; s3.classList.remove('resync'); };
      let last = 0;
      v.addEventListener('playing', sync);
      v.addEventListener('seeked', sync);
      v.addEventListener('timeupdate', () => { if (v.currentTime + .5 < last) sync(); last = v.currentTime; });
    }
  }

})();
