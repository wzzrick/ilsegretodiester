/* Drawings: line icons, two-tone option icons and the dove guide */
window.Art = (function () {
  const LINE = {
    home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    crown: '<path d="m3 8 4.500 4L12 5l4.500 7L21 8l-2 11H5z"/>',
    roots: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11zM12 10v5m0-2 3-2"/>',
    pray: '<path d="M12 4.500C12 3.600 10.300 3.200 9.900 4.600L8 12l-3.500 3.800L8 20.500l4-3z"/><path d="M12 4.500c0-.9 1.700-1.300 2.100.1L16 12l3.500 3.800L16 20.500l-4-3z"/>',
    journal: '<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6z"/><path d="M9 3v18M12.500 8.500H16M12.500 12H16"/>',
    back: '<path d="M20 12H4m6-6-6 6 6 6"/>', next: '<path d="m9 5 7 7-7 7"/>', check: '<path d="m5 12.500 4.500 4.500L19 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    heart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
    ear: '<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2.200"/><rect x="16" y="14" width="5" height="7" rx="2.200"/>',
    book: '<path d="M12 6.500C9.500 4.500 6 4.200 3 5v13.500c3-.8 6.500-.5 9 1.500 2.500-2 6-2.300 9-1.500V5c-3-.8-6.500-.5-9 1.500zM12 6.500V20"/>',
    theme: '<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17a8.500 8.500 0 0 0 0-17z" fill="currentColor"/>',
    sound: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', mute: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5m0-5-5 5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  };
  const ic = (n) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE[n]}</svg>`;

  /* Solid icons: class o = soft second tone, class w = white detail */
  const SOLID = {
    coin: '<circle class="o" cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="7"/><path class="w" d="M12 8.500v7M9.500 10.800h5"/>',
    leaf: '<path d="M4 20C4 10 10 4 21 4c0 11-6 17-16 16z"/><path class="w" d="M4 20 14 10.500"/>',
    house: '<path d="M2.500 11.500 12 3l9.500 8.500-1.600 1.700L12 6.300l-7.900 6.900z"/><path class="o" d="M5 12.500 12 6.500l7 6V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><rect x="10" y="14" width="4" height="7" rx="1"/>',
    heart: '<path d="M12 21S3 15 3 8.800A4.800 4.800 0 0 1 12 6a4.800 4.800 0 0 1 9 2.800C21 15 12 21 12 21z"/>',
    star: '<path d="m12 2.500 2.900 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8z"/>',
    person: '<circle cx="12" cy="8" r="4.500"/><path class="o" d="M3.500 21a8.500 8 0 0 1 17 0z"/>',
    people: '<circle cx="8.500" cy="7.500" r="3.800"/><path class="o" d="M1.500 20a7 7 0 0 1 14 0z"/><circle cx="17.500" cy="12" r="2.800"/><path d="M12.800 21a4.700 4.700 0 0 1 9.400 0z"/>',
    rings: '<path class="s" d="M9 8.500a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"/><path class="s o" d="M15.500 4.500a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><path class="s o" d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.400 1.400M17.600 17.600 19 19M19 5l-1.400 1.400M6.400 17.600 5 19"/>',
    sunrise: '<path d="M6 17a6 6 0 0 1 12 0z"/><path class="s o" d="M2 20.500h20M12 4v3M4 9l2 1.700M20 9l-2 1.700"/>',
    feather: '<path d="M20.500 3.500C11 3 6 8.500 6 17l-3 4 5-2.500c8 0 13-5.500 12.500-15z"/><path class="w" d="M7 17.500 15 9"/>',
    shield: '<path class="o" d="M12 2 4 5v6c0 6 4 9.500 8 11z"/><path d="m12 2 8 3v6c0 6-4 9.500-8 11z"/>',
    flame: '<path d="M12.500 2c1 4.500 6.500 6 6.500 12.300A7 7 0 0 1 5 14.300c0-3 1.800-4.400 2.200-7 1.700.8 2.500 2 2.700 3.400C11.800 9 12.700 5.500 12.500 2z"/><path class="wf" d="M12.300 12c.4 1.800 2.500 2.600 2.500 4.800a2.800 2.800 0 0 1-5.600 0c0-1.800 1.800-2.600 3.100-4.800z"/>',
    cloud: '<path class="o" d="M7 15.500a4.500 4.500 0 0 1 .4-9A5.500 5.500 0 0 1 18 7.600a4 4 0 0 1-.5 7.900z"/><path d="m13 10-4.500 6.500h3L10.500 22l5-7h-3z"/>',
    chain: '<rect class="s" x="2.500" y="8" width="11" height="8" rx="4"/><rect class="s o" x="10.500" y="8" width="11" height="8" rx="4"/>',
    eye: '<path class="s" d="M2.500 9c5 6.500 14 6.500 19 0"/><path class="s o" d="m5 13-2 2.500M9.500 15l-1 3M14.500 15l1 3M19 13l2 2.500"/>',
    broken: '<path class="o" d="M12 21S3 15 3 8.800A4.800 4.800 0 0 1 12 6l-2 4 4 3z"/><path d="M12 6a4.800 4.800 0 0 1 9 2.800C21 15 12 21 12 21l2-8-4-3z"/>',
    key: '<path class="s" d="M8 7.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z"/><path class="s o" d="M12.500 12H21v3.500M17 12v3"/>',
    alarm: '<circle class="o" cx="12" cy="13" r="8.500"/><circle cx="12" cy="13" r="6"/><path class="w" d="M12 10v3.200l2 1.300"/><path class="s" d="M4 5.500 6.500 3.500M20 5.500l-2.500-2"/>',
    cup: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path class="s o" d="M17 10.500h1.500a2.500 2.500 0 0 1 0 5H17M8 3v2.500M12.500 3v2.500"/>',
    door: '<path class="o" d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17z"/><path d="M8 21V6l8-2v17z"/><circle class="wf" cx="13.500" cy="13" r="1.200"/>',
    headphones: '<path class="s" d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="2.500" y="13.500" width="5.500" height="7.500" rx="2.500"/><rect x="16" y="13.500" width="5.500" height="7.500" rx="2.500"/>',
    hands: '<path d="M11.600 3c-1.300-.4-2.200.4-2.500 1.700L7.500 11.500 3.500 15.500 7.500 21.500l4.100-3z"/><path class="o" d="M12.400 3c1.300-.4 2.200.4 2.500 1.700l1.600 6.800 4 4-4 6-4.100-3z"/>',
    pencil: '<path d="m4 20 1-5L16 4l4 4L9 19z"/><path class="o" d="m4 20 1-5 4 4z"/>',
    book: '<path d="M12 6c-2.500-2-6-2.300-9-1.500V19c3-.8 6.500-.5 9 1.500z"/><path class="o" d="M12 6c2.500-2 6-2.300 9-1.500V19c-3-.8-6.500-.5-9 1.500z"/>',
    crown: '<path d="m2.500 7 5 4.500L12 4l4.500 7.500 5-4.500L19.500 18h-15z"/><rect class="o" x="4.500" y="19" width="15" height="2.500" rx="1"/>',
    tree: '<path class="o" d="M10.500 14h3l1 8h-5z"/><circle cx="12" cy="8" r="6"/><circle cx="7" cy="11" r="4"/><circle cx="17" cy="11" r="4"/>',
    play: '<path d="M8 5.200v13.600a1 1 0 0 0 1.500.9l11-6.800a1 1 0 0 0 0-1.800l-11-6.800A1 1 0 0 0 8 5.200z"/>',
    pause: '<rect x="6" y="5" width="4.500" height="14" rx="1.500"/><rect x="13.500" y="5" width="4.500" height="14" rx="1.500"/>',
    check: '<path class="s" d="m5 12.500 4.500 4.500L19 7" style="stroke-width:3.500"/>',
    lock: '<path class="s" d="M8 11V8a4 4 0 0 1 8 0v3"/><rect x="4.500" y="10.500" width="15" height="10.500" rx="3"/>',
  };
  const bars = (n) => [0, 1, 2, 3].map((i) => `<rect ${i < n ? '' : 'class="o"'} x="${2.500 + i * 5}" y="${15 - i * 4}" width="4" height="${6 + i * 4}" rx="1.500"/>`).join('');
  const solid = (n) => `<svg class="solid" viewBox="0 0 24 24" aria-hidden="true">${typeof n === 'number' ? bars(n) : SOLID[n]}</svg>`;
  const chip = (n, tone) => `<span class="chip t-${tone}">${solid(n)}</span>`;

  /* Dove poses: hello, pray, joy, listen, write */
  const LINEC = 'stroke="#BFAE82" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"';
  const EYE = {
    open: '<g class="blink"><circle cx="65" cy="35" r="3.800" fill="#2F241B"/><circle cx="66.400" cy="33.700" r="1.300" fill="#fff"/></g>',
    shut: '<path d="M61 35c2 2.600 6 2.600 8 0" fill="none" stroke="#2F241B" stroke-width="2.600" stroke-linecap="round"/>',
    glad: '<path d="M61 36.500c2-3.400 6-3.400 8 0" fill="none" stroke="#2F241B" stroke-width="2.600" stroke-linecap="round"/>',
  };
  const WING = {
    up: '<path class="wing" d="M30 56C22 40 24 24 34 12c2 8 6 10 10 12-1-5 1-9 4-11 9 13 9 30-2 41-5 5-12 5-16 2z" fill="#FBEFCB"/>',
    rest: '<path class="wing" d="M27 52c10-6 23-5 31 3-3 12-15 18-27 14 2-1 3-2 4-4-4 0-7-1-9-4 2 0 4-1 5-2-2-1-4-4-4-7z" fill="#FBEFCB"/>',
  };
  const PROP = {
    branch: '<path d="M85 40c-2 9-7 15-14 18" fill="none" stroke="#6F8F4E" stroke-width="2.500" stroke-linecap="round"/><g fill="#8FAE6B"><path d="M82 48c6-1 10 2 11 6-6 1-10-1-11-6z"/><path d="M76 54c-1 6 2 10 6 11 1-6-1-10-6-11z"/></g>',
    phones: '<path d="M47 36c0-20 27-22 29-4" fill="none" stroke="#85600C" stroke-width="3.500" stroke-linecap="round"/><rect x="46" y="31" width="10" height="16" rx="5" fill="#EBC260" stroke="#85600C" stroke-width="2.500"/>',
    pencil: '<g transform="rotate(38 80 62)"><rect x="76" y="44" width="8" height="26" rx="1.500" fill="#EBC260" stroke="#85600C" stroke-width="2"/><path d="m76 70 4 8 4-8z" fill="#FBF3DC" stroke="#85600C" stroke-width="2" stroke-linejoin="round"/></g>',
    none: '',
  };
  const POSE = { hello: ['open', 'up', 'branch'], pray: ['shut', 'rest', 'none'], joy: ['glad', 'up', 'branch'], listen: ['shut', 'rest', 'phones'], write: ['open', 'rest', 'pencil'], think: ['open', 'rest', 'branch'] };
  const eyes = Object.keys(EYE).map((k) => `<g class="eye-${k}">${EYE[k]}</g>`).join('');
  const dove = (pose) => {
    if (!DATA.DOVE) return '';
    const [e, w, p] = POSE[pose] || POSE.hello; const held = p === 'pencil';
    return `<svg class="dove d-${pose}" data-eye="${e}" data-rest="${e}" viewBox="0 0 96 92" aria-hidden="true"><ellipse cx="46" cy="87" rx="24" ry="3.500" fill="#2F241B" opacity=".09"/><g class="air"><g class="bob"><g class="bodyg"><g ${LINEC}><path class="tail" d="M30 58 4 44c2 12 6 18 11 21L6 70c9 6 20 5 28 0z" fill="#F7F0DF"/><path d="M36 76v7m-4 1h7M47 76v7m-4 1h7" fill="none" stroke="#E0A93A"/><path d="M22 62c6 14 22 20 36 15 14-5 18-18 17-30L49 38c-1 9-8 14-27 24z" fill="#fff"/></g><g class="headg"><circle cx="60.500" cy="37" r="16.500" fill="#fff" ${LINEC}/>${eyes}<circle cx="67" cy="44" r="3.400" fill="#F2A998" opacity=".75"/><path class="jaw" d="M76 39h12l-12 5z" fill="#CF8E1E"/><path d="m76 34 12 5H76z" fill="#E9A92F"/>${held ? '' : PROP[p]}</g><path d="M46.500 43.500c6 6 20 9 27.200 2C74 60 66 68 56 68S38 60 34 57c7-4 11-7 13.500-12z" fill="#fff"/><g ${LINEC}>${WING[w]}</g>${held ? `<g class="prop">${PROP[p]}</g>` : ''}</g></g></g><g class="fx"></g></svg>`;
  };
  return { ic, solid, chip, dove };
})();
