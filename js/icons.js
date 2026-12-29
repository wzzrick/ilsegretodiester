/* Ícones de traço fino — uma única família (24×24, stroke 1.6, cantos arredondados) */
(function () {
  const s = (inner, extra = '') =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" ${extra}>${inner}</svg>`;

  const ICONS = {
    logo:
      `<svg class="logo" viewBox="0 0 46 32" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="phrGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F6CE55"/>
            <stop offset="50%" stop-color="#D7A436"/>
            <stop offset="100%" stop-color="#B07D1E"/>
          </linearGradient>
        </defs>
        <g fill="url(#phrGold)">
          <rect x="6" y="10" width="2.8" height="17" rx="0.4"/>
          <rect x="4" y="26.2" width="6.8" height="1.6" rx="0.4"/>
          <path d="M2.5 8h10c4.8 0 8 2.4 8 6.3 0 3.9-3.2 6.3-8 6.3H10v-2.1h2.2c3.2 0 5.3-1.6 5.3-4.2 0-2.6-2.1-4.2-5.3-4.2H4.2L2.5 8z"/>
          <rect x="14.5" y="21.5" width="2.8" height="5.5" rx="0.4"/>
          <rect x="12.7" y="26.2" width="6.4" height="1.6" rx="0.4"/>
          <rect x="19.5" y="15.2" width="5.5" height="2" rx="0.4"/>
          <rect x="24" y="5.5" width="3" height="19.5" rx="0.4"/>
          <rect x="21.8" y="4.8" width="5.2" height="1.6" rx="0.4"/>
          <rect x="21.8" y="24.2" width="7.2" height="1.6" rx="0.4"/>
          <path d="M24 4.8h7.6c4.8 0 7.9 2.3 7.9 5.9 0 3.1-2.2 5.2-5.6 5.8l6.8 7.5c.8.9 1.6 1.2 2.8 1.3v1.2h-2.4c-1.7 0-2.8-.5-3.9-1.8l-6.1-7.1H27v-2h4.2c3.1 0 5.1-1.6 5.1-4.3 0-2.7-2-4.3-5.1-4.3H27v-2.2z"/>
        </g>
      </svg>`,
    home: s('<path d="M3.5 10.5 12 3.8l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-6h-5.6v6H5A1.5 1.5 0 0 1 3.5 19z"/>'),
    video: s('<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="m10.2 9.2 4.6 2.8-4.6 2.8z"/>'),
    users: s('<circle cx="9" cy="8.5" r="3.2"/><path d="M3.2 19.5c.6-3.1 3-5 5.8-5s5.2 1.9 5.8 5"/><circle cx="16.6" cy="9.3" r="2.6"/><path d="M16.4 14.2c2.3.1 4 1.7 4.5 4.3"/>'),
    user: s('<circle cx="12" cy="8.2" r="3.7"/><path d="M4.8 20c.8-3.8 3.7-6 7.2-6s6.4 2.2 7.2 6"/>'),
    bell: s('<path d="M6.2 16.5V11a5.8 5.8 0 0 1 11.6 0v5.5l1.5 2H4.7z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>'),
    play: '<svg class="icon icon--fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.3 0-1.7l-10-6.4C8.9 4.3 8 4.8 8 5.6z"/></svg>',
    pause: '<svg class="icon icon--fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect fill="currentColor" x="6.5" y="5" width="3.8" height="14" rx="1.2"/><rect fill="currentColor" x="13.7" y="5" width="3.8" height="14" rx="1.2"/></svg>',
    chevronRight: s('<path d="m9.5 6 6 6-6 6"/>'),
    chevronLeft: s('<path d="m14.5 6-6 6 6 6"/>'),
    arrowRight: s('<path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/>'),
    check: s('<path d="m5.5 12.5 4.2 4.2 8.8-9.4"/>'),
    clock: s('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    file: s('<path d="M14 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V7.5z"/><path d="M14 3.5v4h4M9 12.5h6M9 16h4"/>'),
    download: s('<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>'),
    search: s('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>'),
    x: s('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    heart: s('<path d="M12 19.5s-7.5-4.4-7.5-9.7A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2.2c0 5.3-7.5 9.7-7.5 9.7z"/>'),
    message: s('<path d="M4.5 12a7.5 7.5 0 1 1 3.4 6.3L4 19.5l1.2-3.8A7.4 7.4 0 0 1 4.5 12z"/>'),
    settings: s('<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14.2 3h-4.4l-.4 2.6a7 7 0 0 0-2 1.2l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2 1.2l.4 2.6h4.4l.4-2.6a7 7 0 0 0 2-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"/>'),
    logout: s('<path d="M14 4.5H7A1.5 1.5 0 0 0 5.5 6v12A1.5 1.5 0 0 0 7 19.5h7M10.5 12h9M16.5 8.5 20 12l-3.5 3.5"/>'),
    shield: s('<path d="M12 3.5 5 6v5.5c0 4.3 3 7.7 7 9 4-1.3 7-4.7 7-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>'),
    calendar: s('<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'),
    sparkle: s('<path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.8 6.8l2.1 2.1M15.1 15.1l2.1 2.1M6.8 17.2l2.1-2.1M15.1 8.9l2.1-2.1"/>'),
    lock: s('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
    send: s('<path d="M20 4 10.5 13.5M20 4l-6 16-3.5-6.5L4 10z"/>'),
    sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    coffee: s('<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M7.5 4.5v2M11 4.5v2"/>'),
    utensils: s('<path d="M6 3.5v7.5a2.5 2.5 0 0 0 5 0V3.5M8.5 3.5v17M16.5 3.5c2 2 2.5 5 2.5 8h-3v9"/>'),
    apple: s('<path d="M12 7c2.5-2.5 6.5-1 6.5 3.2 0 4.8-3.3 9.3-6.5 9.3-1.4 0-2.1-.6-3-.6s-1.6.6-3 .6C3.5 19.5 1 15 1 10.2 1 6 5 4.5 7.5 7c1.1 1 2 1 3.5 0z" transform="translate(2.5 1) scale(0.9)"/><path d="M12 6.5c0-2 1.2-3.3 3-3.5"/>'),
    moon: s('<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>'),
    dumbbell: s('<path d="M6.5 8.5v7M17.5 8.5v7M4 10v4M20 10v4M6.5 12h11"/>'),
    target: s('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'),
    scale: s('<rect x="4" y="4.5" width="16" height="15" rx="3"/><path d="M8.5 10.5a4.5 4.5 0 0 1 7 0"/><path d="M12 10.5 14 8.5"/>'),
    book: s('<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5z"/><path d="M7 16.5h12.5"/>'),
    refresh: s('<path d="M20 11a8 8 0 1 0-2.3 5.6"/><path d="M20 5v6h-6"/>'),
    droplet: s('<path d="M12 3.5C8.5 8 6 11.2 6 14.2a6 6 0 0 0 12 0C18 11.2 15.5 8 12 3.5z"/>'),
    cart: s('<circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/><path d="M3 4.5h2.5l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.2l1.2-6.2H6.5"/>'),
    printer: s('<path d="M6.5 8.5V4h11v4.5M6.5 16.5H4.5A1.5 1.5 0 0 1 3 15v-4.5A1.5 1.5 0 0 1 4.5 9h15a1.5 1.5 0 0 1 1.5 1.5V15a1.5 1.5 0 0 1-1.5 1.5h-2"/><rect x="6.5" y="13.5" width="11" height="6.5" rx="1"/>'),
    share: s('<circle cx="18" cy="5.5" r="2.2"/><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="18.5" r="2.2"/><path d="m8 11 8-4.5M8 13l8 4.5"/>'),
    gift: s('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v7.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V12M12 8v12.5M12 8H8.5a2 2 0 1 1 0-4C10.8 4 12 8 12 8zm0 0h3.5a2 2 0 1 0 0-4C13.2 4 12 8 12 8z"/>'),
    flame: s('<path d="M12.2 3.2c.5 3.2-2.2 4.6-2.2 7.3 0 1.5 1 2.7 2.4 2.7 1.7 0 2.6-1.5 2.3-3.5 2.2 1.6 3.3 3.9 3.3 6a6 6 0 1 1-12 0c0-3.8 3.2-7.1 6.2-12.5z"/>'),
    trendingUp: s('<path d="m4 16 5.5-5.5 4 4L20 8M15.5 8H20v4.5"/>'),
    alert: s('<path d="M12 4 3.5 19h17z"/><path d="M12 10v4.2M12 16.8h.01"/>'),
    plus: s('<path d="M12 5v14M5 12h14"/>'),
    minus: s('<path d="M5 12h14"/>'),
    trash: s('<path d="M4.5 6.5h15M9.5 4h5M7 6.5l.8 12.5a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4L17 6.5"/>'),
    maximize: s('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    skip: s('<path d="M5 6.5v11l8-5.5zM15 6.5v11l4-2.75V9.25z" fill="currentColor" stroke="none"/><path d="M19 6v12"/>'),
    leaf: s('<path d="M18.5 5.5C11 5.5 5.5 10 5.5 16.5c0 1.2.3 2 .5 2.5.5.2 1.3.5 2.5.5 6.5 0 11-5.5 10-14z"/><path d="M5.5 19 14 10.5"/>'),
    listCheck: s('<path d="m4.5 7 1.5 1.5L9 5.5M4.5 12.5 6 14l3-3M4.5 18 6 19.5l3-3M11.5 7h8M11.5 12.5h8M11.5 18h8"/>'),
    crown: s('<path d="M3.5 17.5 2.5 8l5.5 4L12 5.5l4 6.5 5.5-4-1 9.5z"/><path d="M5 20.5h14"/>'),
    edit: s('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    bookmark: s('<path d="M6.5 4.5A1.5 1.5 0 0 1 8 3h8a1.5 1.5 0 0 1 1.5 1.5V21L12 17.2 6.5 21z"/>'),
    sunrise: s('<path d="M12 3v3M5.6 8.6l2.1 2.1M18.4 8.6l-2.1 2.1M3 17h18M7 17a5 5 0 0 1 10 0M6 20.5h12"/>'),
  };

  window.icon = (name) => ICONS[name] || '';
  let gradientSeq = 0;
  window.hydrateIcons = (root = document) => {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      if (!el.dataset.hydrated) {
        // id do degradê único por cópia: o do menu lateral fica oculto no celular
        el.innerHTML = (ICONS[el.dataset.icon] || '').replace(/phrGold/g, `phrGold${gradientSeq++}`);
        el.dataset.hydrated = '1';
      }
    });
  };
})();
