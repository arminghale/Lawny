/* =========================================================
   لونی — یادآورها، اعلان‌ها، راهنما و انتخاب پرونده
   ========================================================= */

/* ============================ فرم یادآور ============================ */

function openReminderForm(options = {}) {
  const prefill = options.prefill || null;
  const defaultCaseId = prefill?.caseId || options.caseId || state.assistantCaseId ||
    (state.cases.find(c => c.status !== 'closed') || state.cases[0] || {}).id || '';
  const c = getCaseById(defaultCaseId);
  const base = prefill
    ? Object.assign({
        caseId: defaultCaseId, title: '', stageTitle: '', date: offsetDate(1), time: '09:00',
        type: 'followup', repeat: 'once', notify: '1day', channels: { app: true, sms: false },
        priority: 'normal', note: '', source: 'user'
      }, prefill, { channels: Object.assign({ app: true, sms: false }, prefill.channels || {}) })
    : {
        caseId: defaultCaseId, title: '',
        stageTitle: options.stageTitle || (c && getCurrentStage(c) ? getCurrentStage(c).title : ''),
        date: offsetDate(1), time: '09:00', type: 'followup', repeat: 'once', notify: '1day',
        channels: { app: true, sms: false }, priority: 'normal', note: '', source: 'user'
      };
  const editing = !!(prefill && prefill.id);
  ui.reminderForm = { id: editing ? prefill.id : null, data: base, saved: false, onSaved: options.onSaved || null };
  openSheet({
    title: editing ? 'ویرایش یادآور' : 'یادآور جدید',
    subtitle: editing ? 'تاریخ، عنوان یا توضیح را تغییر دهید.' : 'یک کار مهم را ثبت کنید تا سر وقت یادتان بیفتد.',
    body: reminderBodyHtml(),
    footer: reminderFooterHtml(),
    size: 'tall',
    onClose: () => { ui.reminderForm = null; }
  });
}

function openReminderEdit(remId) {
  const rem = state.reminders.find(r => r.id === remId);
  if (!rem) return;
  openReminderForm({ prefill: rem });
}

function reminderBodyHtml() {
  const f = ui.reminderForm;
  if (!f) return '';
  const d = f.data;
  const locked = !!f.id;
  return `<div class="form-stack">
    <div class="field">
      <label for="remCase">این یادآور برای کدام پرونده است؟</label>
      <select id="remCase" ${locked ? 'disabled' : ''}>
        ${state.cases.map(c => `<option value="${c.id}" ${c.id === d.caseId ? 'selected' : ''}>${h(c.title)}</option>`).join('')}
      </select>
      ${locked ? `<p class="field-hint">پرونده این یادآور قابل تغییر نیست.</p>` : ''}
    </div>
    <div class="field">
      <label for="remTitle">عنوان یادآور <span class="req">*</span></label>
      <input id="remTitle" type="text" value="${h(d.title)}" placeholder="مثلاً: ارسال لایحه دفاعیه" autocomplete="off">
      <div class="example-chips">
        ${['ارسال لایحه دفاعیه', 'تماس با موکل', 'پیگیری پرونده', 'جلسه دادگاه'].map(t => `<button type="button" class="chip chip-soft" data-action="rem-title-suggest" data-text="${t}">${t}</button>`).join('')}
      </div>
    </div>
    <div class="field-row">
      <div class="field">
        <label>تاریخ <span class="req">*</span></label>
        <button type="button" class="date-field" data-action="rem-pick-date">${icon('calendar')}<span id="remDateLabel">${faDate(d.date)}</span></button>
      </div>
      <div class="field">
        <label for="remTime">ساعت</label>
        <select id="remTime">${timeOptions(d.time)}</select>
      </div>
    </div>
    <div class="field">
      <label>تکرار</label>
      <div class="seg-options seg-compact" role="radiogroup" aria-label="تکرار یادآور">
        ${Object.entries(REPEAT_LABELS).map(([key, label]) => `<label class="seg-option"><input type="radio" name="remRepeat" value="${key}" ${d.repeat === key ? 'checked' : ''}><span>${label}</span></label>`).join('')}
      </div>
    </div>
    <div class="field">
      <label for="remNotify">چه وقت یادآوری کنم؟</label>
      <select id="remNotify">
        ${Object.entries(NOTIFY_LABELS).map(([key, label]) => `<option value="${key}" ${d.notify === key ? 'selected' : ''}>${label}</option>`).join('')}
      </select>
    </div>
    <div class="field">
      <label>از کجا خبر بدهم؟</label>
      <div class="toggle-grid">
        <label class="toggle-card">
          <input type="checkbox" id="remApp" ${d.channels.app ? 'checked' : ''}>
          <span class="toggle-card-ui">${icon('bell')}<span><strong>اعلان در لونی</strong><small>در بخش اعلان‌ها می‌بینید</small></span></span>
        </label>
        <label class="toggle-card">
          <input type="checkbox" id="remSms" ${d.channels.sms ? 'checked' : ''}>
          <span class="toggle-card-ui">${icon('message')}<span><strong>پیامک</strong><small>در نسخه نمایشی ارسال نمی‌شود</small></span></span>
        </label>
      </div>
    </div>
    <div class="field">
      <label for="remNote">توضیح برای خودتان <span class="opt">اختیاری</span></label>
      <textarea id="remNote" rows="3" placeholder="مثلاً: اصل چک و رسید تحویل را همراه داشته باشم.">${h(d.note)}</textarea>
    </div>
    <p class="form-error" id="remError" role="alert" hidden></p>
  </div>`;
}

