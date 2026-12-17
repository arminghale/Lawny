/* =========================================================
   لونی — فرم‌های پرونده: پرونده جدید، مدارک، ویرایش و مراحل
   ========================================================= */

function timeOptions(selected = '09:00') {
  const times = [];
  for (let h = 7; h <= 21; h++) {
    for (const m of ['00', '30']) {
      if (h === 21 && m === '30') break;
      times.push(`${String(h).padStart(2, '0')}:${m}`);
    }
  }
  if (selected && !times.includes(selected)) times.push(selected);
  times.sort();
  return times.map(t => `<option value="${t}" ${t === selected ? 'selected' : ''}>${toFa(Number(t.slice(0, 2)))}:${toFa(t.slice(3))}</option>`).join('');
}

function filesListHtml(files, removeAction) {
  if (!files || !files.length) return '';
  return `<ul class="file-list">
    ${files.map((f, i) => `<li>
      <span class="doc-tile doc-file">${icon('file')}</span>
      <span class="file-text"><strong>${h(f.name)}</strong><small>${formatSize(f.size)}</small></span>
      <button type="button" class="icon-btn icon-btn-sm" data-action="${removeAction}" data-index="${i}" aria-label="حذف ${h(f.name)}">${icon('x')}</button>
    </li>`).join('')}
  </ul>`;
}

/* ============================ پرونده جدید ============================ */

const WIZ_STEPS = [
  { title: 'اطلاعات اصلی', subtitle: 'فقط عنوان و نوع پرونده لازم است.' },
  { title: 'موکل و موضوع', subtitle: 'کمی درباره موکل و موضوع پرونده بدانیم.' },
  { title: 'مراحل و یادآور', subtitle: 'لونی مراحل آماده را برایتان می‌چیند.' },
  { title: 'مدارک', subtitle: 'می‌توانید فعلاً رد کنید و بعداً مدرک اضافه کنید.' }
];

function newWizardState() {
  return {
    step: 1,
    error: '',
    data: {
      title: '', type: '', clientName: '', clientPhone: '', opponent: '', summary: '',
      caseNumber: '', court: '', reminderTitle: '', nextDate: offsetDate(2), nextTime: '09:00', reminderOn: true
    },
    files: []
  };
}

function openNewCaseSheet() {
  ui.wizard = newWizardState();
  openSheet({
    title: `${toFa(1)}. ${WIZ_STEPS[0].title}`,
    subtitle: WIZ_STEPS[0].subtitle,
    body: wizardBodyHtml(),
    footer: wizardFooterHtml(),
    size: 'tall',
    onClose: () => { ui.wizard = null; }
  });
}

function defaultWizardReminderTitle(typeKey) {
  const tpl = STAGE_TEMPLATES[typeKey] || STAGE_TEMPLATES.other;
  return `پیگیری مرحله «${tpl[0].title}»`;
}

function renderWizardStep(options = {}) {
  const w = ui.wizard;
  if (!w) return;
  const info = WIZ_STEPS[w.step - 1] || WIZ_STEPS[0];
  setSheet({
    title: `${toFa(w.step)}. ${info.title}`,
    subtitle: info.subtitle,
    body: wizardBodyHtml(),
    footer: wizardFooterHtml()
  }, { scrollTop: options.scrollTop !== false });
}

