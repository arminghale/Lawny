/* =========================================================
   لونی — دستیار هوشمند و کارگاه نوشتن پیش‌نویس
   ========================================================= */

/* ============================ گفتگو با دستیار ============================ */

function ensureChatForCase(caseId, force = false) {
  const c = getCaseById(caseId);
  if (!c) return;
  if (force || !state.chat || state.chat.caseId !== caseId || !Array.isArray(state.chat.messages) || state.chat.messages.length === 0) {
    clearTimeout(ui.assistantTimer);
    ui.assistantBusy = false;
    state.chat = {
      caseId,
      messages: [{ id: uid('msg'), role: 'assistant', text: assistantGreeting(c), time: faNowTime() }]
    };
    saveState();
  }
}

function startNewChat() {
  const c = getCaseById(state.assistantCaseId);
  if (!c) return;
  ensureChatForCase(c.id, true);
  saveState();
  renderApp();
  showToast('گفتگوی جدید شروع شد.');
}

function switchAssistantCase(caseId) {
  const c = getCaseById(caseId);
  if (!c) return;
  const changed = state.assistantCaseId !== caseId;
  state.assistantCaseId = caseId;
  ensureChatForCase(caseId, false);
  saveState();
  renderApp();
  if (changed) showToast(`دستیار حالا درباره پرونده «${c.title}» صحبت می‌کند.`);
}

function sendAssistantMessage(text, options = {}) {
  const clean = String(text || '').trim();
  if (!clean || ui.assistantBusy) return;
  const caseId = state.assistantCaseId;
  const c = getCaseById(caseId);
  if (!c) return;
  ensureChatForCase(caseId);
  const fromComposer = !!options.fromComposer;

  state.chat.messages.push({ id: uid('msg'), role: 'user', text: clean, time: faNowTime() });
  saveState();
  ui.assistantBusy = true;
  ui.refocusComposer = fromComposer;
  if (currentRoute().name !== 'assistant') navigate('#/assistant');
  else renderApp();

  const activeChatCase = state.chat.caseId;
  clearTimeout(ui.assistantTimer);
  ui.assistantTimer = setTimeout(() => {
    const liveCase = getCaseById(state.chat.caseId);
    if (!liveCase || state.chat.caseId !== activeChatCase || !state.chat.messages.length) {
      ui.assistantBusy = false;
      return;
    }
    const reply = buildAssistantReply(clean, liveCase);
    state.chat.messages.push({ id: uid('msg'), role: 'assistant', text: reply.text, time: faNowTime(), action: reply.action || null });
    ui.assistantBusy = false;
    saveState();
    if (currentRoute().name === 'assistant') {
      ui.refocusComposer = fromComposer;
      renderApp();
    }
  }, 760);
}

function confirmAiReminder(msgId) {
  const msg = state.chat.messages.find(m => m.id === msgId);
  if (!msg || !msg.action || msg.action.type !== 'reminder' || msg.action.status !== 'pending') return;
  const payload = msg.action.payload;
  if (!payload || !getCaseById(payload.caseId)) {
    showToast('پرونده این یادآور پیدا نشد.', { tone: 'danger' });
    return;
  }
  state.reminders.push(makeReminder(Object.assign({}, payload)));
  msg.action.status = 'done';
  saveState();
  renderApp();
  showToast('یادآور ثبت شد و به فهرست کارها اضافه شد.', {
    actionLabel: 'مشاهده',
    onAction: () => navigate('#/reminders')
  });
}

function editAiReminder(msgId) {
  const msg = state.chat.messages.find(m => m.id === msgId);
  if (!msg || !msg.action || msg.action.type !== 'reminder' || msg.action.status !== 'pending') return;
  openReminderForm({
    prefill: Object.assign({}, msg.action.payload),
    onSaved: payload => {
      const liveMsg = state.chat.messages.find(m => m.id === msgId);
      if (liveMsg && liveMsg.action && liveMsg.action.status === 'pending') {
        liveMsg.action.status = 'done';
        liveMsg.action.payload = Object.assign({}, liveMsg.action.payload, payload);
        saveState();
      }
      renderApp();
      showToast('یادآور ثبت شد و به فهرست کارها اضافه شد.');
    }
  });
}

/* ============================ کارگاه نوشتن ============================ */

function clearDraftTimers() {
  (ui.draftTimers || []).forEach(id => clearTimeout(id));
  ui.draftTimers = [];
}

function openDraftStudio(options = {}) {
  clearDraftTimers();
  const requestedCase = options.caseId ? getCaseById(options.caseId) : null;
  const c = requestedCase || getCaseById(state.assistantCaseId) ||
    state.cases.find(x => x.status !== 'closed') || state.cases[0] || null;
  const type = DRAFT_TYPES.some(t => t.key === options.docType) ? options.docType : null;
  ui.draft = {
    step: type && c ? 2 : 1,
    caseId: c ? c.id : '',
    docType: type,
    instructions: '',
    tone: 'court',
    draft: '',
    error: '',
    generating: false,
    generationStage: 0,
    refineOpen: false,
    refining: false,
    savedDocId: null,
    lastRefine: '',
    focusRefine: false
  };
  const root = document.getElementById('draftRoot');
  root.hidden = false;
  renderDraft();
  syncBodyLock();
  requestAnimationFrame(() => {
    const modal = root.querySelector('.draft-modal');
    if (modal) modal.focus({ preventScroll: true });
  });
}

