/* Screens */
window.Views = (function () {
  const { ic, solid, chip, dove } = Art;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (n, cls) => `<img class="photo ${cls || ''} p-${n}" src="assets/img/${n}.jpg" alt="" />`;
  /* Each lesson and each prayer has its own photo: l1.jpg to l7.jpg, p1.jpg to p7.jpg */
  const lessonPic = (i) => `l${i + 1}`;
  const prayerPic = (i) => `p${i + 1}`;
  /* [key saved on the device (do not translate), title, icon, color, short name] */
  const CATS = [['Prayer', 'Le mie preghiere', 'hands', 'gold', 'Preghiera'], ['Gratitude', 'La mia gratitudine', 'sun', 'clay', 'Gratitudine'], ['Blessing', 'Le mie benedizioni', 'star', 'sage', 'Benedizione'], ['Reflection', 'Le mie riflessioni', 'feather', 'sky', 'Riflessione']];
  const STEP_ICON = [['headphones', 'sky'], ['hands', 'gold'], ['pencil', 'sage']];
  const N = () => DATA.AUDIOS.length;
  const idx = (day) => (day - 1) % N();
  const num = (p, max) => Math.max(1, Math.min(max, parseInt(p, 10) || 1));
  const fmt = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('it-IT', { month: 'short', day: 'numeric' });
  const top = (title, href) => `<header class="top"><a class="round" href="${href}" aria-label="Indietro">${ic('back')}</a><h1>${esc(title)}</h1><span></span></header>`;
  const verse = (v) => `<blockquote class="verse"><p>«${esc(v[0])}»</p><cite>${esc(v[1])}</cite></blockquote>`;
  const item = (href, lead, title, sub) => `<a class="item card" href="${href}">${lead}<span class="grow"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${ic('next')}</a>`;
  const row = (icon, tone, label, value) => `<div class="fact">${chip(icon, tone)}<span><small>${esc(label)}</small><b>${esc(value)}</b></span></div>`;
  const page = (nav, title, html, mount) => ({ nav, title, html: `<div class="page">${html}</div>`, mount });
  /* Italian articles before a date: il 3 marzo, l’8 marzo */
  const el = (d) => (/^(8|11)\D/.test(d) ? `l’${d}` : `il ${d}`); const dal = (d) => (/^(8|11)\D/.test(d) ? `dall’${d}` : `dal ${d}`);
  const V = DATA.VOICE; const lessonVerse = (i) => DATA.VERSES[DATA.LESSON_VERSE[i]]; const dayVerse = (d) => DATA.VERSES[(d - 1) % DATA.VERSES.length];
  const done = () => Store.completedDays().length;
  const favBtn = (key) => `<button class="link fav" type="button" data-fav="${key}" aria-pressed="${Store.isFav(key)}">${ic('heart')}<span>${Store.isFav(key) ? 'Salvata' : 'Salva per dopo'}</span></button>`;
  /* Without the dove: her place becomes an emblem, and nobody speaks as "I" */
  const or = (a, b) => (DATA.DOVE ? a : b);
  const face = (pose, icon, tone) => or(dove(pose), `<div class="emblem t-${tone}">${solid(icon)}</div>`);
  const say = (pose, text, tag, flip, id) => `<div class="say${flip ? ' flip' : ''}" data-v="${id || ''}">${dove(pose)}<${tag || 'p'} class="bubble">${esc(text)}</${tag || 'p'}></div>`;

  /* Voice on or off, only when there are recordings */
  const soundBtn = () => (DATA.DOVE && Voice.any() ? `<button type="button" class="round sound" data-sound aria-pressed="${Voice.on()}" aria-label="Voce della colomba">${ic(Voice.on() ? 'sound' : 'mute')}</button>` : '');
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-sound]'); if (!b) return; Voice.toggle(); b.setAttribute('aria-pressed', Voice.on()); b.innerHTML = ic(Voice.on() ? 'sound' : 'mute'); });

  /* Progress bar grows from where it was on the previous screen */
  let lastBar = 0;
  const bar = (k, n, lead) => {
    const now = (k / n) * 100; const from = now < lastBar && k > 1 ? now : Math.min(lastBar, now); lastBar = now;
    return `<div class="flow-top">${lead}<div class="bar" role="progressbar" aria-label="Passo ${k} di ${n}" aria-valuenow="${k}" aria-valuemin="0" aria-valuemax="${n}"><i style="--from:${from}%;width:${now}%"></i></div>${soundBtn()}</div>`;
  };
  const flow = (head, body, foot, tone) => `<div class="flow ${tone || ''}">${head}<div class="flow-body">${body}</div>${foot ? `<div class="flow-foot">${foot}</div>` : ''}</div>`;

  /* Audio player. Without a file yet, the lesson is read instead. */
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const player = (a) => (a[2] ? `<div class="player"><button type="button" class="play" data-play aria-label="Ascolta">${solid('play')}</button><input type="range" min="0" max="1000" value="0" aria-label="Posizione dell’audio" data-seek /><span data-time>${esc(a[1])}</span><audio preload="metadata" src="${esc(a[2])}"></audio></div>` : '');
  let live = null;
  const bindPlayer = (root) => {
    const el = root.querySelector('.player audio'); if (!el) return; live = el;
    const btn = root.querySelector('[data-play]'); const seek = root.querySelector('[data-seek]'); const time = root.querySelector('[data-time]');
    const paint = () => { const p = el.duration ? el.currentTime / el.duration : 0; seek.value = p * 1000; seek.style.setProperty('--p', `${p * 100}%`); if (el.duration) time.textContent = clock(el.duration - el.currentTime); };
    const state = () => { btn.innerHTML = solid(el.paused ? 'play' : 'pause'); btn.setAttribute('aria-label', el.paused ? 'Ascolta' : 'Pausa'); };
    btn.addEventListener('click', () => { if (el.paused) { Voice.stop(); el.play().catch(() => { time.textContent = 'Non disponibile'; }); } else el.pause(); });
    ['play', 'pause', 'ended'].forEach((e) => el.addEventListener(e, state));
    ['timeupdate', 'loadedmetadata'].forEach((e) => el.addEventListener(e, paint));
    seek.addEventListener('input', () => { if (el.duration) { el.currentTime = (seek.value / 1000) * el.duration; paint(); } });
  };
  /* Leaving a screen stops its audio: a removed player would keep talking */
  const hush = () => { live?.pause(); live = null; };
  window.addEventListener('hashchange', hush);
  const prayerAudio = (i) => { const f = `preghiera-0${i + 1}.mp3`; return player(['', '', window.AUDIO_FILES.includes(f) ? `assets/audio/${f}` : '']); };
  const bindLesson = (root, rerender) => {
    bindPlayer(root);
    root.querySelectorAll('[data-fav]').forEach((b) => b.addEventListener('click', () => { Store.toggleFav(b.dataset.fav); rerender(); }));
  };

  /* What she answered */
  const answer = (p, key) => { const q = DATA.QUIZ.find((x) => x[0] === key); return p[key] === undefined ? null : q[3][p[key]]; };
  const yours = (text) => DATA.ECHO.goal[DATA.QUIZ[0][3].findIndex((o) => o[0] === text)];
  const low = (t) => t[0].toLowerCase() + t.slice(1); const up = (t) => t[0].toUpperCase() + t.slice(1);
  const goalText = () => { const g = answer(Store.profile(), 'goal'); return g ? yours(g[0]) : ''; };

  /* Onboarding: her goal, why, by when. Questions on cream, pauses in full color. */
  /* What the dove answers when she chooses */
  const REPLY = { goal: (i) => `goal${i}`, why: (i) => `why${i}`, feel: () => 'feelR', since: () => 'sinceR', root: () => 'rootR', time: () => 'timeR' };
  /* Joy for joyful answers, tenderness for heavy ones */
  const GESTURE = { goal: 'love', why: 'love', feel: 'spin', since: 'bow', root: 'bow', time: 'hop' };
  const SCREENS = ['welcome', 'email', 'hello', 'goal', 'why', 'feel', 'heard', 'since', 'root', 'known', 'road', 'time', 'building', 'plan'];
  const DRAFT = 'esther-draft';
  let draft = { step: 0, name: '' };
  try { draft = { ...draft, ...JSON.parse(sessionStorage.getItem(DRAFT) || '{}') }; } catch (e) { /* unavailable */ }
  const keep = () => { try { sessionStorage.setItem(DRAFT, JSON.stringify(draft)); } catch (e) { /* ignore */ } };
  let timer = 0;
  /* The e-mail stays on this device, under the same key as the first version */
  const MAIL = 'segreto-email'; const mail = () => { try { return localStorage.getItem(MAIL) || ''; } catch (e) { return ''; } };
  const okMail = (v) => /^[^@\s]+@[^@\s]+\.[^@.\s]{2,}$/.test(v);

  const welcome = () => {
    const k = draft.step; const id = SCREENS[k];
    const prev = `<button type="button" class="round" data-prev aria-label="Passo precedente">${ic('back')}</button>`;
    const head = () => bar(k, SCREENS.length - 1, prev);
    const next = (label, off) => `<button class="btn" type="button" data-next ${off ? 'disabled' : ''}>${label}</button>`;
    const a = (key) => answer(draft, key);
    const who = draft.name.trim();
    let html;
    if (id === 'welcome') {
      html = `<div class="full welcome" style="background-image:url(assets/img/welcome.jpg)"><div><h1>Un cuore<br>fatto nuovo</h1><p>21 mattine con Dio,<br>un piccolo passo alla volta.</p></div>${next('Inizia ora')}</div>`;
    } else if (id === 'email') {
      html = flow(head(), `<div class="pause" data-v="email">${face('hello', 'book', 'gold')}<h1>Benvenuta!</h1><p>Scrivi l’email che hai usato per l’acquisto e cominciamo.</p>
        <label for="mail">La tua email</label><input class="input" id="mail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" placeholder="nome@esempio.it" value="${esc(mail())}" /><p class="err" role="alert"></p></div>`, next('Entra'));
    } else if (id === 'hello') {
      html = flow(head(), `<div class="pause" data-v="hello">${face('joy', 'sunrise', 'gold')}<h1>Hai fatto il primo passo!</h1><p>${or('Rispondi a qualche domanda e preparerò i tuoi 21 giorni.', 'Rispondi a qualche domanda per preparare i tuoi 21 giorni.')} Ci vuole circa un minuto.</p>
        <label for="name">${or('Come vuoi che ti chiami?', 'Come ti chiami?')}</label><input class="input" id="name" maxlength="30" autocomplete="given-name" placeholder="Il tuo nome" value="${esc(draft.name)}" /></div>`, next('Continua'));
    } else if (id === 'heard') {
      html = flow(head(), `<div class="pause" data-v="heard">${face('pray', 'hands', 'gold')}<h1>${or('Ti ascolto', 'Dio ti ascolta')}${who ? `, ${esc(who)}` : ''}.</h1><p>Dio conosce già ciò che gli chiedi.</p>
        <div class="pair">${row(a('goal')[1], a('goal')[2], 'Chiedi a Dio di restaurare', yours(a('goal')[0]))}${row(a('why')[1], a('why')[2], 'Lo fai per', DATA.ECHO.why[draft.why])}</div>${verse(lessonVerse(DATA.GOAL_VERSE[draft.goal]))}</div>`, next('Amen'), 'gold');
    } else if (id === 'known') {
      html = flow(head(), `<div class="pause" data-v="known">${face('think', 'heart', 'rose')}<h1>Ti riconosci in queste parole?</h1><div class="quote">${chip(a('root')[1], a('root')[2])}<p>${esc(DATA.ROOTS[draft.root][1])}<small>Lo porti ${esc(DATA.ECHO.since[draft.since])}</small></p></div><p>${or('Da oggi non lo porterai più da sola.', 'Da oggi puoi deporlo davanti a Dio.')}</p></div>`, next('Sì, sono io'), 'sage');
    } else if (id === 'road') {
      html = flow(head(), `${say('joy', V.road, 'h1', false, 'road')}<ol class="road">${DATA.WEEKS.map((w) => `<li>${chip(['book', 'tree', 'crown'][w.n - 1], ['sky', 'sage', 'gold'][w.n - 1])}<span><small>${esc(up(dal(Store.dateOf(w.range[0]))))}</small><b>Settimana ${w.n}: ${esc(w.name)}</b></span></li>`).join('')}
        <li class="goal">${chip(a('feel')[1], a('feel')[2])}<span><small>${esc(Store.dateOf(21))}</small><b>Svegliarti ${esc(low(a('feel')[0]))}</b></span></li></ol>`, next('È ciò che voglio'), 'mid');
    } else if (id === 'building') {
      const lines = [`Pregare per ${yours(a('goal')[0])}`, `Deporre ${low(a('root')[0])}`, `Incontrare Dio ${DATA.ECHO.time[draft.time]}`];
      html = flow('', `<div class="pause"><div class="loader" data-loader>${face('write', 'book', 'gold')}</div><p class="pct" data-pct aria-hidden="true">0%</p><h1 role="status">${or('Preparo i tuoi 21 giorni', 'I tuoi 21 giorni si preparano')}</h1><p data-left>Pronto tra 7 secondi</p>
        <ul class="ticks card">${lines.map((l) => `<li><i>${ic('check')}</i><span>${esc(l)}</span></li>`).join('')}</ul></div>`, '', 'gold');
    } else if (id === 'plan') {
      html = flow(head(), `${say('joy', who ? `${who}, il tuo piano è pronto!` : V.plan, 'p', false, 'plan')}
        <section class="ticket card">${img('cross')}<div class="ticket-date"><small>Il tuo giorno 21</small><h1>${esc(Store.dateOf(21))}</h1></div><div class="facts">${row(a('goal')[1], a('goal')[2], 'Preghi per', up(yours(a('goal')[0])))}${row(a('why')[1], a('why')[2], 'Lo fai', a('why')[0])}${row(a('root')[1], a('root')[2], 'Da deporre per primo', a('root')[0])}${row(a('time')[1], a('time')[2], 'Il tuo momento', a('time')[0])}</div></section>`, '<button class="btn" type="button" data-finish>Entra nell’app</button>', 'mid');
    } else {
      const [, q, help, opts] = DATA.QUIZ.find((x) => x[0] === id);
      html = flow(head(), `${say(id === 'root' || id === 'since' ? 'think' : 'hello', q, 'h1', ['why', 'since', 'time'].includes(id), id)}<p class="help">${esc(help)}</p><div class="opts">${opts.map((o, i) => `<button type="button" class="opt" data-key="${id}" data-val="${i}" aria-pressed="${draft[id] === i}">${chip(o[1], o[2])}<span>${esc(o[0])}</span><i class="tick">${ic('check')}</i></button>`).join('')}</div>`, next('Continua', draft[id] === undefined), 'mid');
    }
    return {
      nav: null, title: 'Benvenuta', html,
      mount(root, rerender) {
        clearTimeout(timer);
        const go = (n) => { draft.step = Math.max(0, n); keep(); rerender(); window.scrollTo(0, 0); };
        const on = (sel, fn) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', () => fn(el)));
        if (id === 'building') load(root, () => go(k + 1));
        root.querySelector('#name')?.addEventListener('input', (e) => { draft.name = e.target.value; keep(); });
        const box = root.querySelector('#mail'); const err = root.querySelector('.err');
        const enter = () => { const v = box.value.trim().toLowerCase(); if (!okMail(v)) { err.textContent = 'Controlla l’indirizzo email e riprova.'; box.focus(); return; } try { localStorage.setItem(MAIL, v); } catch (e) { /* ignore */ } go(k + 1); };
        /* Whoever already gave the e-mail does not see that screen again */
        on('[data-next]', () => (id === 'email' ? enter() : go(id === 'welcome' && mail() ? k + 2 : k + 1)));
        root.querySelectorAll('.input').forEach((el) => el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); root.querySelector('[data-next]').click(); } }));
        on('[data-prev]', () => go(id === 'plan' || id === 'hello' ? k - 2 : k - 1));
        on('[data-key]', (el) => {
          draft[el.dataset.key] = +el.dataset.val; keep();
          root.querySelectorAll('[data-key]').forEach((b) => b.setAttribute('aria-pressed', b === el));
          root.querySelector('[data-next]').disabled = false;
          Coach.reply(root, REPLY[id](draft[id]), GESTURE[id]);
        });
        on('[data-finish]', () => {
          const { step, name, ...profile } = draft;
          Store.setProfile(profile); Store.setName(name);
          draft = { step: 0, name: '' }; keep(); lastBar = 0;
          if (/^#?\/?$/.test(location.hash)) rerender(); else location.hash = '#/'; window.scrollTo(0, 0);
        });
      },
    };
  };

  /* Loading screen: ring, percent and seconds follow the same clock; each line turns into a check */
  const LOAD_MS = 7000;
  const load = (root, end) => {
    const ring = root.querySelector('[data-loader]'); const pct = root.querySelector('[data-pct]'); const left = root.querySelector('[data-left]');
    const items = [...root.querySelectorAll('.ticks li')]; const t0 = Date.now();
    const tick = () => {
      if (!ring.isConnected) return;
      const p = Math.min(1, (Date.now() - t0) / LOAD_MS); const n = Math.round(p * 100); const s = Math.ceil((LOAD_MS * (1 - p)) / 1000);
      ring.style.setProperty('--p', n); pct.textContent = `${n}%`;
      left.textContent = p < 1 ? `Pronto tra ${s} ${s === 1 ? 'secondo' : 'secondi'}` : 'Tutto è pronto!';
      items.forEach((li, i) => { const from = i / items.length; const was = li.className; li.className = p >= (i + 1) / items.length ? 'ok' : p >= from ? 'on' : ''; if (was === 'on' && li.className === 'ok') Dove.play(ring.querySelector('.dove'), p < 1 ? 'nod' : 'hop'); });
      timer = setTimeout(p < 1 ? tick : end, p < 1 ? 50 : 900);
    };
    tick();
  };

  /* Books: covers are the photos with the title set on them */
  const COVER = { 1: 'esther', 2: 'tree', 3: 'hands', 4: 'journal', 5: 'cross' };
  /* Photo at the top of each chapter */
  const CHAPTER = { 1: { intro: 'bible', ch1: 'l4', ch2: 'l3', ch3: 'p7', ch4: 'p1', metodo: 'l1', concl: 'cross' }, 2: { r1: 'l6', r2: 'l2', r3: 'p4', r4: 'l4', r5: 'p3', r6: 'p5' }, 3: { p1: 'p1', p2: 'p3', p3: 'p2', p4: 'p6', p5: 'p7', p6: 'p5', p7: 'l7' }, 5: { intro: 'l3' } };
  const tagOf = (b) => (b.id === 1 ? 'Libro principale' : b.tag);
  const BK = (id) => BOOKS.find((b) => String(b.id) === String(id));
  const cover = (b) => `<span class="bookc b${b.id}"><img src="assets/img/${COVER[b.id]}.jpg" alt="" /><span class="bookt"><small>${esc(tagOf(b))}</small><b>${esc(b.title)}</b></span></span>`;
  const nextUnread = (b) => b.chapters.find((c) => !Store.isRead(b.id, c.id)) || b.chapters[0];
  const pct = (b) => Math.round((Store.readCount(b.id) / b.chapters.length) * 100);
  const count = (b) => { const n = Store.readCount(b.id); const t = b.chapters.length; return n === t ? 'Letto tutto' : n ? `${n} di ${t} capitoli` : `${t} ${t === 1 ? 'capitolo' : 'capitoli'}`; };
  const readBar = (b) => `<span class="rbar" role="progressbar" aria-label="Letto" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(b)}"><i style="width:${pct(b)}%"></i></span>`;
  const resume = () => { const l = Store.lastRead(); const b = l && BK(l.b); const c = b && b.chapters.find((x) => x.id === l.c); return c ? { b, c } : null; };

  const library = () => {
    const at = resume(); const [first, ...rest] = BOOKS;
    return page('library', 'I tuoi libri', `${top('I tuoi libri', '#/')}
      ${at ? `<a class="resume card" href="#/read/${at.b.id}/${at.c.id}">${cover(at.b)}<span class="grow"><small>Riprendi da qui</small><b>${esc(at.c.title)}</b><small>${esc(at.c.label)}, ${at.c.mins} min</small></span>${ic('next')}</a>` : ''}
      <a class="bigbook card" href="#/book/${first.id}">${cover(first)}<span class="grow"><b>${esc(first.title)}</b><small>${esc(first.sub)}</small>${readBar(first)}<small>${count(first)}</small></span></a>
      <div class="books">${rest.map((b) => `<a href="#/book/${b.id}">${cover(b)}${readBar(b)}<small>${count(b)}</small></a>`).join('')}</div>`);
  };

  const book = (id) => {
    const b = BK(id); if (!b) return notFound();
    const to = nextUnread(b); const n = Store.readCount(b.id);
    return page('library', b.title, `${top(tagOf(b), '#/library')}
      <div class="stand b${b.id}">${cover(b)}</div><h2 class="title center">${esc(b.title)}</h2><p class="center muted sub">${esc(b.sub)}</p>
      <div class="readrow">${readBar(b)}<small>${count(b)}</small></div>
      <a class="btn" href="#/read/${b.id}/${to.id}">${!n ? 'Inizia a leggere' : n === b.chapters.length ? 'Rileggi dall’inizio' : 'Continua a leggere'}</a>
      <h2>Capitoli</h2><div class="group card">${b.chapters.map((c, i) => { const ok = Store.isRead(b.id, c.id); return `<a class="item" href="#/read/${b.id}/${c.id}"><span class="num ${ok ? 'ok' : ''}">${ok ? ic('check') : i + 1}</span><span class="grow"><b>${esc(c.title)}</b><small>${esc(c.label)}, ${c.mins} min</small></span>${ic('next')}</a>`; }).join('')}</div>
      <a class="item card" href="${esc(b.action[1])}">${chip(['headphones', 'tree', 'hands', 'pencil', 'star'][b.id - 1], ['sky', 'sage', 'gold', 'rose', 'clay'][b.id - 1])}<span class="grow"><b>${esc(b.action[0])}</b><small>Per vivere ciò che leggi</small></span>${ic('next')}</a>
      <details class="card about"><summary><span class="grow"><b>Presentazione del libro</b></span>${ic('next')}</summary><div>${b.intro.map((x) => `<p>${x}</p>`).join('')}</div></details>
      <div class="note">${(window.BOOKS_NOTE || []).map((x) => `<p>${x}</p>`).join('')}</div>`);
  };

  const blocks = (list, st) => list.map((b) => {
    switch (b[0]) {
      case 'h2': return `<h2>${b[1]}</h2>`;
      case 'h3': return `<h3>${b[1]}</h3>`;
      case 'p': { const f = st.first; st.first = false; return `<p${f ? ' class="cap"' : ''}>${b[1]}</p>`; }
      case 'verse': return `<blockquote class="rv"><p>${b[1]}</p>${b[2] ? `<cite>${b[2]}</cite>` : ''}</blockquote>`;
      case 'ul': case 'ol': return `<${b[0]}>${b[1].map((x) => `<li>${x}</li>`).join('')}</${b[0]}>`;
      case 'box': return `<aside class="rbox"><b class="rt">${b[1]}</b>${blocks(b[2], { first: false })}</aside>`;
      case 'pray': return `<aside class="rpray"><b class="rt">${solid('hands')}${b[1]}</b>${blocks(b[2], { first: false })}<p>Amen.</p></aside>`;
      case 'q': return `<aside class="rq"><b class="rt">Per riflettere</b><p>${b[1]}</p><button type="button" class="btn ghost" data-q="${esc(b[1].replace(/<[^>]+>/g, ''))}">Rispondi nel diario</button></aside>`;
      case 'check': return `<p class="rc">${ic('check')}<span>${b[1]}</span></p>`;
      case 'center': return `<p class="center">${b[1]}</p>`;
      case 'sign': return `<p class="rs">${b[1]}</p>`;
      case 'kick': return `<p class="rt">${b[1]}</p>`;
      case 'div': return '<hr />';
      default: return '';
    }
  }).join('');

  const read = (bid, cid) => {
    const b = BK(bid); const i = b ? b.chapters.findIndex((c) => c.id === cid) : -1; if (i < 0) return notFound();
    const c = b.chapters[i]; const next = b.chapters[i + 1]; const set = Store.reader(); Store.setLastRead(b.id, c.id);
    const pic = (CHAPTER[b.id] || {})[c.id] || COVER[b.id];
    return {
      nav: null, title: c.title,
      html: `<div class="page reader" data-theme="${esc(set.theme)}" style="--rs:${+set.size}px"><header class="rtop"><a class="round" href="#/book/${b.id}" aria-label="Torna ai capitoli">${ic('x')}</a><div class="bar" aria-hidden="true"><i data-read></i></div><button type="button" class="round" data-size="-1" aria-label="Testo più piccolo">A</button><button type="button" class="round big" data-size="1" aria-label="Testo più grande">A</button><button type="button" class="round" data-theme-next aria-label="Cambia sfondo">${ic('theme')}</button></header>
        ${img(pic, 'banner')}<p class="rlabel">${esc(c.label)}, ${c.mins} min di lettura</p><h1 class="rtitle">${esc(c.title)}</h1>${c.sub ? `<p class="center muted">${esc(c.sub)}</p>` : ''}
        ${verse([c.epi, c.ref])}<article class="text">${blocks(c.blocks, { first: true })}</article>
        <div class="rend">${DATA.DOVE ? `<div class="say quiet">${dove('joy')}<p class="bubble">${next ? 'Un altro capitolo nel cuore. Andiamo avanti?' : 'Hai finito questo libro. Che gioia!'}</p></div>` : ''}
        ${next ? `<a class="btn" data-end href="#/read/${b.id}/${next.id}">Prossimo capitolo</a><p class="center muted">${esc(next.title)}</p>` : `<a class="btn" data-end href="#/library">Torna ai tuoi libri</a>`}</div></div>`,
      mount(root) {
        const view = root.querySelector('.reader'); const line = root.querySelector('[data-read]'); const end = root.querySelector('[data-end]');
        const scroll = () => {
          if (!view.isConnected) { window.removeEventListener('scroll', scroll); return; }
          const h = document.documentElement.scrollHeight - innerHeight; line.style.width = `${h > 0 ? Math.min(100, (scrollY / h) * 100) : 100}%`;
          if (h > 0 && scrollY > 200 && end.getBoundingClientRect().top < innerHeight) Store.setRead(b.id, c.id, true);
        };
        window.addEventListener('scroll', scroll, { passive: true });
        end.addEventListener('click', () => Store.setRead(b.id, c.id, true));
        const night = () => document.body.classList.toggle('is-night', view.dataset.theme === 'night'); night();
        root.querySelectorAll('[data-size]').forEach((x) => x.addEventListener('click', () => { const size = Math.max(16, Math.min(28, Store.reader().size + x.dataset.size * 1.5)); Store.setReader({ size }); view.style.setProperty('--rs', `${size}px`); }));
        root.querySelector('[data-theme-next]').addEventListener('click', () => { const all = ['paper', 'sepia', 'night']; const theme = all[(all.indexOf(Store.reader().theme) + 1) % 3]; Store.setReader({ theme }); view.dataset.theme = theme; night(); });
        root.querySelectorAll('[data-q]').forEach((x) => x.addEventListener('click', () => { try { sessionStorage.setItem('esther-note', `${x.dataset.q}\n\n`); } catch (e) { /* ignore */ } location.hash = '#/journal/new/Reflection'; }));
      },
    };
  };

  /* Seven dots for the week she is in */
  const weekDots = (day) => {
    const from = Math.floor((day - 1) / 7) * 7 + 1;
    return `<div class="dots">${Array.from({ length: 7 }, (_, i) => from + i).map((d) => { const full = Store.doneCount(d) === 3; return `<span class="${full ? 'ok' : d === day ? 'today' : ''}"><i>${full ? ic('check') : d}</i></span>`; }).join('')}</div>`;
  };

  const home = () => {
    const day = Store.currentDay(); const i = idx(day); const h = new Date().getHours();
    const hello = h >= 4 && h < 17 ? 'Buongiorno' : 'Buonasera'; const v = dayVerse(day);
    const who = Store.name(); const n3 = Store.doneCount(day); const full = n3 === 3; const n = Store.streak(); const at = resume();
    const cta = full ? `<p class="rest">${solid('check')}<span>${day < 21 ? `Giorno ${day} completato. Il giorno ${day + 1} si apre domani.` : 'Hai percorso tutti i 21 giorni.'}</span></p><a class="btn ghost" href="#/plan">Vedi il mio cammino</a>`
      : `<a class="btn" href="#/day/${day}">${n3 ? `Continua il giorno ${day}` : `Inizia il giorno ${day}`}</a>`;
    return page('home', 'Home', `
      <header class="greet"><h1><small>${hello}${who ? ',' : ''}</small>${who ? esc(who) : 'Bentornata'}</h1><a class="streak ${n ? 'on' : ''}" href="#/progress" aria-label="${n} ${n === 1 ? 'giorno' : 'giorni'} di fila">${solid('flame')}${n}</a><a class="round avatar" href="#/settings" aria-label="Impostazioni">${who ? esc(who[0].toUpperCase()) : solid('person')}</a></header>
      <section class="hero card"><div class="cover">${img(lessonPic(i))}<blockquote class="${v[0].length > 90 ? 'long' : ''}"><p>«${esc(v[0])}»</p><cite>${esc(v[1])}</cite></blockquote></div>${or(`<div class="perch"><button type="button" data-dove aria-label="Chiedi alla colomba che cosa fare">${dove(full ? 'joy' : 'hello')}</button></div>`, '')}
        <div class="body"><div class="row"><h2>Oggi</h2><a class="more" href="#/plan">Giorno ${day} di 21${ic('next')}</a></div>
        <p class="muted">${esc(DATA.AUDIOS[i][0])}</p>${weekDots(day)}${cta}</div></section>
      <div class="row shelfh"><h2>I tuoi libri</h2><a class="more" href="${at ? `#/read/${at.b.id}/${at.c.id}` : '#/library'}">${at ? 'Riprendi' : 'Vedi tutti'}${ic('next')}</a></div>
      <div class="shelf">${BOOKS.map((b) => `<a href="#/book/${b.id}" aria-label="${esc(b.title)}">${cover(b)}${readBar(b)}</a>`).join('')}</div>
      <a class="wide card" href="#/roots">${img('l4')}<span><b>Le 6 radici del cuore bloccato</b><small>Riconoscile e scopri come sradicarle.</small></span></a>`,
    (root) => root.querySelector('[data-dove]')?.addEventListener('click', () => Coach.help()));
  };

  /* 21-day path */
  const plan = () => {
    const today = Store.currentDay();
    const shift = [0, 44, 66, 44, 0, -44, 0];
    const html = DATA.WEEKS.map((w) => {
      let nodes = '';
      for (let d = w.range[0]; d <= w.range[1]; d++) {
        const full = Store.doneCount(d) === 3; const now = d === today && !full; const last = d === w.range[1]; const later = d > today;
        const x = shift[(d - 1) % 7];
        nodes += `<div class="stop ${now ? 'has-now' : ''}" style="--x:${x}px"><a class="node ${full ? 'done' : now ? 'now' : later ? 'later' : 'open'} ${last ? 'last' : ''}" href="#/day/${d}" data-day="${d}" aria-label="Giorno ${d}${full ? ', completato' : now ? ', oggi' : later ? `, si apre ${el(Store.dateOf(d))}` : ''}">${now ? '<em>INIZIA</em>' : ''}${full ? solid('check') : last ? solid('crown') : now ? solid('star') : later ? solid('lock') : d}</a><small>Giorno ${d}</small>${now && DATA.DOVE ? `<div class="beside ${x > 0 ? 'left' : ''}">${dove('joy')}</div>` : ''}</div>`;
      }
      return `<section class="w${w.n}"><div class="unit"><small>Settimana ${w.n}, ${esc(dal(Store.dateOf(w.range[0])))}</small><b>${esc(w.name)}</b></div><div class="path">${nodes}</div></section>`;
    }).join('');
    return page('home', 'Cammino di 21 giorni', `${top('Il tuo cammino di 21 giorni', '#/')}${html}`, (root) => { if (today > 4) root.querySelector(`[data-day="${today}"]`).scrollIntoView({ block: 'center' }); });
  };

  /* One day = three guided screens. Comes back at the step she stopped. */
  let session = { day: 0, k: 0 };
  const STARTERS = ['Una persona che ', 'Un momento in cui ', 'Una risposta su ', 'Ho sentito pace quando '];
  const day = (p) => {
    const d = num(p, 21); const i = idx(d); const a = DATA.AUDIOS[i];
    const close = `<a class="round" href="#/" aria-label="Chiudi">${ic('x')}</a>`;
    if (d > Store.currentDay()) {
      return { nav: null, title: `Giorno ${d}`, html: flow(`<div class="flow-top">${close}</div>`, `<div class="pause mid">${face('pray', 'lock', 'gold')}<h1>Il giorno ${d} si apre ${esc(el(Store.dateOf(d)))}</h1><p>Una mattina alla volta. Oggi ha già tutto ciò che ti serve.</p></div>`, `<a class="btn" href="#/">Torna a oggi</a>`) };
    }
    const full = Store.doneCount(d) === 3;
    if (session.day !== d) { const first = Store.BLOCKS.findIndex((b) => !Store.isChecked(d, b)); session = { day: d, k: Math.max(0, first) }; lastBar = 0; }
    const k = session.k; const prev = k ? `<button type="button" class="round" data-prev aria-label="Passo precedente">${ic('back')}</button>` : close;
    let body; let foot;
    if (k === 0) {
      body = `${say(a[2] ? 'listen' : 'pray', a[2] ? V.listen : V.quiet, 'p', false, a[2] ? 'listen' : 'quiet')}${img(lessonPic(i), 'banner')}<h1>${esc(a[0])}</h1><p class="lead">${esc(a[3])}</p>${player(a)}${verse(dayVerse(d))}`;
      foot = '<button class="btn" type="button" data-go>Continua</button>';
    } else if (k === 1) {
      body = `${say('pray', V.pray, 'p', false, 'pray')}<section class="prayer card"><h1>Preghiera del giorno</h1><p>${esc(DATA.PRAYERS[i])}</p></section>${prayerAudio(i)}${goalText() ? `<p class="carry">${solid('heart')}<span>Porta ${esc(goalText())} in questa preghiera.</span></p>` : ''}`;
      foot = '<button class="btn" type="button" data-go>Amen</button>';
    } else {
      body = `${say('write', V.write, 'h1', false, 'write')}<textarea id="entry" aria-label="La tua benedizione" placeholder="Oggi ho ricevuto…"></textarea><p class="help">Non sai da dove cominciare?</p><div class="starters">${STARTERS.map((s) => `<button type="button" data-start="${s}">${s.trim()}…</button>`).join('')}</div>`;
      foot = full ? '<button class="btn" type="button" data-save>Fatto</button>' : `<button class="btn" type="button" data-save disabled>Completa il giorno ${d}</button><button class="link" type="button" data-later>Lo scrivo stasera</button>`;
    }
    return {
      nav: null, title: `Giorno ${d}`, html: flow(bar(k + 1, 3, prev), body, foot, k === 1 ? 'mid' : ''),
      mount(root, rerender) {
        bindPlayer(root);
        const mark = (b) => { if (!Store.isChecked(d, b)) Store.toggle(d, b); };
        const step = (n) => { hush(); session.k = n; rerender(); window.scrollTo(0, 0); };
        const leave = (hash) => { session = { day: 0, k: 0 }; location.hash = hash; };
        const box = root.querySelector('#entry'); const save = root.querySelector('[data-save]');
        root.querySelector('[data-go]')?.addEventListener('click', () => { root.querySelector('.player audio')?.pause(); mark(Store.BLOCKS[k]); step(k + 1); });
        root.querySelector('[data-prev]')?.addEventListener('click', () => step(k - 1));
        const check = () => { if (!full) save.disabled = !box.value.trim(); };
        box?.addEventListener('input', check);
        root.querySelectorAll('[data-start]').forEach((b) => b.addEventListener('click', () => { box.value = (box.value.trim() ? `${box.value.trim()}\n` : '') + b.dataset.start; box.focus(); check(); }));
        save?.addEventListener('click', () => { const t = box.value.trim(); if (t) Store.addEntry(t, 'Blessing'); if (full) { leave('#/'); return; } mark('journal'); leave(`#/done/${d}`); });
        root.querySelector('[data-later]')?.addEventListener('click', () => leave('#/'));
      },
    };
  };

  const finished = (p) => {
    const d = num(p || Store.currentDay(), 21); const n = Store.streak(); const t = Store.profile().time; const who = Store.name();
    const again = d >= 21 ? 'Hai percorso tutti i 21 giorni. Dio cammina ancora con te.' : `A domani${t === undefined ? '' : `, ${DATA.ECHO.time[t]}`}.`;
    return {
      nav: null, title: 'Brava',
      html: `<div class="full finish" style="background-image:url(assets/img/cross.jpg)"><div class="petals" aria-hidden="true">${'<i></i>'.repeat(14)}</div><div class="sheet">${face('joy', 'check', 'sage')}<h1>Giorno ${d} completato${who ? `, ${esc(who)}` : ''}!</h1><p>${esc(again)}</p>${weekDots(d)}<p class="streak on">${solid('flame')}<span>${n} ${n === 1 ? 'giorno' : 'giorni'} di fila</span></p><a class="btn" href="#/">Continua il tuo cammino</a></div></div>`,
      mount(root) { const bird = root.querySelector('.dove'); setTimeout(() => { if (!bird?.isConnected) return; Dove.play(bird, 'spin'); if (Voice.ready('done')) Voice.play('done', () => bird.classList.add('talk'), () => bird.classList.remove('talk'), () => {}); }, 500); setTimeout(() => Dove.play(bird, 'sing'), 2100); },
    };
  };

  const esther = () => page('esther', 'Lezioni', `${top('Le tue lezioni', '#/')}${img('esther', 'tall')}
    <div class="over center"><h2 class="title">Il Segreto di Ester</h2><p class="muted">${N()} lezioni per purificare il cuore, una ogni mattina.</p><a class="btn" href="#/audio/${idx(Store.currentDay()) + 1}">Apri la lezione di oggi</a></div>
    <div class="lessons">${DATA.AUDIOS.map((a, i) => `<a class="lesson card" href="#/audio/${i + 1}">${img(lessonPic(i))}<span><small>Lezione ${i + 1}${a[2] ? `, ${esc(a[1])}` : ''}</small><b>${esc(a[0])}</b></span></a>`).join('')}</div>
    <h2>Come funziona</h2><div class="list">${item('#/guide', chip('book', 'gold'), 'Guida al metodo', 'Il metodo in 3 passaggi')}</div>
    ${verse(DATA.VERSES[1])}`);

  const audio = (p) => {
    const n = num(p, N()); const a = DATA.AUDIOS[n - 1];
    return page('esther', a[0], `${top(`Lezione ${n}`, '#/lessons')}${img(lessonPic(n - 1), 'banner')}
      <h2 class="title">${esc(a[0])}</h2><p class="lead">${esc(a[3])}</p>${player(a) || `<p class="soon">${chip('headphones', 'sky')}<span>L’audio di questa lezione arriva presto.</span></p>`}
      ${verse(lessonVerse(n - 1))}<a class="btn" href="#/prayer/${n}">Continua con la preghiera</a>${favBtn(`a${n}`)}`, bindLesson);
  };

  const guide = () => page('esther', 'Guida', `${top('Guida al metodo', '#/lessons')}${say('hello', V.guide, 'p', false, 'guide')}
    <div class="list">${DATA.STEPS.map((s, i) => `<div class="step card">${chip(...STEP_ICON[i])}<div><h2>${i + 1}. ${esc(s[0])}</h2><p>${esc(s[1])}</p></div></div>`).join('')}</div>`);

  const roots = () => {
    const mine = Store.profile().root; const look = DATA.QUIZ.find((q) => q[0] === 'root')[3];
    return page('home', 'Le 6 radici', `${top('Le 6 radici', '#/')}${img('tree', 'banner')}
      <h2 class="title">Le 6 radici del cuore bloccato</h2><p class="lead muted">Come riconoscere e sradicare ciascuna.</p>
      <div class="list">${DATA.ROOTS.map((r, i) => `<details class="card ${mine === i ? 'mine' : ''}" ${mine === i ? 'open' : ''}><summary>${chip(look[i][1], look[i][2])}<span class="grow"><b>${esc(r[0])}</b>${mine === i ? '<small>Quella che hai scelto tu</small>' : ''}</span>${ic('next')}</summary><div><h3>Come riconoscerla</h3><p>${esc(r[1])}</p><h3>Come sradicarla</h3><p>${esc(r[2])}</p></div></details>`).join('')}</div>`);
  };

  const prayers = () => {
    const g = Store.profile().goal; const mine = g === undefined ? -1 : DATA.GOAL_VERSE[g];
    const card = (i, note) => item(`#/prayer/${i + 1}`, `<img src="assets/img/${prayerPic(i)}.jpg" alt="" />`, DATA.AUDIOS[i][0], note || DATA.PRAYER_FOR[i]);
    const saved = DATA.PRAYERS.map((_, i) => i).filter((i) => Store.isFav(`p${i + 1}`));
    return page('prayers', 'Preghiere', `${top('Le tue preghiere', '#/')}${img('hands', 'banner')}
      ${mine < 0 ? '<h2 class="title">Scegli una preghiera per unirti a Dio</h2>' : `<h2>Per ${esc(goalText())}</h2><div class="list pick">${card(mine)}</div>`}
      ${saved.length ? `<h2>Salvate</h2><div class="list">${saved.map((i) => card(i)).join('')}</div>` : ''}
      ${mine < 0 ? '' : '<h2>Tutte le preghiere</h2>'}<div class="list">${DATA.PRAYERS.map((_, i) => i).filter((i) => i !== mine && !saved.includes(i)).map((i) => card(i)).join('')}</div>`);
  };

  const prayer = (p) => {
    const n = num(p, DATA.PRAYERS.length);
    return page('prayers', 'Preghiera', `${top('Preghiera', '#/prayers')}${img(prayerPic(n - 1), 'tall')}
      <div class="over center"><h2 class="title">${esc(DATA.AUDIOS[n - 1][0])}</h2><p class="muted">${esc(DATA.PRAYER_FOR[n - 1])}</p>${verse(lessonVerse(n - 1))}<p class="words">${esc(DATA.PRAYERS[n - 1])}</p>${prayerAudio(n - 1)}
      <a class="btn" href="#/journal/new/Prayer">Aggiungi al diario</a>${favBtn(`p${n}`)}</div>`, bindLesson);
  };

  const journal = (cat) => {
    const all = Store.journal().map((e, i) => ({ ...e, cat: e.cat || 'Blessing', i }));
    const current = CATS.find((c) => c[0] === cat);
    const list = current ? all.filter((e) => e.cat === cat) : all.slice(0, 3);
    const entries = list.map((e) => { const c = CATS.find((x) => x[0] === e.cat); return `<article class="entry card"><div class="row">${chip(c[2], c[3])}<span class="grow small muted">${esc(c[4])}, ${fmt(e.date)}</span><button class="link" type="button" data-del="${e.i}">Elimina</button></div><p>${esc(e.text)}</p></article>`; }).join('');
    const empty = `<div class="empty">${face('write', 'pencil', 'gold')}<p>La tua prima nota apparirà qui.</p></div>`;
    const add = `<a class="btn" href="#/journal/new${current ? `/${cat}` : ''}">Nuova nota</a>`;
    return page('journal', current ? current[1] : 'Il mio diario', current
      ? `${top(current[1], '#/journal')}<div class="list">${entries || empty}</div><div class="gap"></div>${add}`
      : `${top('Il mio diario', '#/')}${img('journal', 'banner')}<p class="lead center">Annota preghiere, gratitudine e benedizioni. Resta tutto su questo telefono.</p>${add}
        <div class="group card">${CATS.map(([c, label, icon, tone]) => { const n = all.filter((e) => e.cat === c).length; return `<a class="item" href="#/journal/list/${c}">${chip(icon, tone)}<span class="grow"><b>${label}</b><small>${n} ${n === 1 ? 'nota' : 'note'}</small></span>${ic('next')}</a>`; }).join('')}</div>
        ${all.length ? `<h2>Recenti</h2><div class="list">${entries}</div>` : ''}`,
    (root, rerender) => root.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.sure) { Store.removeEntry(+b.dataset.del); rerender(); } else { b.dataset.sure = '1'; b.textContent = 'Tocca di nuovo per eliminare'; }
    })));
  };

  const newEntry = (start) => {
    let cat = CATS.some((c) => c[0] === start) ? start : 'Blessing';
    return page('journal', 'Nuova nota', `${top('Nuova nota', '#/journal')}
      <p class="help">Di che cosa si tratta?</p><div class="chips">${CATS.map(([c, , icon, tone, name]) => `<button type="button" data-cat="${c}" aria-pressed="${c === cat}">${chip(icon, tone)}<span>${name}</span></button>`).join('')}</div>
      <label class="help" for="entry">Che cosa vuoi annotare?</label><textarea id="entry" placeholder="Scrivi i tuoi pensieri…"></textarea>
      <div class="gap"></div><button class="btn" type="button" id="save" disabled>Salva</button>`,
    (root) => {
      const box = root.querySelector('#entry'); const save = root.querySelector('#save');
      root.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.cat; root.querySelectorAll('[data-cat]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
      try { const d = sessionStorage.getItem('esther-note'); if (d) { box.value = d; save.disabled = false; sessionStorage.removeItem('esther-note'); } } catch (e) { /* unavailable */ }
      box.addEventListener('input', () => { save.disabled = !box.value.trim(); });
      save.addEventListener('click', () => {
        Store.addEntry(box.value.trim(), cat); const today = Store.currentDay(); const was = Store.doneCount(today);
        if (!Store.isChecked(today, 'journal')) Store.toggle(today, 'journal');
        location.hash = was < 3 && Store.doneCount(today) === 3 ? `#/done/${today}` : '#/journal';
      });
    });
  };

  const progress = () => {
    const pct = Math.round((done() / 21) * 100); const day = Store.currentDay(); const n = Store.streak();
    const line = (icon, tone, label, value) => `<div class="item">${chip(icon, tone)}<span class="grow"><b>${label}</b></span><strong>${value}</strong></div>`;
    return page('home', 'I miei progressi', `${top('I miei progressi', '#/')}
      <div class="ringrow"><div class="ring" style="--p:${pct}" role="img" aria-label="${pct}% completato"><b>${pct}%</b></div><div><b>Cammino di 21 giorni</b><p class="muted">Si conclude ${esc(el(Store.dateOf(21)))}</p></div></div>
      <div class="group card">${line('check', 'sage', 'Giorni completati', `${done()} / 21`)}${line('flame', 'clay', 'Giorni di fila', n)}${line('pencil', 'gold', 'Note nel diario', Store.journal().length)}${line('book', 'sky', 'Capitoli letti', BOOKS.reduce((t, b) => t + Store.readCount(b.id), 0))}</div>
      <h2>Questa settimana</h2><div class="card pad">${weekDots(day)}</div>
      ${Store.doneCount(day) === 3 ? '<a class="btn" href="#/plan">Vedi il mio cammino</a>' : `<a class="btn" href="#/day/${day}">Continua il giorno ${day}</a>`}`);
  };

  const settings = () => page('home', 'Impostazioni', `${top('Impostazioni', '#/')}
    <label class="help" for="name">Il tuo nome</label><input class="input" id="name" maxlength="30" autocomplete="given-name" value="${esc(Store.name())}" />
    <div class="gap"></div><div class="list">${item('#/progress', chip('star', 'gold'), 'I miei progressi', `${done()} giorni su 21`)}
      ${DATA.COMMUNITY_LINK ? `<a class="item card" href="${esc(DATA.COMMUNITY_LINK)}" target="_blank" rel="noopener">${chip('people', 'rose')}<span class="grow"><b>Comunità</b><small>Prega con altre donne</small></span>${ic('next')}</a>` : ''}
      <button class="item card" type="button" id="tour">${chip('feather', 'sage')}<span class="grow"><b>Rivedi la visita guidata</b><small>${or('La colomba ti mostra l’app', 'Un giro veloce dell’app')}</small></span>${ic('next')}</button>
      <button class="item card" type="button" id="flights" role="switch" style="display:none">${chip('feather', 'gold')}<span class="grow"><b>Voli della colomba</b><small data-state></small></span></button>
      <details class="card"><summary>${chip('book', 'sky')}<span class="grow"><b>Informazioni sull’app</b></span>${ic('next')}</summary><div><p>Contenuto devozionale. Il tuo nome, i tuoi progressi e il tuo diario restano solo su questo telefono.</p></div></details></div>
    <p class="center erase"><button class="link" type="button" id="reset">Cancella i miei dati e ricomincia</button></p>`,
  (root) => {
    root.querySelector('#name').addEventListener('change', (e) => Store.setName(e.target.value));
    root.querySelector('#tour').addEventListener('click', () => { Store.forget(); location.hash = '#/'; });
    /* The 3D dove loads last, so the switch waits for her */
    const sw = root.querySelector('#flights');
    const paint = () => { if (!window.Dove3D) return; const on = !Dove3D.calm(); sw.style.display = ''; sw.setAttribute('aria-checked', String(on)); sw.querySelector('[data-state]').textContent = on ? 'Attivi. Vola sullo schermo.' : 'Spenti. Resta al suo posto.'; };
    sw.addEventListener('click', () => { try { localStorage.setItem('esther-dove', Dove3D.calm() ? 'full' : 'calm'); } catch (x) { /* ignore */ } Dove3D.motion(); paint(); });
    paint(); if (!window.Dove3D) document.addEventListener('DOMContentLoaded', paint, { once: true });
    root.querySelector('#reset').addEventListener('click', (e) => {
      const b = e.currentTarget;
      if (b.dataset.sure) { Store.reset(); location.hash = '#/'; location.reload(); } else { b.dataset.sure = '1'; b.textContent = 'Tocca di nuovo per cancellare tutto'; }
    });
  });

  const notFound = () => page('home', 'Pagina non trovata', `${top('Pagina non trovata', '#/')}<div class="empty">${face('think', 'leaf', 'sage')}<p>Non abbiamo trovato questa pagina.</p></div><a class="btn" href="#/">Torna alla home</a>`);

  return { ic, library, book, read, welcome, home, plan, day, esther, audio, guide, roots, prayers, prayer, journal, newEntry, progress, settings, finished, notFound };
})();
