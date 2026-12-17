/* =========================================================
   لونی — کنترلر اصلی: وضعیت، مسیرها، رخدادها و راه‌اندازی
   ========================================================= */

const STATE_VERSION = 1;

function loadInitialState() {
  const saved = readStored();
  if (saved && saved.version === STATE_VERSION && Array.isArray(saved.cases) && Array.isArray(saved.reminders)) return saved;
  return seedState();
}

let state = loadInitialState();

let ui = {
  caseQuery: '',
  caseFilter: 'all',
  docFilters: {},
  reminderTab: 'open',
  assistantBusy: false,
  assistantTimer: null,
  refocusComposer: false,
  wizard: null,
  upload: null,
  reminderForm: null,
  stageForm: null,
  editCaseId: null,
  docSheet: null,
  casePicker: null,
  draft: null,
  draftTimers: [],
  storageWarned: false
};

function normalizeState() {
  if (!state.settings) state.settings = { reminderSameDay: true, reminderDayBefore: true, sms: false, weeklyReport: true };
  if (!Array.isArray(state.notifications)) state.notifications = [];
  if (!state.chat || !Array.isArray(state.chat.messages)) state.chat = { caseId: null, messages: [] };
  if (!state.assistantCaseId || !getCaseById(state.assistantCaseId)) {
    const fallback = state.cases.find(c => c.status !== 'closed') || state.cases[0];
    state.assistantCaseId = fallback ? fallback.id : null;
  }
}
normalizeState();

function saveState() {
  const ok = writeStored(state);
  if (!ok && !ui.storageWarned) {
    ui.storageWarned = true;
    showToast('ذخیره‌سازی در مرورگر ممکن نشد. تغییرات فقط تا بستن صفحه می‌مانند.', { tone: 'danger' });
  }
  return ok;
}

/* ============================ مسیرها ============================ */

function parseRoute() {
  const raw = String(location.hash || '').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  const name = parts[0] || 'home';
  if (name === 'cases') return { name: 'cases' };
  if (name === 'case' && parts[1]) {
    const tab = ['overview', 'stages', 'documents', 'reminders'].includes(parts[2]) ? parts[2] : 'overview';
    return { name: 'case', id: decodeURIComponent(parts[1]), tab };
  }
  if (['home', 'assistant', 'reminders', 'profile'].includes(name)) return { name };
  return { name: 'home' };
}

function currentRoute() {
  return parseRoute();
}

function navigate(path) {
  if (location.hash === path) renderApp();
  else location.hash = path;
}

/* ============================ رندر ============================ */

function renderApp() {
  const route = parseRoute();
  const app = document.getElementById('app');
  if (!app) return;
  let html = '';
  if (route.name === 'home') html = viewHome();
  else if (route.name === 'cases') html = viewCases();
  else if (route.name === 'case') html = viewCase(route.id, route.tab);
  else if (route.name === 'assistant') html = viewAssistant();
  else if (route.name === 'reminders') html = viewReminders();
  else if (route.name === 'profile') html = viewProfile();
  app.innerHTML = html;
  app.classList.toggle('is-assistant', route.name === 'assistant');
  renderSidebar(route);
  renderDock(route);
  afterRender(route);
}

function afterRender(route) {
  if (route.name === 'assistant') {
    const sc = document.getElementById('chatScroll');
    if (sc) sc.scrollTop = sc.scrollHeight;
    if (ui.refocusComposer) {
      const input = document.getElementById('chatInput');
      if (input) {
        input.focus({ preventScroll: true });
        try { input.setSelectionRange(input.value.length, input.value.length); } catch (err) { /* ignore */ }
      }
      ui.refocusComposer = false;
    }
  }
}

function onRouteChange() {
  closeDatePicker(false);
  closeConfirm(false);
  if (sheetUI.current) closeSheet();
  renderApp();
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}

/* ============================ کمک‌کننده‌های فرم و شیت ============================ */

function setSheet(config, options = {}) {
  if (!sheetUI.current) return;
  Object.assign(sheetUI.current, config);
  refreshSheet();
  if (options.scrollTop) {
    const body = document.querySelector('#sheetRoot .sheet-body');
    if (body) body.scrollTop = 0;
  }
}

function focusField(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.focus({ preventScroll: false });
  if (typeof el.select === 'function' && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) {
    try { el.setSelectionRange(el.value.length, el.value.length); } catch (err) { /* ignore */ }
  }
}

function showFormError(id, message) {
  const el = document.getElementById(id);
  if (!el) {
    showToast(message, { tone: 'danger' });
    return;
  }
  el.hidden = false;
  el.innerHTML = `${icon('alert')} <span>${h(message)}</span>`;
}

function clearFormError(id) {
  const el = document.getElementById(id);
  if (el) {
    el.hidden = true;
    el.innerHTML = '';
  }
}

function updateCasesListPartial() {
  const wrap = document.getElementById('casesListWrap');
  if (wrap) wrap.innerHTML = casesListHtml();
  const count = document.getElementById('casesCount');
  if (count) count.textContent = casesCountText();
}

function autoGrowChat(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
}

/* ============================ کنش‌های پایه ============================ */