function reminderFooterHtml() {
  const f = ui.reminderForm;
  if (!f) return '';
  if (f.id) {
    return `<button type="button" class="btn btn-quiet btn-danger-text" data-action="rem-delete">${icon('trash')} حذف</button>
      ${!f.data.done ? `<button type="button" class="btn btn-soft" data-action="rem-complete">${icon('check')} انجام شد</button>` : ''}
      <button type="button" class="btn btn-primary grow" data-action="rem-save">ذخیره تغییرات</button>`;
  }
  return `<button type="button" class="btn btn-ghost" data-action="close-sheet">انصراف</button>
    <button type="button" class="btn btn-primary grow" data-action="rem-save">${icon('check')} ثبت یادآور</button>`;
}

function remPickDate() {
  if (!ui.reminderForm) return;
  openDatePicker(ui.reminderForm.data.date, iso => {
    if (!ui.reminderForm) return;
    ui.reminderForm.data.date = iso;
    const label = document.getElementById('remDateLabel');
    if (label) label.textContent = faDate(iso);
  }, 'تاریخ یادآور');
}

function saveReminderForm() {
  const f = ui.reminderForm;
  if (!f) return;
  const titleEl = document.getElementById('remTitle');
  const title = titleEl ? titleEl.value.trim() : '';
  if (!title) {
    showFormError('remError', 'برای یادآور یک عنوان کوتاه بنویسید؛ مثلاً «تماس با موکل».');
    focusField('remTitle');
    return;
  }
  const existing = f.id ? state.reminders.find(r => r.id === f.id) : null;
  if (f.id && !existing) return;
  const caseId = f.id ? f.data.caseId : (document.getElementById('remCase')?.value || f.data.caseId);
  const c = getCaseById(caseId);
  if (!c) {
    showFormError('remError', 'پرونده این یادآور پیدا نشد. یک پرونده انتخاب کنید.');
    return;
  }
  const time = document.getElementById('remTime')?.value || f.data.time || '09:00';
  const repeatEl = document.querySelector('input[name="remRepeat"]:checked');
  const notify = document.getElementById('remNotify')?.value || 'none';
  const note = document.getElementById('remNote')?.value.trim() || '';
  const app = !!document.getElementById('remApp')?.checked;
  const sms = !!document.getElementById('remSms')?.checked;
  const type = existing ? existing.type : (f.data.type || 'followup');
  const payload = {
    caseId, title,
    stageTitle: f.data.stageTitle || '',
    date: f.data.date || offsetDate(1),
    time,
    type,
    repeat: repeatEl ? repeatEl.value : 'once',
    notify,
    channels: { app, sms },
    priority: existing ? existing.priority : (type === 'filing' || type === 'hearing' ? 'high' : 'normal'),
    note,
    source: f.data.source || 'user'
  };

  const editing = !!f.id;
  if (editing) Object.assign(existing, payload);
  else state.reminders.push(makeReminder(payload));
  saveState();
  f.saved = true;
  const cb = f.onSaved;
  closeSheet();
  if (typeof cb === 'function') {
    cb(payload);
    return;
  }
  renderApp();
  if (editing) showToast('یادآور به‌روز شد.');
  else if (payload.date === localISO()) showToast('یادآور ثبت شد. امروز در فهرست کارهای شماست.');
  else showToast('یادآور ثبت شد.');
}