function fitDraftEditor(el) {
  const editor = el || document.getElementById('draftEditor');
  if (!editor) return;
  editor.style.height = 'auto';
  editor.style.height = `${Math.max(editor.scrollHeight, 360)}px`;
}

function renderDraft() {
  const root = document.getElementById('draftRoot');
  if (!root || root.hidden || !ui.draft) return;
  root.innerHTML = viewDraft(ui.draft);
  if (ui.draft.step === 3 && !ui.draft.generating) {
    fitDraftEditor();
    if (ui.draft.focusRefine) {
      ui.draft.focusRefine = false;
      const input = document.getElementById('draftRefineInput');
      if (input) input.focus({ preventScroll: true });
    }
  }
}

function closeDraftModal(force = false) {
  const d = ui.draft;
  if (!d) return;
  const editor = document.getElementById('draftEditor');
  if (editor) d.draft = editor.value;
  const unsaved = d.step === 3 && !d.generating && d.draft && !d.savedDocId;
  if (unsaved && !force) {
    openConfirm({
      title: 'پیش‌نویس هنوز ذخیره نشده است',
      message: 'می‌خواهید آن را در مدارک پرونده ذخیره کنید یا بدون ذخیره ببندید؟',
      confirmLabel: 'ذخیره و بستن',
      secondaryLabel: 'بستن بدون ذخیره',
      cancelLabel: 'ادامه ویرایش',
      onConfirm: () => {
        saveDraftToDocs();
        if (ui.draft) closeDraftModal(true);
      },
      onSecondary: () => closeDraftModal(true)
    });
    return;
  }
  clearDraftTimers();
  const root = document.getElementById('draftRoot');
  if (root) {
    root.hidden = true;
    root.innerHTML = '';
  }
  ui.draft = null;
  syncBodyLock();
  renderApp();
}
window.closeDraftSafely = () => closeDraftModal();

function saveDraftToDocs(options = {}) {
  const d = ui.draft;
  if (!d) return false;
  if (d.savedDocId) return true;
  const c = getCaseById(d.caseId);
  if (!c) {
    showToast('پرونده این پیش‌نویس پیدا نشد.', { tone: 'danger' });
    return false;
  }
  const editor = document.getElementById('draftEditor');
  if (editor) d.draft = editor.value;
  if (!String(d.draft || '').trim()) {
    showToast('متنی برای ذخیره وجود ندارد.', { tone: 'danger' });
    return false;
  }
  const category = ['defense', 'complaint', 'notice'].includes(d.docType)
    ? 'pleading'
    : (d.docType === 'letter' || d.docType === 'minutes' ? 'correspondence' : 'other');
  const doc = addCaseDocument(c.id, {
    name: draftTitleFor(d.docType, c),
    category,
    size: new Blob([d.draft]).size,
    uploadedAt: localISO(),
    source: 'ai',
    content: d.draft
  });
  d.savedDocId = doc.id;
  d.lastRefine = '';
  d.refineOpen = false;
  saveState();
  renderDraft();
  renderApp();
  if (!options.silent) {
    const caseId = d.caseId;
    showToast('پیش‌نویس در مدارک پرونده ذخیره شد.', {
      actionLabel: 'مشاهده در مدارک',
      onAction: () => {
        closeDraftModal(true);
        navigate(`#/case/${caseId}/documents`);
      }
    });
  }
  return true;
}

function applyDraftRefine(request) {
  const d = ui.draft;
  if (!d || d.step !== 3 || d.generating || d.refining) return;
  const req = String(request || '').trim();
  if (!req) {
    const input = document.getElementById('draftRefineInput');
    if (input) input.focus();
    return;
  }
  const editor = document.getElementById('draftEditor');
  if (editor) d.draft = editor.value;
  d.refining = true;
  d.lastRefine = '';
  d.refineOpen = true;
  d.focusRefine = false;
  renderDraft();
  const expectedCase = d.caseId;
  ui.draftTimers.push(setTimeout(() => {
    if (!ui.draft || !ui.draft.refining) return;
    if (ui.draft.caseId !== expectedCase) { ui.draft.refining = false; return; }
    const c = getCaseById(ui.draft.caseId);
    if (!c) { ui.draft.refining = false; return; }
    ui.draft.draft = refineDraftText(ui.draft.draft, req, {
      docType: ui.draft.docType, caseItem: c, instructions: ui.draft.instructions, tone: ui.draft.tone
    });
    ui.draft.refining = false;
    ui.draft.savedDocId = null;
    ui.draft.lastRefine = 'متن با درخواست شما به‌روز شد.';
    renderDraft();
  }, 850));
}

async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) { /* fallback below */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (err) {
    return false;
  }
}

