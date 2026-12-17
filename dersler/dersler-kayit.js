/* dersler/dersler-kayit.js  ·  Ders kataloğu + ders verisi kabuğu. Yalnızca veri.
   DİKKAT: name / desc değerleri geçicidir. Orijinal index.html'deki
   COURSE_REG değerleriyle değiştirilmelidir. */

/* ───────────────────────── İKON SÖZLÜĞÜ ─────────────────────────
   Tüm ikonlar: viewBox 0 0 24 24 · stroke-width 2 · round cap/join.
   Boyut 1em olduğundan font-size ile ölçeklenir; renk için CSS `color` kullan.
   - UI ikonları: stroke = currentColor
   - Ders ikonları: duotone (sabit vurgu rengi + %22 dolgu)
   Kullanım: el.innerHTML = ICONS.fire;                                   */
const _svg = (body, color = 'currentColor') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
const _tone = (c) => `fill="${c}" fill-opacity="0.22"`;

const ICONS = {
  /* ── Genel arayüz ikonları (currentColor) ── */
  fire:      _svg('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
  star:      _svg('<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>'),
  heart:     _svg('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'),
  heartOff:  _svg('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" opacity="0.4"/><path d="M3 3l18 18"/>'),
  settings:  _svg('<circle cx="12" cy="12" r="3"/><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>'),
  map:       _svg('<path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/><path d="M8 2v16"/><path d="M16 6v16"/>'),
  dumbbell:  _svg('<path d="M6.5 6.5v11"/><path d="M17.5 6.5v11"/><path d="M3.5 9v6"/><path d="M20.5 9v6"/><path d="M6.5 12h11"/>'),
  trophy:    _svg('<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/>'),
  shop:      _svg('<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'),
  user:      _svg('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  lock:      _svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  check:     _svg('<path d="M20 6L9 17l-5-5"/>'),
  warn:      _svg('<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>'),
  bolt:      _svg('<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>'),
  clock:     _svg('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  target:    _svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
  book:      _svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
  code:      _svg('<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>'),
  gem:       _svg('<path d="M6 3h12l4 6-10 13L2 9l4-6z"/><path d="M2 9h20"/><path d="M12 22L8 9l4-6 4 6-4 13z" opacity="0.5"/>'),
  crown:     _svg('<path d="M2 18L4 7l5 5 3-8 3 8 5-5 2 11H2z"/><path d="M2 21h20"/>'),
  play:      _svg('<path d="M6 4l14 8-14 8V4z"/>'),
  plus:      _svg('<path d="M12 5v14"/><path d="M5 12h14"/>'),
  close:     _svg('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>'),
  arrowRight:_svg('<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>'),
  home:      _svg('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><path d="M9 22V12h6v10"/>'),
  sparkles:  _svg('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7L19 15z"/>'),

  /* ── app.js için ek UI ikonları (v2) ── */
  sound:     _svg('<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'),
  mute:      _svg('<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/>'),
  heartFill: _svg('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" fill-opacity="0.3"/>'),
  party:     _svg('<path d="M5.8 11.3L2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="M22 2l-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="M22 13l-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="M11 2l.33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13l8.5-8.5"/>'),
  balloon:   _svg('<ellipse cx="12" cy="9.5" rx="6" ry="7.5"/><path d="M12 17l-1.3 2.3h2.6L12 17z"/><path d="M12 19.3c0 1.5 1.3 1.7 1.3 2.7"/>'),
  smile:     _svg('<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>'),
  help:      _svg('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'),
  bulb:      _svg('<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>'),
  snow:      _svg('<path d="M12 2v20"/><path d="M4.2 7l15.6 10"/><path d="M19.8 7L4.2 17"/><path d="M9.5 3.8L12 6l2.5-2.2"/><path d="M9.5 20.2L12 18l2.5 2.2"/>'),
  bug:       _svg('<path d="M8 2l1.88 1.88"/><path d="M14.12 3.88L16 2"/><path d="M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'),
  pencil:    _svg('<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>'),
  refresh:   _svg('<path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>'),
  trash:     _svg('<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
  hourglass: _svg('<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.41L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.41L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>'),
  battery:   _svg('<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 11v2"/><path d="M10 11v2"/>'),
  brain:     _svg('<path d="M9.5 3A3.5 3.5 0 0 0 6 6.5a3.5 3.5 0 0 0-2 3.2A3.5 3.5 0 0 0 5.5 16 3.5 3.5 0 0 0 9.5 21H12V3H9.5z"/><path d="M14.5 3A3.5 3.5 0 0 1 18 6.5a3.5 3.5 0 0 1 2 3.2A3.5 3.5 0 0 1 18.5 16a3.5 3.5 0 0 1-4 5H12V3h2.5z"/><path d="M8.5 9H12"/><path d="M12 14h3.5"/>'),
  note:      _svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>'),
  flag:      _svg('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>'),
  rocket:    _svg('<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>'),
  door:      _svg('<path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/>'),
  palette:   _svg('<path d="M12 22a10 10 0 1 1 10-10c0 3-2 4-4 4h-2a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22z"/><path d="M7.5 11h.01"/><path d="M10 7h.01"/><path d="M15 7h.01"/>'),
  briefcase: _svg('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),
  monitor:   _svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>'),
  wrench:    _svg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'),
  bricks:    _svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M3 15h18"/><path d="M9 4v6"/><path d="M15 10v5"/><path d="M9 15v5"/>'),
  eye:       _svg('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'),
  thumbsUp:  _svg('<path d="M7 10v12"/><path d="M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/>'),
  translate: _svg('<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>'),
  puzzle:    _svg('<path d="M4 4h6v2.5a1.5 1.5 0 1 0 3 0V4h7v7h-2.5a1.5 1.5 0 1 0 0 3H20v7H4V4z"/>'),
  medalGold:   _svg(`<circle cx="12" cy="15" r="6" ${_tone('#fbbf24')}/><path d="M8.2 13.9L7 3h10l-1.2 10.9"/>`, '#fbbf24'),
  medalSilver: _svg(`<circle cx="12" cy="15" r="6" ${_tone('#cbd5e1')}/><path d="M8.2 13.9L7 3h10l-1.2 10.9"/>`, '#cbd5e1'),
  medalBronze: _svg(`<circle cx="12" cy="15" r="6" ${_tone('#cd7f32')}/><path d="M8.2 13.9L7 3h10l-1.2 10.9"/>`, '#cd7f32'),
  dotOk:     _svg(`<circle cx="12" cy="12" r="5" fill="#34d399"/>`, '#34d399'),
  dotBad:    _svg(`<circle cx="12" cy="12" r="5" fill="#f87171"/>`, '#f87171'),

  /* ── Ders ikonları (duotone) ── */
  // Java · amber kahve fincanı
  courseJava: _svg(
    `<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" ${_tone('#fbbf24')}/>` +
    '<path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 2v3"/><path d="M12 2v3"/>',
    '#fbbf24'),
  // Bilgisayar Mühendisliğine Giriş · camgöbeği işlemci
  courseChip: _svg(
    `<rect x="6" y="6" width="12" height="12" rx="2" ${_tone('#22d3ee')}/>` +
    '<rect x="9.5" y="9.5" width="5" height="5" rx="1"/>' +
    '<path d="M9 2v4"/><path d="M15 2v4"/><path d="M9 18v4"/><path d="M15 18v4"/>' +
    '<path d="M2 9h4"/><path d="M2 15h4"/><path d="M18 9h4"/><path d="M18 15h4"/>',
    '#22d3ee'),
  // Matematik · mor hesap makinesi
  courseMath: _svg(
    `<rect x="4" y="2" width="16" height="20" rx="2" ${_tone('#a78bfa')}/>` +
    '<path d="M8 6h8"/><path d="M8 11h.01"/><path d="M12 11h.01"/><path d="M16 11h.01"/>' +
    '<path d="M8 15h.01"/><path d="M12 15h.01"/><path d="M16 15h.01"/><path d="M8 18.5h.01"/><path d="M12 18.5h.01"/><path d="M16 18.5h.01"/>',
    '#a78bfa'),
  // Fizik · zümrüt atom
  coursePhysics: _svg(
    '<ellipse cx="12" cy="12" rx="10" ry="4"/>' +
    '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>' +
    '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/>' +
    `<circle cx="12" cy="12" r="1.8" ${_tone('#34d399')}/>`,
    '#34d399'),
  // Genel yedek ders ikonu · slate kitap
  courseDefault: _svg(
    `<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" ${_tone('#94a3b8')}/>` +
    '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
    '#94a3b8')
};

const COURSE_REG = {
  'intro-prog': { name: 'Introduction to Computer Programming (Java)', icon: ICONS.courseJava, desc: '', soon: false },
  'intro-ce':   { name: 'Introduction to Computer Engineering and Career Planning', icon: ICONS.courseChip,    desc: '11 level · mini projeler · testler', soon: false },
  'math1':      { name: 'Mathematics I', icon: ICONS.courseMath,    desc: '', soon: true },
  'phys1':      { name: 'Physics I', icon: ICONS.coursePhysics, desc: '', soon: true }
};

const DERS_VERI = {};
