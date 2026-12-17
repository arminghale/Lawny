/* =========================================================
   لونی — ابزارهای پایه: آیکن‌ها، تاریخ شمسی، اعلان‌ها و لایه‌ها
   ========================================================= */

/* کنش‌ها در فایل‌های مختلف ثبت می‌شوند و شنونده کلیک آن‌ها را صدا می‌زند. */
const ACTION_HANDLERS = {};
function registerActions(map) {
  Object.assign(ACTION_HANDLERS, map);
}

const SVG_PATHS = {
  home: '<path d="M3 10.8 12 3.5l9 7.3"/><path d="M5.3 9.8V20a1 1 0 0 0 1 1h11.4a1 1 0 0 0 1-1V9.8"/><path d="M9.5 21v-6h5v6"/>',
  folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2.2h7.4A2.5 2.5 0 0 1 21 9.7v7.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
  sparkles: '<path d="m12 3 1.6 4.9L18.5 9.5l-4.9 1.6L12 16l-1.6-4.9L5.5 9.5l4.9-1.6z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/><path d="m5 3 .6 1.7 1.7.6-1.7.6L5 7.6l-.6-1.7-1.7-.6 1.7-.6z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
  users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20a6.2 6.2 0 0 1 12.4 0"/><path d="M16 5.2a3.4 3.4 0 0 1 0 5.6M17.8 14.5a6 6 0 0 1 3.4 5.5"/>',
  bell: '<path d="M18 8.5a6 6 0 0 0-12 0c0 6.5-2.6 6.8-2.6 8.5h17.2c0-1.7-2.6-2-2.6-8.5"/><path d="M10 20.5h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8.2 12.3 2.6 2.6 5-5.2"/>',
  circle: '<circle cx="12" cy="12" r="8.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  'chevron-left': '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  'chevron-right': '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  'chevron-down': '<path d="m5.5 9.5 6.5 6.5 6.5-6.5"/>',
  'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
  file: '<path d="M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4h4M8.5 12h7M8.5 16h7"/>',
  upload: '<path d="M12 16V4M7.5 8.5 12 4l4.5 4.5"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  download: '<path d="M12 4v12M7.5 11.5 12 16l4.5-4.5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
  send: '<path d="M20.5 3.5 3.5 10.7l6.6 2.8 2.8 6.6z"/><path d="m10.1 13.5 4.7-4.7"/>',
  edit: '<path d="M4 20h4.2L19.4 8.8a2 2 0 0 0 0-2.8l-1.4-1.4a2 2 0 0 0-2.8 0L4 15.8z"/><path d="m13.8 6 4.2 4.2"/>',
  trash: '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4l.8-12M10 11v5.5M14 11v5.5"/>',
  more: '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  phone: '<path d="M6.6 3.8h2.6l1.4 4-2 1.4a12.5 12.5 0 0 0 5.7 5.7l1.4-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.3 16.3 0 0 1 4.6 6a2 2 0 0 1 2-2.2z"/>',
  building: '<path d="M4 21V8.5L12 4l8 4.5V21"/><path d="M2.5 21h19M8 21v-5h8v5M8 10.5h.01M12 10.5h.01M16 10.5h.01M8 13.8h.01M16 13.8h.01"/>',
  scale: '<path d="M12 3v18M7 21h10M4 7h16M7 7l-4 8h8zM17 7l-4 8h8z"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.8 7.5 9.5 4.4-1.7 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2.2 2.2 4-4.2"/>',
  heart: '<path d="M12 20.5S4 15.6 4 9.7A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.7c0 5.9-8 10.8-8 10.8z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18M12 11.5v2.5"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h10A2.5 2.5 0 0 1 19 7.5V9h1.5v9.5a2 2 0 0 1-2 2h-12a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M4 8h15M15 14h3"/>',
  coins: '<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/><path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
  message: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V16A2.5 2.5 0 0 1 4 13.5z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7.5 8 5.8 8-5.8"/>',
  wand: '<path d="m4 20 11-11M13.5 4.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8zM19 12l.6 1.5 1.5.6-1.5.6L19 16.2l-.6-1.5-1.5-.6 1.5-.6z"/><path d="m10 9 5 5"/>',
  alert: '<path d="M12 4 2.8 20h18.4z"/><path d="M12 9.5v4.8M12 17.2h.01"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 1 1 3.8 2.3c-.9.5-1.3 1-1.3 2M12 17h.01"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.5-3.5L4 9M4 5v4h4M4 13a8 8 0 0 0 14.5 3.5L20 15M20 19v-4h-4"/>',
  settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
  bookmark: '<path d="M6.5 4h11a1 1 0 0 1 1 1v16l-6.5-4.2L5.5 21V5a1 1 0 0 1 1-1z"/>',
  paperclip: '<path d="m20 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.5 8.5a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8"/>',
  save: '<path d="M5 3.5h11l3.5 3.5V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5z"/><path d="M8 3.5v5h7v-5M8 20.5v-6h8v6"/>',
  pen: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0 0-3L17 5a2.1 2.1 0 0 0-3 0L3.5 15.5V20z"/><path d="m12.5 6.5 5 5M3.5 15.5h4v4"/>',
  flag: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>',
  logout: '<path d="M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10M9 12h11M16.5 8.5 20 12l-3.5 3.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/>',
  bookmarkCheck: '<path d="M6.5 4h11a1 1 0 0 1 1 1v16l-6.5-4.2L5.5 21V5a1 1 0 0 1 1-1z"/><path d="m9.5 9.5 1.8 1.8 3.4-3.6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  inbox: '<path d="M4 13.5 6.3 5h11.4L20 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M4 13.5h4.5l1 2h5l1-2H20"/>',
  camera: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.2-2h5l1.2 2h1.8A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>'
};

