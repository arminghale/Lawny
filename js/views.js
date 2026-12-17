/* =========================================================
   لونی — نماها و اجزای صفحه
   ========================================================= */

const CASE_FILTERS = [
  { key: 'all', label: 'همه' },
  { key: 'active', label: 'فعال' },
  { key: 'urgent', label: 'فوری' },
  { key: 'waiting', label: 'در انتظار' },
  { key: 'closed', label: 'مختوم' }
];

const REPEAT_LABELS = { once: 'یک‌بار', weekly: 'هفتگی', monthly: 'ماهانه' };
const NOTIFY_LABELS = { none: 'بدون یادآوری قبلی', '1day': 'یک روز قبل', '3days': 'سه روز قبل', week: 'یک هفته قبل' };

function typeMeta(caseItem) {
  return CASE_TYPES[caseItem?.type] || CASE_TYPES.other;
}

function repeatLabel(value) {
  return REPEAT_LABELS[value] || 'یک‌بار';
}

/* ---------------------------------- ناوبری ---------------------------------- */

function renderSidebar(route) {
  const el = document.getElementById('sidebar');
  if (!el) return;
  const active = route.name === 'case' ? 'cases' : route.name;
  const counts = getHomeCounts();
  const unread = getUnreadNotifications();
  const link = (key, href, iconName, label, extra = '') => `
    <a class="side-link ${active === key ? 'is-active' : ''}" href="${href}" ${active === key ? 'aria-current="page"' : ''}>
      <span class="side-icon">${icon(iconName)}</span>
      <span class="side-label">${label}</span>
      ${extra}
    </a>`;
  el.innerHTML = `
    <a class="side-brand" href="#/home" aria-label="لونی، صفحه خانه">
      ${brandMark('md')}
      <span class="side-brand-text"><strong>لونی</strong><small>دفتر وکالت همراه</small></span>
    </a>
    <button type="button" class="side-new" data-action="open-new-case">${icon('plus')} پرونده جدید</button>
    <nav class="side-nav" aria-label="بخش‌های اصلی">
      ${link('home', '#/home', 'home', 'خانه')}
      ${link('cases', '#/cases', 'folder', 'پرونده‌ها', `<span class="side-count">${toFa(counts.activeCases)}</span>`)}
      ${link('assistant', '#/assistant', 'sparkles', 'دستیار هوشمند', '<span class="side-ai-tag">AI</span>')}
      ${link('reminders', '#/reminders', 'calendar', 'سررسیدها', counts.today ? `<span class="side-count side-count-warm">${toFa(counts.today)}</span>` : '')}
      ${link('profile', '#/profile', 'user', 'دفتر من')}
    </nav>
    <div class="side-spacer"></div>
    <div class="side-tip">
      <span class="side-tip-icon">${icon('help')}</span>
      <div><strong>اولین بار است؟</strong><p>راهنمای کوتاه استفاده را ببینید.</p></div>
      <button type="button" class="side-tip-btn" data-action="open-guide">راهنما</button>
    </div>
    <div class="side-user">
      <span class="side-avatar">${PROFILE.initials}</span>
      <div class="side-user-text"><strong>${PROFILE.name}</strong><small>${PROFILE.role}</small></div>
      <a class="side-bell" href="#/profile" data-action="open-notifications" aria-label="اعلان‌ها">${icon('bell')}${unread ? `<i>${toFa(unread)}</i>` : ''}</a>
    </div>
  `;
}

function renderDock(route) {
  const el = document.getElementById('dock');
  if (!el) return;
  const active = route.name === 'case' ? 'cases' : route.name;
  const counts = getHomeCounts();
  const unread = getUnreadNotifications();
  const item = (key, href, iconName, label, badge = '') => `
    <a class="dock-item ${active === key ? 'is-active' : ''}" href="${href}" ${active === key ? 'aria-current="page"' : ''} aria-label="${label}">
      <span class="dock-ico">${icon(iconName)}${badge}</span>
      <span class="dock-label">${label}</span>
    </a>`;
  el.innerHTML = `
    ${item('home', '#/home', 'home', 'خانه')}
    ${item('cases', '#/cases', 'folder', 'پرونده‌ها')}
    <a class="dock-ai ${active === 'assistant' ? 'is-active' : ''}" href="#/assistant" ${active === 'assistant' ? 'aria-current="page"' : ''} aria-label="دستیار هوشمند">
      <span class="dock-ai-orb">${icon('sparkles')}</span>
      <span class="dock-label">دستیار</span>
    </a>
    ${item('reminders', '#/reminders', 'calendar', 'سررسیدها', counts.today ? `<i class="dock-badge">${toFa(counts.today)}</i>` : '')}
    ${item('profile', '#/profile', 'user', 'دفتر من', unread ? `<i class="dock-badge dock-badge-dot" aria-hidden="true"></i>` : '')}
  `;
}

/* ---------------------------------- اجزای مشترک ---------------------------------- */

function pill(text, tone = 'neutral', withDot = false) {
  return `<span class="pill pill-${tone}">${withDot ? '<i></i>' : ''}${h(text)}</span>`;
}

function emptyState({ iconName = 'inbox', title = '', text = '', action = '', tone = 'green' }) {
  return `<div class="empty-state">
    <span class="empty-ico tile tile-${tone}">${icon(iconName)}</span>
    <h3>${h(title)}</h3>
    <p>${h(text)}</p>
    ${action || ''}
  </div>`;
}

function taskCard(rem, opts = {}) {
  const c = getCaseById(rem.caseId);
  const rel = relInfo(rem.date, rem.done);
  const jp = jParts(parseISO(rem.date));
  const context = opts.context || 'global';
  const toneClass = rem.done ? 'done' : rel.tone;
  let metaLine = '';
  if (context === 'case') {
    metaLine = `<span class="task-meta">${icon('clock')} ساعت ${toFa(rem.time)}${rem.stageTitle ? ` · ${h(rem.stageTitle)}` : ''}</span>`;
  } else if (c) {
    metaLine = `<span class="task-meta">${icon('folder')} ${h(c.title)}</span>`;
  }
  return `<article class="task-card ${rem.done ? 'is-done' : ''}" data-tone="${toneClass}">
    <button type="button" class="task-check" data-action="toggle-reminder" data-id="${rem.id}" aria-label="${rem.done ? 'برگرداندن به کارهای باز' : 'علامت‌زدن به‌عنوان انجام‌شده'}" aria-pressed="${rem.done ? 'true' : 'false'}">${rem.done ? icon('check') : ''}</button>
    <div class="date-tile" aria-hidden="true"><strong>${toFa(jp.d)}</strong><span>${J_MONTHS[jp.m - 1]}</span></div>
    <button type="button" class="task-main" data-action="open-reminder" data-id="${rem.id}">
      <span class="task-title">${h(rem.title)}</span>
      ${metaLine}
      <span class="task-foot">
        <span class="rel rel-${toneClass}">${rem.done ? `${icon('check')} انجام شد` : h(rel.text)}</span>
        ${!rem.done && context !== 'case' ? `<span class="channel">${icon('clock')} ${toFa(rem.time)}</span>` : ''}
        ${rem.channels?.sms ? `<span class="channel">${icon('message')} پیامک</span>` : ''}
        ${rem.repeat && rem.repeat !== 'once' ? `<span class="channel">${icon('refresh')} ${repeatLabel(rem.repeat)}</span>` : ''}
      </span>
    </button>
  </article>`;
}

