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
      (e.target.rvFor || e.target).classList.add('in');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    // A block that lays its children straight into the grid (display: contents, used on phones) has no box of
    // its own to watch, so its first child stands in for it.
    $$('[data-rv], [data-st], .care-vis').forEach(el => {
      let t = el;
      if (getComputedStyle(el).display === 'contents' && el.firstElementChild) { t = el.firstElementChild; t.rvFor = el; }
      io.observe(t);
    });

    // Loops run only while on screen
    const lio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('play', e.isIntersecting)), { threshold: 0 });
    $$('[data-loop]').forEach(el => lio.observe(el));
  } else {
    $$('[data-rv], [data-st], .care-vis').forEach(el => el.classList.add('in'));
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

  // Learning shelf on phones: three cards side by side that the visitor swipes through natively. The dots
  // underneath follow whichever card is in view (watched, not scroll-polled) and take you to a card.
  const shelf = document.querySelector('.lrn3');
  if (shelf && 'IntersectionObserver' in window) {
    const cards = Array.from(shelf.children);
    const dots = document.createElement('div');
    dots.className = 'lrn-dots';
    dots.setAttribute('role', 'group');
    dots.setAttribute('aria-label', 'Learning cards');
    const bs = cards.map((c, i) => {
      const b = document.createElement('button');
      const h = c.querySelector('.h3');
      b.type = 'button';
      b.setAttribute('aria-label', (i + 1) + ' of ' + cards.length + ': ' + (h ? (h.getAttribute('aria-label') || h.textContent.trim()) : ''));
      b.setAttribute('aria-current', String(i === 0));
      b.addEventListener('click', () => c.scrollIntoView({ inline: 'start', block: 'nearest', behavior: motion ? 'smooth' : 'auto' }));
      dots.append(b);
      return b;
    });
    shelf.after(dots);
    const sio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { const k = cards.indexOf(e.target); bs.forEach((b, i) => b.setAttribute('aria-current', String(i === k))); }
    }), { root: shelf, threshold: .6 });
    cards.forEach(c => sio.observe(c));
  }

  // Booking: one phone, four moments. On a large screen with a mouse, and with motion allowed, the section
  // holds in place while the page scrolls past it: each stretch of scrolling moves Discover, Connect,
  // Choose, Confirm (text, phone and tab together), scrolling back goes back, and after Confirm the page
  // carries on. A tab, the arrow keys or a swipe on the phone scroll to that moment.
  // Phones and touch tablets get the deck instead: the section stays in the page's own flow (nothing is held,
  // nothing listens to scroll) and the visitor swipes the one phone sideways, or taps a step, to move between
  // moments. Vertical swipes are left to the browser. Every change is a class change, so CSS transitions pick
  // up from wherever they are and nothing changes size.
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
    const dev = bk2.querySelector('.bk2-dev');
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
    // The step counter under the tabs ("1 of 4"), with a swipe hint until the visitor first moves the deck.
    const hint = document.createElement('p');
    hint.className = 'bk2-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.innerHTML = '<span class="bk2-count"><b>1</b> of ' + N + '</span><span class="bk2-swipe"><i></i>Swipe the phone or tap a step<i></i></span>';
    const count = hint.querySelector('b');
    bk2.querySelector('.bk2-bar').append(hint);
    const show = k => {
      if (k === s) return;
      bk2.dataset.dir = s < 0 || k > s ? 'next' : 'prev';
      s = k;
      bk2.dataset.s = k;
      seg.style.setProperty('--i', k);
      go.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
      lines.forEach((el, i) => { el.classList.toggle('is-on', i === k); if (i === k) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true'); });
      screen.setAttribute('aria-label', LABEL[k]);
      count.textContent = k + 1;
    };
    const touched = () => bk2.classList.add('moved');
    const pinned = motion && 'IntersectionObserver' in window && typeof CSS !== 'undefined' && CSS.supports('position', 'sticky');
    const deckQ = window.matchMedia('(max-width: 900px), (hover: none) and (pointer: coarse)');
    // The deck sizes its phone in CSS from the small viewport height (which never changes while the address
    // bar slides), less the room the words and tabs need. That room is measured here, and again only when
    // the width or the fonts change.
    const chrome = () => {
      if (!bk2.classList.contains('deck')) return;
      const ph = phone.getBoundingClientRect().height;
      const own = wrap.getBoundingClientRect().height - ph;
      bk2.style.setProperty('--chrome', Math.round(own + 8) + 'px');
    };
    const deck = () => {
      const on = deckQ.matches;
      bk2.classList.toggle('deck', on);
      if (on) { bk2.classList.remove('pin'); root.classList.remove('bk2-held'); chrome(); }
      return on;
    };
    deck();
    let pick = k => show(k);
    if (pinned) {
      const mode = () => {
        const on = !deck();
        bk2.classList.toggle('pin', on);
        return on;
      };
      mode();
      // Size the phone so the words, the phone and the tabs always fit in the held screen together.
      const fit = () => {
        navh = nav ? Math.max(0, parseFloat(getComputedStyle(nav).top) || 0) + nav.offsetHeight : 0;
        bk2.style.setProperty('--navh', navh + 'px');
        const max = 296;
        let pw = max;
        for (let n = 0; n < 2; n++) {
          bk2.style.setProperty('--pw', pw + 'px');
          const room = pin.clientHeight - parseFloat(getComputedStyle(pin).paddingTop) - parseFloat(getComputedStyle(pin).paddingBottom);
          const over = wrap.offsetHeight - room;
          if (over <= 0 && n) break;
          pw = Math.max(150, Math.min(max, pw - over / 2.17));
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
        if (lock) return;
        // A little give at each boundary, so a scroll that rests near one never flickers between two moments.
        const f = d / run;
        const hi = AT.filter(a => f >= a + .03).length, lo = AT.filter(a => f >= a - .03).length;
        show(s < hi ? hi : s > lo ? lo : s);
      };
      const onScroll = () => { if (!queued && bk2.classList.contains('pin')) { queued = true; requestAnimationFrame(frame); } };
      let unlock = 0;
      pick = k => {
        if (!bk2.classList.contains('pin')) { show(k); return; }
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
      const refit = () => { lastW = window.innerWidth; if (mode()) { bk2.style.removeProperty('--chrome'); fit(); frame(); } else { bk2.style.removeProperty('--pw'); chrome(); } };
      window.addEventListener('scroll', onScroll, { passive: true });
      // Phone browsers resize the page as their address bar slides away; only a change of width refits.
      window.addEventListener('resize', () => { if (window.innerWidth !== lastW) refit(); else onScroll(); });
      deckQ.addEventListener('change', refit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
      refit();
    } else {
      let lastW = window.innerWidth;
      const refit = () => { lastW = window.innerWidth; deck(); };
      window.addEventListener('resize', () => { if (window.innerWidth !== lastW) refit(); });
      deckQ.addEventListener('change', refit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    }
    const step = d => { touched(); pick(Math.max(0, Math.min(N - 1, s + d))); };
    go.forEach((b, i) => b.addEventListener('click', () => { touched(); pick(i); }));
    seg.addEventListener('keydown', e => {
      const i = go.indexOf(document.activeElement);
      if (i < 0) return;
      let n = -1;
      if (e.key === 'ArrowRight') n = Math.min(i + 1, N - 1);
      else if (e.key === 'ArrowLeft') n = Math.max(i - 1, 0);
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = N - 1;
      if (n < 0) return;
      e.preventDefault(); go[n].focus(); touched(); pick(n);
    });
    // Swipes. The stage only allows vertical panning to the browser (touch-action: pan-y), so an up or down
    // swipe always scrolls the page natively and the browser cancels our gesture. A sideways swipe is ours:
    // the direction is decided once, after the first few pixels, and a diagonal one counts as sideways only
    // when it is clearly more across than down. In the deck the phone follows the finger a little, with
    // resistance at either end, and the moment changes on release if the swipe went far or fast enough.
    let g = null;
    const DECIDE = 10;
    const setDrag = px => dev.style.setProperty('--drag', px + 'px');
    const endDrag = () => { if (!g) return; bk2.classList.remove('dragging'); setDrag(0); g = null; };
    stage.addEventListener('pointerdown', e => {
      if (e.button > 0 || (!bk2.classList.contains('deck') && e.pointerType === 'mouse')) return;
      g = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dir: 0, dx: 0 };
    });
    stage.addEventListener('pointermove', e => {
      if (!g || e.pointerId !== g.id) return;
      const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (!g.dir) {
        if (Math.abs(dx) < DECIDE && Math.abs(dy) < DECIDE) return;
        g.dir = Math.abs(dx) > Math.abs(dy) * 1.2 ? 1 : -1;
        if (g.dir < 0) { g = null; return; }
        if (stage.setPointerCapture) try { stage.setPointerCapture(e.pointerId); } catch (_) {}
        if (bk2.classList.contains('deck')) bk2.classList.add('dragging');
      }
      g.dx = dx;
      if (bk2.classList.contains('deck')) {
        const atEnd = (dx > 0 && s === 0) || (dx < 0 && s === N - 1);
        const k = atEnd ? .12 : .34;
        setDrag(Math.max(-90, Math.min(90, dx * k)));
      }
    });
    stage.addEventListener('pointerup', e => {
      if (!g || e.pointerId !== g.id) return;
      const dx = e.clientX - g.x;
      const v = Math.abs(dx) / Math.max(1, e.timeStamp - g.t);
      const horizontal = g.dir > 0 || (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(e.clientY - g.y) * 1.3);
      endDrag();
      if (horizontal && (Math.abs(dx) >= 48 || (Math.abs(dx) >= 18 && v > .45))) step(dx < 0 ? 1 : -1);
    });
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('lostpointercapture', e => { if (e.target === stage) endDrag(); });
    // An image under a finger must never start a native drag or a long-press menu mid-swipe.
    stage.addEventListener('dragstart', e => e.preventDefault());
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
