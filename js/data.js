/* =========================================================
   لونی — داده‌های نمونه، قالب‌ها، موتور پیش‌نویس و پاسخ‌های دستیار
   ========================================================= */

const PROFILE = {
  name: 'سارا رضایی',
  shortName: 'خانم رضایی',
  initials: 'س',
  role: 'وکیل پایه یک دادگستری',
  office: 'دفتر وکالت رضایی',
  phone: '۰۹۱۲ ۳۴۵ ۶۷۸۹'
};

const CASE_TYPES = {
  financial: { label: 'دعاوی مالی', short: 'مالی', icon: 'wallet', accent: 'emerald' },
  property: { label: 'ملکی', short: 'ملکی', icon: 'building', accent: 'amber' },
  criminal: { label: 'کیفری', short: 'کیفری', icon: 'shield', accent: 'blue' },
  family: { label: 'خانواده', short: 'خانواده', icon: 'heart', accent: 'rose' },
  labor: { label: 'کار و بیمه', short: 'کار', icon: 'briefcase', accent: 'violet' },
  other: { label: 'قرارداد و سایر', short: 'سایر', icon: 'file', accent: 'slate' }
};

const STAGE_TEMPLATES = {
  financial: [
    { title: 'تنظیم و ثبت دادخواست', description: 'دادخواست را تنظیم و در سامانه خدمات قضایی ثبت کنید و هزینه دادرسی را بپردازید.' },
    { title: 'ارجاع به شعبه و ابلاغ', description: 'پرونده به شعبه ارجاع می‌شود و ابلاغیه برای طرفین فرستاده می‌شود.' },
    { title: 'تبادل لوایح', description: 'لایحه دفاعیه را آماده و ارسال کنید و پاسخ طرف مقابل را بررسی کنید.' },
    { title: 'جلسه دادرسی', description: 'در جلسه حاضر شوید و از موکل یا نماینده او دفاع کنید.' },
    { title: 'صدور رأی', description: 'رأی شعبه را دریافت و نتیجه را به موکل اطلاع دهید.' },
    { title: 'اجرای حکم', description: 'در صورت قطعیت رأی، درخواست اجرای حکم ثبت کنید.' }
  ],
  property: [
    { title: 'بررسی اسناد مالکیت', description: 'سند، استعلام ثبتی و سوابق تصرف را با دقت بررسی کنید.' },
    { title: 'تنظیم و ثبت دادخواست', description: 'دادخواست را با پیوست اسناد مالکیت ثبت کنید.' },
    { title: 'جلسه دادرسی', description: 'در جلسه حاضر شوید و از ادله مالکیت موکل دفاع کنید.' },
    { title: 'کارشناسی', description: 'بازدید کارشناس را هماهنگ کنید و توضیحات لازم را به او بدهید.' },
    { title: 'صدور رأی', description: 'رأی شعبه را دریافت و نتیجه را به موکل اطلاع دهید.' },
    { title: 'اجرای حکم', description: 'پس از قطعیت رأی، اجرای حکم را پیگیری کنید.' }
  ],
  criminal: [
    { title: 'تنظیم و ثبت شکواییه', description: 'شکواییه را با مستندات لازم در دادسرا ثبت کنید.' },
    { title: 'تحقیقات مقدماتی', description: 'پرونده را در دادسرا پیگیری کنید و دفاعیات موکل را ارائه دهید.' },
    { title: 'جلسه دادگاه', description: 'لایحه دفاعیه را آماده کنید و در جلسه حاضر شوید.' },
    { title: 'صدور رأی', description: 'رأی دادگاه را دریافت و نتیجه را به موکل اطلاع دهید.' },
    { title: 'تجدیدنظر', description: 'در صورت نیاز، در مهلت قانونی درخواست تجدیدنظر ثبت کنید.' }
  ],
  family: [
    { title: 'تنظیم و ثبت دادخواست', description: 'دادخواست را با خواسته‌های دقیق و مدارک لازم ثبت کنید.' },
    { title: 'جلسه مشاوره و داوری', description: 'در جلسه مشاوره حاضر شوید و موکل را همراهی کنید.' },
    { title: 'جلسه دادرسی', description: 'در جلسه حاضر شوید و از حقوق موکل دفاع کنید.' },
    { title: 'صدور رأی', description: 'رأی را دریافت و مفاد آن را برای موکل توضیح دهید.' },
    { title: 'ثبت و اجرای رأی', description: 'رأی را در دفترخانه ثبت و اجرای آن را پیگیری کنید.' }
  ],
  labor: [
    { title: 'تنظیم و ثبت دادخواست', description: 'دادخواست و مدارک مربوط به رابطه کارگری و کارفرمایی را ثبت کنید.' },
    { title: 'جلسه هیئت', description: 'در جلسه هیئت حاضر شوید و از حقوق موکل دفاع کنید.' },
    { title: 'صدور رأی', description: 'رأی هیئت را دریافت و نتیجه را به موکل اطلاع دهید.' },
    { title: 'اجرای حکم', description: 'اجرای رأی قطعی را از طریق اجرای احکام پیگیری کنید.' }
  ],
  other: [
    { title: 'بررسی اولیه و مدارک', description: 'مدارک و قراردادها را بررسی کنید و جمع‌بندی اولیه را بنویسید.' },
    { title: 'تنظیم و ثبت دادخواست', description: 'در صورت نیاز به طرح دعوا، دادخواست را ثبت کنید.' },
    { title: 'جلسه دادرسی', description: 'در جلسه حاضر شوید و از موکل دفاع کنید.' },
    { title: 'صدور رأی', description: 'رأی را دریافت و نتیجه را به موکل اطلاع دهید.' }
  ]
};

const DOC_CATEGORIES = {
  pleading: { label: 'دادخواست و لایحه', icon: 'file' },
  evidence: { label: 'ادله و مستندات', icon: 'layers' },
  contract: { label: 'قرارداد', icon: 'pen' },
  poa: { label: 'وکالت‌نامه', icon: 'bookmarkCheck' },
  identity: { label: 'مدارک هویتی', icon: 'user' },
  correspondence: { label: 'مکاتبات', icon: 'mail' },
  other: { label: 'سایر', icon: 'folder' }
};