registerActions({
  'toast-action': el => {
    const id = el.dataset.toastId;
    const fn = toastUI.actions[id];
    dismissToast(id);
    if (typeof fn === 'function') fn();
  },
  'close-sheet': () => closeSheet(),
  'set-case-filter': el => {
    ui.caseFilter = el.dataset.filter || 'all';
    renderApp();
  },
  'clear-case-filters': () => {
    ui.caseQuery = '';
    ui.caseFilter = 'all';
    renderApp();
  },
  'set-doc-filter': el => {
    ui.docFilters[el.dataset.case] = el.dataset.filter || 'all';
    renderApp();
  },
  'set-reminder-tab': el => {
    ui.reminderTab = el.dataset.tab || 'open';
    renderApp();
  },
  'dp-close': () => closeDatePicker(),
  'dp-next': () => dpGoMonth(1),
  'dp-prev': () => dpGoMonth(-1),
  'pick-date': el => dpPick(el.dataset.iso),
  'confirm-ok': () => {
    const cfg = confirmUI.config;
    closeConfirm(false);
    if (cfg && typeof cfg.onConfirm === 'function') cfg.onConfirm();
  },
  'confirm-secondary': () => {
    const cfg = confirmUI.config;
    closeConfirm(false);
    if (cfg && typeof cfg.onSecondary === 'function') cfg.onSecondary();
  },
  'confirm-cancel': () => closeConfirm()
});

/* ============================ رخدادها ============================ */

document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#/"]');
  if (anchor) {
    const actionEl = anchor.closest('[data-action]');
    if (actionEl) {
      const fn = ACTION_HANDLERS[actionEl.dataset.action];
      if (fn) fn(actionEl, event);
      return;
    }
    if (anchor.getAttribute('href') === location.hash) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const el = event.target.closest('[data-action]');
  if (!el) return;
  if (el.disabled) return;
  const fn = ACTION_HANDLERS[el.dataset.action];
  if (!fn) return;
  event.preventDefault();
  fn(el, event);
});

document.addEventListener('submit', event => {
  const form = event.target.closest('[data-form]');
  if (!form) return;
  event.preventDefault();
  if (form.dataset.form === 'assistant') {
    const input = document.getElementById('chatInput');
    if (input) sendAssistantMessage(input.value, { fromComposer: true });
  } else if (form.dataset.form === 'draft-refine') {
    const input = document.getElementById('draftRefineInput');
    if (input) applyDraftRefine(input.value);
  }
});

document.addEventListener('input', event => {
  const t = event.target;
  if (!(t instanceof HTMLElement)) return;

  if (t.dataset.input === 'case-search') {
    ui.caseQuery = t.value;
    updateCasesListPartial();
    return;
  }
  if (t.id === 'chatInput') {
    autoGrowChat(t);
    return;
  }
  if (t.id === 'draftInstructions') {
    if (ui.draft) ui.draft.instructions = t.value;
    return;
  }
  if (t.id === 'draftEditor') {
    if (!ui.draft) return;
    ui.draft.draft = t.value;
    ui.draft.lastRefine = '';
    fitDraftEditor(t);
    if (ui.draft.savedDocId) {
      ui.draft.savedDocId = null;
      const btn = document.querySelector('[data-action="draft-save"]');
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${icon('save')} ذخیره تغییرات`;
      }
    }
    const status = document.querySelector('.draft-status');
    if (status) status.innerHTML = '';
  }
});

document.addEventListener('change', event => {
  const t = event.target;
  if (!(t instanceof HTMLElement)) return;

  if (t.id === 'wizardFiles') { handleWizardFiles(t.files); return; }
  if (t.id === 'uploadFiles') { handleUploadFiles(t.files); return; }

  if (t.dataset.change === 'pref') {
    if (!state.settings) state.settings = {};
    state.settings[t.dataset.key] = t.checked;
    saveState();
    return;
  }
  if (t.dataset.change === 'doc-category') {
    const c = getCaseById(t.dataset.case);
    const doc = c && c.documents.find(d => d.id === t.dataset.doc);
    if (doc) {
      doc.category = t.value;
      saveState();
      renderApp();
      showToast('دسته‌بندی مدرک تغییر کرد.');
    }
    return;
  }
  if (t.name === 'draftTone') {
    if (ui.draft) ui.draft.tone = t.value;
    const hint = document.getElementById('draftToneHint');
    if (hint) {
      hint.textContent = t.value === 'simple'
        ? 'زبان خودمانی و کوتاه، مناسب نامه به موکل.'
        : t.value === 'polite'
          ? 'رسمی و محترمانه، مناسب مکاتبه با مراجع و طرف مقابل.'
          : 'زبان رسمی دادگاهی، مناسب تقدیم به دادگاه.';
    }
    return;
  }
  if (t.dataset.change === 'wizard-reminder-toggle') {
    if (!ui.wizard) return;
    ui.wizard.data.reminderOn = t.checked;
    const fields = document.getElementById('wzReminderFields');
    if (fields) fields.hidden = !t.checked;
    return;
  }
  if (t.id === 'remCase') {
    if (!ui.reminderForm) return;
    ui.reminderForm.data.caseId = t.value;
    if (!ui.reminderForm.id) {
      const c = getCaseById(t.value);
      const stage = c ? getCurrentStage(c) : null;
      ui.reminderForm.data.stageTitle = stage ? stage.title : '';
    }
  }
});

document.addEventListener('keydown', event => {
  const t = event.target;
  if (!(t instanceof HTMLElement)) return;
  if (t.id === 'chatInput' && event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    const form = t.closest('form');
    if (form) form.requestSubmit();
  }
});

/* ============================ راه‌اندازی ============================ */

function initApp() {
  if (!location.hash || !/^#\/(home|cases|assistant|reminders|profile|case\/)/.test(location.hash)) {
    history.replaceState(null, '', '#/home');
  }
  window.addEventListener('hashchange', onRouteChange);
  renderApp();
}

initApp();