function icon(name, extraClass = '') {
  const body = SVG_PATHS[name] || SVG_PATHS.file;
  return `<svg class="ico ${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

/* Brand mark */
function brandMark(size = 'md') {
  return `<span class="brand-mark brand-mark-${size}" aria-hidden="true">
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M32 13v38M19 23h26M19 23l-7.5 15h15zM45 23l-7.5 15h15z" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M25 51h14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M32 8.5 34 12l4 .7-3 2.8.8 4L32 17.5l-3.8 2 .8-4-3-2.8 4-.7z" fill="currentColor"/>
    </svg>
  </span>`;
}

/* ============================ متن و عدد ============================ */

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const EN_DIGITS = '0123456789';

function toFa(value) {
  return String(value ?? '').replace(/\d/g, d => FA_DIGITS[Number(d)]);
}

function toEn(value) {
  return String(value ?? '')
    .replace(/[۰-۹]/g, d => EN_DIGITS[FA_DIGITS.indexOf(d)])
    .replace(/[٠-٩]/g, d => EN_DIGITS['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
const h = escapeHtml;

function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function formatSize(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${toFa(n)} بایت`;
  if (n < 1024 * 1024) return `${toFa((n / 1024).toFixed(n / 1024 >= 10 ? 0 : 1))} کیلوبایت`;
  return `${toFa((n / (1024 * 1024)).toFixed(1))} مگابایت`;
}

function faPercent(value) {
  return `${toFa(Math.round(value))}٪`;
}

/* ============================ تاریخ شمسی ============================ */

const DAY_MS = 24 * 60 * 60 * 1000;
const J_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
const J_WEEKDAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
const J_WEEKDAYS_SHORT = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

const jPartsFormatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'numeric', day: 'numeric' });
const weekdayFormatter = new Intl.DateTimeFormat('fa-IR', { weekday: 'long' });