function requestDeleteReminder() {
  const f = ui.reminderForm;
  if (!f || !f.id) return;
  const id = f.id;
  const title = f.data.title || 'بدون عنوان';
  openConfirm({
    danger: true,
    title: 'این یادآور حذف شود؟',
    message: `یادآور «${title}» از فهرست کارها حذف می‌شود و دیگر یادآوری نمی‌شود.`,
    confirmLabel: 'بله، حذف کن',
    cancelLabel: 'نه، بماند',
    onConfirm: () => {
      const form = ui.reminderForm;
      if (!form) return;
      form.saved = true;
      state.reminders = state.reminders.filter(r => r.id !== id);
      saveState();
      closeSheet();
      renderApp();
      showToast('یادآور حذف شد.');
    }
  });
}

function completeReminderFromForm() {
  const f = ui.reminderForm;
  if (!f || !f.id) return;
  const id = f.id;
  f.saved = true;
  closeSheet();
  completeReminder(id);
}

/* ============================ انجام‌شدن یادآور ============================ */

function nextRepeatDate(iso, repeat) {
  const base = parseISO(iso);
  if (repeat === 'weekly') return localISO(addDays(base, 7));
  if (repeat === 'monthly') {
    const d = new Date(base);
    const day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + 1);
    const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, lastDay));
    return localISO(d);
  }
  return iso;
}

function completeReminder(remId) {
  const rem = state.reminders.find(r => r.id === remId);
  if (!rem || rem.done) return;
  rem.done = true;
  rem.doneAt = localISO();
  if (rem.repeat && rem.repeat !== 'once') {
    const rest = Object.assign({}, rem);
    delete rest.id; delete rest.done; delete rest.doneAt; delete rest._nextId;
    const nextRem = makeReminder(Object.assign(rest, {
      date: nextRepeatDate(rem.date, rem.repeat), done: false, doneAt: null,
      createdAt: localISO(), source: rem.source || 'user'
    }));
    state.reminders.push(nextRem);
    rem._nextId = nextRem.id;
  }
  saveState();
  renderApp();
  showToast('انجام شد. این کار از فهرست پیش رو برداشته شد.', {
    actionLabel: 'بازگرداندن',
    onAction: () => undoCompleteReminder(remId)
  });
}

function undoCompleteReminder(remId) {
  const rem = state.reminders.find(r => r.id === remId);
  if (!rem) return;
  if (rem._nextId) {
    state.reminders = state.reminders.filter(r => r.id !== rem._nextId);
    delete rem._nextId;
  }
  rem.done = false;
  rem.doneAt = null;
  saveState();
  renderApp();
  showToast('یادآور به فهرست پیش رو برگشت.');
}

function reopenReminder(remId) {
  if (!state.reminders.find(r => r.id === remId)) return;
  undoCompleteReminder(remId);
}

function toggleReminder(remId) {
  const rem = state.reminders.find(r => r.id === remId);
  if (!rem) return;
  if (rem.done) reopenReminder(remId);
  else completeReminder(remId);
}

/* ============================ اعلان‌ها ============================ */

function notificationsBodyHtml() {
  if (!state.notifications.length) {
    return emptyState({ iconName: 'bell', title: 'اعلانی ندارید', text: 'هر وقت مهلت یا خبر مهمی باشد، همین‌جا به شما اطلاع می‌دهیم.' });
  }
  return `<div class="notif-list">
    ${state.notifications.map(n => `<button type="button" class="notif-item ${n.unread ? 'is-unread' : ''}" data-action="open-notification" data-id="${n.id}">
      <span class="tile tile-${n.tone} tile-sm">${icon(n.icon)}</span>
      <span class="notif-text">
        <strong>${h(n.title)}</strong>
        <p>${h(n.body)}</p>
        <small>${icon('clock')} ${h(n.timeLabel)}</small>
      </span>
      ${n.unread ? `<i class="unread-dot" aria-label="خوانده‌نشده"></i>` : ''}
    </button>`).join('')}
  </div>`;
}

function notificationsFooterHtml() {
  const unread = getUnreadNotifications();
  return `<button type="button" class="btn btn-soft grow" data-action="mark-all-read" ${unread ? '' : 'disabled'}>${icon('check')} خواندن همه</button>
    <button type="button" class="btn btn-primary grow" data-action="close-sheet">بستن</button>`;
}

function openNotificationsSheet() {
  const unread = getUnreadNotifications();
  openSheet({
    title: 'اعلان‌ها',
    subtitle: unread ? `${toFa(unread)} اعلان خوانده‌نشده دارید.` : 'همه اعلان‌ها خوانده شده‌اند.',
    body: notificationsBodyHtml(),
    footer: notificationsFooterHtml(),
    size: 'tall'
  });
}

function openNotification(notifId) {
  const n = state.notifications.find(x => x.id === notifId);
  if (!n) return;
  n.unread = false;
  saveState();
  closeSheet();
  const c = n.caseId ? getCaseById(n.caseId) : null;
  if (c) navigate(`#/case/${c.id}/overview`);
  else renderApp();
}

