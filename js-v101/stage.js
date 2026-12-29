/* Screen changes: the old content leaves, the dove takes off, the cards come in behind her,
   the balloon opens when she lands and only then she speaks. One clock (MS) rules everything. */
window.Stage = (function () {
  const FLOW = 950; const PAGE = 700;
  const calm = () => (window.Dove3D ? Dove3D.calm() : localStorage.getItem('esther-dove') === 'full' ? false : matchMedia('(prefers-reduced-motion: reduce)').matches);
  const mark = (root) => `${location.hash}|${root.querySelector('.bar')?.getAttribute('aria-valuenow') || ''}|${[...root.querySelectorAll('h1')].map((h) => h.textContent).join('|')}`;
  let running = []; let timer = 0; let ghost = null; let before = '';
  /* Safety net: whatever happens to the animations, the screen ends complete */
  const end = () => { clearTimeout(timer); running.forEach((a) => a.cancel()); running = []; ghost?.remove(); ghost = null; };

  const leave = (root) => {
    end(); before = root.firstElementChild ? mark(root) : '';
    const old = root.querySelector('.flow-body'); if (!old || calm() || document.hidden) return;
    const r = old.getBoundingClientRect(); ghost = old.cloneNode(true); ghost.className += ' ghost'; ghost.setAttribute('aria-hidden', 'true'); ghost.inert = true;
    ghost.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
    Object.assign(ghost.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, justifyContent: getComputedStyle(old).justifyContent, padding: getComputedStyle(old).padding });
  };

  const parts = (root) => {
    const body = root.querySelector('.flow-body'); const list = [];
    const add = (el) => { if (el.matches('.dove, script')) return; if (el.matches('.say, .pause, .opts, .road, .tiles, .list')) [...el.children].forEach(add); else list.push(el); };
    [...(body || root.querySelector('.page') || document.createElement('i')).children].forEach(add);
    return { list, flow: !!body };
  };

  const enter = (root) => {
    const old = ghost; const first = !before; if (mark(root) === before) { end(); return; }
    if (calm() || document.hidden || !root.animate) { end(); return; }
    const { list, flow } = parts(root); if (!list.length) { end(); return; }
    const MS = flow ? FLOW : PAGE; const slot = root.querySelector('.dove'); const from = window.Dove3D && Dove3D.state();
    let dir = 0; if (slot && from && flow && !first) { const r = slot.getBoundingClientRect(); const dx = r.left + r.width / 2 - from.x; dir = Math.abs(dx) > 60 ? Math.sign(dx) : 0; }
    if (slot && window.Dove3D) Dove3D.arrive(MS);
    if (old) {
      document.body.append(old);
      running.push(old.animate([{ transform: 'none', opacity: 1 }, { transform: dir ? `translateX(${dir * 70}px)` : 'translateY(-26px)', opacity: 0 }], { duration: 230, easing: 'ease-in', fill: 'forwards' }));
    }
    const seen = list.filter((el) => el.getBoundingClientRect().top < innerHeight + 40); const rest = seen.filter((el) => !DATA.DOVE || !el.matches('.bubble'));
    const T0 = old ? 170 : 40; const LEN = flow ? 430 : 340; const gap = Math.min(80, Math.max(0, MS - T0 - LEN) / Math.max(1, rest.length - 1));
    rest.forEach((el, i) => {
      const start = dir ? `translateX(${-dir * (innerWidth * 0.75)}px) rotate(${-dir * 2}deg)` : 'translateY(46px)';
      running.push(el.animate([{ transform: start, opacity: 0 }, { transform: dir ? `translateX(${dir * 7}px)` : 'translateY(-4px)', opacity: 1, offset: 0.76 }, { transform: 'none', opacity: 1 }], { duration: LEN, delay: T0 + i * gap, easing: 'cubic-bezier(.22,.8,.3,1)', fill: 'backwards' }));
    });
    /* the balloon grows out of her beak as she touches down */
    seen.filter((el) => DATA.DOVE && el.matches('.bubble')).forEach((el) => {
      el.style.transformOrigin = el.closest('.flip') ? '100% 50%' : '0 50%';
      running.push(el.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.05)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], { duration: 240, delay: MS - 200, easing: 'ease-out', fill: 'backwards' }));
    });
    timer = setTimeout(end, MS + 350);
  };
  return { leave, enter };
})();
