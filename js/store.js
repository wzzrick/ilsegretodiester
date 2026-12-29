/* Progressi salvati esclusivamente sul dispositivo (localStorage) */
window.Store = (function () {
  const KEY = 'esthers-secret-v1';
  const BLOCKS = ['listen', 'pray', 'journal'];
  let state = {
    start: null,
    checks: {},
    journal: [],
    favPrayers: [],
    workedRoots: [],
    doneAudios: [],
    readChapters: [],
    lastRead: null,
    reader: { size: 19, theme: 'paper' },
    unlocked: false,
    onboarded: false,
    profile: { intention: 'peace', rhythm: 'early' },
  };
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '{}');
    state = {
      ...state,
      ...parsed,
      favPrayers: Array.isArray(parsed.favPrayers) ? parsed.favPrayers : [],
      workedRoots: Array.isArray(parsed.workedRoots) ? parsed.workedRoots : [],
      doneAudios: Array.isArray(parsed.doneAudios) ? parsed.doneAudios : [],
      readChapters: Array.isArray(parsed.readChapters) ? parsed.readChapters : [],
      reader: { ...state.reader, ...(parsed.reader || {}) },
      profile: { ...state.profile, ...(parsed.profile || {}) },
    };
  } catch (e) { /* localStorage non disponibile */ }

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignora */ } };
  const todayISO = () => {
    const d = new Date();
    return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };

  if (!state.start) { state.start = todayISO(); save(); }

  const currentDay = () => {
    const diff = Math.round((Date.parse(todayISO()) - Date.parse(state.start)) / 86400000);
    return Math.max(1, Math.min(21, diff + 1));
  };
  const isChecked = (day, b) => !!(state.checks[day] || {})[b];
  const toggle = (day, b) => {
    state.checks[day] = state.checks[day] || {};
    state.checks[day][b] = !state.checks[day][b];
    save();
    return state.checks[day][b];
  };
  const setChecked = (day, b, val = true) => {
    state.checks[day] = state.checks[day] || {};
    state.checks[day][b] = !!val;
    save();
  };
  const doneCount = (day) => BLOCKS.filter((b) => isChecked(day, b)).length;
  const completedDays = () => Array.from({ length: 21 }, (_, i) => i + 1).filter((d) => doneCount(d) === BLOCKS.length);
  const streak = () => {
    const today = currentDay();
    let s = 0;
    for (let d = today; d >= 1; d--) {
      if (doneCount(d) > 0) s++;
      else if (d < today) break;
    }
    return s;
  };
  const weeklyCounts = () => {
    const today = currentDay();
    const out = [];
    for (let i = 6; i >= 0; i--) {
      const d = today - i;
      out.push({ day: d >= 1 ? d : null, count: d >= 1 ? doneCount(d) : 0 });
    }
    return out;
  };

  /* Diario */
  const journal = () => state.journal.slice().reverse();
  const addEntry = (text, category = 'blessing') => {
    state.journal.push({ date: todayISO(), text, category });
    save();
  };
  const updateEntry = (revIndex, text, category) => {
    const idx = state.journal.length - 1 - revIndex;
    if (state.journal[idx]) {
      state.journal[idx].text = text;
      if (category) state.journal[idx].category = category;
      save();
    }
  };
  const removeEntry = (revIndex) => {
    state.journal.splice(state.journal.length - 1 - revIndex, 1);
    save();
  };

  /* Preferiti preghiere */
  const isFavPrayer = (i) => state.favPrayers.includes(i);
  const toggleFavPrayer = (i) => {
    const idx = state.favPrayers.indexOf(i);
    if (idx >= 0) state.favPrayers.splice(idx, 1);
    else state.favPrayers.push(i);
    save();
    return idx < 0;
  };

  /* Radici su cui si sta lavorando */
  const isWorkedRoot = (i) => state.workedRoots.includes(i);
  const toggleWorkedRoot = (i) => {
    const idx = state.workedRoots.indexOf(i);
    if (idx >= 0) state.workedRoots.splice(idx, 1);
    else state.workedRoots.push(i);
    save();
    return idx < 0;
  };
  const workedRootsCount = () => state.workedRoots.length;

  /* Audio ascoltati */
  const isAudioDone = (n) => state.doneAudios.includes(n);
  const toggleAudioDone = (n) => {
    const idx = state.doneAudios.indexOf(n);
    if (idx >= 0) state.doneAudios.splice(idx, 1);
    else state.doneAudios.push(n);
    save();
    return idx < 0;
  };
  const doneAudiosCount = () => state.doneAudios.length;

  /* Libri: capitoli letti, ultima lettura, preferenze del lettore */
  const isRead = (b, c) => state.readChapters.includes(b + ':' + c);
  const setRead = (b, c, val = true) => {
    const k = b + ':' + c, i = state.readChapters.indexOf(k);
    if (val && i < 0) state.readChapters.push(k);
    if (!val && i >= 0) state.readChapters.splice(i, 1);
    save();
  };
  const readCount = (b) => state.readChapters.filter((k) => k.startsWith(b + ':')).length;
  const lastRead = () => state.lastRead;
  const setLastRead = (b, c) => { state.lastRead = { b, c }; save(); };
  const reader = () => ({ ...state.reader });
  const setReader = (patch) => { state.reader = { ...state.reader, ...patch }; save(); };

  /* Codice di accesso */
  const unlocked = () => !DATA.ACCESS_CODE || state.unlocked;
  const tryUnlock = (c) => {
    if (c.trim() === DATA.ACCESS_CODE) { state.unlocked = true; save(); return true; }
    return false;
  };

  /* Onboarding e preferenze */
  const isOnboarded = () => !!state.onboarded;
  const profile = () => ({ ...state.profile });
  const setProfile = (patch) => { state.profile = { ...state.profile, ...patch }; save(); };
  const completeOnboarding = (patch = {}) => {
    state.profile = { ...state.profile, ...patch };
    if (!state.onboarded) state.start = todayISO();
    state.onboarded = true;
    save();
  };
  const resetProgress = () => {
    state.start = todayISO();
    state.checks = {};
    state.journal = [];
    state.doneAudios = [];
    state.workedRoots = [];
    state.readChapters = [];
    state.lastRead = null;
    save();
  };

  return {
    BLOCKS, todayISO, currentDay, isChecked, toggle, setChecked, doneCount, completedDays,
    streak, weeklyCounts, journal, addEntry, updateEntry, removeEntry,
    isFavPrayer, toggleFavPrayer, isWorkedRoot, toggleWorkedRoot, workedRootsCount,
    isAudioDone, toggleAudioDone, doneAudiosCount,
    isRead, setRead, readCount, lastRead, setLastRead, reader, setReader,
    unlocked, tryUnlock, isOnboarded, profile, setProfile, completeOnboarding, resetProgress,
  };
})();