function markAllNotificationsRead() {
  state.notifications.forEach(n => { n.unread = false; });
  saveState();
  if (sheetUI.current) {
    setSheet({
      title: 'اعلان‌ها',
      subtitle: 'همه اعلان‌ها خوانده شده‌اند.',
      body: notificationsBodyHtml(),
      footer: notificationsFooterHtml()
    });
  }
  renderApp();
  showToast('همه اعلان‌ها خوانده شد.');
}

/* ============================ تنظیمات، راهنما، درباره ============================ */

function openPrefsSheet() {
  const s = state.settings || {};
  const rows = [
    { key: 'reminderSameDay', icon: 'bell', label: 'یادآوری در روز موعد', desc: 'صبح روز موعد، کارهای امروز را نشان بده.' },
    { key: 'reminderDayBefore', icon: 'clock', label: 'یادآوری یک روز قبل', desc: 'برای کارهای مهم، یک روز زودتر خبر بده.' },
    { key: 'sms', icon: 'message', label: 'پیامک یادآوری', desc: 'در نسخه نمایشی پیامک ارسال نمی‌شود.' },
    { key: 'weeklyReport', icon: 'mail', label: 'گزارش هفتگی دفتر', desc: 'خلاصه پرونده‌ها و کارهای هفته.' }
  ];
  const body = `<div class="form-stack">
    <p class="sheet-lead">انتخاب کنید لونی چه وقت و از چه راهی به شما خبر بدهد. هر تغییر همان لحظه ذخیره می‌شود.</p>
    ${rows.map(r => `<label class="switch-row">
      <span class="tile tile-emerald tile-sm">${icon(r.icon)}</span>
      <span class="switch-text"><strong>${r.label}</strong><small>${r.desc}</small></span>
      <input type="checkbox" data-change="pref" data-key="${r.key}" ${s[r.key] ? 'checked' : ''}>
      <span class="switch-ui" aria-hidden="true"></span>
    </label>`).join('')}
    <p class="upload-hint">${icon('info')} در نسخه نمایشی اعلان واقعی ارسال نمی‌شود؛ این گزینه‌ها فقط برای نمایش طراحی هستند.</p>
  </div>`;
  openSheet({
    title: 'اعلان‌ها و یادآوری‌ها',
    subtitle: 'انتخاب کنیم چه وقت به شما خبر بدهیم.',
    body,
    footer: `<button type="button" class="btn btn-primary grow" data-action="close-sheet">بستن</button>`
  });
}

function openGuideSheet() {
  const body = `<div class="guide-hero">
      ${brandMark('lg')}
      <div><strong>لونی ساده ساخته شده</strong><p>تا شما روی کار حقوقی تمرکز کنید، نه روی کامپیوتر. این پنج قدم کوتاه، همه چیزی است که لازم دارید.</p></div>
    </div>
    <div class="guide-steps">
      ${GUIDE_STEPS.map(step => `<div class="guide-step">
        <span class="tile tile-${step.tone}">${icon(step.icon)}</span>
        <div><strong>${step.title}</strong><p>${step.text}</p></div>
      </div>`).join('')}
    </div>
    <div class="guide-tip">${icon('sparkles')}<p><strong>یک نکته:</strong> هر جا گیر کردید، همین راهنما یا دستیار لونی یک پیام دورتر است.</p></div>`;
  openSheet({
    title: 'راهنمای استفاده',
    subtitle: 'در کمتر از یک دقیقه یاد بگیرید.',
    body,
    footer: `<button type="button" class="btn btn-primary grow" data-action="close-sheet">${icon('check')} فهمیدم، شروع کنیم</button>`,
    size: 'tall'
  });
}

function openAboutSheet() {
  const body = `<div class="about-hero">
      ${brandMark('lg')}
      <div><strong>لونی</strong><span>دفتر وکالت همراه · نسخه نمایشی ۱.۰</span></div>
    </div>
    <p class="about-lead">لونی یک نمونه طراحی موبایل‌محور برای وکلاست: پرونده‌ها، مدارک، مرحله‌ها، یادآورها و نوشتن پیش‌نویس، همه در یک جای ساده.</p>
    <ul class="about-list">
      <li>${icon('folder')} <span>پرونده‌ها را با اطلاعات کامل و مرحله‌های آماده مدیریت کنید.</span></li>
      <li>${icon('bell')} <span>برای کارهای مهم یادآور بگذارید و نتیجه هر مرحله را ثبت کنید.</span></li>
      <li>${icon('sparkles')} <span>از دستیار بخواهید خلاصه بگوید، یادآور بسازد یا پیش‌نویس اولیه بنویسد.</span></li>
    </ul>
    <div class="about-note">${icon('info')}<p><strong>نسخه نمایشی:</strong> اطلاعات نمونه‌اند و فقط در همین مرورگر ذخیره می‌شوند. دستیار و پیش‌نویس‌ها با قالب‌های آماده و اطلاعات پرونده ساخته می‌شوند و به سرویس هوش مصنوعی بیرونی وصل نیستند.</p></div>`;
  openSheet({
    title: 'درباره لونی',
    subtitle: 'ساده، آرام و همراه وکیل.',
    body,
    footer: `<button type="button" class="btn btn-primary grow" data-action="close-sheet">بستن</button>`,
    size: 'tall'
  });
}

