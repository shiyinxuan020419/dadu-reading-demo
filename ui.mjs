const symbols = {
  book: '<path d="M12 6v14M3 5.5c3.7-1.4 6.6-.7 9 1.1 2.4-1.8 5.3-2.5 9-1.1V19c-3.7-1.3-6.6-.6-9 1.2-2.4-1.8-5.3-2.5-9-1.2z"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  play: '<path d="m8 5 12 7-12 7z" fill="currentColor"/>',
  pause: '<path d="M9 5v14m6-14v14" stroke-width="3"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  pen: '<path d="m4 16-1 5 5-1L20 8l-4-4zM14 6l4 4"/>',
  spark: '<path d="M12 2c.7 5.4 3.6 8.3 9 9-5.4.7-8.3 3.6-9 9-.7-5.4-3.6-8.3-9-9 5.4-.7 8.3-3.6 9-9z"/>',
  replay: '<path d="M3 11a9 9 0 1 1 1.5 6M3 5v6h6"/>',
  sound: '<path d="M3 9v6h4l5 4V5L7 9zM16 8a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',
  mute: '<path d="M3 9v6h4l5 4V5L7 9zM16 9l5 6m0-6-5 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
  caret: '<path d="m6 9 6 6 6-6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 11v1a6 6 0 0 0 12 0v-1m-6 7v4m-3 0h6"/>',
  chart: '<path d="M4 4v16h16M9 15v-3m5 3V7m5 8v-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  leaf: '<path d="M20 4C11 3 5 8 5 14c0 4 4 5 7 4 7-2 8-8 8-14zM4 21c3-5 6-8 12-12"/>',
  bulb: '<path d="M9 18h6m-5 4h4m-5-7c0-2-3-3-3-7a6 6 0 1 1 12 0c0 4-3 5-3 7"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  link: '<path d="m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" transform="translate(1 0)"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" stroke-width="2.5"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  waveform: '<path d="M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
};
const aliases = { volume: 'sound', brightness: 'sun', arrowRight: 'arrow', arrowLeft: 'back', x: 'close', cards: 'grid', refresh: 'replay', expand: 'chevron', edit: 'pen', doc: 'book' };
const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (key) => escapes[key]);
}
export function icon(name, size = 20) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
    (symbols[name] ?? symbols[aliases[name]] ?? symbols.book) + '</svg>';
}
export function header({ title, back = 'courses', middle = '', right = '', theme = 'light' }) {
  const label = { 'courses': '返回课程目录', 'home': '返回大厅', 'practice': '返回作答', 'report': '返回练习报告' }[back] ?? '返回';
  const link = back ? '<a class="header-back" href="#/' + esc(back) + '" aria-label="' + label + '" title="' + label + '">' + icon('back', 22) + '</a>' : '';
  return '<header class="app-header app-header-' + esc(theme) + '">' +
    '<div class="header-leading">' + link + '<strong class="header-title">' + esc(title) + '</strong></div>' +
    '<div class="header-middle">' + middle + '</div><div class="header-right">' + right + '</div></header>';
}
export function teacherArt({ className = '', alt = '老师' } = {}) {
  return '<img class="teacher-art ' + esc(className) + '" src="./media/teacher.png" alt="' + esc(alt) + '" draggable="false">';
}