function wizardBodyHtml() {
  const w = ui.wizard;
  const d = w.data;
  const errorHtml = w.error ? `<p class="form-error" role="alert">${icon('alert')}<span>${h(w.error)}</span></p>` : '';

  if (w.step === 1) {
    return `<div class="form-stack">
      <div class="field">
        <label for="wzTitle">عنوان پرونده <span class="req">*</span></label>
        <input id="wzTitle" type="text" value="${h(d.title)}" placeholder="مثلاً: مطالبه وجه چک — آقای احمدی" autocomplete="off">
        <p class="field-hint">یک اسم کوتاه که بعداً راحت پیدایش کنید.</p>
      </div>
      <div class="field">
        <label id="wzTypeLabel">این پرونده درباره چیست؟ <span class="req">*</span></label>
        <div class="type-grid" role="group" aria-labelledby="wzTypeLabel">
          ${Object.entries(CASE_TYPES).map(([key, meta]) => `<button type="button" class="type-option ${d.type === key ? 'is-selected' : ''}" data-action="wizard-type" data-type="${key}" aria-pressed="${d.type === key}">
            <span class="tile tile-${meta.accent}">${icon(meta.icon)}</span><strong>${meta.label}</strong>
          </button>`).join('')}
        </div>
        <p class="field-hint">لونی مراحل آماده هر نوع پرونده را به شما پیشنهاد می‌دهد.</p>
      </div>
      ${errorHtml}
    </div>`;
  }

  if (w.step === 2) {
    return `<div class="form-stack">
      <div class="field">
        <label for="wzClient">نام و نام خانوادگی موکل <span class="req">*</span></label>
        <input id="wzClient" type="text" value="${h(d.clientName)}" placeholder="مثلاً: رضا احمدی" autocomplete="off">
      </div>
      <div class="field">
        <label for="wzPhone">شماره تماس موکل <span class="opt">اختیاری</span></label>
        <input id="wzPhone" type="tel" inputmode="tel" value="${h(d.clientPhone)}" placeholder="۰۹۱۲ ...">
      </div>
      <div class="field">
        <label for="wzOpponent">طرف مقابل <span class="opt">اختیاری</span></label>
        <input id="wzOpponent" type="text" value="${h(d.opponent)}" placeholder="نام شخص یا شرکت">
      </div>
      <div class="field">
        <label for="wzSummary">موضوع پرونده را کوتاه توضیح دهید <span class="opt">اختیاری</span></label>
        <textarea id="wzSummary" rows="3" placeholder="مثلاً: موکل یک فقره چک ۱۲۵ میلیونی دارد که وصول نشده است.">${h(d.summary)}</textarea>
        <p class="field-hint">این توضیح به دستیار کمک می‌کند پیش‌نویس دقیق‌تری بنویسد.</p>
      </div>
      ${errorHtml}
    </div>`;
  }

  if (w.step === 3) {
    const typeKey = STAGE_TEMPLATES[d.type] ? d.type : 'other';
    const meta = CASE_TYPES[d.type] || CASE_TYPES.other;
    const tpl = STAGE_TEMPLATES[typeKey];
    return `<div class="form-stack">
      <div class="tpl-preview">
        <div class="tpl-preview-head">
          <span class="tile tile-${meta.accent} tile-sm">${icon(meta.icon)}</span>
          <div><strong>مراحل آماده برای «${meta.label}»</strong><small>بعداً می‌توانید مرحله اضافه کنید یا نتیجه هر مرحله را ثبت کنید.</small></div>
        </div>
        <ol class="tpl-steps">${tpl.map((s, i) => `<li><span>${toFa(i + 1)}</span>${s.title}</li>`).join('')}</ol>
      </div>

      <label class="switch-row">
        <span class="tile tile-amber tile-sm">${icon('bell')}</span>
        <span class="switch-text"><strong>برای قدم بعدی یادآور بگذارم</strong><small>در روز موعد به شما اطلاع می‌دهیم.</small></span>
        <input type="checkbox" id="wzReminderOn" data-change="wizard-reminder-toggle" ${d.reminderOn ? 'checked' : ''}>
        <span class="switch-ui" aria-hidden="true"></span>
      </label>

      <div id="wzReminderFields" class="reminder-fields" ${d.reminderOn ? '' : 'hidden'}>
        <div class="field">
          <label for="wzRemTitle">عنوان یادآور</label>
          <input id="wzRemTitle" type="text" value="${h(d.reminderTitle || defaultWizardReminderTitle(d.type))}">
        </div>
        <div class="field-row">
          <div class="field">
            <label>تاریخ</label>
            <button type="button" class="date-field" data-action="wizard-pick-date">${icon('calendar')}<span id="wzDateLabel">${faDate(d.nextDate)}</span></button>
          </div>
          <div class="field">
            <label for="wzTime">ساعت</label>
            <select id="wzTime">${timeOptions(d.nextTime)}</select>
          </div>
        </div>
      </div>

      <details class="more-details">
        <summary>${icon('file')} اطلاعات تکمیلی پرونده <span>اختیاری</span></summary>
        <div class="more-details-body">
          <div class="field">
            <label for="wzCourt">مرجع رسیدگی</label>
            <input id="wzCourt" type="text" value="${h(d.court)}" placeholder="مثلاً: شعبه ۱۲ دادگاه عمومی حقوقی تهران">
          </div>
          <div class="field">
            <label for="wzNumber">شماره پرونده</label>
            <input id="wzNumber" type="text" value="${h(d.caseNumber)}" placeholder="اگر ثبت شده، وارد کنید">
          </div>
        </div>
      </details>
      ${errorHtml}
    </div>`;
  }

  const typeLabel = (CASE_TYPES[d.type] || CASE_TYPES.other).label;
  const tpl = STAGE_TEMPLATES[d.type] || STAGE_TEMPLATES.other;
  return `<div class="form-stack">
    <label class="dropzone" for="wizardFiles">
      ${icon('upload')}
      <strong>${w.files.length ? 'افزودن فایل بیشتر' : 'انتخاب فایل از دستگاه'}</strong>
      <small>PDF، Word، عکس یا متن · می‌توانید چند فایل را با هم انتخاب کنید</small>
    </label>
    <input id="wizardFiles" class="sr-only" type="file" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,.txt,.rtf">
    ${filesListHtml(w.files, 'wizard-remove-file')}
    <div class="review-box">
      <strong>${icon('bookmarkCheck')} خلاصه پرونده</strong>
      <dl>
        <div><dt>عنوان</dt><dd>${h(d.title)}</dd></div>
        <div><dt>نوع</dt><dd>${typeLabel}</dd></div>
        <div><dt>موکل</dt><dd>${h(d.clientName)}</dd></div>
        <div><dt>مراحل</dt><dd>${toFa(tpl.length)} مرحله آماده</dd></div>
        <div><dt>یادآور</dt><dd>${d.reminderOn ? `${faDate(d.nextDate)} · ساعت ${toFa(Number(String(d.nextTime).slice(0, 2)))}:${toFa(String(d.nextTime).slice(3))}` : 'بدون یادآور'}</dd></div>
        <div><dt>مدارک</dt><dd>${w.files.length ? `${toFa(w.files.length)} فایل` : 'بعداً اضافه می‌کنم'}</dd></div>
      </dl>
    </div>
    <p class="upload-hint">${icon('info')} در نسخه نمایشی فقط نام و اندازه فایل‌ها ذخیره می‌شود، نه محتوای آن‌ها.</p>
  </div>`;
}