const DRAFT_TYPES = [
  {
    key: 'defense', title: 'لایحه دفاعیه', shortTitle: 'لایحه دفاعیه', icon: 'scale', tone: 'green',
    desc: 'دفاع از موکل در برابر ادعای طرف مقابل',
    examples: ['با توجه به اصل چک و گواهی عدم پرداخت، ادعای خواهان درباره قرارداد پیمانکاری مردود است', 'درخواست مهلت برای ارسال لایحه تکمیلی', 'پرداخت بخشی از وجه توسط خوانده را بپذیر و برای بقیه درخواست بررسی کن'],
    defaultTitle: 'پیش‌نویس لایحه دفاعیه'
  },
  {
    key: 'complaint', title: 'دادخواست', shortTitle: 'دادخواست', icon: 'file', tone: 'blue',
    desc: 'شروع دعوا با بیان خواسته و دلایل',
    examples: ['مطالبه وجه یک فقره چک به مبلغ ۱۲۵ میلیون تومان', 'خلع ید از ملک شش‌دانگ به پلاک ثبتی ۱۲۳۴۵', 'مطالبه حقوق معوق و حق سنوات'],
    defaultTitle: 'پیش‌نویس دادخواست'
  },
  {
    key: 'notice', title: 'اظهارنامه', shortTitle: 'اظهارنامه', icon: 'mail', tone: 'amber',
    desc: 'اعلام رسمی خواسته پیش از طرح دعوا',
    examples: ['درخواست پرداخت بدهی ظرف ۱۰ روز', 'اعلام فسخ قرارداد به دلیل عدم انجام تعهدات', 'درخواست تخلیه ملک در پایان مدت اجاره'],
    defaultTitle: 'پیش‌نویس اظهارنامه'
  },
  {
    key: 'letter', title: 'نامه به موکل', shortTitle: 'نامه به موکل', icon: 'user', tone: 'violet',
    desc: 'اطلاع‌رسانی وضعیت پرونده با زبان ساده',
    examples: ['گزارش آخرین وضعیت پرونده و قدم بعدی', 'درخواست ارسال اصل چک و رسید پرداخت', 'اطلاع‌رسانی تاریخ جلسه دادگاه'],
    defaultTitle: 'نامه به موکل'
  },
  {
    key: 'minutes', title: 'صورتجلسه جلسه', shortTitle: 'صورتجلسه', icon: 'pen', tone: 'teal',
    desc: 'ثبت خلاصه مذاکرات و تصمیم‌ها',
    examples: ['جلسه مشاوره با موکل درباره راه‌های پیگیری', 'مذاکره برای صلح و سازش با پرداخت اقساط', 'جمع‌بندی جلسه دادگاه و تصمیم‌های گرفته‌شده'],
    defaultTitle: 'پیش‌نویس صورتجلسه'
  },
  {
    key: 'custom', title: 'متن دلخواه', shortTitle: 'متن حقوقی', icon: 'edit', tone: 'rose',
    desc: 'نامه یا متن حقوقی دیگر',
    examples: ['درخواست تخفیف هزینه دادرسی', 'پاسخ به مکاتبه طرف مقابل', 'معرفی‌نامه برای کارشناسی'],
    defaultTitle: 'پیش‌نویس متن حقوقی'
  }
];

const TONES = [
  { key: 'court', label: 'دادگاهی' },
  { key: 'polite', label: 'محترمانه' },
  { key: 'simple', label: 'ساده' }
];

const ASSISTANT_PROMPTS = [
  { label: 'خلاصه پرونده', text: 'خلاصه این پرونده را بگو', icon: 'file' },
  { label: 'قدم بعدی چیه؟', text: 'قدم بعدی این پرونده چیست؟', icon: 'flag' },
  { label: 'مهلت‌ها را بگو', text: 'مهلت‌ها و یادآورهای این پرونده را بگو', icon: 'clock' },
  { label: 'یه یادآور بساز', text: 'یه یادآور برای فردا بساز', icon: 'bell' },
  { label: 'پیش‌نویس لایحه', text: 'می‌خواهم پیش‌نویس لایحه دفاعیه بنویسی', icon: 'pen' }
];

const GUIDE_STEPS = [
  { icon: 'folder', tone: 'green', title: '۱. پرونده بسازید', text: 'از دکمه «پرونده جدید» شروع کنید. فقط عنوان و نام موکل لازم است؛ بقیه اطلاعات را می‌توانید بعداً کامل کنید.' },
  { icon: 'upload', tone: 'blue', title: '۲. مدارک را اضافه کنید', text: 'عکس یا فایل PDF را از گوشی یا کامپیوتر انتخاب کنید. لونی دسته‌بندی مناسب را پیشنهاد می‌دهد و بعداً می‌توانید آن را عوض کنید.' },
  { icon: 'bell', tone: 'amber', title: '۳. یادآور بگذارید', text: 'برای هر مرحله یک یادآور بسازید. در صفحه خانه همیشه می‌بینید که مهم‌ترین کار بعدی‌تان چیست.' },
  { icon: 'scale', tone: 'violet', title: '۴. نتیجه هر مرحله را ثبت کنید', text: 'وقتی کاری انجام شد، نتیجه را کوتاه بنویسید. این یادداشت‌ها در پرونده می‌مانند و دستیار هم از آن‌ها استفاده می‌کند.' },
  { icon: 'sparkles', tone: 'green', title: '۵. با دستیار بنویسید', text: 'بگویید چه می‌خواهید؛ دستیار از روی اطلاعات همین پرونده پیش‌نویس اولیه را آماده می‌کند. متن را بخوانید، ویرایش کنید و بعد ذخیره کنید.' }
];

/* ============================ داده‌های نمونه ============================ */

function offsetDate(days) {
  return localISO(addDays(startOfDay(new Date()), days));
}

function seedStages(templateKey, currentIndex, results = {}) {
  return STAGE_TEMPLATES[templateKey].map((stage, index) => {
    const status = index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming';
    const distance = currentIndex - index;
    return {
      id: uid('st'),
      title: stage.title,
      description: stage.description,
      status,
      completedAt: status === 'done' ? offsetDate(-(distance * 9 + 3)) : null,
      result: status === 'done' ? (results[index] || '') : ''
    };
  });
}

function makeReminder(data) {
  const priority = data.priority || (data.type === 'filing' || data.type === 'hearing' ? 'high' : 'normal');
  return Object.assign({
    id: uid('rem'),
    caseId: '',
    title: '',
    stageTitle: '',
    date: offsetDate(1),
    time: '09:00',
    type: 'followup',
    repeat: 'once',
    notify: '1day',
    channels: { app: true, sms: false },
    priority,
    note: '',
    done: false,
    doneAt: null,
    createdAt: localISO(),
    source: 'user'
  }, data, { priority });
}