function caseCard(c) {
  const meta = typeMeta(c);
  const prog = getCaseProgress(c);
  const next = getNextReminderForCase(c.id);
  const st = caseStatusInfo(c);
  const closed = c.status === 'closed';
  const rel = next ? relInfo(next.date) : null;
  const dueHtml = next
    ? `<span class="due-chip due-${rel.tone}">${icon('clock')} <span>${h(next.title)} · ${h(rel.text)}</span></span>`
    : `<span class="due-chip due-none">${icon(closed ? 'lock' : 'check-circle')} <span>${closed ? 'بایگانی شده' : 'یادآور بازی نیست'}</span></span>`;
  const stageLine = closed
    ? 'پرونده مختوم'
    : prog.current
      ? `مرحله ${toFa(prog.index + 1)} از ${toFa(prog.total)} · ${h(prog.current.title)}`
      : 'همه مراحل انجام شده';
  return `<a class="case-card accent-${meta.accent} ${closed ? 'is-closed' : ''}" href="#/case/${c.id}/overview" aria-label="باز کردن پرونده ${h(c.title)}">
    <div class="case-card-top">
      <span class="tile tile-${meta.accent}">${icon(meta.icon)}</span>
      ${pill(st.label, st.tone, true)}
    </div>
    <div class="case-card-body">
      <span class="case-type">${meta.label}</span>
      <h3>${h(c.title)}</h3>
      <p class="case-client">${icon('user')} ${h(c.client.name)}</p>
    </div>
    <div class="case-progress">
      <div class="case-progress-top"><span>${stageLine}</span><b>${faPercent(prog.percent)}</b></div>
      <div class="progress-bar"><span style="width:${prog.percent}%"></span></div>
    </div>
    <div class="case-card-foot">
      ${dueHtml}
      <span class="case-go" aria-hidden="true">${icon('chevron-left')}</span>
    </div>
  </a>`;
}

function docVisual(doc) {
  if (doc.source === 'ai') return { cls: 'ai', ico: 'sparkles' };
  const ext = docExtension(doc.name);
  if (ext === 'pdf') return { cls: 'pdf', ico: 'file' };
  if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'heic'].includes(ext)) return { cls: 'img', ico: 'camera' };
  if (['doc', 'docx', 'rtf', 'txt'].includes(ext)) return { cls: 'word', ico: 'file' };
  return { cls: 'file', ico: 'file' };
}

function docRow(doc, caseId) {
  const vis = docVisual(doc);
  const cat = DOC_CATEGORIES[doc.category] || DOC_CATEGORIES.other;
  return `<button type="button" class="doc-row" data-action="open-doc" data-case="${caseId}" data-id="${doc.id}">
    <span class="doc-tile doc-${vis.cls}">${icon(vis.ico)}</span>
    <span class="doc-main">
      <strong>${h(doc.name)}</strong>
      <small>${cat.label} · ${formatSize(doc.size)} · ${faDate(doc.uploadedAt)}</small>
    </span>
    ${doc.source === 'ai' ? `<span class="ai-tag">${icon('sparkles')} دستیار</span>` : `<span class="row-go" aria-hidden="true">${icon('chevron-left')}</span>`}
  </button>`;
}

function infoItem(iconName, label, value, sub = '') {
  return `<div class="info-item">
    <dt>${icon(iconName)} ${label}</dt>
    <dd>${h(value || 'ثبت نشده')}${sub ? `<small>${h(sub)}</small>` : ''}</dd>
  </div>`;
}

/* ---------------------------------- خانه ---------------------------------- */

function sortedCaseCards() {
  const open = state.cases.filter(c => c.status !== 'closed').sort((a, b) => {
    const na = getNextReminderForCase(a.id);
    const nb = getNextReminderForCase(b.id);
    if (na && nb) return `${na.date} ${na.time}`.localeCompare(`${nb.date} ${nb.time}`);
    if (na) return -1;
    if (nb) return 1;
    return b.createdAt.localeCompare(a.createdAt);
  });
  const closed = state.cases.filter(c => c.status === 'closed');
  return [...open, ...closed];
}

function viewHome() {
  const counts = getHomeCounts();
  const unread = getUnreadNotifications();
  const hero = getHeroReminder();
  const heroCase = hero ? getCaseById(hero.caseId) : null;
  const open = getAllOpenReminders();
  const upcoming = open.slice(0, 3);
  const cards = sortedCaseCards().filter(c => c.status !== 'closed').slice(0, 4);
  if (!cards.length) cards.push(...sortedCaseCards().slice(0, 2));

  const greetingLine = state.cases.length === 0
    ? 'بیایید اولین پرونده‌تان را بسازید. فقط چند قدم کوتاه لازم است.'
    : counts.today > 0
      ? `امروز ${toFa(counts.today)} کار در فهرست شماست. یکی‌یکی جلو برویم.`
      : 'امروز کار فوری ندارید. این فرصت خوبی برای رسیدگی به پرونده‌هاست.';

  const heroHtml = hero && heroCase ? `
    <section class="hero-focus" aria-label="مهم‌ترین کار بعدی">
      <div class="hero-focus-content">
        <div class="hero-top">
          <span class="hero-eyebrow"><i></i>${hero.priority === 'high' ? 'مهلت مهم بعدی' : 'کار بعدی شما'}</span>
          <span class="hero-countdown">${icon('clock')} ${h(relInfo(hero.date).text)}</span>
        </div>
        <h2>${h(hero.title)}</h2>
        <p class="hero-subject">${icon('folder')} <span>${h(heroCase.title)}</span></p>
        <p class="hero-meta">${icon('calendar')} ${faWeekday(hero.date)} ${faDate(hero.date)} · ساعت ${toFa(hero.time)}</p>
        <div class="hero-actions">
          <a class="btn btn-cream" href="#/case/${heroCase.id}/overview">مشاهده پرونده</a>
          <button type="button" class="btn btn-glass" data-action="toggle-reminder" data-id="${hero.id}">${icon('check')} انجام شد</button>
        </div>
      </div>
    </section>` : `
    <section class="hero-focus hero-focus-empty" aria-label="وضعیت امروز">
      <div class="hero-focus-content">
        <span class="hero-eyebrow"><i></i>همه چیز مرتب است</span>
        <h2>${state.cases.length ? 'کار مهمی برای امروز ندارید' : 'به لونی خوش آمدید'}</h2>
        <p class="hero-subject"><span>${state.cases.length ? 'می‌توانید پرونده جدید بسازید یا برای کارهای بعدی یادآور بگذارید.' : 'پرونده‌ها، مدارک و یادآورهای دفترتان را یک‌جا و ساده مدیریت کنید.'}</span></p>
        <div class="hero-actions">
          <button type="button" class="btn btn-cream" data-action="open-new-case">${icon('plus')} ساختن پرونده جدید</button>
          <button type="button" class="btn btn-glass" data-action="open-new-reminder">${icon('bell')} یادآور جدید</button>
        </div>
      </div>
    </section>`;

  return `
    <header class="home-head">
      <div class="home-topline">
        <span class="today-chip">${icon('sun')} ${faTodayLong()}</span>
        <div class="head-actions">
          <a class="avatar avatar-sm" href="#/profile" aria-label="حساب کاربری ${PROFILE.name}">${PROFILE.initials}</a>
          <button type="button" class="icon-btn bell-btn" data-action="open-notifications" aria-label="اعلان‌ها${unread ? `، ${toFa(unread)} خوانده‌نشده` : ''}">
            ${icon('bell')}${unread ? `<span class="count-dot">${toFa(unread)}</span>` : ''}
          </button>
        </div>
      </div>
      <div class="home-greeting">
        <h1>سلام، ${PROFILE.shortName}</h1>
        <p>${greetingLine}</p>
      </div>
    </header>

    <div class="home-grid">
      <div class="home-col home-col-main">
        ${heroHtml}

        <div class="quick-grid" aria-label="کارهای سریع">
          <button type="button" class="quick-action" data-action="open-new-case">
            <span class="tile tile-emerald">${icon('plus')}</span>
            <strong>پرونده جدید</strong>
          </button>
          <button type="button" class="quick-action" data-action="open-new-reminder">
            <span class="tile tile-amber">${icon('bell')}</span>
            <strong>یادآور جدید</strong>
          </button>
          <button type="button" class="quick-action" data-action="open-draft">
            <span class="tile tile-violet">${icon('sparkles')}</span>
            <strong>نوشتن با دستیار</strong>
          </button>
        </div>

        <div class="stats-card" aria-label="خلاصه دفتر">
          <div class="stat"><strong>${toFa(counts.activeCases)}</strong><span>پرونده فعال</span></div>
          <div class="stat"><strong class="${counts.today ? 'is-warm' : ''}">${toFa(counts.today)}</strong><span>کار امروز</span></div>
          <div class="stat"><strong>${toFa(counts.week)}</strong><span>سررسید این هفته</span></div>
        </div>

        <section aria-labelledby="homeTasksTitle">
          <div class="section-head">
            <h2 id="homeTasksTitle">کارهای پیش رو</h2>
            <a class="see-all" href="#/reminders">همه ${icon('chevron-left')}</a>
          </div>
          ${upcoming.length
            ? `<div class="task-list">${upcoming.map(r => taskCard(r, { context: 'home' })).join('')}</div>`
            : `<div class="card soft-empty">
                ${icon('check-circle')}
                <div><strong>فهرست امروز خالی است</strong><p>می‌توانید برای کارهای بعدی یادآور بسازید.</p></div>
                <button type="button" class="btn btn-soft btn-sm" data-action="open-new-reminder">ساختن یادآور</button>
              </div>`}
        </section>
      </div>

      <div class="home-col home-col-side">
        <section aria-labelledby="homeCasesTitle">
          <div class="section-head">
            <h2 id="homeCasesTitle">پرونده‌های من</h2>
            <a class="see-all" href="#/cases">همه پرونده‌ها ${icon('chevron-left')}</a>
          </div>
          ${cards.length
            ? `<div class="case-scroll">${cards.map(caseCard).join('')}</div>`
            : emptyState({
                iconName: 'folder', title: 'هنوز پرونده‌ای ندارید',
                text: 'اولین پرونده را با یک نام و مشخصات موکل بسازید.',
                action: `<button type="button" class="btn btn-primary" data-action="open-new-case">${icon('plus')} پرونده جدید</button>`
              })}
        </section>

        <section class="ai-banner" aria-labelledby="homeAiTitle">
          <div class="ai-banner-top">
            <span class="ai-orb">${icon('sparkles')}</span>
            <div>
              <span class="eyebrow">دستیار لونی</span>
              <h2 id="homeAiTitle">برای نوشتن عجله دارید؟</h2>
            </div>
          </div>
          <p>بگویید چه می‌خواهید؛ دستیار از روی اطلاعات پرونده، پیش‌نویس اولیه را آماده می‌کند.</p>
          <div class="ai-banner-actions">
            <a class="btn btn-primary btn-sm" href="#/assistant">${icon('message')} پرسیدن از دستیار</a>
            <button type="button" class="btn btn-soft btn-sm" data-action="open-draft">${icon('pen')} شروع پیش‌نویس</button>
          </div>
        </section>

        <button type="button" class="help-strip" data-action="open-guide">
          <span class="tile tile-emerald">${icon('help')}</span>
          <span class="help-strip-text"><strong>با لونی راحت نیستید؟</strong><small>راهنمای کوتاه استفاده را ببینید؛ کمتر از یک دقیقه.</small></span>
          ${icon('chevron-left')}
        </button>
      </div>
    </div>
  `;
}