function draftGenerate() {
  const d = ui.draft;
  if (!d) return;
  const ta = document.getElementById('draftInstructions');
  const instructions = (ta ? ta.value : d.instructions || '').trim();
  const toneEl = document.querySelector('input[name="draftTone"]:checked');
  d.instructions = instructions;
  d.tone = toneEl ? toneEl.value : (d.tone || 'court');
  if (instructions.length < 8) {
    d.error = 'کمی بیشتر توضیح بدهید که متن درباره چه باشد (حداقل یک جمله کوتاه).';
    renderDraft();
    focusField('draftInstructions');
    return;
  }
  d.error = '';
  d.step = 3;
  d.generating = true;
  d.generationStage = 0;
  d.refineOpen = false;
  d.refining = false;
  d.lastRefine = '';
  d.savedDocId = null;
  renderDraft();
  clearDraftTimers();
  const expectedCase = d.caseId;
  [1, 2, 3].forEach(n => {
    ui.draftTimers.push(setTimeout(() => {
      if (!ui.draft || !ui.draft.generating || ui.draft.caseId !== expectedCase) return;
      ui.draft.generationStage = n;
      renderDraft();
    }, n * 480));
  });
  ui.draftTimers.push(setTimeout(() => {
    if (!ui.draft || !ui.draft.generating || ui.draft.caseId !== expectedCase) return;
    const c = getCaseById(ui.draft.caseId);
    if (!c) {
      closeDraftModal(true);
      return;
    }
    ui.draft.draft = generateDraft({
      docType: ui.draft.docType, caseItem: c, instructions: ui.draft.instructions, tone: ui.draft.tone
    });
    ui.draft.generating = false;
    renderDraft();
  }, 1950));
}

/* ============================ ثبت کنش‌ها ============================ */

registerActions({
  'open-draft': el => openDraftStudio({ caseId: el.dataset.case || null, docType: el.dataset.docType || null }),
  'ask-assistant': el => {
    const id = el.dataset.case;
    if (id && getCaseById(id)) {
      state.assistantCaseId = id;
      ensureChatForCase(id, false);
      saveState();
    }
  },
  'assistant-pick-case': () => openCasePicker({
    selectedId: state.assistantCaseId,
    title: 'دستیار درباره کدام پرونده کمک کند؟',
    subtitle: 'دستیار فقط از اطلاعات پرونده انتخابی استفاده می‌کند.',
    onPick: id => switchAssistantCase(id)
  }),
  'new-chat': () => startNewChat(),
  'ai-quick-prompt': el => sendAssistantMessage(el.dataset.prompt || '', { fromComposer: false }),
  'ai-confirm-reminder': el => confirmAiReminder(el.dataset.msg),
  'ai-edit-reminder': el => editAiReminder(el.dataset.msg),

  'close-draft': () => closeDraftModal(),
  'draft-choose-type': el => {
    const d = ui.draft;
    if (!d) return;
    const type = el.dataset.type;
    if (!DRAFT_TYPES.some(t => t.key === type)) return;
    if (d.docType !== type) d.instructions = '';
    d.docType = type;
    d.error = '';
    d.tone = 'court';
    d.step = 2;
    renderDraft();
  },
  'draft-back-type': () => {
    if (!ui.draft) return;
    ui.draft.step = 1;
    ui.draft.error = '';
    renderDraft();
  },
  'draft-pick-case': () => {
    if (!ui.draft) return;
    openCasePicker({
      selectedId: ui.draft.caseId,
      title: 'پرونده مبنا را انتخاب کنید',
      subtitle: 'دستیار از اطلاعات همین پرونده برای نوشتن استفاده می‌کند.',
      onPick: id => {
        if (!ui.draft) return;
        const changed = ui.draft.caseId !== id;
        ui.draft.caseId = id;
        if (changed && ui.draft.savedDocId) ui.draft.savedDocId = null;
        renderDraft();
      }
    });
  },
  'draft-example': el => {
    const ta = document.getElementById('draftInstructions');
    if (!ta || !ui.draft) return;
    const text = el.dataset.text || '';
    const current = ta.value.trim();
    ta.value = current ? (current.includes(text) ? current : `${current} ${text}`) : text;
    ui.draft.instructions = ta.value;
    ta.focus();
    try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (err) { /* ignore */ }
  },
  'draft-generate': () => draftGenerate(),
  'draft-refine-toggle': () => {
    const d = ui.draft;
    if (!d || d.refining) return;
    d.refineOpen = !d.refineOpen;
    d.focusRefine = d.refineOpen;
    d.lastRefine = '';
    renderDraft();
  },
  'draft-refine-quick': el => applyDraftRefine(el.dataset.request || ''),
  'draft-copy': async () => {
    const d = ui.draft;
    const editor = document.getElementById('draftEditor');
    const text = editor ? editor.value : (d ? d.draft : '');
    if (!text) return;
    const ok = await copyTextToClipboard(text);
    showToast(ok ? 'متن پیش‌نویس کپی شد.' : 'کپی خودکار انجام نشد. متن را انتخاب و دستی کپی کنید.', { tone: ok ? 'default' : 'danger' });
  },
  'draft-save': () => saveDraftToDocs()
});