function wizardFooterHtml() {
  const step = ui.wizard ? ui.wizard.step : 1;
  if (step === 1) {
    return `<button type="button" class="btn btn-ghost" data-action="close-sheet">انصراف</button>
      <button type="button" class="btn btn-primary grow" data-action="wizard-next">ادامه ${icon('chevron-left')}</button>`;
  }
  if (step === 4) {
    return `<button type="button" class="btn btn-ghost" data-action="wizard-prev">${icon('chevron-right')} مرحله قبل</button>
      <button type="button" class="btn btn-primary grow" data-action="wizard-create">${icon('check')} ساختن پرونده</button>`;
  }
  return `<button type="button" class="btn btn-ghost" data-action="wizard-prev">${icon('chevron-right')} مرحله قبل</button>
    <button type="button" class="btn btn-primary grow" data-action="wizard-next">ادامه ${icon('chevron-left')}</button>`;
}

function syncWizardFields(step) {
  const w = ui.wizard;
  if (!w) return;
  if (step === 1) {
    const title = document.getElementById('wzTitle');
    w.data.title = title ? title.value.trim() : '';
  } else if (step === 2) {
    const client = document.getElementById('wzClient');
    const phone = document.getElementById('wzPhone');
    const opponent = document.getElementById('wzOpponent');
    const summary = document.getElementById('wzSummary');
    w.data.clientName = client ? client.value.trim() : '';
    w.data.clientPhone = phone ? phone.value.trim() : '';
    w.data.opponent = opponent ? opponent.value.trim() : '';
    w.data.summary = summary ? summary.value.trim() : '';
  } else if (step === 3) {
    const on = document.getElementById('wzReminderOn');
    const title = document.getElementById('wzRemTitle');
    const time = document.getElementById('wzTime');
    const court = document.getElementById('wzCourt');
    const number = document.getElementById('wzNumber');
    w.data.reminderOn = on ? on.checked : true;
    w.data.reminderTitle = title ? title.value.trim() : '';
    w.data.nextTime = time ? time.value : w.data.nextTime;
    w.data.court = court ? court.value.trim() : '';
    w.data.caseNumber = number ? number.value.trim() : '';
  }
}

function wizardNext() {
  const w = ui.wizard;
  if (!w) return;
  syncWizardFields(w.step);
  w.error = '';

  if (w.step === 1) {
    if (!w.data.title) {
      w.error = 'عنوان پرونده را بنویسید.';
      renderWizardStep();
      focusField('wzTitle');
      return;
    }
    if (!w.data.type) {
      w.error = 'نوع پرونده را انتخاب کنید تا مراحل مناسب آماده شود.';
      renderWizardStep();
      return;
    }
    w.step = 2;
  } else if (w.step === 2) {
    if (!w.data.clientName) {
      w.error = 'نام و نام خانوادگی موکل را بنویسید.';
      renderWizardStep();
      focusField('wzClient');
      return;
    }
    w.step = 3;
  } else if (w.step === 3) {
    w.step = 4;
  } else {
    return;
  }
  renderWizardStep();
}

function wizardPrev() {
  const w = ui.wizard;
  if (!w || w.step <= 1) return;
  syncWizardFields(w.step);
  w.error = '';
  w.step -= 1;
  renderWizardStep();
}

function wizardPickDate() {
  const w = ui.wizard;
  if (!w) return;
  syncWizardFields(3);
  openDatePicker(w.data.nextDate, iso => {
    if (!ui.wizard) return;
    ui.wizard.data.nextDate = iso;
    const label = document.getElementById('wzDateLabel');
    if (label) label.textContent = faDate(iso);
  }, 'تاریخ یادآور');
}

function handleWizardFiles(fileList) {
  if (!ui.wizard) return;
  const items = Array.from(fileList || []).map(f => ({ name: f.name, size: f.size, type: f.type || '' }));
  if (!items.length) return;
  ui.wizard.files.push(...items);
  renderWizardStep({ scrollTop: false });
}

