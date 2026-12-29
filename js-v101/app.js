/* Router */
(function () {
  const main = document.getElementById('main');
  const tabs = document.getElementById('tabs');
  const TABS = [['home', '#/', 'home', 'Home'], ['esther', '#/lessons', 'ear', 'Lezioni'], ['library', '#/library', 'book', 'Libri'], ['prayers', '#/prayers', 'pray', 'Preghiere'], ['journal', '#/journal', 'journal', 'Diario']];
  const routes = [
    [/^\/?$/, () => Views.home()],
    [/^\/plan(?:\/\d+)?$/, () => Views.plan()],
    [/^\/day\/(\d+)$/, (n) => Views.day(n)],
    [/^\/(?:esther|lessons)$/, () => Views.esther()],
    [/^\/audio\/(\d+)$/, (n) => Views.audio(n)],
    [/^\/library$/, () => Views.library()],
    [/^\/book\/(\d+)$/, (n) => Views.book(n)],
    [/^\/read\/(\d+)\/([\w-]+)$/, (b, c) => Views.read(b, c)],
    [/^\/(?:profile|community)$/, () => Views.settings()],
    [/^\/guide$/, () => Views.guide()],
    [/^\/roots$/, () => Views.roots()],
    [/^\/prayers$/, () => Views.prayers()],
    [/^\/prayer\/(\d+)$/, (n) => Views.prayer(n)],
    [/^\/journal$/, () => Views.journal()],
    [/^\/journal\/new(?:\/(\w+))?$/, (c) => Views.newEntry(c)],
    [/^\/journal\/list\/(\w+)$/, (c) => Views.journal(c)],
    [/^\/progress$/, () => Views.progress()],
    [/^\/settings$/, () => Views.settings()],
    [/^\/done(?:\/(\d+))?$/, (n) => Views.finished(n)],
  ];

  const resolve = () => {
    if (!Store.welcomed()) return Views.welcome();
    const path = (location.hash || '#/').slice(1);
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) return fn(m[1], m[2]);
    }
    return Views.notFound();
  };

  const lock = () => {
    tabs.innerHTML = '';
    main.innerHTML = `<form class="full" id="lock"><h1>Il Segreto di Ester</h1><div class="stack"><label for="code">Inserisci il tuo codice di accesso</label><input class="input" id="code" type="password" autocomplete="off" /><p id="codeErr" class="small" role="alert"></p><button class="btn" type="submit">Entra</button></div></form>`;
    document.getElementById('lock').addEventListener('submit', (e) => {
      e.preventDefault();
      if (Store.tryUnlock(document.getElementById('code').value)) render();
      else document.getElementById('codeErr').textContent = 'Codice non valido.';
    });
  };

  let wasIn = Store.welcomed();
  const render = (keepScroll) => {
    if (!Store.unlocked()) return lock();
    const y = window.scrollY;
    const view = resolve();
    document.title = `${view.title} · ${DATA.APP_NAME}`;
    Stage.leave(main); document.body.classList.remove('is-night');
    main.innerHTML = view.html;
    if (!keepScroll) main.focus({ preventScroll: true });
    if (keepScroll && main.firstElementChild) main.firstElementChild.style.animation = 'none';
    tabs.innerHTML = view.nav ? TABS.map(([id, href, icon, label]) => `<a href="${href}" ${id === view.nav ? 'aria-current="page"' : ''}>${Views.ic(icon)}<span>${label}</span></a>`).join('') : '';
    window.scrollTo({ top: keepScroll ? y : 0, behavior: 'instant' });
    if (view.mount) view.mount(main, () => render(true));
    Stage.enter(main);
    Coach.speak(main);
    if (!keepScroll || !wasIn) Coach.visit((location.hash || '#/').slice(1));
    wasIn = Store.welcomed();
  };

  let depth = 0;
  main.addEventListener('click', (e) => { if (depth > 0 && e.target.closest('a[aria-label="Indietro"]')) { e.preventDefault(); depth -= 2; history.back(); } });
  window.addEventListener('hashchange', () => { depth += 1; render(); });
  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
