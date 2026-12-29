/* The dove's recorded voice. One file per line: assets/audio/pomba-01.mp3 is the first line of DATA.VOICE, and so on.
   Without the file (or with the voice off) the words simply appear, as before. */
window.Voice = (function () {
  const KEY = 'segreto-voce'; const el = new Audio(); el.preload = 'auto'; let onend = null; let ticket = 0;
  const ids = Object.keys(DATA.VOICE); const file = (id) => `pomba-${String(ids.indexOf(id) + 1).padStart(2, '0')}.mp3`;
  const any = () => ids.some((id) => window.AUDIO_FILES.includes(file(id)));
  const on = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; } };
  const ready = (id) => !!id && on() && ids.includes(id) && window.AUDIO_FILES.includes(file(id));
  /* iPhone only lets sound start after a touch: the first touch wakes the element with a silent sound */
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  let awake = false;
  document.addEventListener('click', () => { if (awake || !any()) return; awake = true; if (el.paused) { el.src = SILENCE; el.play().catch(() => {}); } }, true);
  const stop = () => { ticket += 1; onend = null; el.pause(); };
  /* start(ms) when the sound really begins, done() when it finishes, fail() if it cannot play */
  const play = (id, start, done, fail) => {
    stop(); document.querySelector('.player audio')?.pause(); const mine = ticket; let begun = false; const give = () => { if (mine === ticket && !begun) { stop(); fail(); } };
    el.src = `assets/audio/${file(id)}`; onend = done;
    el.onplaying = () => { if (mine !== ticket || begun) return; begun = true; start((Number.isFinite(el.duration) ? el.duration : 3) * 1000); };
    el.play().catch(give); setTimeout(give, 2500);
  };
  el.addEventListener('ended', () => { const f = onend; onend = null; f?.(); });
  const toggle = () => { try { localStorage.setItem(KEY, on() ? 'off' : 'on'); } catch (e) { /* ignore */ } if (!on()) stop(); };
  return { any, on, ready, play, stop, toggle, file };
})();
