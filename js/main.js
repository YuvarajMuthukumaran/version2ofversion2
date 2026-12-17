/* Tulasi Healthcare app launch, v2: menu, word-by-word headlines, reveals, loops that rest off screen, scroll depth, the hero tilt, videos that play only while seen. */
(() => {
  // App store switch. Each store shows a "Coming soon" button until it is live.
  // At launch: set live to true and paste the store URL. Nothing else needs to change.
  const STORES = {
    'app-store': { live: false, url: '' },
    'google-play': { live: false, url: '' }
  };
  const root = document.documentElement;
  const motion = root.classList.contains('motion');
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  window.__tulasi = true;
  if ((navigator.hardwareConcurrency || 8) <= 4 && (navigator.deviceMemory || 8) <= 4) root.classList.add('lite');

  // Live stores get their official badge text and icon back; the rest stay "Coming soon" (no link, aria-disabled).
  const STORE_BADGE = {
    'app-store': { pre: 'Download on the', name: 'App Store', icon: '#i-apple' },
    'google-play': { pre: 'Get it on', name: 'Google Play', icon: '#i-play' }
  };
  document.querySelectorAll('[data-store]').forEach(a => {
    const cfg = STORES[a.dataset.store], badge = STORE_BADGE[a.dataset.store];
    if (!cfg || !badge || !cfg.live || !cfg.url) return;
    a.className = 'store';
    a.href = cfg.url; a.rel = 'noopener';
    ['role', 'aria-disabled', 'aria-label'].forEach(n => a.removeAttribute(n));
    a.innerHTML = `<svg class="ico" aria-hidden="true"><use href="${badge.icon}"/></svg><span><small>${badge.pre}</small><b>${badge.name}</b></span>`;
  });
  // Coming soon: a soft light follows the cursor across the metal (mouse only).
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.store.is-soon').forEach(el => {
      let raf = 0;
      el.addEventListener('pointermove', e => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${e.clientX - r.left}px`);
          el.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
      });
    });
  }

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
    const phone = document.querySelector('.hv .phone-hero');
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

  // Booking: one phone, four moments, moved by the visitor's own scroll. With motion allowed, the section
  // holds in place while the page scrolls past it: each stretch of scrolling moves Discover, Connect,
  // Choose, Confirm (text, phone and tab together), scrolling back goes back, and after Confirm the page
  // carries on. A tab, the arrow keys or a swipe on the phone scroll to that moment. With reduced motion
  // the section stays in the flow and the tabs switch moments in place. Every change is a class change,
  // so CSS transitions pick up from wherever they are.
  const bk2 = document.querySelector('[data-bk2]');
  if (bk2) {
    const go = $$('[data-bk2-go]', bk2);
    const lines = $$('[data-bk2-line]', bk2);
    const seg = bk2.querySelector('.bk2-seg');
    const screen = bk2.querySelector('.bk2-screen');
    const phone = bk2.querySelector('.bk2-phone');
    const track = bk2.querySelector('.bk2-scroll');
    const pin = bk2.querySelector('.bk2-pin');
    const wrap = bk2.querySelector('.bk2-wrap');
    const stage = bk2.querySelector('.bk2-stage');
    const nav = document.querySelector('.nav');
    const LABEL = [
      'Find a doctor in the app: a search field, filters for all doctors, psychiatrists and psychology, and a list of doctors',
      'A psychiatrist’s profile in the app: specialty, the concerns they treat, patients seen, years of experience and an About Doctor section',
      'Booking in the app: consultation type (video, audio or in clinic), a date, a duration and the available times',
      'Before you confirm: the consultation type, date, duration and time on one screen, with the Confirm button'
    ];
    const N = go.length;
    // Where each moment starts, as a share of the held scroll, and where a tab scrolls to. Confirm gets the
    // longest stretch so it settles before the page moves on.
    const AT = [.22, .47, .72];
    const MID = [.06, .34, .6, .86];
    let s = -1, lock = 0, navh = 0, run = 1;
    const show = k => {
      if (k === s) return;
      s = k;
      bk2.dataset.s = k;
      seg.style.setProperty('--i', k);
      go.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
      lines.forEach((el, i) => { el.classList.toggle('is-on', i === k); if (i === k) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true'); });
      screen.setAttribute('aria-label', LABEL[k]);
    };
    const pinned = motion && 'IntersectionObserver' in window && typeof CSS !== 'undefined' && CSS.supports('position', 'sticky');
    // Phones and tablets get the four moments one under another, each with its own phone, and no held screen.
    const stackQ = window.matchMedia('(max-width: 900px), (hover: none) and (pointer: coarse)');
    const stack = document.createElement('div');
    stack.className = 'wrap bk2-stack';
    const dev = bk2.querySelector('.bk2-dev');
    lines.forEach((ln, k) => {
      const item = document.createElement('div');
      item.className = 'bk2-item';
      const tag = document.createElement('p');
      tag.className = 'bk2-step';
      tag.textContent = go[k].textContent;
      const scene = document.createElement('div');
      scene.className = 'bk2 bk2-solo in';
      scene.dataset.s = k;
      const d = dev.cloneNode(true);
      d.querySelector('.bk2-screen').setAttribute('aria-label', LABEL[k]);
      d.querySelectorAll('img').forEach(im => { im.loading = 'lazy'; });
      scene.append(d);
      item.append(tag, ln.querySelector('.bk2-h').cloneNode(true), ln.querySelector('.bk2-p').cloneNode(true), scene);
      stack.append(item);
    });
    bk2.querySelector('.bk2-after').before(stack);
    bk2.classList.add('has-stack');
    if (stackQ.matches) bk2.classList.add('in');
    if (motion && 'IntersectionObserver' in window) {
      const items = Array.from(stack.querySelectorAll('.bk2-item'));
      items.forEach(el => el.classList.add('pre'));
      const seen = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.remove('pre'); seen.unobserve(e.target); }
      }), { rootMargin: '0px 0px -12% 0px' });
      items.forEach(el => seen.observe(el));
    }
    let pick = k => show(k);
    if (pinned) {
      const mode = () => {
        const on = !stackQ.matches;
        bk2.classList.toggle('pin', on);
        if (!on) root.classList.remove('bk2-held');
        return on;
      };
      mode();
      const small = window.matchMedia('(max-width: 900px)');
      // Size the phone so the words, the phone and the tabs always fit in the held screen together.
      const fit = () => {
        // On phones the header steps aside while the section holds, so the held screen gets the full height.
        navh = small.matches || !nav ? 0 : Math.max(0, parseFloat(getComputedStyle(nav).top) || 0) + nav.offsetHeight;
        bk2.style.setProperty('--navh', navh + 'px');
        const max = small.matches ? Math.min(300, window.innerWidth * .7) : 296;
        let pw = max;
        for (let n = 0; n < 2; n++) {
          bk2.style.setProperty('--pw', pw + 'px');
          const room = pin.clientHeight - parseFloat(getComputedStyle(pin).paddingTop) - parseFloat(getComputedStyle(pin).paddingBottom);
          const over = wrap.offsetHeight - room;
          if (over <= 0 && n) break;
          pw = Math.max(small.matches ? 118 : 150, Math.min(max, pw - over / 2.17));
        }
        bk2.style.setProperty('--pw', pw + 'px');
        run = Math.max(1, track.offsetHeight - pin.offsetHeight);
      };
      let queued = false;
      const frame = () => {
        queued = false;
        if (!bk2.classList.contains('pin')) return;
        const r = track.getBoundingClientRect();
        const d = navh - r.top;
        root.classList.toggle('bk2-held', d > -pin.offsetHeight * .12 && d < run);
        if (lock) return;
        // A little give at each boundary, so a scroll that rests near one never flickers between two moments.
        const f = d / run;
        const hi = AT.filter(a => f >= a + .03).length, lo = AT.filter(a => f >= a - .03).length;
        show(s < hi ? hi : s > lo ? lo : s);
      };
      const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
      let unlock = 0;
      pick = k => {
        show(k);
        const top = window.scrollY + track.getBoundingClientRect().top - navh + MID[k] * run;
        lock = 1;
        clearTimeout(unlock);
        const release = () => { lock = 0; frame(); };
        unlock = setTimeout(release, 1200);
        if ('onscrollend' in window) window.addEventListener('scrollend', () => { clearTimeout(unlock); unlock = setTimeout(release, 60); }, { once: true });
        window.scrollTo({ top, behavior: 'smooth' });
      };
      let lastW = 0;
      const refit = () => { lastW = window.innerWidth; if (mode()) { fit(); frame(); } };
      window.addEventListener('scroll', onScroll, { passive: true });
      // Phone browsers resize the page as their address bar slides away; only a change of width resizes the phone.
      window.addEventListener('resize', () => { if (window.innerWidth !== lastW) refit(); else onScroll(); });
      small.addEventListener('change', refit);
      stackQ.addEventListener('change', refit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
      refit();
    }
    go.forEach((b, i) => b.addEventListener('click', () => pick(i)));
    seg.addEventListener('keydown', e => {
      const i = go.indexOf(document.activeElement);
      if (i < 0) return;
      let n = -1;
      if (e.key === 'ArrowRight') n = Math.min(i + 1, N - 1);
      else if (e.key === 'ArrowLeft') n = Math.max(i - 1, 0);
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = N - 1;
      if (n < 0) return;
      e.preventDefault(); go[n].focus(); pick(n);
    });
    // Swipe on the phone: left for the next moment, right for the one before. Vertical scrolling stays native.
    let x0 = null, y0 = 0;
    phone.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY; } });
    phone.addEventListener('pointerup', e => {
      if (x0 == null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      pick(Math.max(0, Math.min(N - 1, s + (dx < 0 ? 1 : -1))));
    });
    phone.addEventListener('pointercancel', () => { x0 = null; });
    if (s < 0) show(0);
    if (motion && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { bk2.classList.add('in'); io.disconnect(); }
      }), { threshold: .3 });
      io.observe(stage);
    } else {
      bk2.classList.add('in');
    }
  }
})();
