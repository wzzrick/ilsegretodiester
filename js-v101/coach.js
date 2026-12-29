/* The dove talks (words appear while the beak moves) and shows her around the app */
window.Coach = (function () {
  const { dove } = Art;
  const WORD_MS = 85;
  let stop = () => {};

  /* Reveals the words of the elements one by one while the dove moves its beak */
  const talk = (els, bird, id) => {
    stop();
    if (!els.length || !DATA.DOVE) return;
    const words = [];
    els.forEach((el) => {
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const nodes = [];
      while (walk.nextNode()) nodes.push(walk.currentNode);
      nodes.forEach((n) => {
        const box = document.createDocumentFragment();
        n.textContent.split(/([ \n\t]+)/).forEach((w) => {
          if (!w.trim()) { box.append(w); return; }
          const s = document.createElement('span'); s.className = 'word'; s.textContent = w; box.append(s); words.push(s);
        });
        n.replaceWith(box);
      });
    });
    let i = 0; let timer = 0; let pace = WORD_MS; let voiced = false;
    bird?.classList.add('talk');
    const end = () => { clearTimeout(timer); if (voiced) Voice.stop(); voiced = false; words.forEach((w) => w.classList.add('on')); bird?.classList.remove('talk', 'hush'); stop = () => {}; };
    const tick = () => {
      bird?.classList.remove('hush');
      if (!words[0].isConnected) { end(); return; }
      if (i >= words.length) { if (!voiced) end(); return; } /* with a voice, the beak closes when the sound ends */
      words[i].classList.add('on');
      /* Each word opens the beak differently, and it closes at the punctuation */
      bird?.style.setProperty('--o', `${12 + Math.random() * 24}deg`);
      const pause = /[.,!?:]$/.test(words[i].textContent) ? (voiced ? pace * 0.8 : 190) : 0; i += 1;
      if (pause) setTimeout(() => bird?.classList.add('hush'), pace);
      timer = setTimeout(tick, pace + pause);
    };
    stop = end;
    const begin = () => {
      if (!Voice.ready(id)) { tick(); return; }
      voiced = true; const marks = words.filter((w) => /[.,!?:]$/.test(w.textContent)).length;
      Voice.play(id, (ms) => { pace = (ms * 0.94) / (words.length + marks * 0.8); bird?.classList.add('talk'); tick(); }, end, () => { voiced = false; bird?.classList.add('talk'); tick(); });
    };
    /* In 3D she lands first and only then speaks */
    if (!window.Dove3D || !bird) { begin(); return; }
    bird.classList.remove('talk'); const born = Date.now();
    const land = () => { if (Dove3D.flying() && Date.now() - born < 2300) { timer = setTimeout(land, 60); return; } if (!Voice.ready(id)) bird.classList.add('talk'); begin(); };
    timer = setTimeout(land, 90);
  };

  /* Any screen where the dove has something to say */
  const speak = (root) => {
    stop();
    if (root.querySelector('[data-loader]')) return;
    const say = root.querySelector('.say:not(.quiet)'); const pause = root.querySelector('.pause');
    if (say) talk([say.querySelector('.bubble')], say.querySelector('.dove'), say.dataset.v);
    else if (pause) talk([...pause.querySelectorAll(':scope > h1, :scope > p')], pause.querySelector('.dove'), pause.dataset.v);
  };

  /* Answers her choice in the same bubble, keeping its height so nothing jumps */
  const reply = (root, id, gesture) => {
    if (!DATA.DOVE) return;
    const bubble = root.querySelector('.say .bubble'); const bird = root.querySelector('.say .dove'); if (!bubble) return;
    stop(); bubble.style.minHeight = `${bubble.offsetHeight}px`; bubble.textContent = DATA.VOICE[id];
    Dove.play(bird, gesture); talk([bubble], bird, id);
  };

  let box = null; let cleanup = () => {};
  const close = () => { cleanup(); cleanup = () => {}; if (box) { stop(); box.remove(); box = null; } };

  /* Tour of the home screen: the light moves, the dove flies along and explains */
  const tour = () => {
    close();
    const day = Store.currentDay(); const page = [document.getElementById('main'), document.getElementById('tabs')];
    const steps = [
      [null, 'hello', 'tour1'],
      ['.hero .dots', 'joy', 'tour2'],
      ['.shelf', 'think', 'tour3'],
      ['#tabs', 'hello', 'tour4'],
      ['.hero .btn:not(.ghost)', 'joy', 'tour5'],
    ].filter(([sel]) => !sel || document.querySelector(sel));
    let k = 0;
    box = document.createElement('div'); box.className = 'coach'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Visita guidata');
    box.innerHTML = '<button type="button" class="hole" tabindex="-1" aria-hidden="true"></button><div class="guide" tabindex="-1"><div class="say"><span class="bird"></span><p class="bubble" aria-live="polite"></p></div><div class="guide-foot"><button type="button" class="link" data-skip>Salta</button><span class="pips"></span><button type="button" class="btn" data-more>Avanti</button></div></div>';
    document.body.append(box);
    const $ = (s) => box.querySelector(s); const hole = $('.hole'); const guide = $('.guide'); const more = $('[data-more]');
    const target = () => (steps[k][0] ? document.querySelector(steps[k][0]) : null);
    const finish = () => { Store.see('tour'); close(); window.scrollTo(0, 0); page[0].focus({ preventScroll: true }); };
    const place = () => {
      const el = target(); const H = window.innerHeight; const g = guide.offsetHeight;
      hole.classList.toggle('none', !el);
      if (!el) { guide.style.top = `${Math.max(16, (H - g) / 2)}px`; return; }
      const r = el.getBoundingClientRect(); const pad = el.id === 'tabs' ? 0 : 8;
      Object.assign(hole.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
      const below = r.bottom + pad + 18; const above = r.top - pad - 18 - g;
      guide.style.top = `${below + g <= H - 12 ? below : Math.max(12, above)}px`;
    };
    const show = () => {
      const [, pose, line] = steps[k]; const last = k === steps.length - 1; const el = target(); const tap = last && !!el;
      stop();
      if (el && el.id !== 'tabs') el.scrollIntoView({ block: 'center', behavior: 'instant' });
      $('.say').classList.toggle('flip', k % 2 === 1); $('.bird').innerHTML = dove(pose); $('.bubble').textContent = DATA.VOICE[line];
      const bird = $('.dove'); Dove.play(bird, k ? 'fly' : 'hop');
      $('.pips').innerHTML = steps.map((_, i) => `<i class="${i === k ? 'on' : ''}"></i>`).join('');
      box.classList.toggle('tap', tap); hole.tabIndex = tap ? 0 : -1; hole.setAttribute('aria-hidden', String(!tap)); hole.setAttribute('aria-label', tap ? el.textContent.trim() : '');
      more.hidden = tap; more.textContent = last ? 'Ho capito' : 'Avanti';
      place(); talk([$('.bubble')], bird, line); guide.focus({ preventScroll: true });
    };
    hole.addEventListener('click', () => { if (!box.classList.contains('tap')) return; const el = target(); finish(); el.click(); });
    more.addEventListener('click', () => { if (k === steps.length - 1) finish(); else { k += 1; show(); } });
    $('[data-skip]').addEventListener('click', finish);
    const key = (e) => { if (e.key === 'Escape') finish(); };
    page.forEach((p) => { p.inert = true; });
    window.addEventListener('resize', place); window.addEventListener('scroll', place, { passive: true }); window.addEventListener('keydown', key);
    cleanup = () => { page.forEach((p) => { p.inert = false; }); window.removeEventListener('resize', place); window.removeEventListener('scroll', place); window.removeEventListener('keydown', key); };
    show();
  };

  /* First visit to each place: one sentence, once */
  const HINTS = { '/lessons': ['joy', 'lessons'], '/library': ['hello', 'library'], '/roots': ['think', 'roots'], '/prayers': ['pray', 'prayers'], '/journal': ['write', 'journal'], '/plan': ['joy', 'path'] };
  const hint = (id, pose, line) => {
    Store.see(id);
    box = document.createElement('aside'); box.className = 'hint'; box.setAttribute('aria-label', 'Consiglio');
    box.innerHTML = `<div class="say">${dove(pose)}<p class="bubble"></p></div><button type="button" class="btn">Ho capito</button>`;
    box.querySelector('.bubble').textContent = DATA.VOICE[line]; document.body.append(box);
    box.querySelector('.btn').addEventListener('click', close);
    /* Touching the page also puts the tip away */
    const main = document.getElementById('main'); main.addEventListener('pointerdown', close, { once: true });
    cleanup = () => main.removeEventListener('pointerdown', close);
    Dove.play(box.querySelector('.dove'), pose === 'pray' ? 'bow' : 'fly');
    talk([box.querySelector('.bubble')], box.querySelector('.dove'), line);
  };

  /* Tapping the dove at home: she says what comes next */
  const help = () => {
    close(); const day = Store.currentDay(); const left = Store.BLOCKS.find((b) => !Store.isChecked(day, b)); const n = Store.doneCount(day);
    hint('help', 'joy', !left ? (day < 21 ? 'helpDone' : 'helpEnd') : n ? 'helpHalf' : 'helpStart');
  };

  /* Decides, after each screen, whether the dove has something to show */
  const visit = (path) => {
    close();
    if (!Store.welcomed()) return;
    const home = /^\/?$/.test(path);
    if (home && !Store.seen('tour')) tour();
    else if (HINTS[path] && Store.seen('tour') && !Store.seen(path)) hint(path, ...HINTS[path]);
  };

  return { speak, reply, visit, help };
})();