function createCaseFromWizard() {
  const w = ui.wizard;
  if (!w) return;
  syncWizardFields(3);
  const d = w.data;
  if (!d.title || !d.type || !d.clientName) {
    w.error = 'چند مورد اصلی کامل نیست. لطفاً مرحله‌های قبل را بررسی کنید.';
    renderWizardStep();
    return;
  }
  const templateKey = STAGE_TEMPLATES[d.type] ? d.type : 'other';
  const stages = STAGE_TEMPLATES[templateKey].map((s, i) => ({
    id: uid('st'), title: s.title, description: s.description,
    status: i === 0 ? 'current' : 'upcoming', completedAt: null, result: ''
  }));
  const docs = w.files.map(f => ({
    id: uid('doc'), name: f.name, category: guessDocCategory(f.name), size: f.size,
    uploadedAt: localISO(), source: 'upload'
  }));
  const newCase = {
    id: uid('case'), title: d.title, type: templateKey,
    client: { name: d.clientName, phone: d.clientPhone || '' },
    opponent: d.opponent || '', caseNumber: d.caseNumber || '', court: d.court || '',
    status: 'active', createdAt: localISO(), summary: d.summary || '',
    stages, documents: docs
  };
  state.cases.unshift(newCase);

  if (d.reminderOn) {
    state.reminders.push(makeReminder({
      caseId: newCase.id,
      title: d.reminderTitle || defaultWizardReminderTitle(templateKey),
      stageTitle: stages[0].title,
      date: d.nextDate || offsetDate(2),
      time: d.nextTime || '09:00',
      type: 'followup', repeat: 'once', notify: '1day',
      channels: { app: true, sms: false }, priority: 'normal',
      note: `اولین یادآور پرونده «${newCase.title}».`, source: 'user'
    }));
  }
  saveState();
  ui.caseFilter = 'all';
  ui.caseQuery = '';
  closeSheet();
  navigate(`#/case/${newCase.id}/overview`);
  showToast('پرونده ساخته شد. حالا می‌توانید مدارک را کامل کنید.');
}

/* ============================ افزودن مدرک ============================ */

function openUploadSheet(caseId) {
  const c = getCaseById(caseId);
  if (!c) return;
  ui.upload = { caseId, category: 'other', files: [], error: '' };
  openSheet({
    title: 'افزودن مدرک',
    subtitle: `به پرونده «${c.title}»`,
    body: uploadBodyHtml(),
    footer: uploadFooterHtml(),
    size: 'tall',
    onClose: () => { ui.upload = null; }
  });
}

function uploadBodyHtml() {
  const u = ui.upload;
  if (!u) return '';
  return `<div class="form-stack">
    <div class="field">
      <label id="uploadCatLabel">این مدرک در کدام دسته قرار بگیرد؟</label>
      <div class="cat-grid" role="group" aria-labelledby="uploadCatLabel">
        ${Object.entries(DOC_CATEGORIES).map(([key, cat]) => `<button type="button" class="cat-option ${u.category === key ? 'is-selected' : ''}" data-action="upload-category" data-category="${key}" aria-pressed="${u.category === key}">${icon(cat.icon)}<span>${cat.label}</span></button>`).join('')}
      </div>
    </div>
    <label class="dropzone" for="uploadFiles">
      ${icon('upload')}
      <strong>${u.files.length ? 'افزودن فایل بیشتر' : 'انتخاب فایل از دستگاه'}</strong>
      <small>PDF، Word، عکس یا متن · می‌توانید چند فایل را با هم انتخاب کنید</small>
    </label>
    <input id="uploadFiles" class="sr-only" type="file" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,.txt,.rtf">
    ${filesListHtml(u.files, 'upload-remove')}
    ${u.error ? `<p class="form-error" role="alert">${icon('alert')}<span>${h(u.error)}</span></p>` : ''}
    <p class="upload-hint">${icon('info')} در نسخه نمایشی فقط نام، اندازه و دسته فایل ذخیره می‌شود؛ خود فایل جایی بارگذاری نمی‌شود.</p>
  </div>`;
}

function uploadFooterHtml() {
  const n = ui.upload ? ui.upload.files.length : 0;
  return `<button type="button" class="btn btn-ghost" data-action="close-sheet">انصراف</button>
    <button type="button" class="btn btn-primary grow" data-action="upload-submit">${icon('upload')} ${n ? `افزودن ${toFa(n)} مدرک` : 'افزودن به پرونده'}</button>`;
}

function renderUploadSheet() {
  setSheet({ body: uploadBodyHtml(), footer: uploadFooterHtml() });
}

function handleUploadFiles(fileList) {
  if (!ui.upload) return;
  const items = Array.from(fileList || []).map(f => ({ name: f.name, size: f.size, type: f.type || '' }));
  if (!items.length) return;
  ui.upload.files.push(...items);
  ui.upload.error = '';
  renderUploadSheet();
}

function submitUpload() {
  const u = ui.upload;
  if (!u) return;
  if (!u.files.length) {
    u.error = 'حداقل یک فایل انتخاب کنید تا به پرونده اضافه شود.';
    renderUploadSheet();
    return;
  }
  const caseId = u.caseId;
  u.files.forEach(f => {
    addCaseDocument(caseId, {
      name: f.name, size: f.size, category: u.category,
      uploadedAt: localISO(), source: 'upload'
    });
  });
  const count = u.files.length;
  saveState();
  closeSheet();
  const route = currentRoute();
  if (route.name === 'case' && route.id === caseId && route.tab !== 'documents') {
    navigate(`#/case/${caseId}/documents`);
  } else {
    renderApp();
  }
  showToast(`${toFa(count)} مدرک به پرونده اضافه شد.`);
}

