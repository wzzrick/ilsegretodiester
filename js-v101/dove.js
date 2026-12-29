/* The dove alive: head, wing, beak, tail and body move apart, so gestures combine and never loop the same way */
window.Dove = (function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const r = (...a) => a.map((d) => `rotate(${d}deg)`);
  const HEART = '<path d="M0 6S-7 1-7-3a3.600 3.600 0 0 1 7-1.500A3.600 3.600 0 0 1 7-3C7 1 0 6 0 6z" fill="#D9685A"/>';
  const NOTE = '<g fill="#85600C"><ellipse cx="-2" cy="4" rx="3.200" ry="2.400"/><path d="M0 4V-7l6 2v3L1.800-3.600V4z"/></g>';
  const STAR = '<path d="M0-6 1.600-1.600 6 0 1.600 1.600 0 6-1.600 1.600-6 0-1.600-1.600z" fill="#EBC260"/>';
  const ZED = '<path d="M-3-3h6l-6 6h6" fill="none" stroke="#85600C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  /* part: frames. air = whole bird over its shadow */
  const G = {
    tilt: { ms: 1700, head: r(0, -15, -15, -15, 0) },
    nod: { ms: 1100, head: r(0, 13, 0, 11, 0) },
    look: { ms: 1900, head: ['scaleX(1)', 'scaleX(-1)', 'scaleX(-1)', 'scaleX(-1)', 'scaleX(1)'], easing: 'cubic-bezier(.6,0,.2,1)' },
    flutter: { ms: 800, wing: r(0, -30, 4, -30, 4, -24, 0) },
    ruffle: { ms: 700, body: r(0, 4, -4, 4, -4, 2, 0), tail: r(0, 12, -8, 12, -8, 4, 0) },
    peck: { ms: 1500, body: r(0, 20, 9, 21, 9, 0), head: r(0, 12, 0, 12, 0, 0) },
    step: { ms: 1500, air: ['translate(0,0)', 'translate(4px,-4px)', 'translate(8px,0)', 'translate(8px,0)', 'translate(4px,-4px)', 'translate(0,0)'], head: r(0, 6, 0, -10, 6, 0) },
    stretch: { ms: 1500, body: ['scale(1)', 'scale(.96,1.08)', 'scale(.96,1.08)', 'scale(1)'], wing: r(0, -26, -26, 0), head: r(0, -10, -10, 0) },
    sway: { ms: 3000, body: r(0, -3, 0, 3, 0) },
    hop: { ms: 650, big: 1, eye: 'glad', air: ['translateY(0) scale(1.05,.94)', 'translateY(-17px) scale(.97,1.04)', 'translateY(0) scale(1.05,.94)', 'translateY(-6px)', 'translateY(0)'], wing: r(0, -30, 0, -14, 0) },
    spin: { ms: 1200, big: 1, eye: 'glad', air: ['translateY(0) rotate(0)', 'translateY(-26px) rotate(-120deg)', 'translateY(-26px) rotate(-240deg)', 'translateY(0) rotate(-360deg)'], wing: r(0, -34, 6, -34, 6, -34, 0), fx: STAR, n: 4 },
    love: { ms: 1500, eye: 'glad', head: r(0, -12, 8, -12, 0), wing: r(0, -20, 0, -20, 0), fx: HEART, n: 3 },
    sing: { ms: 1900, eye: 'glad', head: r(0, -12, -6, -12, -6, 0), jaw: r(0, 30, 8, 30, 8, 30, 0), fx: NOTE, n: 3 },
    fly: { ms: 700, big: 1, air: ['translate(-16px,18px) rotate(-8deg)', 'translate(4px,-12px) rotate(6deg)', 'translate(0,0)'], wing: r(0, -36, 6, -36, 6, -36, 0) },
    bow: { ms: 2200, eye: 'shut', head: r(0, 15, 15, 15, 0), body: r(0, 4, 4, 4, 0) },
    watch: { ms: 900, head: r(0, 12, 12, 0) },
  };
  const IDLE = ['tilt', 'nod', 'look', 'flutter', 'ruffle', 'peck', 'step', 'stretch'];
  const CALM = ['sway', 'nod'];
  const TAP = ['hop', 'love', 'sing', 'spin', 'flutter'];
  const PART = { head: '.headg', wing: '.wing', tail: '.tail', jaw: '.jaw', body: '.bodyg', air: '.air' };

  const rise = (svg, shape, n, slow) => {
    const box = svg.querySelector('.fx'); if (!box) return;
    for (let i = 0; i < n; i += 1) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = shape; box.append(g);
      const x = 62 + (i - (n - 1) / 2) * 15; const drift = (i % 2 ? 7 : -5);
      const a = g.animate([{ transform: `translate(${x}px,22px) scale(.3)`, opacity: 0 }, { transform: `translate(${x + drift}px,8px) scale(1)`, opacity: 1, offset: 0.35 }, { transform: `translate(${x + drift * 2}px,-14px) scale(.9)`, opacity: 0 }], { duration: slow || 1300, delay: i * 180, fill: 'both', easing: 'ease-out' });
      a.onfinish = () => g.remove();
    }
  };
  const face = (svg, eye) => { if (eye) svg.dataset.eye = eye; else svg.dataset.eye = svg.dataset.rest; };

  const play = (svg, name) => {
    if (!svg || !G[name]) return;
    const g = calm.matches && G[name].big ? G.love : G[name];
    clearTimeout(svg.busy); svg.getAnimations({ subtree: true }).forEach((a) => { if (a.id === 'gesture') a.cancel(); });
    Object.keys(PART).forEach((k) => {
      const el = g[k] && svg.querySelector(PART[k]); if (!el) return;
      const a = el.animate(g[k].map((transform) => ({ transform })), { duration: g.ms, easing: g.easing || 'ease-in-out', composite: 'add' }); a.id = 'gesture';
    });
    if (g.fx) rise(svg, g.fx, g.n);
    face(svg, svg.dataset.rest === 'shut' ? null : g.eye);
    svg.busy = setTimeout(() => { svg.busy = 0; face(svg); }, g.ms);
  };

  const pick = (list, last) => { const l = list.filter((x) => x !== last); return l[Math.floor(Math.random() * l.length)]; };
  const seen = (svg) => { const b = svg.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight; };
  const free = () => [...document.querySelectorAll('.dove')].filter((s) => !s.busy && !s.classList.contains('talk') && seen(s) && !s.closest('[inert],[data-loader]'));

  /* Alone for a while she falls asleep; any touch wakes her up */
  const NAP_MS = 25000;
  let touched = Date.now(); let last = '';
  const wake = () => { touched = Date.now(); document.querySelectorAll('.dove.nap').forEach((s) => { s.classList.remove('nap'); face(s); play(s, 'flutter'); }); };
  ['pointerdown', 'keydown', 'scroll', 'hashchange'].forEach((e) => window.addEventListener(e, wake, { passive: true }));

  const live = () => {
    if (!document.hidden) {
      const nap = Date.now() - touched > NAP_MS;
      free().forEach((s) => {
        const quiet = s.dataset.rest === 'shut';
        if (nap && !quiet) { s.classList.add('nap'); face(s, 'shut'); rise(s, ZED, 2, 2600); return; }
        last = pick(quiet ? CALM : /d-(hello|joy)/.test(s.getAttribute('class')) ? IDLE.filter((x) => x !== 'look') : IDLE, last); play(s, last);
      });
    }
    setTimeout(live, 2600 + Math.random() * 2600);
  };
  setTimeout(live, 2600);

  let tapped = '';
  document.addEventListener('click', (e) => { const s = e.target.closest?.('.dove'); if (!s || s.classList.contains('talk')) return; if (s.dataset.rest === 'shut') { play(s, 'nod'); return; } tapped = pick(TAP, tapped); play(s, tapped); });
  /* She follows what is being written */
  let wrote = 0;
  document.addEventListener('input', (e) => { if (!e.target.matches('textarea,.input') || Date.now() - wrote < 1500) return; wrote = Date.now(); const s = document.querySelector('#main .dove'); if (s && !s.classList.contains('talk')) play(s, 'watch'); });

  return { play: (svg, name) => (window.Dove3D ? window.Dove3D.play(name) : play(svg, name)) };
})();