function seedState() {
  const cases = [
    {
      id: 'case-cheque',
      title: 'مطالبه وجه چک — آقای رضا احمدی',
      type: 'financial',
      client: { name: 'رضا احمدی', phone: '۰۹۱۲ ۱۱۱ ۲۲۳۳' },
      opponent: 'شرکت آبان تجارت',
      caseNumber: '۱۴۰۵۰۸۷۲۱۴۵۶',
      court: 'شعبه ۱۲ دادگاه عمومی حقوقی تهران',
      status: 'active',
      createdAt: offsetDate(-32),
      summary: 'موکل آقای رضا احمدی یک فقره چک به مبلغ ۱۲۵ میلیون تومان از شرکت آبان تجارت دریافت کرده که در سررسید وصول نشده است. خوانده پرداخت را به اختلاف در قرارداد پیمانکاری موکول کرده است. دادخواست مطالبه وجه ثبت شده و پرونده اکنون در مرحله تبادل لوایح است.',
      stages: seedStages('financial', 2, {
        0: 'دادخواست به مبلغ ۱۲۵ میلیون تومان ثبت شد و هزینه دادرسی پرداخت شد.',
        1: 'پرونده به شعبه ۱۲ ارجاع شد. ابلاغیه خوانده در ۸ آذر تحویل شد.'
      }),
      documents: [
        { id: 'doc-1', name: 'دادخواست_بدوی.pdf', category: 'pleading', size: 492000, uploadedAt: offsetDate(-23), source: 'seed' },
        { id: 'doc-2', name: 'وکالت‌نامه_رضا_احمدی.pdf', category: 'poa', size: 318000, uploadedAt: offsetDate(-26), source: 'seed' },
        { id: 'doc-3', name: 'چک_۱۲۵میلیونی.jpg', category: 'evidence', size: 1840000, uploadedAt: offsetDate(-21), source: 'seed' },
        { id: 'doc-4', name: 'قرارداد_پیمانکاری_آبان.pdf', category: 'evidence', size: 2430000, uploadedAt: offsetDate(-20), source: 'seed' }
      ]
    },
    {
      id: 'case-eviction',
      title: 'خلع ید از ملک — خانم مریم کریمی',
      type: 'property',
      client: { name: 'مریم کریمی', phone: '۰۹۱۲ ۴۴۵ ۶۷۸۹' },
      opponent: 'ورثه حاج علی‌محمدی',
      caseNumber: '۱۴۰۵۰۸۵۹۳۲۱۰',
      court: 'شعبه ۴ دادگاه عمومی حقوقی کرج',
      status: 'active',
      createdAt: offsetDate(-41),
      summary: 'موکل مالک شش‌دانگ یک ملک مسکونی در کرج است. ورثه حاج علی‌محمدی بدون اجازه و بدون قرارداد، ملک را در تصرف خود دارند. دادخواست خلع ید ثبت شده، جلسه نخست برگزار شده و پرونده اکنون در مرحله کارشناسی است.',
      stages: seedStages('property', 3, {
        0: 'سند مالکیت و استعلام ثبتی بررسی شد. سند به نام موکل است و تصرف خواندگان بدون مجوز است.',
        1: 'دادخواست خلع ید با پیوست سند مالکیت و استعلام ثبتی ثبت شد.',
        2: 'جلسه نخست برگزار شد و دادگاه قرار ارجاع به کارشناسی صادر کرد.'
      }),
      documents: [
        { id: 'doc-5', name: 'سند_مالکیت_شش‌دانگ.pdf', category: 'evidence', size: 862000, uploadedAt: offsetDate(-39), source: 'seed' },
        { id: 'doc-6', name: 'دادخواست_خلع_ید.docx', category: 'pleading', size: 156000, uploadedAt: offsetDate(-34), source: 'seed' },
        { id: 'doc-7', name: 'نظریه_کارشناس_مقدماتی.pdf', category: 'evidence', size: 1120000, uploadedAt: offsetDate(-4), source: 'seed' }
      ]
    },
    {
      id: 'case-fraud',
      title: 'کلاهبرداری اینترنتی — آقای سینا مرادی',
      type: 'criminal',
      client: { name: 'سینا مرادی', phone: '۰۹۳۵ ۲۲۲ ۱۱۰۰' },
      opponent: 'شرکت پرداخت الکترونیک آسان (متهم)',
      caseNumber: '۱۴۰۵۰۹۱۲۳۴۵۶',
      court: 'دادسرای عمومی و انقلاب ناحیه ۳ تهران',
      status: 'active',
      createdAt: offsetDate(-12),
      summary: 'موکل در یک درگاه پرداخت اینترنتی مبلغ ۴۸ میلیون تومان از حساب او برداشت شده، در حالی که تراکنشی انجام نداده است. شکواییه با پیوست رسید تراکنش‌ها و گفتگوی پیامکی ثبت شده و پرونده در مرحله تحقیقات مقدماتی است.',
      stages: seedStages('criminal', 1, {
        0: 'شکواییه با پیوست مستندات در دادسرا ثبت شد.'
      }),
      documents: [
        { id: 'doc-8', name: 'شکواییه_ثبت‌شده.pdf', category: 'pleading', size: 284000, uploadedAt: offsetDate(-10), source: 'seed' },
        { id: 'doc-9', name: 'رسید_تراکنش‌ها.pdf', category: 'evidence', size: 540000, uploadedAt: offsetDate(-11), source: 'seed' },
        { id: 'doc-10', name: 'گفتگوی_پیامکی.jpg', category: 'evidence', size: 970000, uploadedAt: offsetDate(-11), source: 'seed' }
      ]
    },
    {
      id: 'case-labor',
      title: 'مطالبه حقوق و سنوات — خانم نرگس صادقی',
      type: 'labor',
      client: { name: 'نرگس صادقی', phone: '۰۹۱۹ ۸۸۷ ۶۵۴۳' },
      opponent: 'شرکت صنایع غذایی بهاران',
      caseNumber: '۱۴۰۵۰۷۷۶۵۴۳۲',
      court: 'هیئت حل اختلاف کار تهران',
      status: 'waiting',
      createdAt: offsetDate(-54),
      summary: 'موکل بیش از سه سال در شرکت صنایع غذایی بهاران کار کرده و حقوق سه ماه آخر و حق سنوات او پرداخت نشده است. دادخواست در هیئت حل اختلاف کار ثبت شده و منتظر برگزاری جلسه هستیم.',
      stages: seedStages('labor', 1, {
        0: 'دادخواست در هیئت حل اختلاف کار ثبت شد.'
      }),
      documents: [
        { id: 'doc-11', name: 'قرارداد_کارگزینی.pdf', category: 'contract', size: 390000, uploadedAt: offsetDate(-52), source: 'seed' },
        { id: 'doc-12', name: 'فیش‌های_حقوقی.pdf', category: 'evidence', size: 1280000, uploadedAt: offsetDate(-50), source: 'seed' },
        { id: 'doc-13', name: 'دادخواست_هیئت_کار.docx', category: 'pleading', size: 172000, uploadedAt: offsetDate(-47), source: 'seed' }
      ]
    },
    {
      id: 'case-contract',
      title: 'تنظیم قرارداد مشارکت — شرکت آرمان',
      type: 'other',
      client: { name: 'کاوه نعمتی', phone: '۰۹۱۲ ۷۷۰ ۹۹۰۰' },
      opponent: '—',
      caseNumber: '—',
      court: 'دفتر وکالت رضایی',
      status: 'closed',
      createdAt: offsetDate(-76),
      summary: 'بررسی و تنظیم قرارداد مشارکت بین آقای کاوه نعمتی و شرکت آرمان. نسخه نهایی تنظیم و به امضای طرفین رسید. این پرونده مختوم شده است.',
      stages: seedStages('other', 4, {
        0: 'مدل اولیه قرارداد و اهداف طرفین بررسی شد.',
        1: 'پیش‌نویس قرارداد مشارکت تهیه و برای طرفین ارسال شد.',
        2: 'جلسه مذاکره برگزار شد و اصلاحات طرفین اعمال شد.',
        3: 'نسخه نهایی قرارداد تنظیم و به امضای طرفین رسید.'
      }),
      documents: [
        { id: 'doc-14', name: 'قرارداد_مشارکت_نهایی.pdf', category: 'contract', size: 760000, uploadedAt: offsetDate(-62), source: 'seed' },
        { id: 'doc-15', name: 'نظریه_حقوقی_اولیه.docx', category: 'other', size: 142000, uploadedAt: offsetDate(-71), source: 'seed' }
      ]
    }
  ];

  const reminders = [
    makeReminder({ id: 'rem-lahiya', caseId: 'case-cheque', title: 'ارسال لایحه دفاعیه به دادگاه', stageTitle: 'تبادل لوایح', date: offsetDate(2), time: '09:00', type: 'filing', priority: 'high', notify: '1day', channels: { app: true, sms: true }, note: 'پاسخ به دفاعیات شرکت آبان تجارت؛ روی اصل چک و گواهی عدم پرداخت تأکید شود.', createdAt: offsetDate(-3) }),
    makeReminder({ id: 'rem-call', caseId: 'case-cheque', title: 'تماس با موکل برای هماهنگی جلسه', stageTitle: 'تبادل لوایح', date: offsetDate(0), time: '16:00', type: 'followup', priority: 'normal', notify: 'none', channels: { app: true, sms: false }, note: 'گرفتن اصل چک و رسید تحویل.', createdAt: offsetDate(-1) }),
    makeReminder({ id: 'rem-expert', caseId: 'case-eviction', title: 'جلسه بازدید کارشناس رسمی', stageTitle: 'کارشناسی', date: offsetDate(4), time: '10:30', type: 'meeting', priority: 'normal', notify: '1day', channels: { app: true, sms: true }, note: 'همراه داشتن سند مالکیت و نقشه ثبتی.', createdAt: offsetDate(-2) }),
    makeReminder({ id: 'rem-prosecutor', caseId: 'case-fraud', title: 'پیگیری پرونده در دادسرا', stageTitle: 'تحقیقات مقدماتی', date: offsetDate(6), time: '09:00', type: 'followup', priority: 'normal', notify: '1day', channels: { app: true, sms: false }, note: 'تماس با بازپرس درباره آخرین وضعیت پرونده.', createdAt: offsetDate(-1) }),
    makeReminder({ id: 'rem-labor', caseId: 'case-labor', title: 'جلسه هیئت حل اختلاف کار', stageTitle: 'جلسه هیئت', date: offsetDate(9), time: '10:00', type: 'hearing', priority: 'high', notify: '3days', channels: { app: true, sms: true }, note: 'همراه داشتن اصل قرارداد و فیش‌های حقوقی.', createdAt: offsetDate(-4) }),
    makeReminder({ id: 'rem-done-1', caseId: 'case-cheque', title: 'ثبت دادخواست در سامانه خدمات قضایی', stageTitle: 'تنظیم و ثبت دادخواست', date: offsetDate(-23), time: '11:00', type: 'filing', priority: 'high', channels: { app: true, sms: false }, done: true, doneAt: offsetDate(-23), note: 'رسید ثبت در مدارک پرونده ذخیره شد.' }),
    makeReminder({ id: 'rem-done-2', caseId: 'case-eviction', title: 'بررسی استعلام ثبتی ملک', stageTitle: 'بررسی اسناد مالکیت', date: offsetDate(-36), time: '09:30', type: 'followup', priority: 'normal', channels: { app: true, sms: false }, done: true, doneAt: offsetDate(-36), note: 'استعلام نشان داد سند به نام موکل است.' })
  ];

  const notifications = [
    { id: 'notif-1', title: '۲ روز تا موعد ارسال لایحه', body: 'لایحه دفاعیه پرونده «مطالبه وجه چک» هنوز ارسال نشده است.', timeLabel: '۲۰ دقیقه پیش', caseId: 'case-cheque', unread: true, icon: 'clock', tone: 'danger' },
    { id: 'notif-2', title: 'نظریه کارشناس به پرونده اضافه شد', body: 'نظریه کارشناس مقدماتی به مدارک پرونده خانم کریمی اضافه شد.', timeLabel: '۲ ساعت پیش', caseId: 'case-eviction', unread: true, icon: 'file', tone: 'info' },
    { id: 'notif-3', title: 'مرحله «کارشناسی» فعال شد', body: 'پرونده خلع ید از مرحله جلسه دادرسی به مرحله کارشناسی رفت.', timeLabel: 'دیروز', caseId: 'case-eviction', unread: false, icon: 'layers', tone: 'brand' }
  ];

  return {
    version: 1,
    cases,
    reminders,
    notifications,
    settings: { reminderSameDay: true, reminderDayBefore: true, sms: false, weeklyReport: true },
    chat: { caseId: 'case-cheque', messages: [] },
    assistantCaseId: 'case-cheque'
  };
}