/* ---------------------------------- پرونده‌ها ---------------------------------- */

function caseFilterCounts() {
  return {
    all: state.cases.length,
    active: state.cases.filter(c => c.status !== 'closed').length,
    urgent: state.cases.filter(isCaseUrgent).length,
    waiting: state.cases.filter(c => c.status === 'waiting').length,
    closed: state.cases.filter(c => c.status === 'closed').length
  };
}

function getFilteredCases() {
  const filter = ui.caseFilter || 'all';
  const q = normalizeFa(ui.caseQuery || '').toLowerCase();
  return sortedCaseCards().filter(c => {
    if (filter === 'active' && c.status === 'closed') return false;
    if (filter === 'urgent' && !isCaseUrgent(c)) return false;
    if (filter === 'waiting' && c.status !== 'waiting') return false;
    if (filter === 'closed' && c.status !== 'closed') return false;
    if (!q) return true;
    const hay = normalizeFa(`${c.title} ${c.client.name} ${c.caseNumber} ${c.court} ${c.opponent}`).toLowerCase();
    return hay.includes(q);
  });
}

function casesListHtml() {
  const list = getFilteredCases();
  if (!list.length) {
    const hasQuery = !!(ui.caseQuery || '').trim();
    const hasFilter = (ui.caseFilter || 'all') !== 'all';
    return emptyState({
      iconName: hasQuery ? 'search' : 'folder',
      title: hasQuery ? 'پرونده‌ای پیدا نشد' : 'پرونده‌ای در این بخش نیست',
      text: hasQuery ? 'املای عبارت را بررسی کنید یا با عنوان، نام موکل یا شماره پرونده جست‌وجو کنید.' : (hasFilter ? 'فیلتر دیگری را انتخاب کنید یا پرونده جدید بسازید.' : 'برای شروع، اولین پرونده‌تان را بسازید.'),
      action: hasQuery || hasFilter
        ? `<button type="button" class="btn btn-soft" data-action="clear-case-filters">پاک‌کردن جست‌وجو و فیلترها</button>`
        : `<button type="button" class="btn btn-primary" data-action="open-new-case">${icon('plus')} پرونده جدید</button>`
    });
  }
  return `<div class="case-list">${list.map(caseCard).join('')}</div>`;
}

function casesCountText() {
  const n = getFilteredCases().length;
  const total = state.cases.length;
  return (ui.caseQuery || '').trim() || (ui.caseFilter || 'all') !== 'all'
    ? `${toFa(n)} پرونده پیدا شد`
    : `${toFa(total)} پرونده در دفتر شما`;
}

