/* Router, toast e gestione timer */
(function () {
  const main = document.getElementById('main');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  let activeCleanup = null;

  window.showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
  };

  window.registerCleanup = (fn) => { activeCleanup = typeof fn === 'function' ? fn : null; };

  const routes = [
    [/^\/?$/, () => Views.home()],
    [/^\/welcome\/?$/, () => Views.welcome()],
    [/^\/profile\/?$/, () => Views.profile()],
    [/^\/plan\/?$/, () => Views.plan()],
    [/^\/plan\/(\d+)\/?$/, (n) => Views.plan(n)],
    [/^\/library\/?$/, () => Views.library()],
    [/^\/book\/(\d+)\/?$/, (n) => Views.book(n)],
    [/^\/read\/(\d+)\/([\w-]+)\/?$/, (b, c) => Views.read(b, c)],
    [/^\/lessons\/?$/, () => Views.lessons()],
    [/^\/audio\/(\d+)\/?$/, (n) => Views.audio(n)],
    [/^\/guide\/?$/, () => Views.guide()],
    [/^\/roots\/?$/, () => Views.roots()],
    [/^\/prayers\/?$/, () => Views.prayers()],
    [/^\/journal\/?$/, () => Views.journal()],
    [/^\/community\/?$/, () => Views.community()],
  ];

  const resolve = () => {
    const path = (location.hash || '#/').slice(1);
    if ((path === '' || path === '/') && !Store.isOnboarded()) {
      return Views.welcome();
    }
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) return fn(...m.slice(1));
    }
    return Views.notFound();
  };

  const lock = () => {
    document.body.classList.remove('is-onboarding');
    main.innerHTML = `<div class="view"><section class="card" style="max-width:420px;margin:40px auto;padding:24px;text-align:center">
      <img src="assets/img/logo-bible.svg" alt="" style="width:72px;margin:0 auto 10px" />
      <h1 class="greeting__title">Il Segreto di Ester</h1>
      <p class="greeting__sub">Inserisci il tuo codice di accesso</p>
      <input id="code" type="password" autocomplete="off" style="width:100%;margin:16px 0 8px;padding:12px;border-radius:12px;border:1px solid var(--line);font-size:16px" />
      <p id="codeErr" class="checkin-saved" style="color:#a14338;min-height:20px"></p>
      <button id="codeBtn" class="ob-btn" type="button"><span>Entra</span></button></section></div>`;
    const go = () => {
      if (Store.tryUnlock(document.getElementById('code').value)) render(false);
      else document.getElementById('codeErr').textContent = 'Codice non valido.';
    };
    document.getElementById('codeBtn').addEventListener('click', go);
    document.getElementById('code').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  };

  const render = (keepScroll) => {
    if (activeCleanup) { try { activeCleanup(); } catch (e) { /* ignora */ } activeCleanup = null; }
    document.body.classList.toggle('is-locked', !Store.unlocked());
    if (!Store.unlocked()) return lock();
    const y = window.scrollY;
    const view = resolve();
    document.body.classList.toggle('is-onboarding', !!view.fullScreen);
    document.querySelectorAll('[data-nav]').forEach((a) => {
      if (a.dataset.nav === view.nav) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = `${view.title} · ${DATA.APP_NAME}`;
    main.innerHTML = `<div class="view ${keepScroll ? 'no-anim' : ''}">${view.html}</div>`;
    hydrateIcons(main);
    window.scrollTo({ top: keepScroll ? y : 0, behavior: 'instant' });
    if (view.mount) view.mount(main, () => render(true), () => render(false));
  };

  window.addEventListener('hashchange', () => render(false));
  hydrateIcons(document);
  render(false);

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