/* ============================ کمک‌کننده‌های پرونده ============================ */

function getCaseById(id) {
  return (state.cases || []).find(c => c.id === id) || null;
}

function getCurrentStage(caseItem) {
  return (caseItem.stages || []).find(s => s.status === 'current') || null;
}

function getCaseProgress(caseItem) {
  const total = caseItem.stages.length;
  const done = caseItem.stages.filter(s => s.status === 'done').length;
  const current = getCurrentStage(caseItem);
  const index = caseItem.stages.findIndex(s => s.status === 'current');
  return { total, done, percent: total ? (done / total) * 100 : 0, current, index };
}

function sortReminders(list) {
  return [...list].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
}

function getCaseReminders(caseId) {
  return (state.reminders || []).filter(r => r.caseId === caseId);
}

function getOpenRemindersForCase(caseId) {
  return sortReminders(getCaseReminders(caseId).filter(r => !r.done));
}

function getNextReminderForCase(caseId) {
  return getOpenRemindersForCase(caseId)[0] || null;
}

function getAllOpenReminders() {
  return sortReminders((state.reminders || []).filter(r => !r.done));
}

function getHeroReminder() {
  const open = getAllOpenReminders();
  if (!open.length) return null;
  const overdueHigh = open.filter(r => r.priority === 'high' && dayDiff(r.date) < 0);
  if (overdueHigh.length) return overdueHigh[0];
  const highSoon = open.filter(r => r.priority === 'high' && dayDiff(r.date) <= 7);
  if (highSoon.length) return highSoon[0];
  const overdue = open.filter(r => dayDiff(r.date) < 0);
  if (overdue.length) return overdue[0];
  return open[0];
}

function isCaseUrgent(caseItem) {
  if (!caseItem || caseItem.status === 'closed') return false;
  const next = getNextReminderForCase(caseItem.id);
  return !!next && dayDiff(next.date) <= 2;
}