function viewCases() {
  const counts = caseFilterCounts();
  const activeFilter = ui.caseFilter || 'all';
  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">دفتر شما</span>
        <h1>پرونده‌ها</h1>
        <p class="page-sub" id="casesCount">${casesCountText()}</p>
      </div>
      <button type="button" class="btn btn-primary" data-action="open-new-case">${icon('plus')} پرونده جدید</button>
    </div>

    <div class="search-box">
      <span class="search-ico">${icon('search')}</span>
      <label class="sr-only" for="caseSearch">جست‌وجو در پرونده‌ها</label>
      <input id="caseSearch" type="search" data-input="case-search" value="${h(ui.caseQuery || '')}" placeholder="جست‌وجو با عنوان، موکل یا شماره پرونده" autocomplete="off">
    </div>

    <div class="chip-row" role="group" aria-label="فیلتر پرونده‌ها">
      ${CASE_FILTERS.map(f => `<button type="button" class="chip ${activeFilter === f.key ? 'is-active' : ''}" data-action="set-case-filter" data-filter="${f.key}" aria-pressed="${activeFilter === f.key}">${f.label}<span class="chip-count">${toFa(counts[f.key] || 0)}</span></button>`).join('')}
    </div>

    <div id="casesListWrap">${casesListHtml()}</div>
  `;
}

/* ---------------------------------- جزئیات پرونده ---------------------------------- */

function viewCase(caseId, activeTab = 'overview') {
  const c = getCaseById(caseId);
  if (!c) {
    return `<div class="detail-top">
        <a class="icon-btn surface" href="#/cases" aria-label="بازگشت به پرونده‌ها">${icon('chevron-right')}</a>
        <span class="detail-top-title">پرونده پیدا نشد</span><span></span>
      </div>
      ${emptyState({ iconName: 'search', title: 'این پرونده پیدا نشد', text: 'ممکن است حذف شده باشد یا داده‌های نمونه بازنشانی شده باشند.', action: `<a class="btn btn-primary" href="#/cases">بازگشت به پرونده‌ها</a>` })}
    `;
  }
  const meta = typeMeta(c);
  const progress = getCaseProgress(c);
  const st = caseStatusInfo(c);
  const tab = ['overview', 'stages', 'documents', 'reminders'].includes(activeTab) ? activeTab : 'overview';
  const openReminders = getOpenRemindersForCase(c.id);
  const tabLink = (key, label, count = null) => `<a class="tab ${tab === key ? 'is-active' : ''}" href="#/case/${c.id}/${key}" ${tab === key ? 'aria-current="page"' : ''}>${label}${count !== null ? `<span class="tab-count">${toFa(count)}</span>` : ''}</a>`;

  return `
    <div class="detail-top">
      <a class="icon-btn surface" href="#/cases" aria-label="بازگشت به پرونده‌ها">${icon('chevron-right')}</a>
      <span class="detail-top-title">جزئیات پرونده</span>
      <button type="button" class="btn btn-soft btn-sm" data-action="open-edit-case" data-case="${c.id}">${icon('edit')} ویرایش</button>
    </div>

    <section class="hero-case accent-${meta.accent}" aria-labelledby="caseTitle">
      <div class="hero-case-top">
        <span class="hero-type">${icon(meta.icon)} ${meta.label}</span>
        ${pill(st.label, st.tone, true)}
      </div>
      <h1 id="caseTitle">${h(c.title)}</h1>
      <p class="hero-client">${icon('user')} موکل: ${h(c.client.name)}${c.client.phone ? ` · ${h(c.client.phone)}` : ''}</p>
      <div class="hero-case-meta">
        <div class="hero-meta-item"><span>${icon('building')}</span><p><small>مرجع رسیدگی</small><strong>${h(c.court || 'ثبت نشده')}</strong></p></div>
        <div class="hero-meta-item"><span>${icon('file')}</span><p><small>شماره پرونده</small><strong>${h(c.caseNumber || 'ثبت نشده')}</strong></p></div>
      </div>
      <div class="hero-progress">
        <div class="hero-progress-top">
          <span>${progress.current ? `مرحله ${toFa(progress.index + 1)} از ${toFa(progress.total)} · ${h(progress.current.title)}` : 'همه مراحل انجام شده است'}</span>
          <b>${faPercent(progress.percent)}</b>
        </div>
        <div class="progress-bar progress-on-dark"><span style="width:${progress.percent}%"></span></div>
      </div>
    </section>

    <div class="quick-grid quick-grid-case" aria-label="کارهای سریع این پرونده">
      <button type="button" class="quick-action" data-action="open-upload" data-case="${c.id}">
        <span class="tile tile-blue">${icon('upload')}</span><strong>افزودن مدرک</strong>
      </button>
      <button type="button" class="quick-action" data-action="open-new-reminder" data-case="${c.id}" data-stage="${progress.current ? h(progress.current.title) : ''}">
        <span class="tile tile-amber">${icon('bell')}</span><strong>یادآور جدید</strong>
      </button>
      <button type="button" class="quick-action" data-action="open-draft" data-case="${c.id}">
        <span class="tile tile-violet">${icon('sparkles')}</span><strong>نوشتن با دستیار</strong>
      </button>
    </div>

    <nav class="tabs" aria-label="بخش‌های پرونده">
      ${tabLink('overview', 'نمای کلی')}
      ${tabLink('stages', 'مراحل', c.stages.length)}
      ${tabLink('documents', 'مدارک', c.documents.length)}
      ${tabLink('reminders', 'یادآورها', openReminders.length)}
    </nav>

    <div class="tab-panel">
      ${tab === 'overview' ? caseOverviewHtml(c, progress) : ''}
      ${tab === 'stages' ? caseStagesHtml(c, progress) : ''}
      ${tab === 'documents' ? caseDocumentsHtml(c) : ''}
      ${tab === 'reminders' ? caseRemindersHtml(c) : ''}
    </div>
  `;
}

function caseOverviewHtml(c, progress) {
  const stage = progress.current;
  const next = getNextReminderForCase(c.id);
  const rel = next ? relInfo(next.date) : null;
  const recentDocs = c.documents.slice(0, 3);

  const nextCard = stage ? `
    <div class="next-card">
      <div class="next-card-head">
        <span class="eyebrow">${icon('flag')} قدم بعدی پرونده</span>
        <span class="pill pill-brand">مرحله ${toFa(progress.index + 1)}</span>
      </div>
      <h3>${h(stage.title)}</h3>
      <p>${h(stage.description)}</p>
      ${next ? `<button type="button" class="next-rem" data-action="open-reminder" data-id="${next.id}">
          <span class="next-rem-icon">${icon('calendar')}</span>
          <span class="next-rem-text"><small>یادآور این کار</small><strong>${faDate(next.date)} · ساعت ${toFa(next.time)}</strong></span>
          <span class="rel rel-${rel.tone}">${h(rel.text)}</span>
        </button>` : `<div class="next-warn">${icon('bell')} <span>برای این مرحله یادآور ثبت نشده است. با یک یادآور، کار از قلم نمی‌افتد.</span></div>`}
      <div class="next-actions">
        <button type="button" class="btn btn-primary grow" data-action="open-stage" data-case="${c.id}" data-stage="${stage.id}">${icon('check-circle')} ثبت نتیجه و تکمیل</button>
        <button type="button" class="btn btn-soft" data-action="open-new-reminder" data-case="${c.id}" data-stage="${h(stage.title)}">${icon('bell')} یادآور برای این مرحله</button>
      </div>
    </div>
  ` : `
    <div class="next-card is-complete">
      <div class="next-card-head">
        <span class="eyebrow">${icon('flag')} وضعیت پرونده</span>
        <span class="pill pill-success">${icon('check')} کامل</span>
      </div>
      <h3>${c.status === 'closed' ? 'این پرونده مختوم شده است' : 'همه مراحل انجام شده است'}</h3>
      <p>${c.status === 'closed' ? 'برای مشاهده سوابق، مراحل و مدارک را ببینید. اگر کار جدیدی پیش آمد، می‌توانید یادآور بسازید.' : 'می‌توانید نتیجه‌ها را بررسی کنید و در صورت نیاز، پرونده را از دکمه ویرایش مختوم اعلام کنید.'}</p>
      <div class="next-actions">
        <button type="button" class="btn btn-primary grow" data-action="open-edit-case" data-case="${c.id}">${icon('edit')} ویرایش اطلاعات پرونده</button>
      </div>
    </div>
  `;

  return `
    ${nextCard}

    <section class="ai-summary" aria-labelledby="aiSummaryTitle">
      <div class="ai-summary-head">
        <span class="ai-orb ai-orb-sm">${icon('sparkles')}</span>
        <div><h3 id="aiSummaryTitle">خلاصه دستیار</h3><small>از روی اطلاعات پرونده و ${toFa(c.documents.length)} مدرک</small></div>
      </div>
      <p>${h(getCaseSummary(c))}</p>
      <a class="text-link" href="#/assistant" data-action="ask-assistant" data-case="${c.id}">${icon('message')} پرسیدن سؤال از دستیار ${icon('chevron-left')}</a>
    </section>

    <div class="overview-grid">
      <section class="card info-card" aria-labelledby="infoTitle">
        <div class="card-head">
          <h3 id="infoTitle">اطلاعات پرونده</h3>
          <button type="button" class="text-link" data-action="open-edit-case" data-case="${c.id}">${icon('edit')} ویرایش</button>
        </div>
        <dl class="info-grid">
          ${infoItem('user', 'موکل', c.client.name, c.client.phone)}
          ${infoItem('users', 'طرف مقابل', c.opponent || 'ثبت نشده')}
          ${infoItem('building', 'مرجع رسیدگی', c.court || 'ثبت نشده')}
          ${infoItem('file', 'شماره پرونده', c.caseNumber || 'ثبت نشده')}
          ${infoItem('folder', 'نوع پرونده', typeMeta(c).label)}
          ${infoItem('calendar', 'تاریخ تشکیل', faDate(c.createdAt))}
        </dl>
      </section>

      <section class="card docs-preview-card" aria-labelledby="recentDocsTitle">
        <div class="card-head">
          <h3 id="recentDocsTitle">آخرین مدارک</h3>
          <a class="text-link" href="#/case/${c.id}/documents">همه مدارک ${icon('chevron-left')}</a>
        </div>
        ${recentDocs.length
          ? `<div class="doc-list">${recentDocs.map(d => docRow(d, c.id)).join('')}</div>`
          : `<div class="mini-empty"><span class="tile tile-blue">${icon('upload')}</span><div><strong>هنوز مدرکی اضافه نشده</strong><p>عکس، PDF یا فایل Word را به این پرونده اضافه کنید.</p></div><button type="button" class="btn btn-soft btn-sm" data-action="open-upload" data-case="${c.id}">افزودن مدرک</button></div>`}
      </section>
    </div>
  `;
}

function caseStagesHtml(c, progress) {
  const items = c.stages.map((stage, index) => {
    const isDone = stage.status === 'done';
    const isCurrent = stage.status === 'current';
    const isUpcoming = stage.status === 'upcoming';
    const statusLabel = isDone ? 'انجام شد' : isCurrent ? 'مرحله فعلی' : 'در انتظار';
    const statusTone = isDone ? 'success' : isCurrent ? 'brand' : 'neutral';
    return `<article class="tl-item tl-${stage.status}">
      <div class="tl-rail" aria-hidden="true">
        <span class="tl-dot">${isDone ? icon('check') : toFa(index + 1)}</span>
      </div>
      <div class="tl-card">
        <div class="tl-card-head">
          <span class="tl-step">مرحله ${toFa(index + 1)}</span>
          ${pill(statusLabel, statusTone, isCurrent)}
        </div>
        <h3>${h(stage.title)}</h3>
        <p class="tl-desc">${h(stage.description)}</p>
        ${isDone ? (stage.result
          ? `<div class="tl-result"><span>${icon('bookmarkCheck')} نتیجه ثبت‌شده</span><p>${h(stage.result)}</p>${stage.completedAt ? `<time>${icon('calendar')} ${faDate(stage.completedAt)}</time>` : ''}</div>`
          : `<div class="tl-result is-empty"><span>${icon('bookmark')} نتیجه‌ای ثبت نشده است</span></div>`) : ''}
        ${isCurrent ? `<button type="button" class="btn btn-primary btn-sm tl-btn" data-action="open-stage" data-case="${c.id}" data-stage="${stage.id}">${icon('check-circle')} ثبت نتیجه و تکمیل</button>` : ''}
        ${isDone ? `<button type="button" class="text-link tl-link" data-action="open-stage" data-case="${c.id}" data-stage="${stage.id}">${icon('edit')} ${stage.result ? 'ویرایش نتیجه' : 'ثبت نتیجه'}</button>` : ''}
        ${isUpcoming ? `<p class="tl-wait">${icon('clock')} وقتی مرحله‌های قبل تمام شد، این مرحله فعال می‌شود.</p>` : ''}
      </div>
    </article>`;
  }).join('');

  return `
    ${progress.done === progress.total && progress.total > 0 ? `<div class="panel-banner is-success">${icon('check-circle')} <span>همه ${toFa(progress.total)} مرحله این پرونده انجام شده است.</span></div>` : ''}
    <div class="timeline">${items || ''}</div>
    ${!c.stages.length ? emptyState({ iconName: 'layers', title: 'هنوز مرحله‌ای ثبت نشده', text: 'برای این پرونده مرحله دلخواه بسازید تا کارها را قدم‌به‌قدم پیگیری کنید.', action: `<button type="button" class="btn btn-primary" data-action="open-add-stage" data-case="${c.id}">${icon('plus')} افزودن مرحله</button>` }) : ''}
    <button type="button" class="dash-add" data-action="open-add-stage" data-case="${c.id}">${icon('plus')} افزودن مرحله دلخواه</button>
  `;
}

function caseDocumentsHtml(c) {
  const filter = (ui.docFilters && ui.docFilters[c.id]) || 'all';
  const present = new Set(c.documents.map(d => d.category));
  const cats = Object.keys(DOC_CATEGORIES).filter(k => present.has(k));
  const docs = filter === 'all' ? c.documents : c.documents.filter(d => d.category === filter);
  const totalSize = c.documents.reduce((sum, d) => sum + (Number(d.size) || 0), 0);

  return `
    <div class="panel-head">
      <div><h2>مدارک پرونده</h2><p>${toFa(c.documents.length)} فایل · ${formatSize(totalSize)}</p></div>
      <button type="button" class="btn btn-primary btn-sm" data-action="open-upload" data-case="${c.id}">${icon('upload')} افزودن مدرک</button>
    </div>
    ${c.documents.length ? `
      ${cats.length > 1 ? `<div class="chip-row chip-row-compact" role="group" aria-label="دسته‌بندی مدارک">
        <button type="button" class="chip ${filter === 'all' ? 'is-active' : ''}" data-action="set-doc-filter" data-case="${c.id}" data-filter="all" aria-pressed="${filter === 'all'}">همه</button>
        ${cats.map(k => `<button type="button" class="chip ${filter === k ? 'is-active' : ''}" data-action="set-doc-filter" data-case="${c.id}" data-filter="${k}" aria-pressed="${filter === k}">${DOC_CATEGORIES[k].label}</button>`).join('')}
      </div>` : ''}
      <div class="doc-list">
        ${docs.length ? docs.map(d => docRow(d, c.id)).join('') : emptyState({ iconName: 'folder', title: 'در این دسته مدرکی نیست', text: 'دسته دیگری را انتخاب کنید یا مدرک جدیدی اضافه کنید.' })}
      </div>
      <p class="panel-note">${icon('info')} در این نسخه نمایشی فقط مشخصات فایل‌ها ذخیره می‌شود، نه محتوای آن‌ها.</p>
    ` : emptyState({
        iconName: 'upload', title: 'هنوز مدرکی اضافه نشده',
        text: 'دادخواست، وکالت‌نامه، قرارداد، عکس یا هر فایل مرتبط با پرونده را همین‌جا نگه دارید.',
        action: `<button type="button" class="btn btn-primary" data-action="open-upload" data-case="${c.id}">${icon('upload')} افزودن اولین مدرک</button>`
      })}
  `;
}

function caseRemindersHtml(c) {
  const all = getCaseReminders(c.id);
  const open = sortReminders(all.filter(r => !r.done));
  const done = sortReminders(all.filter(r => r.done)).reverse();
  return `
    <div class="panel-head">
      <div><h2>یادآورهای این پرونده</h2><p>${open.length ? `${toFa(open.length)} یادآور باز` : 'همه یادآورها انجام شده'}</p></div>
      <button type="button" class="btn btn-primary btn-sm" data-action="open-new-reminder" data-case="${c.id}">${icon('plus')} یادآور جدید</button>
    </div>
    ${open.length
      ? `<div class="group"><h3 class="group-title">پیش رو</h3><div class="task-list">${open.map(r => taskCard(r, { context: 'case' })).join('')}</div></div>`
      : emptyState({
          iconName: 'bell', title: 'یادآور بازی ندارید',
          text: 'برای مرحله بعدی یا هر کاری که نباید فراموش شود، یادآور بسازید.',
          action: `<button type="button" class="btn btn-primary" data-action="open-new-reminder" data-case="${c.id}">${icon('plus')} ساختن یادآور</button>`
        })}
    ${done.length ? `<div class="group"><h3 class="group-title">انجام‌شده</h3><div class="task-list">${done.map(r => taskCard(r, { context: 'case' })).join('')}</div></div>` : ''}
  `;
}

/* ---------------------------------- سررسیدها ---------------------------------- */

function viewReminders() {
  const tab = ui.reminderTab || 'open';
  const open = getAllOpenReminders();
  const done = sortReminders(state.reminders.filter(r => r.done)).reverse();
  const todayCount = open.filter(r => dayDiff(r.date) <= 0).length;

  const groupOpen = () => {
    const groups = [
      { key: 'now', title: 'امروز و گذشته', items: open.filter(r => dayDiff(r.date) <= 0) },
      { key: 'week', title: 'این هفته', items: open.filter(r => dayDiff(r.date) >= 1 && dayDiff(r.date) <= 7) },
      { key: 'later', title: 'بعدتر', items: open.filter(r => dayDiff(r.date) > 7) }
    ].filter(g => g.items.length);
    return groups.map(g => `<div class="group"><h3 class="group-title">${g.title}<span>${toFa(g.items.length)}</span></h3><div class="task-list">${g.items.map(r => taskCard(r, { context: 'global' })).join('')}</div></div>`).join('');
  };

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">هیچ کاری از قلم نیفتد</span>
        <h1>سررسیدها</h1>
        <p class="page-sub">${todayCount ? `${toFa(todayCount)} کار برای امروز یا گذشته دارید.` : 'کار معوقی ندارید؛ همین‌طور ادامه بدهید.'}</p>
      </div>
      <button type="button" class="btn btn-primary" data-action="open-new-reminder">${icon('plus')} یادآور جدید</button>
    </div>

    <div class="seg-tabs" role="tablist" aria-label="وضعیت یادآورها">
      <button type="button" class="seg-tab ${tab === 'open' ? 'is-active' : ''}" data-action="set-reminder-tab" data-tab="open" role="tab" aria-selected="${tab === 'open'}">پیش رو <span>${toFa(open.length)}</span></button>
      <button type="button" class="seg-tab ${tab === 'done' ? 'is-active' : ''}" data-action="set-reminder-tab" data-tab="done" role="tab" aria-selected="${tab === 'done'}">انجام‌شده <span>${toFa(done.length)}</span></button>
    </div>

    <div class="tab-panel">
      ${tab === 'open'
        ? (open.length ? groupOpen() : emptyState({
            iconName: 'check-circle', title: 'فهرست پیش رو خالی است',
            text: 'همه یادآورها انجام شده‌اند. اگر کار جدیدی دارید، همین حالا ثبت کنید تا خیالتان راحت باشد.',
            action: `<button type="button" class="btn btn-primary" data-action="open-new-reminder">${icon('plus')} ساختن یادآور</button>`
          }))
        : (done.length
            ? `<div class="group"><div class="task-list">${done.map(r => taskCard(r, { context: 'global' })).join('')}</div></div>`
            : emptyState({
                iconName: 'inbox', title: 'هنوز کاری انجام نشده',
                text: 'وقتی یادآوری را انجام دادید، تیک آن را بزنید تا برای همیشه در این بخش بایگانی شود.'
              }))}
    </div>
  `;
}