function confirmResetDemo() {
  openConfirm({
    danger: true,
    title: 'داده‌های نمونه بازنشانی شوند؟',
    message: 'همه تغییرهای شما در این مرورگر پاک می‌شود و پرونده‌ها، مدارک و یادآورهای نمونه برمی‌گردند.',
    confirmLabel: 'بله، بازنشانی کن',
    cancelLabel: 'نه، بماند',
    onConfirm: () => {
      clearStored();
      clearTimeout(ui.assistantTimer);
      ui.assistantBusy = false;
      state = seedState();
      ui.caseQuery = '';
      ui.caseFilter = 'all';
      ui.docFilters = {};
      ui.reminderTab = 'open';
      ui.wizard = null; ui.upload = null; ui.reminderForm = null; ui.stageForm = null; ui.editCaseId = null; ui.docSheet = null; ui.casePicker = null;
      ensureChatForCase('case-cheque', true);
      saveState();
      navigate('#/home');
      renderApp();
      showToast('داده‌های نمونه بازنشانی شد.');
    }
  });
}

/* ============================ انتخاب پرونده ============================ */

function openCasePicker(options = {}) {
  ui.casePicker = { onPick: options.onPick || null };
  const list = sortedCaseCards();
  const body = list.length
    ? `<div class="picker-list">
        ${list.map(c => {
          const meta = typeMeta(c);
          const st = caseStatusInfo(c);
          const selected = c.id === options.selectedId;
          return `<button type="button" class="picker-item ${selected ? 'is-selected' : ''}" data-action="pick-case" data-id="${c.id}">
            <span class="tile tile-${meta.accent} tile-sm">${icon(meta.icon)}</span>
            <span class="picker-text"><strong>${h(c.title)}</strong><small>${h(c.client.name)} · ${st.label}</small></span>
            ${selected ? `<span class="picker-check">${icon('check')}</span>` : `<span class="row-go">${icon('chevron-left')}</span>`}
          </button>`;
        }).join('')}
      </div>`
    : emptyState({ iconName: 'folder', title: 'پرونده‌ای ندارید', text: 'اول یک پرونده بسازید، بعد دوباره امتحان کنید.' });
  openSheet({
    title: options.title || 'پرونده موردنظر را انتخاب کنید',
    subtitle: options.subtitle || '',
    body,
    size: 'tall',
    onClose: () => { ui.casePicker = null; }
  });
}

/* ============================ ثبت کنش‌ها ============================ */

registerActions({
  'open-new-reminder': el => openReminderForm({ caseId: el.dataset.case || null, stageTitle: el.dataset.stage || '' }),
  'open-reminder': el => openReminderEdit(el.dataset.id),
  'toggle-reminder': el => toggleReminder(el.dataset.id),
  'rem-pick-date': () => remPickDate(),
  'rem-title-suggest': el => {
    const input = document.getElementById('remTitle');
    if (!input) return;
    input.value = el.dataset.text || '';
    input.focus();
    try { input.setSelectionRange(input.value.length, input.value.length); } catch (err) { /* ignore */ }
  },
  'rem-save': () => saveReminderForm(),
  'rem-delete': () => requestDeleteReminder(),
  'rem-complete': () => completeReminderFromForm(),

  'open-notifications': () => openNotificationsSheet(),
  'open-notification': el => openNotification(el.dataset.id),
  'mark-all-read': () => markAllNotificationsRead(),

  'open-prefs': () => openPrefsSheet(),
  'open-guide': () => openGuideSheet(),
  'open-about': () => openAboutSheet(),
  'reset-demo': () => confirmResetDemo(),

  'pick-case': el => {
    const cb = ui.casePicker ? ui.casePicker.onPick : null;
    const id = el.dataset.id;
    closeSheet();
    if (typeof cb === 'function') cb(id);
  }
});