function caseStatusInfo(caseItem) {
  if (caseItem.status === 'closed') return { label: 'مختوم', tone: 'neutral' };
  if (isCaseUrgent(caseItem)) return { label: 'فوری', tone: 'danger' };
  if (caseItem.status === 'waiting') return { label: 'در انتظار', tone: 'amber' };
  return { label: 'فعال', tone: 'success' };
}

function getHomeCounts() {
  const activeCases = state.cases.filter(c => c.status !== 'closed').length;
  const open = getAllOpenReminders();
  const today = open.filter(r => dayDiff(r.date) <= 0).length;
  const week = open.filter(r => dayDiff(r.date) <= 7).length;
  return { activeCases, today, week };
}

function getUnreadNotifications() {
  return state.notifications.filter(n => n.unread).length;
}

function getCaseSummary(caseItem) {
  if (caseItem.summary && caseItem.summary.trim()) return caseItem.summary.trim();
  const progress = getCaseProgress(caseItem);
  const next = getNextReminderForCase(caseItem.id);
  return `پرونده «${caseItem.title}» برای ${caseItem.client.name}${caseItem.opponent && caseItem.opponent !== '—' ? ` به طرفیت ${caseItem.opponent}` : ''} تشکیل شده است. این پرونده ${toFa(progress.done)} مرحله از ${toFa(progress.total)} مرحله را گذرانده${progress.current ? ` و اکنون در مرحله «${progress.current.title}» است` : ' و همه مراحل آن انجام شده است'}.${next ? ` نزدیک‌ترین کار: «${next.title}» در ${faDate(next.date)}.` : ''}`;
}

function addNotification(data) {
  state.notifications.unshift(Object.assign({
    id: uid('notif'),
    title: '',
    body: '',
    timeLabel: 'همین حالا',
    caseId: null,
    unread: true,
    icon: 'bell',
    tone: 'brand'
  }, data));
}

function addCaseDocument(caseId, doc) {
  const c = getCaseById(caseId);
  if (!c) return null;
  const newDoc = Object.assign({
    id: uid('doc'),
    name: 'مدرک',
    category: 'other',
    size: 0,
    uploadedAt: localISO(),
    source: 'upload'
  }, doc);
  c.documents.unshift(newDoc);
  return newDoc;
}

function guessDocCategory(filename) {
  const n = String(filename || '');
  if (/دادخواست|لایحه|شکواییه|اظهارنامه|پیش.?نویس/.test(n)) return 'pleading';
  if (/وکالت/.test(n)) return 'poa';
  if (/قرارداد|توافق/.test(n)) return 'contract';
  if (/سند|چک|رسید|فیش|استعلام|نظریه|عکس|تصویر|مدرک|گواهی/.test(n)) return 'evidence';
  if (/نامه|مکاتبه|پیام/.test(n)) return 'correspondence';
  if (/کارت.?ملی|شناسنامه|گذرنامه|هویت/.test(n)) return 'identity';
  return 'other';
}

function docExtension(name) {
  const m = String(name || '').match(/\.([A-Za-z0-9]+)$/);
  return m ? m[1].toLowerCase() : '';
}

/* ============================ موتور پیش‌نویس ============================ */