/* ---------------------------------- دستیار ---------------------------------- */

function chatTextHtml(text) {
  return h(text).replace(/\n/g, '<br>');
}

function renderChatAction(msg) {
  const action = msg.action;
  if (!action) return '';
  const c = getCaseById(action.payload?.caseId || action.caseId || state.assistantCaseId);

  if (action.type === 'reminder') {
    const p = action.payload;
    if (action.status === 'done') {
      return `<div class="ai-card is-done"><div class="ai-done-line">${icon('check-circle')} <span>یادآور «${h(p.title)}» در پرونده ثبت شد.</span></div></div>`;
    }
    return `<div class="ai-card">
      <div class="ai-card-head">
        <span class="tile tile-amber tile-sm">${icon('bell')}</span>
        <div><small>پیشنهاد ثبت یادآور</small><strong>${h(p.title)}</strong></div>
      </div>
      <div class="ai-card-rows">
        <span>${icon('calendar')} ${faDate(p.date)} · ساعت ${toFa(p.time)}</span>
        <span>${icon('clock')} ${relInfo(p.date).text}</span>
        ${c ? `<span>${icon('folder')} ${h(c.title)}</span>` : ''}
      </div>
      <div class="ai-card-actions">
        <button type="button" class="btn btn-primary btn-sm" data-action="ai-confirm-reminder" data-msg="${msg.id}">${icon('check')} بله، ثبت کن</button>
        <button type="button" class="btn btn-soft btn-sm" data-action="ai-edit-reminder" data-msg="${msg.id}">${icon('edit')} ویرایش</button>
      </div>
    </div>`;
  }
  if (action.type === 'openDraft') {
    const meta = DRAFT_TYPES.find(d => d.key === action.docType) || DRAFT_TYPES[5];
    return `<div class="ai-card ai-card-compact">
      <div class="ai-card-actions">
        <button type="button" class="btn btn-primary btn-sm" data-action="open-draft" data-case="${c ? c.id : ''}" data-doc-type="${action.docType || 'custom'}">${icon('pen')} رفتن به کارگاه نوشتن · ${meta.title}</button>
      </div>
    </div>`;
  }
  if (action.type === 'openCase' && c) {
    return `<div class="ai-card ai-card-compact">
      <div class="ai-card-actions">
        <a class="btn btn-soft btn-sm" href="#/case/${c.id}/${action.tab || 'overview'}">${icon('folder')} ${h(action.label || 'باز کردن پرونده')}</a>
      </div>
    </div>`;
  }
  if (action.type === 'quickPrompt') {
    return `<div class="ai-card ai-card-compact">
      <div class="ai-card-actions">
        <button type="button" class="btn btn-soft btn-sm" data-action="ai-quick-prompt" data-prompt="${h(action.prompt)}">${icon('sparkles')} ${h(action.label || 'انجام بده')}</button>
      </div>
    </div>`;
  }
  return '';
}

