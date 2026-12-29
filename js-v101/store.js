/* Progress saved only on this device (localStorage) */
window.Store = (function () {
  const KEY = 'esthers-secret-v1';
  /* ?motion=full or ?motion=calm sets the dove's movement on this device */
  try { const m = new URLSearchParams(location.search).get('motion'); if (m === 'full' || m === 'calm') localStorage.setItem('esther-dove', m); } catch (e) { /* unavailable */ }
  const BLOCKS = ['listen', 'pray', 'journal'];
  let state = { readChapters: [], lastRead: null, reader: { size: 19, theme: 'paper' }, start: null, checks: {}, journal: [], unlocked: false, name: '', welcomed: false, fav: [], log: {}, profile: {}, seen: {} };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) { /* unavailable */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } };
  const todayISO = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };

  /* Whoever already used the first version of this app keeps her days, notes, prayers and chapters */
  if (state.onboarded !== undefined && !state.moved) {
    const CAT = { blessing: 'Blessing', prayer: 'Prayer', gratitude: 'Gratitude', reflection: 'Reflection' };
    state.journal = (state.journal || []).map((e) => ({ date: e.date, text: e.text, cat: e.cat || CAT[e.category] || 'Blessing' }));
    state.fav = [...state.fav, ...(state.favPrayers || []).map((i) => `p${i + 1}`)];
    Object.entries(state.checks || {}).forEach(([d, c]) => { const n = BLOCKS.filter((b) => c[b]).length; if (n && state.start) state.log[new Date(Date.parse(state.start) + (d - 1) * 86400000).toISOString().slice(0, 10)] = n; });
    state.profile = {}; state.moved = true; save();
  }
  /* Day 1 is the day she really begins, not the day she first opened the page */
  if (!state.start || (!state.welcomed && !Object.keys(state.checks).length)) { state.start = todayISO(); save(); }

  const currentDay = () => {
    const diff = Math.round((Date.parse(todayISO()) - Date.parse(state.start)) / 86400000);
    return Math.max(1, Math.min(21, diff + 1));
  };
  const dateOf = (day) => new Date(Date.parse(`${state.start}T12:00:00`) + (day - 1) * 86400000).toLocaleDateString('it-IT', { month: 'long', day: 'numeric' }).replace(/^1 /, '1º ').replace(' ', '\u00a0');
  const isChecked = (day, b) => !!(state.checks[day] || {})[b];
  const toggle = (day, b) => { state.checks[day] = state.checks[day] || {}; state.checks[day][b] = !state.checks[day][b]; const t = todayISO(); state.log[t] = Math.max(0, (state.log[t] || 0) + (state.checks[day][b] ? 1 : -1)); save(); };
  const doneCount = (day) => BLOCKS.filter((b) => isChecked(day, b)).length;
  const completedDays = () => Array.from({ length: 21 }, (_, i) => i + 1).filter((d) => doneCount(d) === BLOCKS.length);

  const journal = () => state.journal.slice().reverse();
  const addEntry = (text, cat) => { state.journal.push({ date: todayISO(), text, cat }); save(); };
  const name = () => state.name;
  const welcomed = () => state.welcomed;
  const setName = (n) => { state.name = n.trim().slice(0, 30); state.welcomed = true; save(); };
  const streak = () => { let n = 0; let t = Date.parse(todayISO()); const has = (x) => state.log[new Date(x).toISOString().slice(0, 10)] > 0; if (!has(t)) t -= 86400000; while (has(t)) { n += 1; t -= 86400000; } return n; };
  const profile = () => state.profile;
  const setProfile = (p) => { state.profile = p; save(); };
  const seen = (k) => !!state.seen[k];
  const see = (k) => { state.seen[k] = 1; save(); };
  const forget = () => { state.seen = {}; save(); };
  const isFav = (k) => state.fav.includes(k);
  const toggleFav = (k) => { state.fav = isFav(k) ? state.fav.filter((x) => x !== k) : [...state.fav, k]; save(); };
  const favs = () => state.fav.slice();
  const activity = () => Array.from({ length: 7 }, (_, i) => { const d = new Date(Date.parse(todayISO()) - (6 - i) * 86400000); return { label: ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'][d.getUTCDay()], n: state.log[d.toISOString().slice(0, 10)] || 0 }; });
  /* Books */
  const isRead = (b, c) => state.readChapters.includes(`${b}:${c}`);
  const setRead = (b, c, val) => { const k = `${b}:${c}`; state.readChapters = state.readChapters.filter((x) => x !== k); if (val) state.readChapters.push(k); save(); };
  const readCount = (b) => state.readChapters.filter((k) => k.startsWith(`${b}:`)).length;
  const lastRead = () => state.lastRead;
  const setLastRead = (b, c) => { state.lastRead = { b, c }; save(); };
  const reader = () => ({ ...state.reader });
  const setReader = (p) => { state.reader = { ...state.reader, ...p }; save(); };
  const reset = () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } };
  const removeEntry = (i) => { state.journal.splice(state.journal.length - 1 - i, 1); save(); };

  const unlocked = () => !DATA.ACCESS_CODE || state.unlocked;
  const tryUnlock = (c) => { if (c.trim() === DATA.ACCESS_CODE) { state.unlocked = true; save(); return true; } return false; };

  return { BLOCKS, todayISO, currentDay, isChecked, toggle, doneCount, completedDays, journal, addEntry, removeEntry, unlocked, tryUnlock, name, welcomed, setName, isFav, toggleFav, favs, activity, reset, profile, setProfile, streak, dateOf, seen, see, forget, isRead, setRead, readCount, lastRead, setLastRead, reader, setReader };
})();