function cleanOneLine(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

function cleanInstruction(text) {
  return String(text || '')
    .replace(/[ \t]+/g, ' ')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .join('\n');
}

function withPeriod(text) {
  const t = cleanOneLine(text);
  if (!t) return '';
  return /[.!؟?]$/.test(t) ? t : `${t}.`;
}

function shortenText(text, max = 58) {
  const t = cleanOneLine(text).replace(/[.!؟?]+$/, '');
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.55 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function closingFor(tone, docType) {
  if (docType === 'letter') {
    if (tone === 'simple') return `با آرزوی بهترین‌ها\n${PROFILE.name}`;
    return `با احترام\n${PROFILE.name}\n${PROFILE.office}`;
  }
  if (docType === 'minutes') {
    return `با تشکر از همکاری حاضران\n${PROFILE.name}\n${PROFILE.office}`;
  }
  if (tone === 'simple') return `با سپاس از توجه شما\nوکیل شما، ${PROFILE.name}`;
  if (tone === 'polite') return `با احترام و سپاس از توجه شما\n${PROFILE.name}\nوکیل پرونده`;
  return `با تجدید احترام\n${PROFILE.name}\nوکیل پرونده`;
}

function generateDraft(options) {
  const { docType, caseItem, instructions, tone = 'court' } = options;
  const c = caseItem;
  const req = cleanInstruction(instructions) || 'بر اساس اطلاعات موجود در پرونده، متن لازم را تنظیم کنید.';
  const firstLine = cleanOneLine(req.split('\n')[0]);
  const client = c.client?.name || 'موکل';
  const opponent = c.opponent && c.opponent !== '—' ? c.opponent : 'طرف مقابل';
  const courtName = c.court && c.court !== '—' ? c.court : 'مرجع محترم رسیدگی';
  const caseNumber = c.caseNumber && c.caseNumber !== '—' ? c.caseNumber : 'ثبت‌نشده';
  const stage = getCurrentStage(c);
  const stageTitle = stage ? stage.title : 'پایان مراحل';
  const next = getNextReminderForCase(c.id);
  const docs = c.documents.length
    ? c.documents.slice(0, 3).map(d => `«${d.name}»`).join('، ')
    : 'مدارک و مستندات پیوست پرونده';
  const closing = closingFor(tone, docType);
  const salutation = tone === 'simple' ? 'با سلام،' : 'با سلام و احترام،';
  const courtesy = tone === 'court'
    ? 'همچنین آمادگی خود را برای ارائه توضیحات تکمیلی و حضور در جلسه دادرسی اعلام می‌دارد.'
    : tone === 'polite'
      ? 'پیشاپیش از توجه و همکاری شما سپاسگزاریم.'
      : '';
  const parts = [];

  if (docType === 'defense') {
    parts.push('بسمه تعالی');
    parts.push(`ریاست محترم ${courtName}\nموضوع: لایحه دفاعیه در پرونده کلاسه ${caseNumber}`);
    if (tone === 'simple') {
      parts.push(`با سلام،\nدر پرونده ${client} به طرفیت ${opponent}، توضیحات دفاعی موکل به شرح زیر ارائه می‌شود:`);
    } else {
      parts.push(`${salutation}\nدر خصوص پرونده ${client} به طرفیت ${opponent}، ضمن اعلام حضور و مطالعه محتویات پرونده، به استحضار می‌رساند:`);
    }
    parts.push(req);
    parts.push(`بنا به مراتب فوق و با عنایت به مدارک و مستندات پیوست پرونده از جمله ${docs}، رد ادعای طرف مقابل و صدور رأی به نفع موکل مورد استدعاست.`);
    parts.push(courtesy);
    parts.push(closing);
  } else if (docType === 'complaint') {
    parts.push('بسمه تعالی');
    parts.push(`ریاست محترم ${courtName}\nموضوع: دادخواست مطالبه حق`);
    parts.push(`خواهان: ${client}\nخوانده: ${opponent}\nخواسته: ${shortenText(firstLine, 75)}\nدلایل و منضمات: ${docs} و اظهارات خواهان در جلسه دادرسی`);
    parts.push(`${salutation}\nبه استحضار می‌رساند خواهان به شرح زیر درخواست رسیدگی و صدور حکم دارد:\n${req}`);
    parts.push('با عنایت به مراتب فوق و مستندات پیوست، صدور حکم به شرح خواسته مورد استدعاست.');
    parts.push(courtesy);
    parts.push(closing);
  } else if (docType === 'notice') {
    parts.push('اظهارنامه رسمی');
    parts.push(`خطاب به: ${opponent}\nاز طرف: ${client}\nموضوع: ${shortenText(firstLine, 60)}`);
    parts.push(`${salutation}\nبدین‌وسیله به اطلاع می‌رساند:`);
    parts.push(req);
    parts.push('با توجه به موارد فوق، خواهشمند است ظرف مدت ده روز از تاریخ ابلاغ این اظهارنامه، اقدام لازم را انجام دهید. در صورت عدم اقدام، موضوع از طریق مراجع صالح قانونی پیگیری خواهد شد.');
    parts.push(courtesy);
    parts.push(closing);
  } else if (docType === 'letter') {
    parts.push(`جناب آقای / سرکار خانم ${client}\nموضوع: ${shortenText(firstLine, 60)}`);
    parts.push(tone === 'simple'
      ? 'با سلام،\nامیدوارم حالتان خوب باشد. در ادامه، گزارشی کوتاه از پرونده خدمتتان ارائه می‌شود.'
      : `با سلام و احترام،\nامیدوارم حال شما خوب باشد. در ادامه، گزارشی کوتاه از پرونده «${c.title}» خدمتتان ارائه می‌شود.`);
    parts.push(req);
    parts.push(`خلاصه وضعیت: پرونده اکنون در مرحله «${stageTitle}» قرار دارد${next ? ` و نزدیک‌ترین اقدام «${next.title}» در تاریخ ${faDate(next.date)} است` : ''}.`);
    parts.push('اگر سؤالی داشتید، با دفتر تماس بگیرید. اگر مدرک جدیدی هم دارید، برای ما بفرستید تا به پرونده اضافه کنیم.');
    parts.push(closing);
  } else if (docType === 'minutes') {
    parts.push('صورتجلسه جلسه');
    parts.push(`پرونده: ${c.title}\nتاریخ: ${faDate(new Date())}\nحاضرین: ${PROFILE.name} (وکیل)، ${client} (موکل)${opponent !== 'طرف مقابل' ? `، ${opponent} (طرف مقابل)` : ''}\nمحل: ${courtName}`);
    parts.push(`${salutation}\nخلاصه مذاکرات و تصمیم‌ها به شرح زیر است:`);
    parts.push(`۱. ${req}`);
    parts.push(`۲. وضعیت فعلی پرونده در مرحله «${stageTitle}» بررسی شد.`);
    parts.push(`۳. مقرر شد پیگیری پرونده بر اساس مدارک موجود ادامه یابد${next ? ` و «${next.title}» تا تاریخ ${faDate(next.date)} انجام شود` : ''}.`);
    parts.push('این صورتجلسه با توافق حاضران تنظیم و امضا شد.');
    parts.push(closing);
  } else {
    parts.push('بسمه تعالی');
    parts.push(`موضوع: ${shortenText(firstLine, 60)}\nمخاطب: ${courtName}\nپرونده: ${c.title}`);
    parts.push(salutation);
    parts.push(req);
    parts.push(`با توجه به اطلاعات پرونده «${c.title}» (موکل: ${client}؛ طرف مقابل: ${opponent})${next ? ` و با در نظر گرفتن موعد «${next.title}» در تاریخ ${faDate(next.date)}` : ''}، خواهشمند است دستور بررسی و اقدام مقتضی صادر شود.`);
    parts.push(courtesy);
    parts.push(closing);
  }

  return parts.filter(part => part !== '' && part !== null && part !== undefined).join('\n\n');
}

function draftTitleFor(docType, caseItem) {
  const type = DRAFT_TYPES.find(t => t.key === docType) || DRAFT_TYPES[DRAFT_TYPES.length - 1];
  const client = caseItem?.client?.name || 'پرونده';
  return `${type.defaultTitle} — ${client}`;
}

/* ---------- ویرایش و تغییر پیش‌نویس ---------- */

function insertBeforeClosing(text, paragraph) {
  const lines = String(text || '').split('\n');
  let closeIndex = -1;
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i].trim();
    if (/^(با تجدید احترام|با احترام|با سپاس|با آرزوی|با تشکر)/.test(line)) {
      closeIndex = i;
      break;
    }
  }
  if (closeIndex === -1) return `${String(text || '').trimEnd()}\n\n${paragraph}`;
  while (closeIndex > 0 && lines[closeIndex - 1].trim() === '') closeIndex--;
  lines.splice(closeIndex, 0, paragraph, '');
  return lines.join('\n').replace(/\n{3,}/g, '\n\n');
}

function splitSentences(paragraph) {
  return (paragraph.match(/[^.!؟?]+[.!؟?]?/g) || [paragraph]).map(s => s.trim()).filter(Boolean);
}