function renderChatMessage(msg) {
  const isUser = msg.role === 'user';
  const actionHtml = renderChatAction(msg);
  return `<div class="msg-row ${isUser ? 'is-user' : 'is-ai'}">
    ${isUser ? '' : `<span class="msg-avatar" aria-hidden="true">${icon('sparkles')}</span>`}
    <div class="msg-stack">
      <div class="msg-bubble">${chatTextHtml(msg.text)}</div>
      ${actionHtml}
      ${msg.time ? `<span class="msg-time">${h(msg.time)}</span>` : ''}
    </div>
  </div>`;
}

function typingIndicator() {
  return `<div class="msg-row is-ai" aria-label="دستیار در حال نوشتن پاسخ است">
    <span class="msg-avatar" aria-hidden="true">${icon('sparkles')}</span>
    <div class="msg-stack"><div class="msg-bubble typing-bubble"><span></span><span></span><span></span></div></div>
  </div>`;
}

function viewAssistant() {
  const c = getCaseById(state.assistantCaseId) || state.cases.find(x => x.status !== 'closed') || state.cases[0];
  if (!c) {
    return `<div class="page-head"><div><span class="eyebrow">دستیار هوشمند</span><h1>دستیار لونی</h1></div></div>
      ${emptyState({ iconName: 'sparkles', title: 'اول یک پرونده بسازید', text: 'دستیار از روی اطلاعات پرونده کار می‌کند. وقتی پرونده داشته باشید، می‌تواند خلاصه بگوید، یادآور بسازد و پیش‌نویس بنویسد.', action: `<button type="button" class="btn btn-primary" data-action="open-new-case">${icon('plus')} پرونده جدید</button>` })}`;
  }
  state.assistantCaseId = c.id;
  ensureChatForCase(c.id);
  const messages = state.chat.messages;
  const busy = !!ui.assistantBusy;

  return `<div class="assistant-view">
    <header class="assistant-head">
      <div class="assistant-title">
        <span class="ai-orb">${icon('sparkles')}</span>
        <div><h1>دستیار لونی</h1><p><i class="online-dot"></i> همراه شما در این پرونده</p></div>
      </div>
      <button type="button" class="btn btn-soft btn-sm" data-action="new-chat" aria-label="شروع گفتگوی جدید">${icon('refresh')} گفتگوی جدید</button>
    </header>

    <button type="button" class="context-picker" data-action="assistant-pick-case" aria-label="تغییر پرونده دستیار">
      <span class="tile tile-emerald">${icon('folder')}</span>
      <span class="context-text"><small>درباره این پرونده</small><strong>${h(c.title)}</strong></span>
      <span class="context-change">تغییر ${icon('chevron-down')}</span>
    </button>

    <div class="chat-scroll" id="chatScroll" role="log" aria-live="polite" aria-label="گفتگو با دستیار">
      <div class="chat-day">امروز</div>
      ${messages.map(renderChatMessage).join('')}
      ${busy ? typingIndicator() : ''}
    </div>

    <div class="chat-bottom">
      <div class="chat-suggestions" aria-label="پیشنهادهای سریع">
        ${ASSISTANT_PROMPTS.map(p => `<button type="button" class="suggest-chip" data-action="ai-quick-prompt" data-prompt="${h(p.text)}" ${busy ? 'disabled' : ''}>${icon(p.icon)} ${p.label}</button>`).join('')}
      </div>
      <form class="chat-composer" data-form="assistant">
        <label class="sr-only" for="chatInput">پیام به دستیار</label>
        <textarea id="chatInput" rows="1" placeholder="مثلاً: قدم بعدی این پرونده چیست؟" ${busy ? 'disabled' : ''}></textarea>
        <button type="submit" class="send-btn" aria-label="ارسال پیام" ${busy ? 'disabled' : ''}>${icon('send')}</button>
      </form>
      <p class="chat-disclaimer">${icon('info')} پاسخ‌های دستیار راهنمای اولیه است؛ متن‌ها را قبل از استفاده بازبینی کنید.</p>
    </div>
  </div>`;
}

