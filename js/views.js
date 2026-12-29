/* Schermate dell'app "Il Segreto di Ester" (100% italiano) */
window.Views = (function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const N = () => DATA.AUDIOS.length;
  const audioOf = (day) => (day - 1) % N();
  const verseOf = (day) => DATA.VERSES[(day - 1) % DATA.VERSES.length];
  const intentionOf = (id) => DATA.INTENTIONS.find((x) => x.id === id) || DATA.INTENTIONS[0];
  const rhythmOf = (id) => DATA.RHYTHMS.find((x) => x.id === id) || DATA.RHYTHMS[0];
  const greetingPrefix = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Buongiorno';
    if (h < 18) return 'Buon pomeriggio';
    return 'Buonasera';
  };
  const fmt = (iso) => { const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
  const fmtClock = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const bar = (v, label) => `<span class="bar" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v * 100)}"><span class="bar__fill" style="--v:${Math.round(v * 100)}%"></span></span>`;
  const ring = (p, size, label) => {
    const c = 2 * Math.PI * 26;
    return `<span class="ring" style="--size:${size}px" role="img" aria-label="${esc(label)}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="ring__track" cx="32" cy="32" r="26"/><circle class="ring__value" cx="32" cy="32" r="26" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}"/></svg><span class="ring__label">${p}%</span></span>`;
  };
  const back = (href, label) => `<a class="back-link" href="${href}">${icon('chevronLeft')}<span>${esc(label)}</span></a>`;
  const head = (title, sub) => `<header class="greeting"><h1 class="greeting__title" data-focus>${esc(title)}</h1><p class="greeting__sub">${esc(sub)}</p></header>`;

  const moduleCard = (href, img, title, sub, tag) =>
    `<a class="mod-card card" href="${href}">
      <span class="mod-card__media"><img src="assets/img/${img}" alt="" loading="lazy" />${tag ? `<span class="mod-card__tag">${esc(tag)}</span>` : ''}</span>
      <span class="mod-card__body">
        <span class="mod-card__title">${title}</span>
        ${sub ? `<span class="mod-card__sub">${esc(sub)}</span>` : ''}
      </span>
      <span class="mod-card__go" aria-hidden="true">${icon('arrowRight')}</span>
    </a>`;

  /* Timer guidato di respirazione e silenzio (usato quando non c'è MP3 esterno) */
  const timerMarkup = (a, idKey) => {
    const totalSec = (a[4] || 5) * 60;
    return `<div class="med-player" data-timer="${esc(idKey)}" data-total="${totalSec}">
      <div class="med-player__row">
        <button class="med-play" type="button" data-timer-toggle aria-label="Avvia o metti in pausa">${icon('play')}</button>
        <div class="med-player__body">
          <div class="med-player__head">
            <span class="med-player__cue" data-timer-cue>Pronta per un momento di quiete</span>
            <span class="med-player__time" data-timer-time>${fmtClock(totalSec)}</span>
          </div>
          <div class="med-player__bar"><span class="med-player__fill" data-timer-fill style="width:0%"></span></div>
        </div>
        <button class="med-reset" type="button" data-timer-reset aria-label="Ricomincia" title="Ricomincia">${icon('refresh')}</button>
      </div>
      <p class="med-player__hint">Guida di silenzio e preghiera · <strong>${esc(a[1])}</strong>. Respira con calma e affida il cuore a Dio.</p>
    </div>`;
  };

  const audioPlayer = (a, idKey) => a[2]
    ? `<audio class="audio-box" controls preload="none" src="${esc(a[2])}"></audio>`
    : timerMarkup(a, idKey);

  const bindTimers = (root, onFinish) => {
    const cleanups = [];
    root.querySelectorAll('[data-timer]').forEach((el) => {
      const total = parseInt(el.dataset.total, 10) || 300;
      let elapsed = 0;
      let running = false;
      let iv = null;
      const playBtn = el.querySelector('[data-timer-toggle]');
      const resetBtn = el.querySelector('[data-timer-reset]');
      const timeEl = el.querySelector('[data-timer-time]');
      const fillEl = el.querySelector('[data-timer-fill]');
      const cueEl = el.querySelector('[data-timer-cue]');
      const cues = [
        'Inspira lentamente la pace di Dio…',
        'Trattieni un istante in silenzio…',
        'Espira ogni pensiero e affanno…',
        'Rimani alla Sua presenza…',
      ];
      const paint = () => {
        timeEl.textContent = fmtClock(total - elapsed);
        fillEl.style.width = `${Math.min(100, (elapsed / total) * 100)}%`;
        if (!running && elapsed === 0) cueEl.textContent = 'Pronta per un momento di quiete';
        else if (!running && elapsed >= total) cueEl.textContent = 'Momento completato. Amen.';
        else if (!running) cueEl.textContent = 'In pausa — riprendi quando vuoi';
        else cueEl.textContent = cues[Math.floor(elapsed / 4) % cues.length];
        playBtn.innerHTML = icon(running ? 'pause' : 'play');
      };
      const stop = () => { running = false; clearInterval(iv); iv = null; el.classList.remove('is-playing'); };
      playBtn.addEventListener('click', () => {
        if (running) { stop(); paint(); return; }
        if (elapsed >= total) elapsed = 0;
        running = true;
        el.classList.add('is-playing');
        paint();
        iv = setInterval(() => {
          elapsed += 1;
          if (elapsed >= total) {
            elapsed = total;
            stop();
            paint();
            if (onFinish) onFinish(el.dataset.timer);
            return;
          }
          paint();
        }, 1000);
      });
      resetBtn.addEventListener('click', () => { stop(); elapsed = 0; paint(); });
      paint();
      cleanups.push(stop);
    });
    window.registerCleanup(() => cleanups.forEach((fn) => fn()));
  };

  /* ---------------- Introduzione (4 passaggi, senza nome) ---------------- */
  const TOTAL_STEPS = 4;
  let obState = { step: 1, intention: 'peace', rhythm: 'early' };

  const welcome = () => {
    const p = Store.profile();
    obState = {
      step: 1,
      intention: p.intention || 'peace',
      rhythm: p.rhythm || 'early',
    };

    const renderStep = () => {
      const s = obState.step;
      const dots = Array.from({ length: TOTAL_STEPS }, (_, i) =>
        `<span class="ob-prog__seg ${i + 1 < s ? 'is-done' : i + 1 === s ? 'is-active' : ''}"></span>`
      ).join('');

      const header = s === 1
        ? `<div class="ob-top ob-top--overlay">
            <div class="ob-prog">${dots}</div>
            <button class="ob-skip" type="button" data-ob-skip>Salta</button>
          </div>`
        : `<div class="ob-top">
            <button class="ob-back" type="button" data-ob-back aria-label="Passaggio precedente">${icon('chevronLeft')}</button>
            <div class="ob-prog">${dots}</div>
            ${s < TOTAL_STEPS ? '<button class="ob-skip" type="button" data-ob-skip>Salta</button>' : '<span class="ob-top__spacer"></span>'}
          </div>`;

      if (s === 1) {
        return `<section class="ob ob--photo">
          <div class="ob-photo-bg"><img src="assets/img/welcome-bible.jpg" alt="" /></div>
          <div class="ob-photo-fade"></div>
          ${header}
          <div class="ob-step ob-step--welcome">
            <div class="ob-welcome-copy">
              <div class="ob-brand-lockup">
                <img src="assets/img/logo-bible.svg" alt="" width="62" height="44" />
                <span class="brand__wordmark"><span>Il Segreto</span><span>di Ester</span></span>
              </div>
              <h1 class="ob-title ob-title--hero" data-focus>Un Cuore Fatto Nuovo</h1>
              <p class="ob-lead">Riconnettiti con Dio, libera il cuore dai blocchi e accogli le Sue benedizioni in 21 giorni.</p>
            </div>
            <div class="ob-welcome-cta">
              <button class="ob-btn" type="button" data-ob-next>
                <span>Inizia ora</span>
                ${icon('arrowRight')}
              </button>
              <p class="ob-hint">Meno di 30 secondi · Privato sul tuo dispositivo</p>
            </div>
          </div>
        </section>`;
      }

      if (s === 2) {
        return `<section class="ob ob--soft">
          ${header}
          <div class="ob-step">
            <div class="ob-head">
              <span class="ob-step-label">Passo 1 di 2 · Il Tuo Cuore</span>
              <h1 class="ob-title" data-focus>Cosa porta oggi il tuo cuore qui?</h1>
              <p class="ob-lead">Scegli la grazia che desideri cercare di più in questi 21 giorni.</p>
            </div>

            <div class="ob-choices" role="radiogroup" aria-label="Intenzione principale">
              ${DATA.INTENTIONS.map((item) => {
                const active = obState.intention === item.id;
                return `<button class="ob-choice card ${active ? 'is-selected' : ''}" type="button" role="radio" aria-checked="${active}" data-ob-intention="${esc(item.id)}">
                  <span class="ob-choice__icon">${icon(item.icon)}</span>
                  <span class="ob-choice__body">
                    <strong>${esc(item.label)}</strong>
                    <span>${esc(item.desc)}</span>
                  </span>
                  <span class="ob-choice__check" aria-hidden="true">${icon('check')}</span>
                </button>`;
              }).join('')}
            </div>

            <div class="ob-foot">
              <button class="ob-btn" type="button" data-ob-next>
                <span>Continua</span>
                ${icon('arrowRight')}
              </button>
            </div>
          </div>
        </section>`;
      }

      if (s === 3) {
        return `<section class="ob ob--soft">
          ${header}
          <div class="ob-step">
            <div class="ob-head">
              <span class="ob-step-label">Passo 2 di 2 · Il Tuo Ritmo</span>
              <h1 class="ob-title" data-focus>Quando ti fermerai con Dio?</h1>
              <p class="ob-lead">Pochi minuti tranquilli alla stessa ora ogni giorno costruiscono una pace duratura.</p>
            </div>

            <div class="ob-rhythm-grid" role="radiogroup" aria-label="Ritmo quotidiano">
              ${DATA.RHYTHMS.map((r) => {
                const active = obState.rhythm === r.id;
                return `<button class="ob-rhythm card ${active ? 'is-selected' : ''}" type="button" role="radio" aria-checked="${active}" data-ob-rhythm="${esc(r.id)}">
                  <span class="ob-rhythm__time">${esc(r.time)}</span>
                  <strong class="ob-rhythm__label">${esc(r.label)}</strong>
                  <span class="ob-rhythm__desc">${esc(r.desc)}</span>
                </button>`;
              }).join('')}
            </div>

            <div class="ob-method card">
              <span class="ob-method__title">La tua pratica in 3 passi</span>
              <div class="ob-method__row">
                <div class="ob-method__item"><span>${icon('play')}</span><strong>Ascolta</strong><small>5–7 min</small></div>
                <div class="ob-method__item"><span>${icon('heart')}</span><strong>Prega</strong><small>1 min</small></div>
                <div class="ob-method__item"><span>${icon('book')}</span><strong>Diario</strong><small>Sera</small></div>
              </div>
            </div>

            <div class="ob-foot">
              <button class="ob-btn" type="button" data-ob-next>
                <span>Continua</span>
                ${icon('arrowRight')}
              </button>
            </div>
          </div>
        </section>`;
      }

      const chosenIntention = intentionOf(obState.intention);
      const chosenRhythm = rhythmOf(obState.rhythm);
      return `<section class="ob ob--photo ob--final">
        <div class="ob-photo-bg"><img src="assets/img/welcome-cross.jpg" alt="" /></div>
        <div class="ob-photo-fade ob-photo-fade--final"></div>
        ${header}
        <div class="ob-step ob-step--final">
          <div class="ob-welcome-copy">
            <span class="ob-kicker">Sei pronta per iniziare</span>
            <h1 class="ob-title ob-title--hero" data-focus>Non sei mai sola. Dio è sempre con te.</h1>
            <p class="ob-lead">Il tuo percorso di 21 giorni comincia oggi con pace e fiducia.</p>
          </div>

          <div class="ob-final-foot">
            <div class="ob-summary-card">
              <div class="ob-summary-item"><span>${icon(chosenIntention.icon)}</span><div><small>Intenzione</small><strong>${esc(chosenIntention.label)}</strong></div></div>
              <div class="ob-summary-divider"></div>
              <div class="ob-summary-item"><span>${icon('sunrise')}</span><div><small>Ritmo</small><strong>${esc(chosenRhythm.label)}</strong></div></div>
            </div>

            <button class="ob-btn ob-btn--glow" type="button" data-ob-finish>
              <span>Inizia il Giorno ${Store.currentDay()}</span>
              ${icon('arrowRight')}
            </button>
          </div>
        </div>
      </section>`;
    };

    return {
      nav: 'home',
      title: 'Benvenuta',
      fullScreen: true,
      html: `<div id="obRoot">${renderStep()}</div>`,
      mount(root) {
        const host = root.querySelector('#obRoot');
        const paint = () => {
          host.innerHTML = renderStep();
          hydrateIcons(host);
          bind();
        };
        const finish = () => {
          Store.completeOnboarding({
            intention: obState.intention,
            rhythm: obState.rhythm,
          });
          showToast('Benvenuta nel tuo cammino');
          if (location.hash === '#/welcome') location.hash = '#/';
          else window.dispatchEvent(new HashChangeEvent('hashchange'));
        };
        const bind = () => {
          host.querySelectorAll('[data-ob-intention]').forEach((b) => {
            b.addEventListener('click', () => { obState.intention = b.dataset.obIntention; paint(); });
          });
          host.querySelectorAll('[data-ob-rhythm]').forEach((b) => {
            b.addEventListener('click', () => { obState.rhythm = b.dataset.obRhythm; paint(); });
          });
          host.querySelectorAll('[data-ob-next]').forEach((b) => {
            b.addEventListener('click', () => { obState.step = Math.min(TOTAL_STEPS, obState.step + 1); paint(); });
          });
          host.querySelectorAll('[data-ob-back]').forEach((b) => {
            b.addEventListener('click', () => { obState.step = Math.max(1, obState.step - 1); paint(); });
          });
          host.querySelectorAll('[data-ob-skip]').forEach((b) => b.addEventListener('click', finish));
          host.querySelectorAll('[data-ob-finish]').forEach((b) => b.addEventListener('click', finish));
        };
        bind();
      },
    };
  };

  /* ---------------- Home migliorata ---------------- */
  const home = () => {
    const day = Store.currentDay();
    const week = DATA.WEEKS[Math.ceil(day / 7) - 1];
    const done = Store.doneCount(day);
    const completedTotal = Store.completedDays().length;
    const pct = Math.round((completedTotal / 21) * 100);
    const profile = Store.profile();
    const focus = intentionOf(profile.intention);
    const rhythm = rhythmOf(profile.rhythm);
    const verse = verseOf(day);
    const nextAudio = DATA.AUDIOS[audioOf(day)];
    const entriesCount = Store.journal().length;
    const audiosDone = Store.doneAudiosCount();
    const rootsDone = Store.workedRootsCount();
    const nextStepText = Store.isChecked(day, 'listen')
      ? (Store.isChecked(day, 'pray') ? (Store.isChecked(day, 'journal') ? 'Tutti i passi completati oggi!' : 'Diario della sera') : 'Preghiera del mattino')
      : nextAudio[0];

    const stepLabels = [
      ['listen', 'play', 'Ascolta'],
      ['pray', 'heart', 'Prega'],
      ['journal', 'book', 'Diario'],
    ];

    return {
      nav: 'home', title: 'Home',
      html: `
      <header class="home-greet">
        <div class="home-greet__copy">
          <span class="home-greet__eyebrow">Giorno ${day} di 21 · Settimana ${week.n} · ${esc(week.name)}</span>
          <h1 class="home-greet__title" data-focus>${esc(greetingPrefix())}!</h1>
        </div>
        <a class="home-avatar" href="#/profile" aria-label="Profilo e progressi">
          ${icon('crown')}
        </a>
      </header>

      <section class="hero hero--upgraded" aria-labelledby="heroTitle">
        <div class="hero__card"></div>
        <div class="hero__content">
          <span class="hero__pill">${icon(focus.icon)}<span>${esc(focus.label)}</span></span>
          <h2 class="hero__title" id="heroTitle">Il Segreto di Ester <span class="hero__accent">inizia qui.</span></h2>
          <div class="hero__rule" aria-hidden="true">${icon('plus')}</div>
          <p class="hero__text">Benvenuta nella <strong>Sfida dei 21 Giorni</strong></p>
        </div>
        <div class="hero__media"><img src="assets/img/hero.png" alt="" decoding="async" /></div>
      </section>

      <section class="verse-card card" aria-label="Versetto del giorno">
        <div class="verse-card__mark" aria-hidden="true">“</div>
        <blockquote class="verse-card__quote">${esc(verse[0])}</blockquote>
        <div class="verse-card__foot">
          <cite class="verse-card__ref">${esc(verse[1])}</cite>
          <button class="verse-card__action" type="button" data-reflect>
            ${icon('edit')}<span>Rifletti</span>
          </button>
        </div>
      </section>

      <section class="journey-card card" aria-label="Il cammino di oggi">
        <div class="journey-card__top">
          <div class="journey-card__info">
            <span class="today-card__badges">
              <span class="today-pill">Oggi</span>
              <span class="eyebrow">${esc(rhythm.label)}</span>
            </span>
            <h2 class="journey-card__title">Il Cammino di Oggi</h2>
            <p class="journey-card__meta">Giorno ${day} di 21 · ${esc(nextStepText)}</p>
          </div>
          ${ring(pct, 62, `${pct}% della sfida di 21 giorni`)}
        </div>

        <div class="journey-progress">
          ${bar(done / 3, 'Passi completati oggi')}
          <span class="journey-progress__count">${done}/3 oggi</span>
        </div>

        <div class="journey-steps" role="group" aria-label="Segna rapidamente i passi di oggi">
          ${stepLabels.map(([id, ic, label]) => {
            const ok = Store.isChecked(day, id);
            return `<button class="jstep ${ok ? 'is-done' : ''}" type="button" data-home-check="${id}" aria-pressed="${ok}">
              <span class="jstep__icon">${ok ? icon('check') : icon(ic)}</span>
              <span>${esc(label)}</span>
            </button>`;
          }).join('')}
        </div>

        <a class="journey-cta" href="#/plan/${done === 3 && day < 21 ? day + 1 : day}">
          <span>${done === 3 ? (day < 21 ? `Continua al Giorno ${day + 1}` : 'Vedi il Giorno 21 completato') : `Apri il Giorno ${day}`}</span>
          ${icon('arrowRight')}
        </a>
      </section>

      <div class="deliv-head deliv-head--clean">
        <div>
          <h2>I Tuoi Moduli</h2>
          <p>Contenuti esclusivi per guidare le tue benedizioni</p>
        </div>
        <a class="link-more" href="#/profile">Progressi ${icon('chevronRight')}</a>
      </div>

      <div class="mod-grid">
        ${moduleCard('#/lessons', 'module-secret.jpg', 'Il Segreto di Ester', `${N()} guide + metodo`, `${audiosDone}/${N()}`)}
        ${moduleCard('#/roots', 'module-roots.jpg', 'Le Sei Radici', 'Riconosci e rimuovi i blocchi', `${rootsDone}/${DATA.ROOTS.length}`)}
        ${moduleCard('#/prayers', 'module-prayers.jpg', 'Preghiere Divine', 'Una dopo ogni ascolto', `${DATA.PRAYERS.length} Preghiere`)}
        ${moduleCard('#/journal', 'module-journal.jpg', 'Diario Benedizioni', entriesCount ? `${entriesCount} ${entriesCount === 1 ? 'nota salvata' : 'note salvate'}` : 'Annota ciò che Dio compie', entriesCount ? `${entriesCount}` : 'Inizia')}
      </div>

      <a class="guide-row card" href="#/library">
        <span class="guide-row__icon">${icon('file')}</span>
        <span class="guide-row__body">
          <strong>La Mia Biblioteca</strong>
          <span>${BOOKS.length} libri e bonus da leggere qui nell'app</span>
        </span>
        <span class="guide-row__go">${icon('arrowRight')}</span>
      </a>

      <a class="home-banner card" href="#/welcome">
        <span class="home-banner__icon" aria-hidden="true">${icon('sparkle')}</span>
        <span class="home-banner__copy">
          <strong>Rivedi i passi iniziali</strong>
          <span>Cambia intenzione o ritmo quotidiano quando vuoi.</span>
        </span>
        <span class="home-banner__go">${icon('chevronRight')}</span>
      </a>`,
      mount(root, rerender) {
        root.querySelectorAll('[data-home-check]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const on = Store.toggle(day, btn.dataset.homeCheck);
            showToast(on ? 'Passo completato' : 'Passo deselezionato');
            rerender();
          });
        });
        const reflectBtn = root.querySelector('[data-reflect]');
        if (reflectBtn) {
          reflectBtn.addEventListener('click', () => {
            try {
              sessionStorage.setItem('esther_draft', `"${verse[0]}" (${verse[1]})\n\n`);
              sessionStorage.setItem('esther_draft_cat', 'reflection');
            } catch (e) { /* ignora */ }
            location.hash = '#/journal';
          });
        }
      },
    };
  };

  /* ---------------- Profilo e Progressi ---------------- */
  const profile = () => {
    const p = Store.profile();
    const completed = Store.completedDays().length;
    const pct = Math.round((completed / 21) * 100);
    const streakCount = Store.streak();
    const entries = Store.journal().length;
    const week = Store.weeklyCounts();
    const focus = intentionOf(p.intention);

    return {
      nav: 'home', title: 'Profilo',
      html: `${back('#/', 'Home')}
      <section class="profile-hero card">
        <span class="profile-avatar">${icon('crown')}</span>
        <h1 class="profile-name" data-focus>Il Tuo Cammino</h1>
        <p class="profile-sub">${esc(focus.label)} · ${esc(rhythmOf(p.rhythm).label)}</p>
        <div class="profile-stats">
          <div class="pstat"><strong>${completed}</strong><span>Giorni</span></div>
          <div class="pstat"><strong>${streakCount}</strong><span>Serie</span></div>
          <div class="pstat"><strong>${entries}</strong><span>Diario</span></div>
        </div>
      </section>

      <section class="card progress-panel">
        <div class="progress-panel__top">
          <div>
            <h2>Progresso dei 21 Giorni</h2>
            <p>${completed} di 21 giorni completati · ${Store.doneAudiosCount()}/${N()} ascolti</p>
          </div>
          ${ring(pct, 66, `${pct}% completato`)}
        </div>
        <div class="week-bars" aria-label="Attività degli ultimi 7 giorni">
          ${week.map((w) => {
            const h = w.day ? Math.max(12, Math.round((w.count / 3) * 100)) : 8;
            return `<div class="week-bar ${w.count === 3 ? 'is-full' : w.count > 0 ? 'is-part' : ''}">
              <span class="week-bar__track"><span class="week-bar__fill" style="height:${h}%"></span></span>
              <span class="week-bar__lbl">${w.day ? `G${w.day}` : '–'}</span>
            </div>`;
          }).join('')}
        </div>
      </section>

      <section class="card settings-card">
        <h2>Preferenze del Percorso</h2>
        <label class="ob-field">
          <span class="ob-field__label">Intenzione principale</span>
          <select id="profIntention" class="ob-select">
            ${DATA.INTENTIONS.map((item) => `<option value="${esc(item.id)}" ${p.intention === item.id ? 'selected' : ''}>${esc(item.label)}</option>`).join('')}
          </select>
        </label>
        <label class="ob-field">
          <span class="ob-field__label">Ritmo quotidiano</span>
          <select id="profRhythm" class="ob-select">
            ${DATA.RHYTHMS.map((r) => `<option value="${esc(r.id)}" ${p.rhythm === r.id ? 'selected' : ''}>${esc(r.label)} (${esc(r.time)})</option>`).join('')}
          </select>
        </label>
        <button class="ob-btn" type="button" id="profSave"><span>Salva preferenze</span></button>
      </section>

      <section class="card settings-links">
        <a class="srow" href="#/welcome"><span class="srow__icon">${icon('sparkle')}</span><span class="srow__txt">Rivedi l’introduzione</span>${icon('chevronRight')}</a>
        <a class="srow" href="#/plan"><span class="srow__icon">${icon('calendar')}</span><span class="srow__txt">Piano dei 21 Giorni</span>${icon('chevronRight')}</a>
        <a class="srow" href="#/community"><span class="srow__icon">${icon('users')}</span><span class="srow__txt">Comunità</span>${icon('chevronRight')}</a>
        <button class="srow srow--danger" type="button" id="profReset"><span class="srow__icon">${icon('refresh')}</span><span class="srow__txt" id="profResetTxt">Azzera i progressi</span>${icon('chevronRight')}</button>
      </section>`,
      mount(root, rerender) {
        root.querySelector('#profSave').addEventListener('click', () => {
          Store.setProfile({
            intention: root.querySelector('#profIntention').value,
            rhythm: root.querySelector('#profRhythm').value,
          });
          showToast('Preferenze salvate');
          rerender();
        });
        let armed = false;
        let armTimer = null;
        const resetBtn = root.querySelector('#profReset');
        const resetTxt = root.querySelector('#profResetTxt');
        resetBtn.addEventListener('click', () => {
          if (!armed) {
            armed = true;
            resetTxt.textContent = 'Tocca ancora per confermare';
            armTimer = setTimeout(() => { armed = false; resetTxt.textContent = 'Azzera i progressi'; }, 4000);
          } else {
            clearTimeout(armTimer);
            Store.resetProgress();
            showToast('Progressi azzerati');
            rerender();
          }
        });
      },
    };
  };

  /* ---------------- Piano dei 21 Giorni ---------------- */
  const STEPS = {
    listen: ['play', 'Ascolta', 'Mattino · prima di ogni altra cosa'],
    pray: ['heart', 'Prega', 'Subito dopo l’ascolto'],
    journal: ['book', 'Diario', 'Sera · annota una benedizione'],
  };

  const plan = (param) => {
    const today = Store.currentDay();
    const day = Math.max(1, Math.min(21, parseInt(param, 10) || today));
    const i = audioOf(day);
    const a = DATA.AUDIOS[i];
    const done = Store.doneCount(day);
    const completed = Store.completedDays();
    const texts = {
      listen: `${a[0]} (${a[1]}). ${a[3]}`,
      pray: DATA.PRAYERS[i],
      journal: 'Scrivi una benedizione o un piccolo cambiamento che hai notato oggi.',
    };
    const strip = DATA.WEEKS.map((w) => {
      const dots = [];
      for (let n = w.range[0]; n <= w.range[1]; n++) {
        const cls = ['day-dot', completed.includes(n) ? 'is-done' : '', n === today ? 'is-today' : '', n > today ? 'is-future' : '', n === day ? 'is-selected' : ''].filter(Boolean).join(' ');
        dots.push(`<a class="${cls}" href="#/plan/${n}" aria-label="Giorno ${n}${completed.includes(n) ? ', completato' : ''}" ${n === day ? 'aria-current="step"' : ''} data-dot="${n}"><span class="day-dot__num">${n}</span></a>`);
      }
      return `<div class="phase-group"><div class="phase-group__head"><span class="phase-group__week">Settimana ${w.n}</span><span class="phase-group__name">${esc(w.name)}</span></div><div class="phase-group__dots">${dots.join('')}</div></div>`;
    }).join('');

    return {
      nav: 'plan', title: `Giorno ${day}`,
      html: `
      <section class="plan-hero card">
        <div class="plan-hero__top">
          <div class="plan-hero__copy">
            <span class="eyebrow">${esc(DATA.WEEKS[Math.ceil(day / 7) - 1].name)}</span>
            <h1 class="plan-hero__title" data-focus>Giorno ${day} <span class="plan-hero__total">di 21</span></h1>
            <p class="plan-hero__quote">${esc(a[0])}</p>
          </div>
          <div class="plan-hero__ring">${ring(Math.round(done / 3 * 100), 78, `${done} di 3 passi`)}<span class="plan-hero__ring-caption">${done}/3 oggi</span></div>
        </div>
        <div class="plan-overall"><div class="plan-overall__head"><span>La tua sfida</span><strong>${completed.length}/21 giorni</strong></div>${bar(completed.length / 21, 'Progresso sfida')}</div>
      </section>

      <section class="section plan-strip-section" aria-label="I 21 giorni"><div class="day-strip">${strip}</div></section>

      <section class="section" aria-label="Passi del giorno"><div class="plan-blocks">
        ${Store.BLOCKS.map((id) => {
          const [ic, title, sub] = STEPS[id];
          const ok = Store.isChecked(day, id);
          return `<article class="plan-block card ${ok ? 'is-done' : ''}"><div class="plan-block__top">
            <span class="plan-block__icon" aria-hidden="true">${icon(ic)}</span>
            <div class="plan-block__head"><span class="plan-block__time">${esc(sub)}</span><h2 class="plan-block__title">${esc(title)}</h2><p class="plan-block__sub ${id === 'pray' ? 'is-verse' : ''}">${esc(texts[id])}</p></div>
            <button class="check-btn ${ok ? 'is-checked' : ''}" type="button" data-check="${id}" aria-pressed="${ok}" aria-label="Segna ${esc(title)}">${icon('check')}</button>
          </div>
          ${id === 'listen' ? audioPlayer(a, `plan-${day}`) : ''}
          ${id === 'pray' ? `<div class="block-actions"><button class="chip-action" type="button" data-save-prayer>${icon('edit')}<span>Salva nel diario</span></button></div>` : ''}
          ${id === 'journal' ? `<div class="block-actions"><a class="chip-action" href="#/journal">${icon('book')}<span>Apri il diario</span></a></div>` : ''}
          </article>`;
        }).join('')}
      </div></section>

      <section class="plan-footer">${done === 3
        ? `<div class="day-complete-box card is-done"><div class="day-complete-box__info"><span class="day-complete-box__badge">${icon('check')} Giorno ${day} completato</span><p>${day === 21 ? 'Hai completato il percorso! Che la grazia ti accompagni ogni giorno.' : 'Meraviglioso! Torna domani per il passo successivo.'}</p></div>${day < 21 ? `<a class="btn btn--primary" href="#/plan/${day + 1}"><span class="btn__label">Giorno ${day + 1}</span></a>` : ''}</div>`
        : '<p class="day-complete-hint">Completa i 3 passi per chiudere il giorno.</p>'}</section>`,
      mount(root, rerender) {
        const dot = root.querySelector(`[data-dot="${day}"]`);
        const st = root.querySelector('.day-strip');
        if (dot && st) st.scrollLeft += dot.getBoundingClientRect().left - st.getBoundingClientRect().left - st.clientWidth / 2;
        root.querySelectorAll('[data-check]').forEach((b) => b.addEventListener('click', () => {
          const on = Store.toggle(day, b.dataset.check);
          showToast(on ? 'Passo completato' : 'Passo deselezionato');
          rerender();
        }));
        const saveP = root.querySelector('[data-save-prayer]');
        if (saveP) {
          saveP.addEventListener('click', () => {
            try {
              sessionStorage.setItem('esther_draft', `${DATA.PRAYERS[i]}\n\n`);
              sessionStorage.setItem('esther_draft_cat', 'prayer');
            } catch (e) { /* ignora */ }
            location.hash = '#/journal';
          });
        }
        bindTimers(root, () => {
          Store.setChecked(day, 'listen', true);
          if (!Store.isAudioDone(i + 1)) Store.toggleAudioDone(i + 1);
          showToast('Ascolto completato');
          rerender();
        });
      },
    };
  };

  /* ---------------- Lezioni e Audio ---------------- */
  /* ---------------- Biblioteca: leggitore integrato ---------------- */
  const BK = (id) => (window.BOOKS || []).find((b) => String(b.id) === String(id));
  const bookPct = (b) => Math.round((Store.readCount(b.id) / b.chapters.length) * 100);
  const nextUnread = (b) => b.chapters.find((c) => !Store.isRead(b.id, c.id)) || b.chapters[0];

  const library = () => {
    const last = Store.lastRead();
    const lb = last && BK(last.b);
    const lc = lb && lb.chapters.find((c) => c.id === last.c);
    const total = BOOKS.reduce((n, b) => n + b.chapters.length, 0);
    const read = BOOKS.reduce((n, b) => n + Store.readCount(b.id), 0);
    return {
      nav: 'library', title: 'Libri',
      html: `${head('La Mia Biblioteca', `${BOOKS.length} libri da leggere qui, con calma · ${read}/${total} capitoli letti`)}
      ${lc ? `<a class="rd-resume card" href="#/read/${lb.id}/${lc.id}">
          <img src="assets/img/${esc(lb.cover)}" alt="" />
          <span class="rd-resume__body"><span class="eyebrow">Riprendi la lettura</span><strong>${esc(lc.title)}</strong><span>${esc(lb.title)} · ${esc(lc.label)}</span></span>
          <span class="rd-resume__go">${icon('arrowRight')}</span></a>` : ''}
      <div class="bk-list">
        ${BOOKS.map((b) => {
          const pct = bookPct(b);
          return `<a class="bk-card card" href="#/book/${b.id}">
            <span class="bk-card__cover"><img src="assets/img/${esc(b.cover)}" alt="" loading="lazy" /></span>
            <span class="bk-card__body">
              <span class="eyebrow">${esc(b.tag)}</span>
              <strong class="bk-card__title">${esc(b.title)}</strong>
              <span class="bk-card__sub">${esc(b.sub)}</span>
              <span class="bk-card__foot">${bar(pct / 100, 'Progresso di lettura')}<span>${Store.readCount(b.id)}/${b.chapters.length}</span></span>
            </span>
          </a>`;
        }).join('')}
      </div>`,
    };
  };

  const book = (id) => {
    const b = BK(id);
    if (!b) return notFound();
    const pct = bookPct(b);
    const nx = nextUnread(b);
    const started = Store.readCount(b.id) > 0;
    return {
      nav: 'library', title: b.title,
      html: `${back('#/library', 'Biblioteca')}
      <section class="bk-hero card">
        <img class="bk-hero__cover" src="assets/img/${esc(b.cover)}" alt="" />
        <div class="bk-hero__body">
          <span class="eyebrow">${esc(b.tag)}</span>
          <h1 class="bk-hero__title" data-focus>${esc(b.title)}</h1>
          <p class="bk-hero__sub">${esc(b.sub)}</p>
          <div class="bk-hero__prog">${ring(pct, 52, `${pct}% letto`)}<span>${Store.readCount(b.id)} di ${b.chapters.length} capitoli</span></div>
          <a class="rd-cta" href="#/read/${b.id}/${nx.id}"><span>${started ? 'Continua a leggere' : 'Inizia a leggere'}</span>${icon('arrowRight')}</a>
        </div>
      </section>

      <section class="bk-intro card">
        ${b.intro.map((p, i) => `<p${i === 0 ? ' class="dc"' : ''}>${p}</p>`).join('')}
      </section>

      <h2 class="bk-h">Indice</h2>
      <div class="toc">
        ${b.chapters.map((c, i) => {
          const ok = Store.isRead(b.id, c.id);
          return `<a class="toc-row card ${ok ? 'is-done' : ''}" href="#/read/${b.id}/${c.id}">
            <span class="toc-row__num">${ok ? icon('check') : i + 1}</span>
            <span class="toc-row__body"><span class="toc-row__label">${esc(c.label)} · ${c.mins} min</span><strong>${esc(c.title)}</strong></span>
            <span class="toc-row__chev">${icon('chevronRight')}</span>
          </a>`;
        }).join('')}
      </div>

      <a class="guide-row card" href="${esc(b.action[1])}">
        <span class="guide-row__icon">${icon('sparkle')}</span>
        <span class="guide-row__body"><strong>${esc(b.action[0])}</strong><span>Lo strumento interattivo collegato a questo libro</span></span>
        <span class="guide-row__go">${icon('arrowRight')}</span>
      </a>
      <div class="rd-note">${(window.BOOKS_NOTE || []).map((p) => `<p>${p}</p>`).join('')}</div>`,
    };
  };

  const renderBlocks = (blocks, state) => blocks.map((b) => {
    switch (b[0]) {
      case 'h2': return `<h2 class="rd-h2">${b[1]}</h2>`;
      case 'h3': return `<h3 class="rd-h3">${b[1]}</h3>`;
      case 'kick': return `<div class="rd-kick">${b[1]}</div>`;
      case 'p': { const dc = state.first; state.first = false; return `<p${dc ? ' class="dc"' : ''}>${b[1]}</p>`; }
      case 'verse': return `<blockquote class="rd-verse"><p>${b[1]}</p>${b[2] ? `<cite>${b[2]}</cite>` : ''}</blockquote>`;
      case 'ul': return `<ul class="rd-list">${b[1].map((x) => `<li>${x}</li>`).join('')}</ul>`;
      case 'ol': return `<ol class="rd-list rd-list--num">${b[1].map((x) => `<li>${x}</li>`).join('')}</ol>`;
      case 'box': return `<aside class="rd-box"><div class="rd-box__title">${b[1]}</div>${renderBlocks(b[2], { first: false, qc: state.qc })}</aside>`;
      case 'pray': return `<aside class="rd-pray"><div class="rd-pray__title">${icon('heart')}<span>${b[1]}</span></div>${renderBlocks(b[2], { first: false, qc: state.qc })}<p class="rd-amen">Amen.</p></aside>`;
      case 'q': { const i = state.qc.n++; return `<div class="rd-q"><span class="rd-q__tag">Per riflettere</span><p>${b[1]}</p><button class="chip-action" type="button" data-q="${i}" data-qtext="${esc(b[1].replace(/<[^>]+>/g, ''))}">${icon('edit')}<span>Rispondi nel diario</span></button></div>`; }
      case 'check': return `<div class="rd-check"><span>${icon('check')}</span><span>${b[1]}</span></div>`;
      case 'center': return `<p class="rd-center">${b[1]}</p>`;
      case 'sign': return `<p class="rd-sign">${b[1]}</p>`;
      case 'div': return '<div class="rd-orn" aria-hidden="true"></div>';
      default: return '';
    }
  }).join('');

  const read = (bid, cid) => {
    const b = BK(bid);
    const idx = b ? b.chapters.findIndex((c) => c.id === cid) : -1;
    if (idx < 0) return notFound();
    const c = b.chapters[idx];
    const prev = b.chapters[idx - 1], next = b.chapters[idx + 1];
    const pr = Store.reader();
    Store.setLastRead(b.id, c.id);
    const ok = Store.isRead(b.id, c.id);
    return {
      nav: 'library', title: c.title,
      html: `<div class="rd-progress" aria-hidden="true"><span id="rdBar"></span></div>
      <div class="reader" data-rtheme="${esc(pr.theme)}" style="--rd-size:${+pr.size}px">
        <div class="rd-tools">
          <a class="back-link" href="#/book/${b.id}">${icon('chevronLeft')}<span>${esc(b.title)}</span></a>
          <span class="rd-tools__grp">
            <button type="button" class="rd-tool" data-size="-1" aria-label="Testo più piccolo">A<small>−</small></button>
            <button type="button" class="rd-tool" data-size="1" aria-label="Testo più grande">A<small>+</small></button>
            <button type="button" class="rd-tool" data-rtheme aria-label="Cambia sfondo">${icon('sun')}</button>
          </span>
        </div>

        <article class="rd-page">
          <header class="rd-head">
            <span class="rd-head__label">${esc(c.label)} · ${c.mins} min di lettura</span>
            <h1 class="rd-head__title" data-focus>${esc(c.title)}</h1>
            ${c.sub ? `<p class="rd-head__sub">${esc(c.sub)}</p>` : ''}
            <div class="rd-orn" aria-hidden="true"></div>
          </header>
          <blockquote class="rd-verse rd-verse--epi"><p>«${esc(c.epi)}»</p><cite>${esc(c.ref)}</cite></blockquote>
          <div class="rd-body">${renderBlocks(c.blocks, { first: true, qc: { n: 0 } })}</div>
        </article>

        <section class="rd-end">
          <button type="button" class="rd-done ${ok ? 'is-done' : ''}" data-done aria-pressed="${ok}">${icon('check')}<span>${ok ? 'Capitolo letto' : 'Segna come letto'}</span></button>
          <div class="rd-nav">
            ${prev ? `<a class="rd-nav__a" href="#/read/${b.id}/${prev.id}">${icon('chevronLeft')}<span><small>Precedente</small>${esc(prev.title)}</span></a>` : '<span></span>'}
            ${next ? `<a class="rd-nav__a rd-nav__a--next" href="#/read/${b.id}/${next.id}"><span><small>Successivo</small>${esc(next.title)}</span>${icon('chevronRight')}</a>`
              : `<a class="rd-nav__a rd-nav__a--next" href="#/book/${b.id}"><span><small>Hai finito</small>Torna all'indice</span>${icon('chevronRight')}</a>`}
          </div>
        </section>
      </div>`,
      mount(root) {
        const rd = root.querySelector('.reader');
        const bar = document.getElementById('rdBar');
        const doneBtn = root.querySelector('[data-done]');
        let autoMarked = ok;
        const setDone = (val, toast) => {
          Store.setRead(b.id, c.id, val);
          doneBtn.classList.toggle('is-done', val);
          doneBtn.setAttribute('aria-pressed', val);
          doneBtn.querySelector('span:last-child').textContent = val ? 'Capitolo letto' : 'Segna come letto';
          if (toast) showToast(val ? 'Capitolo completato' : 'Segnato come da leggere');
        };
        const onScroll = () => {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          const p = h > 0 ? Math.min(1, window.scrollY / h) : 1;
          bar.style.transform = `scaleX(${p})`;
          if (!autoMarked && p > 0.94) { autoMarked = true; setDone(true, true); }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        registerCleanup(() => window.removeEventListener('scroll', onScroll));
        doneBtn.addEventListener('click', () => { autoMarked = true; setDone(!Store.isRead(b.id, c.id), true); });
        root.querySelectorAll('[data-size]').forEach((btn) => btn.addEventListener('click', () => {
          const s = Math.max(15, Math.min(26, Store.reader().size + (+btn.dataset.size) * 1.5));
          Store.setReader({ size: s }); rd.style.setProperty('--rd-size', s + 'px');
        }));
        root.querySelector('[data-rtheme]').addEventListener('click', () => {
          const order = ['paper', 'sepia', 'night'];
          const nt = order[(order.indexOf(Store.reader().theme) + 1) % order.length];
          Store.setReader({ theme: nt }); rd.dataset.rtheme = nt;
          document.body.classList.toggle('is-night', nt === 'night');
        });
        document.body.classList.toggle('is-night', pr.theme === 'night');
        registerCleanup(() => { document.body.classList.remove('is-night'); window.removeEventListener('scroll', onScroll); });
        root.querySelectorAll('[data-q]').forEach((btn) => btn.addEventListener('click', () => {
          try {
            sessionStorage.setItem('esther_draft', `${btn.dataset.qtext}\n\n`);
            sessionStorage.setItem('esther_draft_cat', 'reflection');
          } catch (e) { /* ignora */ }
          location.hash = '#/journal';
        }));
      },
    };
  };
  const lessons = () => {
    const doneCount = Store.doneAudiosCount();
    return {
      nav: 'lessons', title: 'Lezioni',
      html: `
      <div class="banner-card card">
        <img src="assets/img/module-secret.jpg" alt="" />
        <div class="banner-card__overlay">
          <span class="ob-kicker">${doneCount} di ${N()} completati</span>
          <h1 data-focus>Il Segreto di Ester Completo</h1>
          <p>${N()} guide di purificazione del cuore + Guida Pratica</p>
        </div>
      </div>

      <a class="guide-row card" href="#/guide">
        <span class="guide-row__icon">${icon('listCheck')}</span>
        <span class="guide-row__body">
          <strong>Guida Applicativa</strong>
          <span>Il metodo quotidiano in 3 passi</span>
        </span>
        <span class="guide-row__go">${icon('arrowRight')}</span>
      </a>

      <div class="lesson-stack">
        ${DATA.AUDIOS.map((a, i) => {
          const n = i + 1;
          const ok = Store.isAudioDone(n);
          return `<a class="lrow card ${ok ? 'is-done' : ''}" href="#/audio/${n}">
            <span class="lrow__num">${ok ? icon('check') : n}</span>
            <span class="lrow__body">
              <span class="lrow__meta">Guida ${n} · ${esc(a[1])}</span>
              <strong class="lrow__title">${esc(a[0])}</strong>
            </span>
            <span class="lrow__chev">${icon('chevronRight')}</span>
          </a>`;
        }).join('')}
      </div>`,
    };
  };

  const audio = (param) => {
    const n = Math.max(1, Math.min(N(), parseInt(param, 10) || 1));
    const a = DATA.AUDIOS[n - 1];
    const ok = Store.isAudioDone(n);
    return {
      nav: 'lessons', title: `Guida ${n}`,
      html: `${back('#/lessons', 'Lezioni')}
      ${head(`Guida ${n} · ${a[0]}`, `${a[1]} · Purificazione del cuore`)}
      <div class="plan-blocks">
        <article class="plan-block card ${ok ? 'is-done' : ''}">
          <div class="plan-block__top">
            <span class="plan-block__icon" aria-hidden="true">${icon('play')}</span>
            <div class="plan-block__head">
              <span class="plan-block__time">1 · Ascolta</span>
              <h2 class="plan-block__title">${esc(a[0])}</h2>
              <p class="plan-block__sub">${esc(a[3])}</p>
            </div>
            <button class="check-btn ${ok ? 'is-checked' : ''}" type="button" data-audio-done aria-pressed="${ok}" aria-label="Segna ascolto completato">${icon('check')}</button>
          </div>
          ${audioPlayer(a, `audio-${n}`)}
        </article>

        <article class="plan-block card">
          <div class="plan-block__top">
            <span class="plan-block__icon" aria-hidden="true">${icon('heart')}</span>
            <div class="plan-block__head">
              <span class="plan-block__time">2 · Prega</span>
              <h2 class="plan-block__title">Preghiera dopo l’ascolto</h2>
              <p class="plan-block__sub is-verse">${esc(DATA.PRAYERS[n - 1])}</p>
            </div>
          </div>
          <div class="block-actions">
            <button class="chip-action" type="button" data-save-prayer>${icon('edit')}<span>Salva nel diario</span></button>
          </div>
        </article>
      </div>
      <section class="nav-pair">
        ${n > 1 ? `<a class="btn btn--secondary-light" href="#/audio/${n - 1}">${icon('chevronLeft')}<span>Guida ${n - 1}</span></a>` : '<span></span>'}
        ${n < N() ? `<a class="ob-btn" href="#/audio/${n + 1}" style="width:auto;padding:0 22px;min-height:46px"><span>Guida ${n + 1}</span>${icon('arrowRight')}</a>` : `<a class="ob-btn" href="#/plan" style="width:auto;padding:0 22px;min-height:46px"><span>Vai al Piano</span>${icon('arrowRight')}</a>`}
      </section>`,
      mount(root, rerender) {
        root.querySelector('[data-audio-done]').addEventListener('click', () => {
          const on = Store.toggleAudioDone(n);
          showToast(on ? 'Guida completata' : 'Segno rimosso');
          rerender();
        });
        root.querySelector('[data-save-prayer]').addEventListener('click', () => {
          try {
            sessionStorage.setItem('esther_draft', `${DATA.PRAYERS[n - 1]}\n\n`);
            sessionStorage.setItem('esther_draft_cat', 'prayer');
          } catch (e) { /* ignora */ }
          location.hash = '#/journal';
        });
        bindTimers(root, () => {
          if (!Store.isAudioDone(n)) Store.toggleAudioDone(n);
          showToast('Ascolto completato');
          rerender();
        });
      },
    };
  };

  const guide = () => ({
    nav: 'lessons', title: 'Guida',
    html: `${back('#/lessons', 'Lezioni')}${head('Guida Applicativa', 'Il metodo quotidiano in pochi minuti ogni mattina')}
      <div class="plan-blocks plan-blocks--single">${DATA.STEPS.map((s, i) => `<article class="plan-block card"><div class="plan-block__top"><span class="plan-block__icon" aria-hidden="true">${icon(['play', 'heart', 'book'][i])}</span><div class="plan-block__head"><span class="plan-block__time">Passo ${i + 1}</span><h2 class="plan-block__title">${esc(s[0])}</h2><p class="plan-block__sub">${esc(s[1])}</p></div></div></article>`).join('')}</div>
      <div class="tip-card card"><strong>Consiglio:</strong> svolgilo prima di controllare il telefono o i messaggi. La costanza conta molto più della durata.</div>`,
  });

  /* ---------------- Le 6 Radici ---------------- */
  const roots = () => {
    const worked = Store.workedRootsCount();
    return {
      nav: 'home', title: '6 Radici',
      html: `${back('#/', 'Home')}
      <div class="banner-card card">
        <img src="assets/img/module-roots.jpg" alt="" />
        <div class="banner-card__overlay">
          <span class="ob-kicker">${worked} di ${DATA.ROOTS.length} affidate a Dio</span>
          <h1 data-focus>Le Sei Radici del Cuore Bloccato</h1>
          <p>Come riconoscere e rimuovere ciascuna con grazia</p>
        </div>
      </div>

      <div class="plan-extras">
        ${DATA.ROOTS.map((r, i) => {
          const ok = Store.isWorkedRoot(i);
          return `<details class="root-box card ${ok ? 'is-done' : ''}" ${i === 0 ? 'open' : ''}>
            <summary class="root-box__summary">
              <span class="lrow__num">${ok ? icon('check') : i + 1}</span>
              <span class="root-box__title">${esc(r[0])}</span>
              ${icon('chevronRight')}
            </summary>
            <div class="root-box__body">
              <div class="rule-item"><h3>Come riconoscerla</h3><p>${esc(r[1])}</p></div>
              <div class="rule-item"><h3>Come rimuoverla</h3><p>${esc(r[2])}</p></div>
              <div class="block-actions">
                <button class="chip-action ${ok ? 'is-active' : ''}" type="button" data-root-toggle="${i}">${icon('check')}<span>${ok ? 'Affidata a Dio' : 'Segna come affidata'}</span></button>
                <button class="chip-action" type="button" data-root-journal="${i}">${icon('edit')}<span>Scrivi nel diario</span></button>
              </div>
            </div>
          </details>`;
        }).join('')}
      </div>`,
      mount(root, rerender) {
        root.querySelectorAll('[data-root-toggle]').forEach((b) => {
          b.addEventListener('click', () => {
            const on = Store.toggleWorkedRoot(+b.dataset.rootToggle);
            showToast(on ? 'Radice affidata a Dio' : 'Segno rimosso');
            rerender();
          });
        });
        root.querySelectorAll('[data-root-journal]').forEach((b) => {
          b.addEventListener('click', () => {
            const r = DATA.ROOTS[+b.dataset.rootJournal];
            try {
              sessionStorage.setItem('esther_draft', `Riflessione sulla radice "${r[0]}":\n\n`);
              sessionStorage.setItem('esther_draft_cat', 'reflection');
            } catch (e) { /* ignora */ }
            location.hash = '#/journal';
          });
        });
      },
    };
  };

  /* ---------------- Libreria di Preghiere ---------------- */
  const prayers = () => {
    const today = Store.currentDay();
    return {
      nav: 'home', title: 'Preghiere',
      html: `${back('#/', 'Home')}
      <div class="banner-card card">
        <img src="assets/img/module-prayers.jpg" alt="" />
        <div class="banner-card__overlay">
          <span class="ob-kicker">${DATA.PRAYERS.length} preghiere guidate</span>
          <h1 data-focus>Le Preghiere che Liberano la Grazia</h1>
          <p>Una preghiera semplice dopo ogni ascolto</p>
        </div>
      </div>

      <div class="plan-extras">
        ${DATA.PRAYERS.map((p, i) => {
          const fav = Store.isFavPrayer(i);
          return `<details class="root-box card" ${i === 0 ? 'open' : ''}>
            <summary class="root-box__summary">
              <span class="lrow__num">${fav ? icon('heart') : i + 1}</span>
              <span class="root-box__title">${esc(DATA.AUDIOS[i][0])}</span>
              ${icon('chevronRight')}
            </summary>
            <div class="root-box__body">
              <p class="prayer-text">“${esc(p)}”</p>
              <div class="block-actions">
                <button class="chip-action ${fav ? 'is-active' : ''}" type="button" data-fav="${i}">${icon('heart')}<span>${fav ? 'Preferita' : 'Preferiti'}</span></button>
                <button class="chip-action" type="button" data-pray-journal="${i}">${icon('edit')}<span>Nel diario</span></button>
                <button class="chip-action" type="button" data-mark-pray>${icon('check')}<span>Pregata oggi</span></button>
              </div>
            </div>
          </details>`;
        }).join('')}
      </div>`,
      mount(root, rerender) {
        root.querySelectorAll('[data-fav]').forEach((b) => {
          b.addEventListener('click', () => {
            const on = Store.toggleFavPrayer(+b.dataset.fav);
            showToast(on ? 'Aggiunta ai preferiti' : 'Rimossa dai preferiti');
            rerender();
          });
        });
        root.querySelectorAll('[data-pray-journal]').forEach((b) => {
          b.addEventListener('click', () => {
            const p = DATA.PRAYERS[+b.dataset.prayJournal];
            try {
              sessionStorage.setItem('esther_draft', `${p}\n\n`);
              sessionStorage.setItem('esther_draft_cat', 'prayer');
            } catch (e) { /* ignora */ }
            location.hash = '#/journal';
          });
        });
        root.querySelectorAll('[data-mark-pray]').forEach((b) => {
          b.addEventListener('click', () => {
            Store.setChecked(today, 'pray', true);
            showToast('Preghiera segnata per oggi');
          });
        });
      },
    };
  };

  /* ---------------- Diario delle Benedizioni ---------------- */
  let jFilter = 'all';
  const journal = () => {
    const allList = Store.journal();
    let draft = '';
    let draftCat = DATA.JOURNAL_CATEGORIES[0].id;
    try {
      draft = sessionStorage.getItem('esther_draft') || '';
      draftCat = sessionStorage.getItem('esther_draft_cat') || draftCat;
    } catch (e) { /* ignora */ }
    const cats = DATA.JOURNAL_CATEGORIES;
    const catOf = (id) => cats.find((c) => c.id === id) || cats[0];
    const filtered = allList
      .map((e, origIdx) => ({ e, origIdx }))
      .filter(({ e }) => jFilter === 'all' || (e.category || 'blessing') === jFilter);

    return {
      nav: 'home', title: 'Diario',
      html: `${back('#/', 'Home')}
      <div class="banner-card card">
        <img src="assets/img/module-journal.jpg" alt="" />
        <div class="banner-card__overlay">
          <span class="ob-kicker">${allList.length} ${allList.length === 1 ? 'nota' : 'note'} · Solo sul dispositivo</span>
          <h1 data-focus>Diario delle Prime Benedizioni</h1>
          <p>Raccogli preghiere, gratitudine e risposte di Dio</p>
        </div>
      </div>

      <div class="plan-blocks plan-blocks--single" style="margin-top:16px">
        <article class="plan-block card">
          <label class="field">
            <span class="field__label">Cosa desideri annotare oggi?</span>
            <textarea id="entry" rows="4" placeholder="Una benedizione, un pensiero, una preghiera esaudita…">${esc(draft)}</textarea>
          </label>
          <div class="jcat-row" role="radiogroup" aria-label="Categoria">
            ${cats.map((c) => `<button class="jcat ${c.id === draftCat ? 'is-selected' : ''}" type="button" data-jcat="${esc(c.id)}" aria-pressed="${c.id === draftCat}">${icon(c.icon)}<span>${esc(c.label)}</span></button>`).join('')}
          </div>
          <button class="ob-btn" type="button" id="addEntry" style="margin-top:14px"><span>Salva nel diario</span></button>
        </article>

        ${allList.length ? `<div class="chip-scroll jfilter-row" role="tablist" aria-label="Filtra note">
          <button class="jfilter ${jFilter === 'all' ? 'is-active' : ''}" type="button" data-jfilter="all">Tutte (${allList.length})</button>
          ${cats.map((c) => {
            const cnt = allList.filter((x) => (x.category || 'blessing') === c.id).length;
            return `<button class="jfilter ${jFilter === c.id ? 'is-active' : ''}" type="button" data-jfilter="${esc(c.id)}">${esc(c.label)} (${cnt})</button>`;
          }).join('')}
        </div>` : ''}

        ${filtered.length ? filtered.map(({ e, origIdx }) => {
          const cat = catOf(e.category);
          return `<article class="plan-block card">
            <div class="jentry-head">
              <span class="jentry-badge">${icon(cat.icon)}<span>${esc(cat.label)}</span></span>
              <span class="plan-block__time">${fmt(e.date)}</span>
            </div>
            <p class="plan-block__sub note-text">${esc(e.text)}</p>
            <div class="block-actions">
              <button class="chip-action chip-action--danger" type="button" data-del="${origIdx}">${icon('trash')}<span>Elimina</span></button>
            </div>
          </article>`;
        }).join('') : `<p class="reading card">${allList.length ? 'Nessuna nota in questa categoria.' : 'Nessuna nota ancora. Inizia annotando la tua prima benedizione.'}</p>`}
      </div>`,
      mount(root, rerender) {
        let activeCat = draftCat;
        try {
          sessionStorage.removeItem('esther_draft');
          sessionStorage.removeItem('esther_draft_cat');
        } catch (e) { /* ignora */ }
        root.querySelectorAll('[data-jcat]').forEach((b) => {
          b.addEventListener('click', () => {
            activeCat = b.dataset.jcat;
            root.querySelectorAll('[data-jcat]').forEach((x) => {
              const on = x === b;
              x.classList.toggle('is-selected', on);
              x.setAttribute('aria-pressed', on);
            });
          });
        });
        root.querySelectorAll('[data-jfilter]').forEach((b) => {
          b.addEventListener('click', () => { jFilter = b.dataset.jfilter; rerender(); });
        });
        root.querySelector('#addEntry').addEventListener('click', () => {
          const t = root.querySelector('#entry').value.trim();
          if (!t) { showToast('Scrivi prima qualche parola'); return; }
          Store.addEntry(t, activeCat);
          Store.setChecked(Store.currentDay(), 'journal', true);
          jFilter = 'all';
          showToast('Nota salvata nel diario');
          rerender();
        });
        root.querySelectorAll('[data-del]').forEach((b) => {
          let armed = false;
          let timer = null;
          b.addEventListener('click', () => {
            if (!armed) {
              armed = true;
              b.querySelector('span').textContent = 'Conferma?';
              timer = setTimeout(() => { armed = false; if (b.isConnected) b.querySelector('span').textContent = 'Elimina'; }, 3500);
            } else {
              clearTimeout(timer);
              Store.removeEntry(+b.dataset.del);
              showToast('Nota eliminata');
              rerender();
            }
          });
        });
      },
    };
  };

  /* ---------------- Comunità ---------------- */
  const community = () => ({
    nav: 'community', title: 'Comunità',
    html: `${head('Comunità', 'Prega e cammina insieme ad altre donne')}
      <section class="community card">
        <span class="community__icon" aria-hidden="true">${icon('users')}</span>
        <h2>Un luogo sicuro di fede</h2>
        <p>${DATA.COMMUNITY_LINK
          ? 'Unisciti al nostro gruppo dedicato per condividere preghiere, testimonianze e incoraggiamento ogni giorno.'
          : 'Il link al gruppo verrà pubblicato presto. Nel frattempo puoi invitare un’amica a percorrere questi 21 giorni insieme a te.'}</p>
        ${DATA.COMMUNITY_LINK
          ? `<a class="ob-btn" href="${esc(DATA.COMMUNITY_LINK)}" target="_blank" rel="noopener"><span>Entra nel gruppo</span>${icon('arrowRight')}</a>`
          : `<button class="ob-btn" type="button" id="shareApp">${icon('share')}<span>Condividi il percorso</span></button>`}
      </section>`,
    mount(root) {
      const btn = root.querySelector('#shareApp');
      if (!btn) return;
      btn.addEventListener('click', async () => {
        const text = 'Sto seguendo Il Segreto di Ester: un percorso di 21 giorni di ascolto, preghiera e gratitudine.';
        const url = location.href.split('#')[0];
        if (navigator.share) {
          try { await navigator.share({ title: DATA.APP_NAME, text, url }); return; } catch (e) { /* annullato */ }
        }
        try {
          await navigator.clipboard.writeText(`${text} ${url}`);
          showToast('Invito copiato negli appunti');
        } catch (e) {
          showToast('Condividi il link dalla barra del browser');
        }
      });
    },
  });

  function notFound() {
    return { nav: 'home', title: 'Non trovata', html: `${back('#/', 'Home')}<p class="reading card">Pagina non trovata.</p>` };
  }

  return { welcome, home, profile, plan, library, book, read, lessons, audio, guide, roots, prayers, journal, community, notFound };
})();