function shortenDraft(text) {
  const paragraphs = String(text || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const protectedStart = /^(بسمه|ریاست|موضوع:|خواهان:|خوانده:|خواسته:|دلایل|خطاب به:|از طرف:|جناب|پرونده:|تاریخ:|حاضرین:|محل:|با سلام|با احترام|با تجدید|با سپاس|با تشکر|با آرزوی|وکیل|صورتجلسه|اظهارنامه رسمی|این صورتجلسه|بنا به مراتب|با عنایت به مراتب|با توجه به موارد|خلاصه وضعیت|اگر سؤالی|با توجه به اطلاعات پرونده|مقرر شد|در صورت عدم اقدام|پیشاپیش|همچنین آمادگی|با تشکر از همکاری)/;
  let changed = false;
  const result = [];
  for (const p of paragraphs) {
    if (/^(همچنین آمادگی|پیشاپیش)/.test(p)) { changed = true; continue; }
    const lines = p.split('\n');
    if (lines.length > 1 || protectedStart.test(p) || p.length < 130) {
      result.push(p);
      continue;
    }
    const sentences = splitSentences(p);
    if (sentences.length > 2) {
      changed = true;
      result.push(sentences.slice(0, 2).join(' '));
    } else {
      result.push(p);
    }
  }
  if (!changed) {
    const idx = result.findIndex(p => !protectedStart.test(p) && p.length > 70 && p.split('\n').length === 1);
    if (idx >= 0) {
      const sentences = splitSentences(result[idx]);
      if (sentences.length > 1) {
        result[idx] = sentences[0];
        changed = true;
      }
    }
  }
  return result.join('\n\n');
}

function formalizeDraft(text) {
  let out = String(text || '');
  const pairs = [
    ['می‌خواهیم', 'تقاضا داریم'], ['میخواهیم', 'تقاضا داریم'], ['می‌خواهم', 'تقاضا دارم'], ['میخوام', 'تقاضا دارم'],
    ['لطفاً', 'خواهشمند است'], ['لطفا', 'خواهشمند است'], ['ولی', 'لکن'], ['چون', 'از آنجا که'], ['خیلی', 'بسیار'],
    ['به خاطر', 'به دلیل'], ['می‌خواهد', 'درخواست دارد'], ['میخواد', 'درخواست دارد'], ['درخواست می‌کنم', 'مستدعی است']
  ];
  for (const [from, to] of pairs) out = out.split(from).join(to);
  if (!out.includes('بدون تردید، رعایت مفاد قانونی')) {
    out = insertBeforeClosing(out, 'بدون تردید، رعایت مفاد قانونی و توجه به مدارک پیوست مورد انتظار است.');
  }
  return out;
}

function addDetailToDraft(text, ctx) {
  const { caseItem, instructions } = ctx;
  const c = caseItem;
  const next = getNextReminderForCase(c.id);
  const docs = c.documents.length
    ? c.documents.slice(0, 3).map(d => `«${d.name}»`).join('، ')
    : 'مدارک پیوست';
  let paragraph;
  if (!String(text).includes('از باب توضیح بیشتر')) {
    paragraph = `همچنین از باب توضیح بیشتر به مدارک موجود در پرونده از جمله ${docs}${next ? ` و سابقه پیگیری «${next.title}» در تاریخ ${faDate(next.date)}` : ''} اشاره می‌شود.`;
  } else {
    paragraph = `همچنین تأکید می‌شود که مفاد درخواست موکل («${shortenText(instructions, 90)}») باید در چارچوب مدارک پیوست و مقررات مربوط بررسی شود.`;
  }
  return insertBeforeClosing(text, paragraph);
}

function smoothDraft(text) {
  let out = String(text || '');
  const pairs = [
    ['مستدعی است', 'درخواست می‌شود'], ['علیهذا', 'بنابراین'], ['لهذا', 'از این رو'], ['مذکور', 'گفته‌شده'],
    ['لدالطلب', 'بنا به درخواست'], ['مبذول', 'انجام‌شده'], ['مؤیداً', 'همراه با']
  ];
  for (const [from, to] of pairs) out = out.split(from).join(to);
  if (!out.includes('به بیان ساده‌تر')) {
    out = insertBeforeClosing(out, 'به بیان ساده‌تر، آنچه در این متن آمده بر پایه اطلاعات پرونده و مدارک پیوست است.');
  }
  return out;
}

function addCustomNote(text, request, ctx) {
  const req = cleanOneLine(request).replace(/[.!؟?]+$/, '');
  const courtLike = ['defense', 'complaint', 'notice', 'custom'].includes(ctx.docType);
  const paragraph = courtLike
    ? `همچنین در خصوص «${req}»، خواهشمند است توجه و اقدام لازم در چارچوب این پرونده صورت پذیرد.`
    : `همچنین درباره «${req}»: این موضوع نیز در متن لحاظ شده و در پیگیری‌های بعدی بررسی می‌شود.`;
  return insertBeforeClosing(text, paragraph);
}

function refineDraftText(text, request, ctx) {
  const r = cleanOneLine(request);
  if (/کوتاه|خلاصه|مجمل|کمتر/.test(r)) return shortenDraft(text);
  if (/رسمی|اداری|محکم/.test(r)) return formalizeDraft(text);
  if (/جزئیات|بیشتر|تکمیل|توضیح|مستند/.test(r)) return addDetailToDraft(text, ctx);
  if (/روان|ساده|روان‌تر|روانتر/.test(r)) return smoothDraft(text);
  return addCustomNote(text, r, ctx);
}

/* ============================ دستیار هوشمند (نسخه نمایشی) ============================ */

function normalizeFa(text) {
  return String(text || '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/\u200c/g, ' ').trim();
}

function inferDocType(text) {
  const t = normalizeFa(text);
  if (/لایحه|دفاعیه|دفاع/.test(t)) return 'defense';
  if (/دادخواست|شکواییه/.test(t)) return 'complaint';
  if (/اظهارنامه/.test(t)) return 'notice';
  if (/نامه\s*به\s*موکل|نامه\s*برا(ی|ی)\s*موکل|اطلاع.*موکل|گزارش.*موکل/.test(t)) return 'letter';
  if (/صورتجلسه|صورت\s*جلسه/.test(t)) return 'minutes';
  return null;
}

function assistantGreeting(caseItem) {
  const stage = getCurrentStage(caseItem);
  const next = getNextReminderForCase(caseItem.id);
  return `سلام! من دستیار لونی هستم و اطلاعات پرونده «${caseItem.title}» را خوانده‌ام.\n\nالان در مرحله «${stage ? stage.title : 'پایان مراحل'}» هستیم${next ? ` و نزدیک‌ترین کار «${next.title}» است (${relInfo(next.date).text})` : ''}.\n\nمی‌توانم خلاصه پرونده را بگویم، قدم بعدی را مشخص کنم، یادآور بسازم یا پیش‌نویس اولیه بنویسم. چه کاری انجام بدهم؟`;
}

function buildAssistantReply(rawText, caseItem) {
  const c = caseItem;
  const t = normalizeFa(rawText);
  const has = (...words) => words.some(w => t.includes(normalizeFa(w)));
  const stage = getCurrentStage(c);
  const stageTitle = stage ? stage.title : 'پایان مراحل';
  const next = getNextReminderForCase(c.id);
  const open = getOpenRemindersForCase(c.id);

  const wantsReminder = (has('یادآور', 'یاداور') && has('بساز', 'بذار', 'بزار', 'اضافه', 'تنظیم', 'ثبت', 'بده', 'بگیر', 'یادم')) ||
    has('یادم بنداز', 'یادم بیار', 'یادآوری کن') ||
    (has('یادآور', 'یاداور') && t.length < 26 && !has('چه', 'چی', 'کی', 'دارم', 'داریم', 'هست'));

  if (wantsReminder) {
    let dayOffset = 1;
    if (has('پس فردا', 'پس‌فردا', 'پسفردا')) dayOffset = 2;
    else if (has('هفته بعد', 'هفته آینده', 'هفته دیگه', 'هفته دیگر')) dayOffset = 7;
    else if (has('فردا')) dayOffset = 1;
    else {
      const m = t.match(/([0-9۰-۹]+)\s*روز/);
      if (m) {
        const num = Number(toEn(m[1]));
        if (num > 0 && num <= 180) dayOffset = num;
      }
    }
    let title = `پیگیری مرحله «${stageTitle}»`;
    if (has('تماس', 'زنگ')) title = 'تماس با موکل';
    else if (has('لایحه')) title = 'ارسال لایحه دفاعیه';
    else if (has('مدرک', 'مدارک', 'فایل')) title = 'تحویل مدارک تکمیلی';
    else if (has('جلسه')) title = 'هماهنگی برای جلسه';
    else if (has('اقساط', 'پرداخت')) title = 'پیگیری پرداخت';
    const date = offsetDate(dayOffset);
    const payload = {
      caseId: c.id, title, stageTitle: stage ? stage.title : '', date, time: '09:00',
      type: 'followup', repeat: 'once', notify: '1day', channels: { app: true, sms: false },
      priority: 'normal', note: `پیشنهاد دستیار برای پیگیری پرونده «${c.title}».`, source: 'assistant'
    };
    return {
      text: `یک یادآور برای پرونده «${c.title}» آماده کردم. اگر درست است، تأیید کن تا در پرونده ثبت شود.`,
      action: { type: 'reminder', payload, status: 'pending' }
    };
  }

  const explicitDraft = has('بنویس', 'پیش‌نویس', 'پیشنویس', 'نگارش', 'تهیه کن', 'تنظیم کن', 'بساز');
  const inferred = inferDocType(t);
  if (inferred && (explicitDraft || t.length < 40 || has('می‌خواهم', 'میخوام', 'می‌خوام'))) {
    const meta = DRAFT_TYPES.find(d => d.key === inferred);
    return {
      text: `برای پرونده «${c.title}» یک «${meta.title}» آماده می‌کنم. در کارگاه نوشتن فقط بگو چه چیزی باید در متن باشد؛ بقیه را از روی اطلاعات پرونده می‌نویسم.`,
      action: { type: 'openDraft', docType: inferred }
    };
  }
  if (explicitDraft && has('نامه', 'متن', 'مکتوب')) {
    const type = inferDocType(t) || 'custom';
    const meta = DRAFT_TYPES.find(d => d.key === type);
    return {
      text: `باشد. در کارگاه نوشتن، «${meta.title}» را انتخاب کن و بگو چه چیزی باید در آن باشد. اطلاعات پرونده «${c.title}» از قبل در دسترس من است.`,
      action: { type: 'openDraft', docType: type }
    };
  }

  if (has('خلاصه', 'جمع بندی', 'جمعبندی') || (has('پرونده', 'موضوع') && has('توضیح بده', 'برام بگو', 'بگو'))) {
    return {
      text: `${getCaseSummary(c)}\n\n• مرحله فعلی: ${stageTitle}\n• نزدیک‌ترین کار: ${next ? `${next.title} — ${relInfo(next.date).text}` : 'یادآوری ثبت نشده است'}`,
      action: null
    };
  }

  if (has('قدم بعدی', 'قدم بعد', 'بعدی چیه', 'بعدی چیست', 'اقدام بعدی', 'چه کار', 'چیکار', 'چه کنم', 'انجام بدم')) {
    const lines = [`قدم بعدی پرونده «${c.title}»، مرحله «${stageTitle}» است.`];
    if (stage) lines.push(`۱. ${stage.description}`);
    if (next) lines.push(`${stage ? '۲' : '۱'}. یادآور «${next.title}» را در تاریخ ${faDate(next.date)} ساعت ${faTime(next.time)} انجام بده (${relInfo(next.date).text}).`);
    else lines.push(`${stage ? '۲' : '۱'}. برای این مرحله یک یادآور بگذار تا از قلم نیفتد.`);
    lines.push(`${stage ? '۳' : '۲'}. بعد از انجام کار، نتیجه را در بخش «مراحل» ثبت کن تا در پرونده بماند.`);
    return {
      text: lines.join('\n'),
      action: { type: 'openCase', caseId: c.id, tab: 'stages', label: 'باز کردن مراحل پرونده' }
    };
  }

  if (has('مهلت', 'سررسید', 'چند روز', 'کی هست', 'جلسه بعدی', 'موعد', 'یادآورها', 'یادآورهای')) {
    if (!open.length) {
      return {
        text: `برای پرونده «${c.title}» یادآور بازی نداری. اگر بخواهی، همین حالا یکی می‌سازم تا کار از قلم نیفتد.`,
        action: { type: 'quickPrompt', prompt: 'یه یادآور برای فردا بساز', label: 'ساختن یادآور' }
      };
    }
    const lines = [`برای پرونده «${c.title}» ${toFa(open.length)} یادآور باز داری:`];
    open.forEach((r, i) => {
      lines.push(`${toFa(i + 1)}. ${r.title} — ${faDate(r.date)}، ساعت ${faTime(r.time)} (${relInfo(r.date).text})`);
    });
    return { text: lines.join('\n'), action: { type: 'openCase', caseId: c.id, tab: 'reminders', label: 'دیدن همه یادآورها' } };
  }

  if (has('مدرک', 'مدارک', 'فایل', 'فایل‌ها', 'اسناد')) {
    if (!c.documents.length) {
      return {
        text: `هنوز مدرکی به پرونده «${c.title}» اضافه نشده است. از بخش مدارک می‌توانی عکس، PDF یا فایل Word را اضافه کنی.`,
        action: { type: 'openCase', caseId: c.id, tab: 'documents', label: 'افزودن مدرک' }
      };
    }
    const lines = [`${toFa(c.documents.length)} مدرک در پرونده «${c.title}» داری:`];
    c.documents.slice(0, 5).forEach(d => {
      const cat = DOC_CATEGORIES[d.category]?.label || 'سایر';
      lines.push(`• ${d.name} — ${cat}`);
    });
    if (c.documents.length > 5) lines.push(`و ${toFa(c.documents.length - 5)} مدرک دیگر.`);
    return {
      text: lines.join('\n'),
      action: { type: 'openCase', caseId: c.id, tab: 'documents', label: 'دیدن همه مدارک' }
    };
  }

  if (has('سلام', 'درود', 'وقت بخیر', 'صبح بخیر', 'شب بخیر')) {
    return { text: `سلام! آماده‌ام. می‌توانم خلاصه پرونده «${c.title}» را بگویم، قدم بعدی را مشخص کنم، یادآور بسازم یا پیش‌نویس اولیه بنویسم. کدام را می‌خواهی؟`, action: null };
  }
  if (has('ممنون', 'مرسی', 'سپاس', 'تشکر', 'دستت درد نکنه')) {
    return { text: 'خواهش می‌کنم. هر وقت کاری بود، همین‌جا هستم. یادت باشد متن‌های پیشنهادی را قبل از استفاده خودت بازبینی کنی.', action: null };
  }

  return {
    text: `من روی اطلاعات پرونده «${c.title}» کار می‌کنم. می‌توانم این کارها را انجام بدهم:\n\n• گفتن خلاصه پرونده\n• مشخص‌کردن قدم بعدی\n• ساختن یادآور برای کارهای مهم\n• آماده‌کردن پیش‌نویس اولیه لایحه، دادخواست یا نامه\n\nکدام یکی را می‌خواهی؟`,
    action: null
  };
}