function startOfDay(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function localISO(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseISO(iso) {
  const parts = String(iso || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => Number.isNaN(n))) return new Date();
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function jParts(date = new Date()) {
  const out = {};
  for (const part of jPartsFormatter.formatToParts(date)) {
    if (part.type !== 'literal') out[part.type] = Number(toEn(part.value).replace(/[^0-9]/g, ''));
  }
  return { y: out.year, m: out.month, d: out.day };
}

function faDate(isoOrDate) {
  const date = isoOrDate instanceof Date ? isoOrDate : parseISO(isoOrDate);
  const jp = jParts(date);
  return `${toFa(jp.d)} ${J_MONTHS[jp.m - 1]} ${toFa(jp.y)}`;
}

function faDateShort(isoOrDate) {
  const date = isoOrDate instanceof Date ? isoOrDate : parseISO(isoOrDate);
  const jp = jParts(date);
  return `${toFa(jp.d)} ${J_MONTHS[jp.m - 1]}`;
}

function faWeekday(isoOrDate) {
  const date = isoOrDate instanceof Date ? isoOrDate : parseISO(isoOrDate);
  return weekdayFormatter.format(date);
}

function faTodayLong() {
  const now = new Date();
  const jp = jParts(now);
  return `${faWeekday(now)}، ${toFa(jp.d)} ${J_MONTHS[jp.m - 1]} ${toFa(jp.y)}`;
}

function faTime(hour, minute = '00') {
  return `${toFa(Number(hour))}:${toFa(String(minute).padStart(2, '0'))}`;
}

function faNowTime() {
  const d = new Date();
  return faTime(d.getHours(), d.getMinutes());
}

function dayDiff(iso) {
  return Math.round((startOfDay(parseISO(iso)) - startOfDay(new Date())) / DAY_MS);
}

function relInfo(iso, done = false) {
  if (done) return { text: 'انجام شد', tone: 'done', days: null };
  const n = dayDiff(iso);
  if (n < 0) return { text: n === -1 ? '۱ روز گذشته' : `${toFa(Math.abs(n))} روز گذشته`, tone: 'overdue', days: n };
  if (n === 0) return { text: 'امروز', tone: 'today', days: 0 };
  if (n === 1) return { text: 'فردا', tone: 'soon', days: 1 };
  if (n <= 3) return { text: `${toFa(n)} روز مانده`, tone: 'soon', days: n };
  if (n <= 7) return { text: `${toFa(n)} روز مانده`, tone: 'week', days: n };
  return { text: `${toFa(n)} روز دیگر`, tone: 'later', days: n };
}

/* تقویم شمسی برای انتخابگر تاریخ (بازه دو سال آینده و ۱۸ ماه گذشته) */
const JALALI_MONTHS = [];
(function buildJalaliCalendar() {
  const today = startOfDay(new Date());
  const start = addDays(today, -560);
  const end = addDays(today, 660);
  let lastKey = null;
  let current = null;
  for (let d = new Date(start); d <= end; d = addDays(d, 1)) {
    const jp = jParts(d);
    const key = `${jp.y}-${String(jp.m).padStart(2, '0')}`;
    if (key !== lastKey) {
      current = { key, y: jp.y, m: jp.m, label: `${J_MONTHS[jp.m - 1]} ${toFa(jp.y)}`, days: [] };
      JALALI_MONTHS.push(current);
      lastKey = key;
    }
    current.days.push({ iso: localISO(d), day: jp.d, col: (d.getDay() + 1) % 7 });
  }
})();

function monthIndexForDate(date = new Date()) {
  const jp = jParts(date);
  const key = `${jp.y}-${String(jp.m).padStart(2, '0')}`;
  const idx = JALALI_MONTHS.findIndex(m => m.key === key);
  return idx >= 0 ? idx : Math.max(0, JALALI_MONTHS.findIndex(m => m.key > key));
}

/* ============================ ذخیره‌سازی محلی ============================ */

const STORAGE_KEY = 'lawny_prototype_v1';

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function writeStored(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (err) {
    return false;
  }
}

function clearStored() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
}

/* ============================ اعلان کوتاه (Toast) ============================ */

const toastUI = { timers: {}, actions: {} };

function showToast(message, options = {}) {
  const root = document.getElementById('toastRoot');
  if (!root) return;
  const id = uid('toast');
  const tone = options.tone || 'default';
  const actionLabel = options.actionLabel || '';
  if (actionLabel && typeof options.onAction === 'function') toastUI.actions[id] = options.onAction;

  const el = document.createElement('div');
  el.className = `toast toast-${tone}`;
  el.dataset.toastId = id;
  el.setAttribute('role', 'status');
  el.innerHTML = `
    <span class="toast-icon">${icon(tone === 'danger' ? 'alert' : 'check-circle')}</span>
    <span class="toast-text">${h(message)}</span>
    ${actionLabel ? `<button type="button" class="toast-action" data-action="toast-action" data-toast-id="${id}">${h(actionLabel)}</button>` : ''}
  `;
  root.appendChild(el);
  requestAnimationFrame(() => el.classList.add('is-visible'));
  toastUI.timers[id] = setTimeout(() => dismissToast(id), options.duration || 4600);
}

function dismissToast(id) {
  const el = document.querySelector(`.toast[data-toast-id="${id}"]`);
  if (!el) return;
  clearTimeout(toastUI.timers[id]);
  delete toastUI.timers[id];
  delete toastUI.actions[id];
  el.classList.remove('is-visible');
  setTimeout(() => el.remove(), 240);
}

/* ============================ قفل اسکرول ============================ */

const FOCUSABLE = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isVisibleLayer(el) {
  return !!(el && !el.hidden);
}

function syncBodyLock() {
  const locked = ['sheetRoot', 'datePickerRoot', 'confirmRoot', 'draftRoot'].some(id => isVisibleLayer(document.getElementById(id)));
  document.documentElement.classList.toggle('no-scroll', locked);
  document.body.classList.toggle('no-scroll', locked);
}

/* ============================ شیت پایه ============================ */

const sheetUI = { current: null, lastFocus: null };

function openSheet(config) {
  sheetUI.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  sheetUI.current = {
    title: config.title || '',
    subtitle: config.subtitle || '',
    body: config.body || '',
    footer: config.footer || '',
    size: config.size || '',
    onMount: config.onMount || null,
    onClose: config.onClose || null
  };
  renderBaseSheet();
  const root = document.getElementById('sheetRoot');
  root.hidden = false;
  syncBodyLock();
  const panel = root.querySelector('.sheet');
  if (panel) panel.focus({ preventScroll: true });
  if (typeof sheetUI.current.onMount === 'function') sheetUI.current.onMount(root);
}

function renderBaseSheet() {
  const cur = sheetUI.current;
  const root = document.getElementById('sheetRoot');
  if (!cur || !root) return;
  const scrollEl = root.querySelector('.sheet-body');
  const prevScroll = scrollEl ? scrollEl.scrollTop : 0;
  root.innerHTML = `
    <div class="sheet-backdrop" data-action="close-sheet"></div>
    <section class="sheet ${cur.size === 'tall' ? 'sheet-tall' : ''} ${cur.size === 'large' ? 'sheet-large' : ''}" role="dialog" aria-modal="true" aria-labelledby="sheetTitle" tabindex="-1">
      <div class="sheet-grab" aria-hidden="true"></div>
      <header class="sheet-head">
        <div class="sheet-heading">
          <h2 id="sheetTitle">${h(cur.title)}</h2>
          ${cur.subtitle ? `<p class="sheet-sub">${h(cur.subtitle)}</p>` : ''}
        </div>
        <button type="button" class="icon-btn sheet-close" data-action="close-sheet" aria-label="بستن">${icon('x')}</button>
      </header>
      <div class="sheet-body">${cur.body}</div>
      ${cur.footer ? `<footer class="sheet-footer">${cur.footer}</footer>` : ''}
    </section>
  `;
  const newScrollEl = root.querySelector('.sheet-body');
  if (newScrollEl) newScrollEl.scrollTop = prevScroll;
}

function refreshSheet() {
  if (!sheetUI.current) return;
  renderBaseSheet();
  const root = document.getElementById('sheetRoot');
  if (typeof sheetUI.current.onMount === 'function') sheetUI.current.onMount(root);
}

function closeSheet(options = {}) {
  const root = document.getElementById('sheetRoot');
  const cur = sheetUI.current;
  if (!root || root.hidden) return;
  closeDatePicker(false);
  root.hidden = true;
  root.innerHTML = '';
  sheetUI.current = null;
  if (!options.keepDatePicker) closeConfirm(false);
  syncBodyLock();
  if (typeof cur?.onClose === 'function') cur.onClose();
  if (sheetUI.lastFocus && document.contains(sheetUI.lastFocus)) {
    sheetUI.lastFocus.focus({ preventScroll: true });
  }
}

/* ============================ انتخابگر تاریخ شمسی ============================ */

const datePickerUI = { open: false, viewIndex: 0, selected: '', onPick: null, title: 'انتخاب تاریخ', lastFocus: null };

function openDatePicker(selectedIso, onPick, title = 'انتخاب تاریخ') {
  const selectedDate = selectedIso ? parseISO(selectedIso) : startOfDay(new Date());
  datePickerUI.open = true;
  datePickerUI.selected = selectedIso || localISO();
  datePickerUI.viewIndex = monthIndexForDate(selectedDate);
  datePickerUI.onPick = onPick;
  datePickerUI.title = title;
  datePickerUI.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const root = document.getElementById('datePickerRoot');
  root.hidden = false;
  renderDatePicker();
  syncBodyLock();
  const panel = root.querySelector('.dp-sheet');
  if (panel) panel.focus({ preventScroll: true });
}

function renderDatePicker() {
  const root = document.getElementById('datePickerRoot');
  if (!root || !datePickerUI.open) return;
  const month = JALALI_MONTHS[datePickerUI.viewIndex];
  const todayIso = localISO();
  const firstCol = month.days[0].col;
  const blanks = Array.from({ length: firstCol }, () => '<span class="dp-blank" aria-hidden="true"></span>').join('');
  const days = month.days.map(d => {
    const isSelected = d.iso === datePickerUI.selected;
    const isToday = d.iso === todayIso;
    const wd = faWeekday(d.iso);
    const jp = jParts(parseISO(d.iso));
    return `<button type="button" class="dp-day ${isSelected ? 'is-selected' : ''} ${isToday ? 'is-today' : ''}" data-action="pick-date" data-iso="${d.iso}" aria-label="${wd} ${toFa(jp.d)} ${J_MONTHS[jp.m - 1]} ${toFa(jp.y)}" aria-pressed="${isSelected}">${toFa(d.day)}</button>`;
  }).join('');
  const canPrev = datePickerUI.viewIndex > 0;
  const canNext = datePickerUI.viewIndex < JALALI_MONTHS.length - 1;
  const quickToday = todayIso;
  const quickTomorrow = localISO(addDays(new Date(), 1));
  const quickWeek = localISO(addDays(new Date(), 7));

  root.innerHTML = `
    <div class="dp-backdrop" data-action="dp-close"></div>
    <section class="dp-sheet" role="dialog" aria-modal="true" aria-label="${h(datePickerUI.title)}" tabindex="-1">
      <div class="dp-head">
        <div class="dp-title">
          <span class="dp-title-icon">${icon('calendar')}</span>
          <div><strong>${h(datePickerUI.title)}</strong><small>${month.label}</small></div>
        </div>
        <button type="button" class="icon-btn" data-action="dp-close" aria-label="بستن">${icon('x')}</button>
      </div>
      <div class="dp-month-nav">
        <button type="button" class="icon-btn dp-nav-next" data-action="dp-next" aria-label="ماه بعد" ${canNext ? '' : 'disabled'}>${icon('chevron-left')}</button>
        <strong class="dp-month-label">${month.label}</strong>
        <button type="button" class="icon-btn dp-nav-prev" data-action="dp-prev" aria-label="ماه قبل" ${canPrev ? '' : 'disabled'}>${icon('chevron-right')}</button>
      </div>
      <div class="dp-weekdays" aria-hidden="true">${J_WEEKDAYS_SHORT.map(d => `<span>${d}</span>`).join('')}</div>
      <div class="dp-grid" role="group" aria-label="${month.label}">${blanks}${days}</div>
      <div class="dp-quick">
        <button type="button" class="chip chip-soft" data-action="pick-date" data-iso="${quickToday}">امروز</button>
        <button type="button" class="chip chip-soft" data-action="pick-date" data-iso="${quickTomorrow}">فردا</button>
        <button type="button" class="chip chip-soft" data-action="pick-date" data-iso="${quickWeek}">هفته بعد</button>
      </div>
    </section>
  `;
}

function closeDatePicker(restoreFocus = true) {
  if (!datePickerUI.open) return;
  const root = document.getElementById('datePickerRoot');
  const last = datePickerUI.lastFocus;
  datePickerUI.open = false;
  datePickerUI.onPick = null;
  if (root) {
    root.hidden = true;
    root.innerHTML = '';
  }
  syncBodyLock();
  if (restoreFocus && last && document.contains(last)) last.focus({ preventScroll: true });
}

function dpGoMonth(delta) {
  const next = datePickerUI.viewIndex + delta;
  if (next < 0 || next >= JALALI_MONTHS.length) return;
  datePickerUI.viewIndex = next;
  renderDatePicker();
}

function dpPick(iso) {
  const cb = datePickerUI.onPick;
  datePickerUI.selected = iso;
  closeDatePicker(false);
  if (typeof cb === 'function') cb(iso);
}

/* ============================ پنجره تأیید ============================ */

const confirmUI = { open: false, config: null, lastFocus: null };

function openConfirm(config) {
  confirmUI.open = true;
  confirmUI.config = Object.assign({ title: '', message: '', confirmLabel: 'تأیید', cancelLabel: 'انصراف', secondaryLabel: '', danger: false }, config || {});
  confirmUI.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const root = document.getElementById('confirmRoot');
  root.hidden = false;
  renderConfirm();
  syncBodyLock();
  requestAnimationFrame(() => {
    const primary = root.querySelector('.confirm-primary');
    if (primary) primary.focus({ preventScroll: true });
  });
}

function renderConfirm() {
  const root = document.getElementById('confirmRoot');
  const c = confirmUI.config;
  if (!root || !c) return;
  root.innerHTML = `
    <div class="confirm-backdrop" data-action="confirm-cancel"></div>
    <section class="confirm-box" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle" aria-describedby="confirmMsg">
      <span class="confirm-icon ${c.danger ? 'is-danger' : ''}">${icon(c.danger ? 'alert' : 'help')}</span>
      <h2 id="confirmTitle">${h(c.title)}</h2>
      <p id="confirmMsg">${h(c.message)}</p>
      <div class="confirm-actions">
        <button type="button" class="btn ${c.danger ? 'btn-danger' : 'btn-primary'} confirm-primary" data-action="confirm-ok">${h(c.confirmLabel)}</button>
        ${c.secondaryLabel ? `<button type="button" class="btn btn-ghost" data-action="confirm-secondary">${h(c.secondaryLabel)}</button>` : ''}
        <button type="button" class="btn btn-quiet" data-action="confirm-cancel">${h(c.cancelLabel)}</button>
      </div>
    </section>
  `;
}

function closeConfirm(restoreFocus = true) {
  if (!confirmUI.open) return;
  const root = document.getElementById('confirmRoot');
  const last = confirmUI.lastFocus;
  confirmUI.open = false;
  confirmUI.config = null;
  if (root) {
    root.hidden = true;
    root.innerHTML = '';
  }
  syncBodyLock();
  if (restoreFocus && last && document.contains(last)) last.focus({ preventScroll: true });
}

/* ============================ مدیریت فوکوس و کلیدها ============================ */

function getTopOverlay() {
  const confirmRoot = document.getElementById('confirmRoot');
  if (isVisibleLayer(confirmRoot)) return { root: confirmRoot, close: () => closeConfirm() };
  const dpRoot = document.getElementById('datePickerRoot');
  if (isVisibleLayer(dpRoot)) return { root: dpRoot, close: () => closeDatePicker() };
  const sheetRoot = document.getElementById('sheetRoot');
  if (isVisibleLayer(sheetRoot)) return { root: sheetRoot, close: () => closeSheet() };
  const draftRoot = document.getElementById('draftRoot');
  if (isVisibleLayer(draftRoot)) return { root: draftRoot, close: () => { if (typeof window.closeDraftSafely === 'function') window.closeDraftSafely(); } };
  return null;
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const top = getTopOverlay();
    if (top) {
      event.preventDefault();
      top.close();
    }
    return;
  }
  if (event.key === 'Tab') {
    const top = getTopOverlay();
    if (!top) return;
    const items = Array.from(top.root.querySelectorAll(FOCUSABLE)).filter(el => el.offsetParent !== null && !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true');
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !top.root.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !top.root.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  }
});