/* ============================ جزئیات مدرک ============================ */

function openDocSheet(caseId, docId) {
  const c = getCaseById(caseId);
  const doc = c ? c.documents.find(d => d.id === docId) : null;
  if (!c || !doc) return;
  ui.docSheet = { caseId, docId };
  openSheet({
    title: doc.source === 'ai' ? 'پیش‌نویس دستیار' : 'جزئیات مدرک',
    subtitle: c.title,
    body: docSheetBodyHtml(c, doc),
    footer: docSheetFooterHtml(doc),
    size: 'tall',
    onClose: () => { ui.docSheet = null; }
  });
}

function docSheetBodyHtml(c, doc) {
  const vis = docVisual(doc);
  const cat = DOC_CATEGORIES[doc.category] || DOC_CATEGORIES.other;
  const ext = docExtension(doc.name);
  const extLabel = ext ? ext.toUpperCase() : (doc.source === 'ai' ? 'متن' : 'فایل');
  const preview = doc.content
    ? `<div class="paper-wrap doc-paper"><div class="paper-preview">${h(doc.content).replace(/\n/g, '<br>')}</div></div>`
    : `<div class="doc-preview">
        <div class="doc-preview-page">
          <div class="doc-preview-top"><span class="doc-preview-seal">${icon('scale')}</span><span class="doc-preview-ext">${h(extLabel)}</span></div>
          <div class="doc-mock-line w-60"></div>
          <div class="doc-mock-line w-90"></div>
          <div class="doc-mock-line w-80"></div>
          <div class="doc-mock-line w-90"></div>
          <div class="doc-mock-line w-50"></div>
          <div class="doc-preview-mark">${icon('eye')} پیش‌نمایش نمایشی</div>
        </div>
      </div>
      <p class="panel-note center">${icon('info')} محتوای فایل‌های بارگذاری‌شده در نسخه نمایشی ذخیره نمی‌شود.</p>`;

  return `<div class="doc-detail">
    <div class="doc-detail-head">
      <span class="doc-tile doc-${vis.cls} doc-tile-lg">${icon(vis.ico)}</span>
      <div class="doc-detail-text">
        <strong>${h(doc.name)}</strong>
        <span>${cat.label} · ${formatSize(doc.size)}</span>
        <small>${icon('calendar')} ${faDate(doc.uploadedAt)}${doc.source === 'ai' ? ' · ساخته‌شده با دستیار' : ''}</small>
      </div>
    </div>
    <div class="field">
      <label for="docCategory">دسته‌بندی مدرک</label>
      <select id="docCategory" data-change="doc-category" data-case="${c.id}" data-doc="${doc.id}">
        ${Object.entries(DOC_CATEGORIES).map(([key, item]) => `<option value="${key}" ${doc.category === key ? 'selected' : ''}>${item.label}</option>`).join('')}
      </select>
      <p class="field-hint">با تغییر دسته، مدرک در همان بخش از پرونده مرتب می‌شود.</p>
    </div>
    ${preview}
  </div>`;
}

function docSheetFooterHtml(doc) {
  return `${doc.content ? `<button type="button" class="btn btn-soft" data-action="doc-download-text">${icon('download')} دانلود متن</button>` : ''}
    <button type="button" class="btn btn-quiet btn-danger-text" data-action="doc-delete">${icon('trash')} حذف</button>
    <button type="button" class="btn btn-primary grow" data-action="close-sheet">بستن</button>`;
}