/* ---------------------------------- دفتر من ---------------------------------- */

function viewProfile() {
  const counts = getHomeCounts();
  const docsCount = state.cases.reduce((sum, c) => sum + c.documents.length, 0);
  const doneStages = state.cases.reduce((sum, c) => sum + c.stages.filter(s => s.status === 'done').length, 0);
  const openReminders = getAllOpenReminders().length;

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">حساب شما</span>
        <h1>دفتر من</h1>
        <p class="page-sub">اطلاعات و تنظیمات ساده دفتر شما</p>
      </div>
    </div>

    <section class="profile-card" aria-label="مشخصات وکیل">
      <div class="profile-main">
        <span class="profile-avatar">${PROFILE.initials}</span>
        <div class="profile-text">
          <h2>${PROFILE.name}</h2>
          <p>${PROFILE.role}</p>
          <span class="profile-office">${icon('building')} ${PROFILE.office}</span>
        </div>
      </div>
      <div class="profile-foot">
        <span>${icon('phone')} ${PROFILE.phone}</span>
        <span class="pill pill-on-dark">نسخه نمایشی</span>
      </div>
    </section>

    <div class="stats-card stats-four" aria-label="خلاصه فعالیت">
      <div class="stat"><strong>${toFa(counts.activeCases)}</strong><span>پرونده فعال</span></div>
      <div class="stat"><strong>${toFa(docsCount)}</strong><span>مدرک</span></div>
      <div class="stat"><strong>${toFa(openReminders)}</strong><span>یادآور باز</span></div>
      <div class="stat"><strong>${toFa(doneStages)}</strong><span>مرحله انجام‌شده</span></div>
    </div>

    <div class="profile-grid">
      <section class="menu-card" aria-label="راهنما و تنظیمات">
        <button type="button" class="menu-row" data-action="open-guide">
          <span class="tile tile-emerald">${icon('help')}</span>
          <span class="menu-text"><strong>راهنمای استفاده</strong><small>در یک دقیقه یاد بگیرید</small></span>
          <span class="row-go">${icon('chevron-left')}</span>
        </button>
        <button type="button" class="menu-row" data-action="open-prefs">
          <span class="tile tile-amber">${icon('bell')}</span>
          <span class="menu-text"><strong>اعلان‌ها و یادآوری‌ها</strong><small>انتخاب کنیم چه وقت به شما خبر بدهیم</small></span>
          <span class="row-go">${icon('chevron-left')}</span>
        </button>
      </section>

      <section class="menu-card" aria-label="درباره لونی و داده‌ها">
        <button type="button" class="menu-row" data-action="open-about">
          <span class="tile tile-blue">${icon('info')}</span>
          <span class="menu-text"><strong>درباره لونی</strong><small>نسخه نمایشی ۱.۰</small></span>
          <span class="row-go">${icon('chevron-left')}</span>
        </button>
        <button type="button" class="menu-row menu-row-danger" data-action="reset-demo">
          <span class="tile tile-rose">${icon('refresh')}</span>
          <span class="menu-text"><strong>بازنشانی داده‌های نمونه</strong><small>برگشت به پرونده‌ها و یادآورهای اولیه</small></span>
          <span class="row-go">${icon('chevron-left')}</span>
        </button>
      </section>
    </div>

    <p class="profile-note">${icon('lock')} در این نسخه نمایشی، اطلاعات فقط در همین مرورگر ذخیره می‌شود و برای دیگران فرستاده نمی‌شود.</p>
  `;
}

/* ---------------------------------- کارگاه نوشتن ---------------------------------- */

function toneTile(tone) {
  return tone === 'green' ? 'emerald' : tone;
}

function draftCasePickerHtml(caseItem) {
  if (!caseItem) return '';
  return `<button type="button" class="draft-case-picker" data-action="draft-pick-case">
    <span class="tile tile-emerald">${icon('folder')}</span>
    <span class="draft-case-text"><small>پرونده مبنا</small><strong>${h(caseItem.title)}</strong><span>${h(caseItem.client.name)}${caseItem.court && caseItem.court !== '—' ? ` · ${h(caseItem.court)}` : ''}</span></span>
    <span class="draft-change">تغییر</span>
  </button>`;
}

function viewDraft(d) {
  const caseItem = getCaseById(d.caseId);
  const type = DRAFT_TYPES.find(t => t.key === d.docType);
  const step = d.step;
  if (!caseItem) {
    return `<div class="draft-backdrop"></div><section class="draft-modal" role="dialog" aria-modal="true" aria-label="کارگاه نوشتن" tabindex="-1">
      <header class="draft-head"><button type="button" class="icon-btn" data-action="close-draft" aria-label="بستن">${icon('x')}</button><div class="draft-head-title"><span class="ai-mini">${icon('sparkles')}</span><strong>کارگاه نوشتن</strong></div><span></span></header>
      <div class="draft-scroll">${emptyState({ iconName: 'folder', title: 'پرونده‌ای برای نوشتن نیست', text: 'اول یک پرونده بسازید تا دستیار از روی اطلاعات آن پیش‌نویس بنویسد.', action: `<button type="button" class="btn btn-primary" data-action="close-draft">باشه، متوجه شدم</button>` })}</div>
    </section>`;
  }

  const progressWidth = step === 1 ? 33 : step === 2 ? 66 : 100;
  const headChip = step === 1 ? 'گام ۱ از ۳' : step === 2 ? 'گام ۲ از ۳' : (d.generating ? 'در حال نوشتن' : 'آماده ویرایش');
  const header = `
    <header class="draft-head">
      <button type="button" class="icon-btn" data-action="close-draft" aria-label="بستن کارگاه نوشتن">${icon('x')}</button>
      <div class="draft-head-title"><span class="ai-mini">${icon('sparkles')}</span><strong>کارگاه نوشتن</strong></div>
      <span class="draft-step-chip">${headChip}</span>
    </header>
    <div class="draft-progress" aria-hidden="true"><span style="width:${progressWidth}%"></span></div>
  `;

  let content = '';
  if (step === 1) {
    content = `<div class="draft-scroll">
      <div class="draft-intro">
        <span class="eyebrow">قدم ۱ از ۳</span>
        <h2>چه چیزی می‌خواهید بنویسیم؟</h2>
        <p>یک گزینه را انتخاب کنید؛ بعد فقط می‌گویید چه چیزی در متن باشد. بقیه کار با دستیار است.</p>
      </div>
      ${draftCasePickerHtml(caseItem)}
      <div class="doc-type-grid">
        ${DRAFT_TYPES.map(t => `<button type="button" class="doc-type-card" data-action="draft-choose-type" data-type="${t.key}">
          <span class="tile tile-${toneTile(t.tone)}">${icon(t.icon)}</span>
          <strong>${t.title}</strong>
          <small>${t.desc}</small>
        </button>`).join('')}
      </div>
      <p class="draft-footnote">${icon('lock')} پیش‌نویس فقط از روی اطلاعات همین پرونده و توضیح شما ساخته می‌شود.</p>
    </div>`;
  } else if (step === 2 && type) {
    content = `<div class="draft-scroll">
      <div class="draft-intro">
        <span class="eyebrow">قدم ۲ از ۳ · ${type.title}</span>
        <h2>${type.title} درباره چه باشد؟</h2>
        <p>به زبان خودتان بنویسید؛ دستیار آن را مرتب و رسمی می‌کند.</p>
      </div>
      ${draftCasePickerHtml(caseItem)}
      <div class="draft-type-row">
        <span class="tile tile-${toneTile(type.tone)} tile-sm">${icon(type.icon)}</span>
        <strong>${type.title}</strong>
        <button type="button" class="text-link" data-action="draft-back-type">${icon('chevron-right')} تغییر نوع</button>
      </div>
      <div class="field">
        <label for="draftInstructions">چه چیزی در این متن بنویسم؟ <span class="req">*</span></label>
        <textarea id="draftInstructions" rows="5" placeholder="مثلاً: با توجه به اصل چک و گواهی عدم پرداخت، ادعای خواهان درباره قرارداد پیمانکاری را رد کن و بخواه رأی به نفع موکل صادر شود.">${h(d.instructions || '')}</textarea>
        <p class="field-hint">هر چه دقیق‌تر بنویسید، پیش‌نویس به آنچه می‌خواهید نزدیک‌تر است.</p>
        <div class="example-chips">
          ${type.examples.map(ex => `<button type="button" class="chip chip-soft chip-wrap" data-action="draft-example" data-text="${h(ex)}">${h(ex)}</button>`).join('')}
        </div>
      </div>
      <div class="field">
        <label id="draftToneLabel">لحن متن</label>
        <div class="seg-options" role="radiogroup" aria-labelledby="draftToneLabel">
          ${TONES.map(t => `<label class="seg-option"><input type="radio" name="draftTone" value="${t.key}" ${((d.tone || 'court') === t.key) ? 'checked' : ''}><span>${t.label}</span></label>`).join('')}
        </div>
        <p class="field-hint" id="draftToneHint">${d.tone === 'simple' ? 'زبان خودمانی و کوتاه، مناسب نامه به موکل.' : d.tone === 'polite' ? 'رسمی و محترمانه، مناسب مکاتبه با مراجع و طرف مقابل.' : 'زبان رسمی دادگاهی، مناسب تقدیم به دادگاه.'}</p>
      </div>
      ${d.error ? `<p class="form-error" role="alert">${icon('alert')} ${h(d.error)}</p>` : ''}
    </div>
    <footer class="draft-footer">
      <button type="button" class="btn btn-ghost" data-action="draft-back-type">${icon('chevron-right')} مرحله قبل</button>
      <button type="button" class="btn btn-primary grow" data-action="draft-generate">${icon('sparkles')} ساختن پیش‌نویس</button>
    </footer>`;
  } else if (d.generating && type) {
    const stage = d.generationStage || 0;
    const steps = ['خواندن اطلاعات پرونده', 'مرتب‌کردن دلایل و مدارک', 'نوشتن پیش‌نویس اولیه'];
    content = `<div class="draft-scroll draft-generating">
      <div class="gen-orb">${icon('sparkles')}</div>
      <span class="eyebrow">${type.title} · ${h(caseItem.client.name)}</span>
      <h2>دارم پیش‌نویس را آماده می‌کنم…</h2>
      <p>از اطلاعات پرونده «${h(caseItem.title)}» و توضیح شما استفاده می‌کنم.</p>
      <ul class="gen-steps">
        ${steps.map((label, i) => `<li class="${i < stage ? 'is-done' : i === stage ? 'is-active' : ''}"><span class="gen-dot">${i < stage ? icon('check') : i === stage ? '<i></i>' : toFa(i + 1)}</span>${label}</li>`).join('')}
      </ul>
      <p class="gen-note">${icon('lock')} این پیش‌نویس فقط از روی اطلاعات همین پرونده ساخته می‌شود.</p>
    </div>`;
  } else if (type) {
    content = `<div class="draft-scroll">
      <div class="draft-result-head">
        <div><span class="eyebrow">پیش‌نویس آماده است</span><h2>${type.title}</h2></div>
        <span class="pill pill-brand">${icon('edit')} قابل ویرایش</span>
      </div>
      <div class="draft-notice">${icon('alert')}<p><strong>قبل از استفاده بازبینی کنید.</strong> این متن یک پیش‌نویس اولیه است و جای بررسی حقوقی شما را نمی‌گیرد.</p></div>
      ${d.refineOpen ? `<div class="refine-box">
        <div class="refine-head"><strong>${icon('wand')} چه چیزی را تغییر بدهم؟</strong><button type="button" class="icon-btn" data-action="draft-refine-toggle" aria-label="بستن تغییر متن">${icon('x')}</button></div>
        ${d.refining ? `<div class="refine-busy">${icon('sparkles')} دارم متن را ویرایش می‌کنم…</div>` : `
          <div class="refine-chips">
            ${['کوتاه‌تر کن', 'رسمی‌تر کن', 'جزئیات بیشتری اضافه کن', 'روان‌تر کن'].map(r => `<button type="button" class="chip chip-soft" data-action="draft-refine-quick" data-request="${r}">${r}</button>`).join('')}
          </div>
          <form class="refine-form" data-form="draft-refine">
            <label class="sr-only" for="draftRefineInput">درخواست تغییر متن</label>
            <input id="draftRefineInput" type="text" placeholder="یا خودتان بنویسید؛ مثلاً: درخواست مهلت ۱۰ روزه را اضافه کن" autocomplete="off">
            <button type="submit" class="btn btn-primary btn-sm">${icon('send')} اعمال</button>
          </form>`}
      </div>` : ''}
      <div class="paper-wrap">
        <label class="sr-only" for="draftEditor">متن پیش‌نویس</label>
        <textarea id="draftEditor" class="paper-editor" spellcheck="false">${h(d.draft || '')}</textarea>
      </div>
    </div>
    <footer class="draft-footer draft-footer-result">
      <div class="draft-tools-row">
        <button type="button" class="tool-btn ${d.refineOpen ? 'is-active' : ''}" data-action="draft-refine-toggle">${icon('wand')} درخواست تغییر</button>
        <button type="button" class="tool-btn" data-action="draft-copy">${icon('copy')} کپی متن</button>
        <span class="draft-status" role="status">${d.lastRefine ? `${icon('check')} ${h(d.lastRefine)}` : (d.savedDocId ? `${icon('check')} در مدارک ذخیره شد` : '')}</span>
      </div>
      <div class="draft-main-row">
        <button type="button" class="btn btn-ghost" data-action="close-draft">بستن</button>
        <button type="button" class="btn btn-primary grow" data-action="draft-save" ${d.savedDocId ? 'disabled' : ''}>${d.savedDocId ? `${icon('check')} ذخیره شد` : `${icon('save')} ذخیره در مدارک`}</button>
      </div>
    </footer>`;
  }

  return `<div class="draft-backdrop"></div>
    <section class="draft-modal" role="dialog" aria-modal="true" aria-labelledby="draftTitle" tabindex="-1">
      ${header}
      ${content}
    </section>`;
}