function sanitizeFileName(name) {
  return String(name || 'پیش‌نویس').replace(/[\\/:*?"<>|]/g, '-').slice(0, 80);
}

function downloadDocText() {
  const info = ui.docSheet;
  const c = info ? getCaseById(info.caseId) : null;
  const doc = c ? c.documents.find(d => d.id === info.docId) : null;
  if (!doc || !doc.content) return;
  const blob = new Blob([doc.content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${sanitizeFileName(doc.name)}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showToast('متن پیش‌نویس دانلود شد.');
}

function requestDeleteDoc() {
  const info = ui.docSheet;
  const c = info ? getCaseById(info.caseId) : null;
  const doc = c ? c.documents.find(d => d.id === info.docId) : null;
  if (!c || !doc) return;
  openConfirm({
    danger: true,
    title: 'این مدرک حذف شود؟',
    message: `مدرک «${doc.name}» از پرونده حذف می‌شود و دیگر در فهرست مدارک دیده نمی‌شود.`,
    confirmLabel: 'بله، حذف کن',
    cancelLabel: 'نه، بماند',
    onConfirm: () => {
      c.documents = c.documents.filter(d => d.id !== doc.id);
      saveState();
      closeSheet();
      renderApp();
      showToast('مدرک حذف شد.');
    }
  });
}

/* ============================ ویرایش پرونده ============================ */

function openEditCaseSheet(caseId) {
  const c = getCaseById(caseId);
  if (!c) return;
  ui.editCaseId = caseId;
  const body = `<div class="form-stack">
    <div class="field">
      <label for="editTitle">عنوان پرونده <span class="req">*</span></label>
      <input id="editTitle" type="text" value="${h(c.title)}" autocomplete="off">
    </div>
    <div class="field-row">
      <div class="field">
        <label for="editType">نوع پرونده</label>
        <select id="editType">${Object.entries(CASE_TYPES).map(([key, meta]) => `<option value="${key}" ${c.type === key ? 'selected' : ''}>${meta.label}</option>`).join('')}</select>
      </div>
      <div class="field">
        <label for="editStatus">وضعیت پرونده</label>
        <select id="editStatus">
          <option value="active" ${c.status === 'active' ? 'selected' : ''}>فعال</option>
          <option value="waiting" ${c.status === 'waiting' ? 'selected' : ''}>در انتظار</option>
          <option value="closed" ${c.status === 'closed' ? 'selected' : ''}>مختوم</option>
        </select>
      </div>
    </div>
    <p class="field-hint">${icon('info')} اگر وضعیت را «مختوم» بگذارید، مرحله‌های باقی‌مانده بسته می‌شوند.</p>
    <div class="field">
      <label for="editClient">نام موکل <span class="req">*</span></label>
      <input id="editClient" type="text" value="${h(c.client.name)}" autocomplete="off">
    </div>
    <div class="field">
      <label for="editPhone">شماره تماس موکل <span class="opt">اختیاری</span></label>
      <input id="editPhone" type="tel" inputmode="tel" value="${h(c.client.phone || '')}">
    </div>
    <div class="field">
      <label for="editOpponent">طرف مقابل <span class="opt">اختیاری</span></label>
      <input id="editOpponent" type="text" value="${h(c.opponent || '')}">
    </div>
    <div class="field">
      <label for="editCourt">مرجع رسیدگی <span class="opt">اختیاری</span></label>
      <input id="editCourt" type="text" value="${h(c.court || '')}">
    </div>
    <div class="field">
      <label for="editNumber">شماره پرونده <span class="opt">اختیاری</span></label>
      <input id="editNumber" type="text" value="${h(c.caseNumber || '')}">
    </div>
    <div class="field">
      <label for="editSummary">موضوع پرونده</label>
      <textarea id="editSummary" rows="4">${h(c.summary || '')}</textarea>
      <p class="field-hint">دستیار برای خلاصه و پیش‌نویس‌ها از همین متن استفاده می‌کند.</p>
    </div>
    <p class="form-error" id="editError" role="alert" hidden></p>
  </div>`;
  const footer = `<button type="button" class="btn btn-ghost" data-action="close-sheet">انصراف</button>
    <button type="button" class="btn btn-primary grow" data-action="edit-save">${icon('check')} ذخیره تغییرات</button>`;
  openSheet({
    title: 'ویرایش اطلاعات پرونده',
    subtitle: c.title,
    body,
    footer,
    size: 'tall',
    onClose: () => { ui.editCaseId = null; }
  });
}

function saveEditCase() {
  const caseId = ui.editCaseId;
  const c = caseId ? getCaseById(caseId) : null;
  if (!c) return;
  const val = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
  const title = val('editTitle');
  const clientName = val('editClient');
  if (!title) { showFormError('editError', 'عنوان پرونده را بنویسید.'); focusField('editTitle'); return; }
  if (!clientName) { showFormError('editError', 'نام موکل را بنویسید.'); focusField('editClient'); return; }

  const prevStatus = c.status;
  const newStatus = val('editStatus') || 'active';
  c.title = title;
  c.type = CASE_TYPES[val('editType')] ? val('editType') : c.type;
  c.status = newStatus;
  c.client = { name: clientName, phone: val('editPhone') };
  c.opponent = val('editOpponent');
  c.court = val('editCourt');
  c.caseNumber = val('editNumber');
  c.summary = val('editSummary');

  if (newStatus === 'closed' && prevStatus !== 'closed') {
    const firstOpen = c.stages.find(s => s.status !== 'done');
    c.reopenStageId = firstOpen ? firstOpen.id : null;
    c.stages.forEach(s => {
      if (s.status !== 'done') {
        s.status = 'done';
        s.completedAt = localISO();
        if (!s.result) s.result = 'پرونده پیش از تکمیل این مرحله مختوم اعلام شد.';
        s.autoClosed = true;
      }
    });
  }
  if (prevStatus === 'closed' && newStatus !== 'closed') {
    const reopenIdx = c.reopenStageId ? c.stages.findIndex(s => s.id === c.reopenStageId) : -1;
    if (reopenIdx >= 0) {
      c.stages.forEach((s, i) => {
        if (i < reopenIdx) { s.status = 'done'; return; }
        if (i === reopenIdx) {
          s.status = 'current';
          s.completedAt = null;
          if (s.autoClosed) { s.result = ''; delete s.autoClosed; }
          return;
        }
        if (s.autoClosed) {
          s.status = 'upcoming';
          s.completedAt = null;
          s.result = '';
          delete s.autoClosed;
        }
      });
      delete c.reopenStageId;
    } else if (!c.stages.some(s => s.status === 'current') && c.stages.length) {
      const last = c.stages[c.stages.length - 1];
      last.status = 'current';
      last.completedAt = null;
    }
  }
  saveState();
  closeSheet();
  renderApp();
  if (newStatus === 'closed' && prevStatus !== 'closed') showToast('پرونده مختوم اعلام شد و مرحله‌های باقی‌مانده بسته شدند.');
  else if (prevStatus === 'closed' && newStatus !== 'closed') showToast('پرونده دوباره فعال شد.');
  else showToast('اطلاعات پرونده به‌روز شد.');
}

/* ============================ مراحل پرونده ============================ */

function openStageSheet(caseId, stageId) {
  const c = getCaseById(caseId);
  const stage = c ? c.stages.find(s => s.id === stageId) : null;
  if (!c || !stage) return;
  if (stage.status === 'upcoming') {
    showToast('این مرحله هنوز فعال نشده است. اول مرحله فعلی را کامل کنید.');
    return;
  }
  const isCurrent = stage.status === 'current';
  ui.stageForm = { caseId, stageId, isCurrent, date: stage.completedAt || localISO(), result: stage.result || '' };
  const body = `<div class="form-stack">
    <div class="stage-sheet-head">
      <span class="tile ${isCurrent ? 'tile-emerald' : 'tile-slate'}">${icon(isCurrent ? 'flag' : 'check')}</span>
      <div>
        <small>${isCurrent ? 'در حال تکمیل مرحله فعلی' : 'مرحله انجام‌شده'}</small>
        <strong>${h(stage.title)}</strong>
        <p>${h(stage.description)}</p>
      </div>
    </div>
    <div class="field">
      <label>تاریخ انجام</label>
      <button type="button" class="date-field" data-action="stage-pick-date">${icon('calendar')}<span id="stageDateLabel">${faDate(ui.stageForm.date)}</span></button>
    </div>
    <div class="field">
      <label for="stageResult">چه اتفاقی افتاد؟ <span class="req">*</span></label>
      <textarea id="stageResult" rows="5" placeholder="مثلاً: لایحه در تاریخ … ارسال شد و رسید آن در سامانه ثبت شد.">${h(ui.stageForm.result)}</textarea>
      <p class="field-hint">این یادداشت در پرونده می‌ماند و در پیش‌نویس‌های بعدی هم به کار می‌آید.</p>
      <div class="example-chips">
        <button type="button" class="chip chip-soft chip-wrap" data-action="stage-preset" data-text="لایحه تنظیم و در سامانه خدمات قضایی ارسال شد و رسید آن در مدارک پرونده ثبت شد.">لایحه ارسال شد</button>
        <button type="button" class="chip chip-soft chip-wrap" data-action="stage-preset" data-text="جلسه برگزار شد و خلاصه آن در صورتجلسه ثبت شد.">جلسه برگزار شد</button>
        <button type="button" class="chip chip-soft chip-wrap" data-action="stage-preset" data-text="ابلاغیه دریافت و به موکل اطلاع داده شد.">ابلاغیه دریافت شد</button>
      </div>
    </div>
    <p class="form-error" id="stageError" role="alert" hidden></p>
  </div>`;
  const footer = `<button type="button" class="btn btn-ghost" data-action="close-sheet">انصراف</button>
    <button type="button" class="btn btn-primary grow" data-action="stage-save">${icon('check')} ${isCurrent ? 'ثبت نتیجه و تکمیل' : 'ذخیره تغییرات'}</button>`;
  openSheet({
    title: isCurrent ? 'ثبت نتیجه مرحله' : 'نتیجه مرحله',
    subtitle: stage.title,
    body, footer, size: 'tall',
    onClose: () => { ui.stageForm = null; }
  });
}

function stagePickDate() {
  if (!ui.stageForm) return;
  openDatePicker(ui.stageForm.date, iso => {
    if (!ui.stageForm) return;
    ui.stageForm.date = iso;
    const label = document.getElementById('stageDateLabel');
    if (label) label.textContent = faDate(iso);
  }, 'تاریخ انجام کار');
}

function applyStagePreset(text) {
  const ta = document.getElementById('stageResult');
  if (!ta) return;
  const current = ta.value.trim();
  ta.value = current ? `${current} ${text}` : text;
  if (ui.stageForm) ui.stageForm.result = ta.value;
  ta.focus();
  try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (err) { /* ignore */ }
}

function saveStageResult() {
  const form = ui.stageForm;
  if (!form) return;
  const c = getCaseById(form.caseId);
  const stage = c ? c.stages.find(s => s.id === form.stageId) : null;
  if (!c || !stage) return;
  const ta = document.getElementById('stageResult');
  const result = ta ? ta.value.trim() : '';
  if (!result) {
    showFormError('stageError', 'نتیجه این مرحله را کوتاه بنویسید تا در پرونده بماند.');
    focusField('stageResult');
    return;
  }
  const wasCurrent = form.isCurrent;
  stage.result = result;
  stage.completedAt = form.date || localISO();
  let advancedTo = null;
  if (wasCurrent) {
    stage.status = 'done';
    const next = c.stages.find(s => s.status === 'upcoming');
    if (next) {
      next.status = 'current';
      advancedTo = next;
    }
  }
  saveState();
  closeSheet();
  renderApp();
  if (wasCurrent) {
    if (advancedTo) showToast(`ثبت شد. مرحله بعد: «${advancedTo.title}»`);
    else showToast(c.status === 'closed' ? 'نتیجه ثبت شد.' : 'همه مرحله‌ها تمام شد. پرونده آماده بستن است.');
  } else {
    showToast('نتیجه مرحله به‌روز شد.');
  }
}

function openAddStageSheet(caseId) {
  const c = getCaseById(caseId);
  if (!c) return;
  const body = `<div class="form-stack">
    <div class="field">
      <label for="addStageTitle">عنوان مرحله <span class="req">*</span></label>
      <input id="addStageTitle" type="text" placeholder="مثلاً: درخواست تجدیدنظر" autocomplete="off">
    </div>
    <div class="field">
      <label for="addStageDesc">توضیح کوتاه <span class="opt">اختیاری</span></label>
      <textarea id="addStageDesc" rows="3" placeholder="در این مرحله چه کاری باید انجام شود؟"></textarea>
    </div>
    <p class="form-error" id="addStageError" role="alert" hidden></p>
  </div>`;
  const footer = `<button type="button" class="btn btn-ghost" data-action="close-sheet">انصراف</button>
    <button type="button" class="btn btn-primary grow" data-action="add-stage-save" data-case="${c.id}">${icon('plus')} افزودن مرحله</button>`;
  openSheet({ title: 'افزودن مرحله دلخواه', subtitle: c.title, body, footer, size: 'tall' });
}

function saveNewStage(caseId) {
  const c = getCaseById(caseId);
  if (!c) return;
  const titleEl = document.getElementById('addStageTitle');
  const descEl = document.getElementById('addStageDesc');
  const title = titleEl ? titleEl.value.trim() : '';
  if (!title) {
    showFormError('addStageError', 'عنوان مرحله را بنویسید.');
    focusField('addStageTitle');
    return;
  }
  const hasCurrent = c.stages.some(s => s.status === 'current');
  c.stages.push({
    id: uid('st'), title,
    description: descEl && descEl.value.trim() ? descEl.value.trim() : 'مرحله دلخواه برای پیگیری این پرونده.',
    status: hasCurrent ? 'upcoming' : 'current',
    completedAt: null, result: ''
  });
  saveState();
  closeSheet();
  renderApp();
  showToast(hasCurrent ? 'مرحله جدید به انتهای مراحل اضافه شد.' : 'مرحله جدید اضافه شد و اکنون فعال است.');
}

/* ============================ ثبت کنش‌ها ============================ */

registerActions({
  'open-new-case': () => openNewCaseSheet(),
  'wizard-type': el => {
    const w = ui.wizard;
    if (!w) return;
    if (w.data.type !== el.dataset.type) w.data.reminderTitle = '';
    w.data.type = el.dataset.type;
    w.error = '';
    const grid = el.parentElement;
    if (grid) {
      grid.querySelectorAll('.type-option').forEach(btn => {
        const on = btn === el;
        btn.classList.toggle('is-selected', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
  },
  'wizard-next': () => wizardNext(),
  'wizard-prev': () => wizardPrev(),
  'wizard-pick-date': () => wizardPickDate(),
  'wizard-remove-file': el => {
    if (!ui.wizard) return;
    ui.wizard.files.splice(Number(el.dataset.index), 1);
    renderWizardStep({ scrollTop: false });
  },
  'wizard-create': () => createCaseFromWizard(),

  'open-upload': el => openUploadSheet(el.dataset.case),
  'upload-category': el => {
    if (!ui.upload) return;
    ui.upload.category = el.dataset.category;
    const grid = el.parentElement;
    if (grid) {
      grid.querySelectorAll('.cat-option').forEach(btn => {
        const on = btn === el;
        btn.classList.toggle('is-selected', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
  },
  'upload-remove': el => {
    if (!ui.upload) return;
    ui.upload.files.splice(Number(el.dataset.index), 1);
    ui.upload.error = '';
    renderUploadSheet();
  },
  'upload-submit': () => submitUpload(),

  'open-doc': el => openDocSheet(el.dataset.case, el.dataset.id),
  'doc-delete': () => requestDeleteDoc(),
  'doc-download-text': () => downloadDocText(),

  'open-edit-case': el => openEditCaseSheet(el.dataset.case),
  'edit-save': () => saveEditCase(),

  'open-stage': el => openStageSheet(el.dataset.case, el.dataset.stage),
  'stage-pick-date': () => stagePickDate(),
  'stage-preset': el => applyStagePreset(el.dataset.text || ''),
  'stage-save': () => saveStageResult(),
  'open-add-stage': el => openAddStageSheet(el.dataset.case),
  'add-stage-save': el => saveNewStage(el.dataset.case)
});
