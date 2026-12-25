// =========================================================================
// SIRTE GULF AIRPORT — AIR OPERATIONS UNIT REPORTING PWA
// =========================================================================
const STORAGE_KEY_REPORTS = 'sga_aou_reports_v2';
const STORAGE_KEY_SETTINGS = 'sga_aou_settings_v2';
const DEFAULT_LOGO_PATH = './icons/logo.png';

const DEFAULT_SETTINGS = {
  country: 'دولة ليبيا',
  authority: '', // Optional extra line — blank per approved letterhead
  airport: 'مطار خليج سرت الدولي',
  codes: 'HLGS / SRX',
  unit: 'وحدة التشغيل الجوي',
  prefix: 'SRX-AOU',
  recipient: 'السيد / مدير إدارة التشغيل والسلامة',
  cc: 'السيد مدير المطار، مكتب إدارة السلامة (SMS)، الشؤون الإدارية',
  headName: 'رئيس وحدة التشغيل الجوي',
  whatsappPhone: '',
  logoDataUrl: '', // Empty uses official ./icons/logo.png
  showStamp: true, // Toggleable official stamp box
  stampDataUrl: ''
};

const QUICK_PRESETS = [
  {
    label: 'تجاوز سرعة بالساحة',
    type: 'مخالفة سلامة',
    category: 'سلامة الساحة والمركبات',
    severity: 'عالية',
    subject: 'تجاوز السرعة المقررة لمركبة خدمات داخل ساحة وقوف الطائرات',
    details: 'أثناء الجولة التفقدية الميدانية في ساحة وقوف الطائرات (Apron)، تم رصد مركبة خدمات أرضية تسير بسرعة تتجاوز الحد المسموح به (25 كم/ساعة) دون تشغيل الإشارة التحذيرية العلوية، وذلك بالقرب من مسار حركة الطائرات.',
    immediateAction: 'تم استيقاف السائق فوراً وتنبيهه بمخاطر القيادة غير الآمنة وتوثيق رقم المركبة.',
    recommendation: 'توجيه لفت نظر خطي وإعادة تدريب السائق على قواعد القيادة الآمنة داخل الساحة (Airside Driving).'
  },
  {
    label: 'عدم ارتداء السترة (PPE)',
    type: 'مخالفة سلامة',
    category: 'معدات الوقاية الشخصية (PPE)',
    severity: 'متوسطة',
    subject: 'عدم الالتزام بارتداء السترة العاكسة ومعدات الوقاية الشخصية',
    details: 'لوحظ تواجد الموظف المعني داخل نطاق العمليات الأرضية في الساحة دون ارتداء السترة العاكسة عالية الوضوح (High-Vis Vest)، مما يشكل خطراً على سلامته الشخصية أثناء حركة المعدات والطائرات.',
    immediateAction: 'تم توجيه الموظف لمغادرة النطاق التشغيلي فوراً والالتزام بمعدات الوقاية قبل العودة للعمل.',
    recommendation: 'توجيه تنبيه خطي والتأكيد على مشرفي النوبات بضرورة فحص الجاهزية قبل بدء العمل.'
  },
  {
    label: 'مخلفات أجسام غريبة (FOD)',
    type: 'مخالفة سلامة',
    category: 'مخلفات أجسام غريبة (FOD)',
    severity: 'متوسطة',
    subject: 'ترك مخلفات وأجسام غريبة (FOD) في موقف الطائرة بعد انتهاء المناولة',
    details: 'بعد انتهاء عمليات المناولة الأرضية ومغادرة الفريق، تم رصد بقايا أربطة بلاستيكية وقطعة معدنية صغيرة متناثرة في موقف الطائرة، وهو ما يمثل خطراً محتملاً على محركات الطائرات.',
    immediateAction: 'تم إزالة المخلفات فوراً وتأمين الموقف وإبلاغ مشرف المناولة بالتأكد من نظافة الموقف قبل فتحه.',
    recommendation: 'تشديد إجراءات فحص الساحة (FOD Check) وإلزام الفرق بتسليم المواقف نظيفة بالكامل.'
  },
  {
    label: 'تأخر / ترك موقع المناوبة',
    type: 'شكوى رسمية',
    category: 'انضباط ومناوبة',
    severity: 'عالية',
    subject: 'تأخر غير مبرر وترك موقع العمل دون تسليم رسمي للمناوبة',
    details: 'تغيب الموظف عن موقعه المحدد أثناء فترة المناوبة دون إخطار مسبق لرئيس الوحدة أو إجراء تسليم واستلام رسمي، مما تسبب في إرباك تنسيق العمليات الأرضية وتأخير إتمام الإجراءات الدورية.',
    immediateAction: 'تم تغطية الموقع مؤقتاً بمناوب بديل لضمان عدم تأثر استمرارية العمل وسلامة الرحلات.',
    recommendation: 'إحالة الشكوى للإدارة المختصة لاتخاذ الإجراء الإداري المناسب وطلب إفادة خطية من المعني.'
  },
  {
    label: 'استخدام الهاتف أثناء التوجيه',
    type: 'مخالفة تشغيلية',
    category: 'اتصالات وتوجيه أرضي',
    severity: 'متوسطة',
    subject: 'استخدام الهاتف المحمول الشخصي وعدم متابعة التردد اللاسلكي',
    details: 'رُصد الموظف وهو منشغل بالهاتف الشخصي خلال توقيت حساس من عمليات التوجيه الأرضي، ولم يستجب للنداء الأول عبر جهاز الاتصال اللاسلكي (VHF).',
    immediateAction: 'تم التنبيه الفوري عبر اللاسلكي والميدان، وإلزامه بحفظ الهاتف أثناء تأدية المهام التشغيلية.',
    recommendation: 'تعميم تذكيري بحظر استخدام الهواتف الشخصية أثناء التوجيه الأرضي وتوجيه تنبيه للمعني.'
  },
  {
    label: 'شكوى سلوك مهني',
    type: 'شكوى رسمية',
    category: 'سلوك مهني ومخاطبة',
    severity: 'متوسطة',
    subject: 'عدم الامتثال لتعليمات التشغيل والتعامل بأسلوب غير مهني',
    details: 'عند توجيه الموظف بضرورة الالتزام بتعليمات الدخول وترتيب مسار المعدات، أبدى عدم تجاوب مع التعليمات الصادرة عن مشرف التشغيل الجوي وخاطب الفريق بأسلوب غير لائق أمام العاملين.',
    immediateAction: 'تم احتواء الموقف مهنياً وتوجيه الملاحظة لضمان سير العمل دون تعطيل وتوثيق الواقعة.',
    recommendation: 'استدعاء المعني لأخذ أقواله والتأكيد على الالتزام بضوابط السلوك المهني والتسلسل الوظيفي.'
  },
  {
    label: 'نقص جاهزية معدة',
    type: 'ملاحظة يومية',
    category: 'جاهزية معدات ومنشآت',
    severity: 'منخفضة',
    subject: 'ملاحظة فنية حول ضعف إضاءة / نقص تجهيز معدة أرضية',
    details: 'خلال الفحص الروتيني قبل بداية المناوبة، تبيّن وجود عطل بسيط في الإضاءة التحذيرية لإحدى المعدات المساندة في الساحة، مما يستدعي معالجتها قبل فترات التشغيل الليلي.',
    immediateAction: 'تم إخراج المعدة مؤقتاً من العمل الليلي وإشعار قسم الصيانة الفنية.',
    recommendation: 'سرعة صيانة المعدة وإعادة إدخالها للخدمة بعد الفحص الفني من قبل قسم السلامة.'
  }
];

const QUICK_RECS = [
  'توجيه لفت نظر خطي',
  'طلب إفادة رسمية من المعني',
  'إحالة إلى الشؤون الإدارية للتحقيق',
  'تعليق تصريح دخول الساحة مؤقتاً',
  'إعادة تأهيل وتدريب على السلامة',
  'تعميم تنبيهي على جميع النوبات',
  'تكليف الصيانة بالمعالجة الفورية'
];

function buildSampleReports() {
  return [
    {
      id: 'rep_001',
      ref: 'SRX-AOU-2026-001',
      type: 'مخالفة سلامة',
      date: '2026-12-22',
      time: '09:40',
      shift: 'الصباحية',
      severity: 'عالية',
      category: 'سلامة الساحة والمركبات',
      status: 'مرفوع للمراجعة',
      recipient: DEFAULT_SETTINGS.recipient,
      cc: DEFAULT_SETTINGS.cc,
      empName: 'خالد محمد (مثال توضيحي)',
      empRole: 'سائق مركبة خدمات أرضية',
      empDept: 'الخدمات الأرضية والمناولة',
      empBadge: 'SRX-214',
      location: 'ساحة وقوف الطائرات (Apron) — موقف 1',
      flight: 'مركبة دعم أرضي #07',
      witnesses: 'مراقب الساحة المناوب',
      subject: 'تجاوز السرعة المقررة وعدم ارتداء السترة العاكسة أثناء تحرك الطائرة',
      details: 'خلال متابعة حركة الساحة في النوبة الصباحية، رُصدت مركبة الدعم الأرضي رقم (07) تسير بسرعة تقديرية أعلى من الحد المسموح به (25 كم/ساعة) على مقربة من مسار الوقوف المخصص في الموقف رقم 1. وعند إيقاف المركبة تبيّن أيضاً عدم ارتداء السائق للسترة العاكسة عالية الوضوح وعدم تشغيل الإشارة التحذيرية العلوية.',
      immediateAction: 'تم استيقاف المركبة فوراً وإلزام السائق بارتداء السترة العاكسة وتخفيض السرعة، وتدوين تفاصيل الواقعة بحضور مراقب الساحة المناوب.',
      recommendation: 'نوصي بتوجيه لفت نظر خطي للمعني، وإلزامه بدورة تنشيطية في قواعد القيادة الآمنة داخل الساحة (Airside Driving)، والتعميم على مشرفي المناولة بتشديد الرقابة اليومية.',
      photos: [],
      isSample: true
    },
    {
      id: 'rep_002',
      ref: 'SRX-AOU-2026-002',
      type: 'مخالفة سلامة',
      date: '2026-12-21',
      time: '16:15',
      shift: 'المسائية',
      severity: 'متوسطة',
      category: 'مخلفات أجسام غريبة (FOD)',
      status: 'قيد المتابعة',
      recipient: DEFAULT_SETTINGS.recipient,
      cc: DEFAULT_SETTINGS.cc,
      empName: 'فريق المناولة (ب) (مثال توضيحي)',
      empRole: 'فنيو مناولة أمتعة',
      empDept: 'الخدمات الأرضية والمناولة',
      empBadge: 'TEAM-B',
      location: 'ساحة وقوف الطائرات (Apron) — موقف 2',
      flight: 'موقف 2 — بعد الإقلاع',
      witnesses: 'فني فحص الساحة',
      subject: 'ترك مخلفات أجسام غريبة (FOD) في موقف الطائرة عقب انتهاء المناولة',
      details: 'أثناء جولة الفحص الدورية لمواقف الطائرات عقب إنهاء خدمات المناولة الأرضية في الموقف رقم (2)، تم العثور على عدة أربطة بلاستيكية متناثرة وقطعة مطاطية مفقودة من عربة الأمتعة بالقرب من نقطة توقف المحرك الأيمن، وهو ما يشكل خطورة مباشرة على سلامة الطائرات القادمة.',
      immediateAction: 'جرى رفع كافة المخلفات وتنظيف الموقف بالكامل قبل تخصيصه لأي رحلة تالية، مع إخطار مشرف الفريق هاتفياً وميدانياً.',
      recommendation: 'إلزام فرق المناولة بتعبئة قائمة التحقق من نظافة الموقف (FOD Check) قبل مغادرته، وفحص عربات الأمتعة للتأكد من سلامة الأجزاء المطاطية.',
      photos: [],
      isSample: true
    },
    {
      id: 'rep_003',
      ref: 'SRX-AOU-2026-003',
      type: 'شكوى رسمية',
      date: '2026-12-20',
      time: '19:05',
      shift: 'المسائية',
      severity: 'عالية',
      category: 'انضباط ومناوبة',
      status: 'مرفوع للمراجعة',
      recipient: DEFAULT_SETTINGS.recipient,
      cc: DEFAULT_SETTINGS.cc,
      empName: 'سالم عبدالرحمن (مثال توضيحي)',
      empRole: 'منسق عمليات أرضية',
      empDept: 'وحدة التشغيل الجوي',
      empBadge: 'SRX-109',
      location: 'مكتب وحدة التشغيل الجوي',
      flight: 'جدول النوبة المسائية',
      witnesses: 'مشرف النوبة الصباحية والمناوب البديل',
      subject: 'تأخر متكرر ومغادرة موقع المناوبة قبل إتمام التسليم الرسمي',
      details: 'لوحظ تأخر الموظف المعني عن استلام نوبته المسائية لمدة (50 دقيقة) دون إذن أو إبلاغ مسبق لرئيس الوحدة، فضلاً عن مغادرته الموقع قبل نهاية النوبة يوم الأربعاء الماضي دون توقيع محضر التسليم والاستلام، ما وضع ضغطاً تشغيلياً إضافياً على الفريق المناوب.',
      immediateAction: 'تم تكليف مناوب بديل لتغطية فترة التأخر وضمان استمرارية التنسيق التشغيلي وعدم تأثر جاهزية الرحلات، وتوثيق ساعات الحضور والانصراف.',
      recommendation: 'إحالة الشكوى إلى إدارة التشغيل والسلامة والشؤون الإدارية لاستدعاء الموظف وأخذ إفادته الخطية واتخاذ الإجراء التأديبي وفق اللوائح المعتمدة.',
      photos: [],
      isSample: true
    },
    {
      id: 'rep_004',
      ref: 'SRX-AOU-2026-004',
      type: 'مخالفة تشغيلية',
      date: '2026-12-18',
      time: '11:20',
      shift: 'الصباحية',
      severity: 'متوسطة',
      category: 'اتصالات وتوجيه أرضي',
      status: 'تم الإجراء / مغلق',
      recipient: DEFAULT_SETTINGS.recipient,
      cc: DEFAULT_SETTINGS.cc,
      empName: 'مفتاح علي (مثال توضيحي)',
      empRole: 'موجه حركة أرضية',
      empDept: 'الخدمات الأرضية والمناولة',
      empBadge: 'SRX-308',
      location: 'ممرات التوصيل (Taxiways)',
      flight: 'قناة التشغيل اللاسلكي',
      witnesses: 'رئيس النوبة الصباحية',
      subject: 'استخدام الهاتف المحمول الشخصي وعدم الرد الفوري على اللاسلكي',
      details: 'خلال فترة الحركة النشطة على ممر التوصيل، لوحظ انشغال الموظف باستخدام هاتفه المحمول الشخصي مما أدى إلى تأخر استجابته لنداءين متتاليين عبر جهاز الاتصال اللاسلكي من غرفة العمليات.',
      immediateAction: 'تم استدعاؤه فور انتهاء المهمة وتوجيه تنبيه شفهي مباشر بضرورة الالتزام التام بسياسة حظر الهواتف الشخصية أثناء العمل في النطاق الجوي.',
      recommendation: 'إصدار تعميم دوري يذكّر جميع العاملين بضوابط الاتصالات اللاسلكية وإغلاق البلاغ بعد توقيع المعني بالعلم.',
      photos: [],
      isSample: true
    },
    {
      id: 'rep_005',
      ref: 'SRX-AOU-2026-005',
      type: 'شكوى رسمية',
      date: '2026-12-15',
      time: '14:10',
      shift: 'الصباحية',
      severity: 'منخفضة',
      category: 'تصاريح وأمن الساحة',
      status: 'تم الإجراء / مغلق',
      recipient: DEFAULT_SETTINGS.recipient,
      cc: DEFAULT_SETTINGS.cc,
      empName: 'طارق مفتاح (مثال توضيحي)',
      empRole: 'فني صيانة متعاقد',
      empDept: 'شركات متعاقدة / مقاولون',
      empBadge: 'TEMP-044',
      location: 'بوابة الساحة الأمنية',
      flight: 'أعمال صيانة إنارة الساحة',
      witnesses: 'عنصر أمن البوابة',
      subject: 'محاولة الدخول لتأدية عمل دون إبراز تصريح الساحة الساري بشكل ظاهر',
      details: 'عند عبور بوابة الساحة الأمنية لتنفيذ مهمة صيانة مجدولة، لم يلتزم الفني المتعاقد بإبراز بطاقة التصريح المؤقت بشكل ظاهر، وأبدى تحفظاً أولياً عند طلب التوقف للتحقق الأمني من القائمة المعتمدة.',
      immediateAction: 'تم إيقافه عند البوابة حتى تم التحقق من هويته وتجديد تعليمات إظهار البطاقة طوال فترة التواجد داخل الساحة.',
      recommendation: 'التنبيه على الشركة المتعاقدة بوجوب التزام جميع العاملين لديها بإظهار التصاريح والتعاون الكامل مع تعليمات التشغيل والأمن.',
      photos: [],
      isSample: true
    }
  ];
}

// State
let state = {
  settings: { ...DEFAULT_SETTINGS },
  reports: [],
  activeTab: 'archive',
  selectedReportId: null,
  template: 'classic',
  zoom: 1,
  formPhotos: [],
  deferredInstallPrompt: null,
  cachedDefaultLogoDataUrl: ''
};

function safeLoad(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSave(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function initState() {
  const savedSettings = safeLoad(STORAGE_KEY_SETTINGS, null);
  if (savedSettings) {
    state.settings = { ...DEFAULT_SETTINGS, ...savedSettings };
  }
  const savedReports = safeLoad(STORAGE_KEY_REPORTS, null);
  if (Array.isArray(savedReports) && savedReports.length > 0) {
    state.reports = savedReports;
  } else {
    state.reports = buildSampleReports();
    safeSave(STORAGE_KEY_REPORTS, state.reports);
  }
  state.selectedReportId = state.reports[0]?.id || null;
}

function getLogoSrc() {
  return state.settings.logoDataUrl || DEFAULT_LOGO_PATH;
}

function getLogoHTML(heightPx = 56, forExport = false) {
  const src = forExport && !state.settings.logoDataUrl && state.cachedDefaultLogoDataUrl
    ? state.cachedDefaultLogoDataUrl
    : getLogoSrc();
  return `<img src="${src}" alt="شعار مطار خليج سرت الدولي" style="height:${heightPx}px;width:auto;max-width:140px;object-fit:contain;display:block;margin:0 auto;" />`;
}

function cacheDefaultLogoAsDataUrl() {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0);
      state.cachedDefaultLogoDataUrl = c.toDataURL('image/png');
    } catch (e) {}
  };
  img.src = DEFAULT_LOGO_PATH;
}

// Utils
function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}

function getTodayISO() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
}

function getCurrentTimeHM() {
  const n = new Date();
  return `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
}

function generateNextRef() {
  const year = new Date().getFullYear();
  const prefix = `${state.settings.prefix || 'SRX-AOU'}-${year}-`;
  let maxNum = 0;
  for (const r of state.reports) {
    if (r.ref && r.ref.startsWith(prefix)) {
      const num = parseInt(r.ref.replace(prefix, ''), 10);
      if (!isNaN(num) && num > maxNum) maxNum = num;
    }
  }
  return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
}

function getSeverityClass(sev) {
  if (sev === 'حرجة') return 'badge-sev-critical';
  if (sev === 'عالية') return 'badge-sev-high';
  if (sev === 'متوسطة') return 'badge-sev-medium';
  return 'badge-sev-low';
}

function getSeverityColorHex(sev) {
  if (sev === 'حرجة') return '#b91c1c';
  if (sev === 'عالية') return '#c2410c';
  if (sev === 'متوسطة') return '#b45309';
  return '#047857';
}

function formatDateArabic(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return `${d} / ${m} / ${y}`;
}

function generateBarcodeSVG(ref) {
  const seed = (ref || 'SRX-001').split('').reduce((a, c) => a + c.charCodeAt(0) * 17, 13);
  let bars = '';
  let x = 2;
  for (let i = 0; i < 22; i++) {
    const w = ((seed + i * 31) % 3) + 1;
    const h = i % 5 === 0 ? 24 : 20;
    if (i % 2 === 0 || (seed + i) % 3 === 0) {
      bars += `<rect x="${x}" y="2" width="${w}" height="${h}" fill="#0c2340"/>`;
    }
    x += w + 1.5;
  }
  const width = Math.max(x + 2, 68);
  return `<svg width="${width}" height="28" viewBox="0 0 ${width} 28" xmlns="http://www.w3.org/2000/svg">${bars}</svg>`;
}

// Branding & Stamp Sync
function syncBranding() {
  const src = getLogoSrc();
  document.getElementById('header-logo-wrap').innerHTML = `<img src="${src}" alt="شعار المطار" />`;
  document.getElementById('settings-logo-preview').innerHTML = `<img src="${src}" alt="شعار المطار" />`;
  document.getElementById('header-airport-name').textContent = state.settings.airport;
  document.getElementById('header-unit-name').textContent = state.settings.unit;
  document.getElementById('header-codes').textContent = state.settings.codes;
  document.getElementById('header-recipient-short').textContent =
    (state.settings.recipient || 'إدارة التشغيل والسلامة').replace(/^السيد\s*\/\s*مدير\s*/, '');
  document.getElementById('nav-count-badge').textContent = state.reports.length;

  const stampOn = state.settings.showStamp !== false;
  const tp = document.getElementById('toggle-stamp-preview');
  const sp = document.getElementById('s-show-stamp');
  if (tp) tp.checked = stampOn;
  if (sp) sp.checked = stampOn;

  const stampPreview = document.getElementById('settings-stamp-preview');
  if (stampPreview) {
    stampPreview.innerHTML = state.settings.stampDataUrl
      ? `<img src="${state.settings.stampDataUrl}" alt="الختم" style="width:100%;height:100%;object-fit:contain;" />`
      : 'ختم يدوي';
  }
}

function toggleStampOption(enabled) {
  state.settings.showStamp = !!enabled;
  safeSave(STORAGE_KEY_SETTINGS, state.settings);
  syncBranding();
  if (state.activeTab === 'preview') renderPreview();
  showToast(enabled ? 'تم إظهار خانة ختم وحدة التشغيل الجوي' : 'تم إخفاء خانة ختم وحدة التشغيل الجوي');
}

// Navigation
function switchTab(tabId) {
  state.activeTab = tabId;
  ['new', 'archive', 'preview', 'settings'].forEach(id => {
    document.getElementById(`tab-${id}`).classList.toggle('hidden', id !== tabId);
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  if (tabId === 'archive') renderArchive();
  if (tabId === 'preview') {
    populatePreviewSelector();
    renderPreview();
    autoFitPreviewOnMobile();
  }
  if (tabId === 'settings') populateSettingsForm();
}

function startNewReport() {
  resetForm();
  switchTab('new');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Presets & Form
function renderPresetsAndChips() {
  document.getElementById('presets-bar').innerHTML = QUICK_PRESETS.map((p, i) => `
    <button type="button" class="chip" onclick="applyPreset(${i})">${esc(p.label)}</button>
  `).join('');
  document.getElementById('rec-chips').innerHTML = QUICK_RECS.map((r, i) => `
    <button type="button" class="chip" onclick="appendRec(${i})">+ ${esc(r)}</button>
  `).join('');
}

function applyPreset(idx) {
  const p = QUICK_PRESETS[idx];
  if (!p) return;
  document.getElementById('f-type').value = p.type;
  document.getElementById('f-category').value = p.category;
  document.getElementById('f-severity').value = p.severity;
  document.getElementById('f-subject').value = p.subject;
  document.getElementById('f-details').value = p.details;
  document.getElementById('f-immediate-action').value = p.immediateAction;
  document.getElementById('f-recommendation').value = p.recommendation;
  showToast(`تم تطبيق قالب: ${p.label}`);
}

function appendRec(idx) {
  const txt = QUICK_RECS[idx];
  const ta = document.getElementById('f-recommendation');
  if (!ta.value.trim()) ta.value = `- ${txt}.`;
  else if (!ta.value.includes(txt)) ta.value = `${ta.value.trim()}\n- ${txt}.`;
}

function resetForm() {
  document.getElementById('report-form').reset();
  document.getElementById('f-id').value = '';
  const ref = generateNextRef();
  document.getElementById('f-ref').value = ref;
  document.getElementById('f-ref-preview').textContent = ref;
  document.getElementById('f-date').value = getTodayISO();
  document.getElementById('f-time').value = getCurrentTimeHM();
  document.getElementById('f-recipient').value = state.settings.recipient;
  document.getElementById('f-cc').value = state.settings.cc;
  document.getElementById('form-heading').textContent = 'تسجيل تقرير مخالفة أو شكوى جديد';
  document.getElementById('editing-indicator').classList.add('hidden');
  state.formPhotos = [];
  renderFormPhotos();
}

function loadReportIntoForm(id) {
  const r = state.reports.find(x => x.id === id);
  if (!r) return;
  document.getElementById('f-id').value = r.id;
  document.getElementById('f-type').value = r.type;
  document.getElementById('f-ref').value = r.ref;
  document.getElementById('f-ref-preview').textContent = r.ref;
  document.getElementById('f-date').value = r.date;
  document.getElementById('f-time').value = r.time;
  document.getElementById('f-shift').value = r.shift || 'الصباحية';
  document.getElementById('f-severity').value = r.severity;
  document.getElementById('f-category').value = r.category;
  document.getElementById('f-status').value = r.status;
  document.getElementById('f-recipient').value = r.recipient || state.settings.recipient;
  document.getElementById('f-cc').value = r.cc || state.settings.cc;
  document.getElementById('f-emp-name').value = r.empName;
  document.getElementById('f-emp-role').value = r.empRole || '';
  document.getElementById('f-emp-dept').value = r.empDept;
  document.getElementById('f-emp-badge').value = r.empBadge || '';
  document.getElementById('f-location').value = r.location;
  document.getElementById('f-flight').value = r.flight || '';
  document.getElementById('f-witnesses').value = r.witnesses || '';
  document.getElementById('f-subject').value = r.subject;
  document.getElementById('f-details').value = r.details;
  document.getElementById('f-immediate-action').value = r.immediateAction || '';
  document.getElementById('f-recommendation').value = r.recommendation || '';
  state.formPhotos = Array.isArray(r.photos) ? [...r.photos] : [];
  renderFormPhotos();

  document.getElementById('form-heading').textContent = `تعديل التقرير: ${r.ref}`;
  document.getElementById('editing-indicator').classList.remove('hidden');
  switchTab('new');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handlePhotoUpload(e) {
  Array.from(e.target.files || []).forEach(file => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 900 / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        state.formPhotos.push({ name: file.name, dataUrl: canvas.toDataURL('image/jpeg', 0.72) });
        renderFormPhotos();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
  e.target.value = '';
}

function removeFormPhoto(idx) {
  state.formPhotos.splice(idx, 1);
  renderFormPhotos();
}

function renderFormPhotos() {
  const wrap = document.getElementById('f-photo-list');
  if (!state.formPhotos.length) {
    wrap.innerHTML = `<span style="font-size:12px;color:var(--muted);">لا توجد صور مرفقة حالياً.</span>`;
    return;
  }
  wrap.innerHTML = state.formPhotos.map((p, i) => `
    <div class="photo-thumb">
      <img src="${p.dataUrl}" alt="مرفق ${i + 1}" />
      <button type="button" onclick="removeFormPhoto(${i})" title="إزالة">✕</button>
    </div>
  `).join('');
}

function handleFormSubmit(e) {
  e.preventDefault();
  const existingId = document.getElementById('f-id').value;
  const obj = {
    id: existingId || `rep_${Date.now()}`,
    ref: document.getElementById('f-ref').value.trim() || generateNextRef(),
    type: document.getElementById('f-type').value,
    date: document.getElementById('f-date').value,
    time: document.getElementById('f-time').value,
    shift: document.getElementById('f-shift').value,
    severity: document.getElementById('f-severity').value,
    category: document.getElementById('f-category').value,
    status: document.getElementById('f-status').value,
    recipient: document.getElementById('f-recipient').value.trim() || state.settings.recipient,
    cc: document.getElementById('f-cc').value.trim(),
    empName: document.getElementById('f-emp-name').value.trim(),
    empRole: document.getElementById('f-emp-role').value.trim(),
    empDept: document.getElementById('f-emp-dept').value,
    empBadge: document.getElementById('f-emp-badge').value.trim(),
    location: document.getElementById('f-location').value.trim(),
    flight: document.getElementById('f-flight').value.trim(),
    witnesses: document.getElementById('f-witnesses').value.trim(),
    subject: document.getElementById('f-subject').value.trim(),
    details: document.getElementById('f-details').value.trim(),
    immediateAction: document.getElementById('f-immediate-action').value.trim(),
    recommendation: document.getElementById('f-recommendation').value.trim(),
    photos: [...state.formPhotos],
    isSample: false
  };

  if (existingId) {
    const idx = state.reports.findIndex(r => r.id === existingId);
    if (idx !== -1) state.reports[idx] = obj;
    else state.reports.unshift(obj);
  } else {
    state.reports.unshift(obj);
  }

  safeSave(STORAGE_KEY_REPORTS, state.reports);
  state.selectedReportId = obj.id;
  syncBranding();

  if (window._submitMode === 'whatsapp') {
    window._submitMode = 'preview';
    showToast('تم الحفظ — جاري تجهيز رسالة واتساب');
    openWhatsAppModal(obj.id);
  } else {
    showToast('تم حفظ التقرير بنجاح');
    if (state.template === 'periodic') state.template = 'classic';
    switchTab('preview');
  }
  resetForm();
}

// Archive
function getFilteredReports() {
  const q = (document.getElementById('filter-search')?.value || '').trim().toLowerCase();
  const type = document.getElementById('filter-type')?.value || '';
  const sev = document.getElementById('filter-severity')?.value || '';
  const period = document.getElementById('filter-period')?.value || 'all';
  const today = getTodayISO();

  return state.reports.filter(r => {
    if (type && r.type !== type) return false;
    if (sev && r.severity !== sev) return false;
    if (period === 'today' && r.date !== today) return false;
    if (period === '7' || period === '30') {
      const diff = (new Date(today) - new Date(r.date)) / 86400000;
      if (diff > parseInt(period, 10) || diff < -1) return false;
    }
    if (q) {
      const hay = `${r.ref} ${r.empName} ${r.empDept} ${r.subject} ${r.location} ${r.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
}

function renderArchive() {
  const all = state.reports;
  document.getElementById('archive-kpis').innerHTML = [
    { label: 'إجمالي التقارير', val: all.length, color: 'var(--text)' },
    { label: 'تقارير اليوم', val: all.filter(r => r.date === getTodayISO()).length, color: 'var(--link)' },
    { label: 'خطورة عالية / حرجة', val: all.filter(r => r.severity === 'عالية' || r.severity === 'حرجة').length, color: 'var(--error)' },
    { label: 'قيد المتابعة / مفتوح', val: all.filter(r => r.status !== 'تم الإجراء / مغلق').length, color: 'var(--warning)' }
  ].map(k => `
    <div class="kpi-card">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-val" style="color:${k.color};">${k.val}</div>
    </div>
  `).join('');

  const list = getFilteredReports();
  const wrap = document.getElementById('archive-list');
  if (!list.length) {
    wrap.innerHTML = `<div class="card" style="text-align:center;color:var(--muted);padding:32px;">لا توجد تقارير مطابقة لخيارات البحث الحالية.</div>`;
    return;
  }

  wrap.innerHTML = list.map(r => `
    <div class="archive-item">
      <div class="stack-sm" style="gap:5px;flex:1;min-width:0;">
        <div class="row-wrap" style="font-size:12px;">
          <span class="mono" style="font-weight:800;" dir="ltr">${esc(r.ref)}</span>
          <span class="badge ${getSeverityClass(r.severity)}">${esc(r.severity)}</span>
          <span class="badge badge-neutral">${esc(r.type)}</span>
          ${r.isSample ? `<span class="badge" style="border:1px solid var(--border);color:var(--muted);">مثال توضيحي</span>` : ''}
          <span style="color:var(--muted);">· ${formatDateArabic(r.date)} (${esc(r.time)})</span>
        </div>
        <div style="font-size:14.5px;font-weight:800;">${esc(r.subject)}</div>
        <div class="row-wrap" style="font-size:12px;color:var(--muted);gap:14px;">
          <span><strong>المعني:</strong> ${esc(r.empName)} (${esc(r.empDept)})</span>
          <span><strong>الموقع:</strong> ${esc(r.location)}</span>
          <span><strong>الحالة:</strong> ${esc(r.status)}</span>
        </div>
      </div>

      <div class="row-wrap" style="flex-shrink:0;">
        <button type="button" class="btn btn-primary btn-sm" onclick="previewSpecific('${r.id}')">معاينة PDF</button>
        <button type="button" class="btn btn-secondary btn-sm" onclick="openWhatsAppModal('${r.id}')">واتساب</button>
        <button type="button" class="btn btn-sm" onclick="loadReportIntoForm('${r.id}')">تعديل</button>
        <button type="button" class="btn btn-sm" onclick="cycleStatus('${r.id}')">الحالة</button>
        <button type="button" class="btn btn-danger btn-sm" onclick="deleteReport('${r.id}')" title="حذف">✕</button>
      </div>
    </div>
  `).join('');
}

function previewSpecific(id) {
  state.selectedReportId = id;
  if (state.template === 'periodic') state.template = 'classic';
  switchTab('preview');
}

function openPeriodicPreview() {
  state.template = 'periodic';
  const fromEl = document.getElementById('p-from');
  const toEl = document.getElementById('p-to');
  if (!fromEl.value) {
    const dates = state.reports.map(r => r.date).sort();
    fromEl.value = dates[0] || getTodayISO();
  }
  if (!toEl.value) toEl.value = getTodayISO();
  switchTab('preview');
}

function cycleStatus(id) {
  const order = ['مرفوع للمراجعة', 'قيد المتابعة', 'تم الإجراء / مغلق'];
  const r = state.reports.find(x => x.id === id);
  if (!r) return;
  r.status = order[(order.indexOf(r.status) + 1) % order.length];
  safeSave(STORAGE_KEY_REPORTS, state.reports);
  renderArchive();
  showToast(`تم تحديث الحالة إلى: ${r.status}`);
}

function deleteReport(id) {
  if (!confirm('هل أنت متأكد من حذف هذا التقرير؟')) return;
  state.reports = state.reports.filter(r => r.id !== id);
  if (state.selectedReportId === id) state.selectedReportId = state.reports[0]?.id || null;
  safeSave(STORAGE_KEY_REPORTS, state.reports);
  syncBranding();
  renderArchive();
  showToast('تم حذف التقرير');
}

// =========================================================================
// OFFICIAL A4 TEMPLATES (ALL 3 APPROVED + OPTIONAL STAMP BOX)
// =========================================================================
function populatePreviewSelector() {
  const sel = document.getElementById('preview-report-select');
  sel.innerHTML = state.reports.map(r =>
    `<option value="${r.id}" ${r.id === state.selectedReportId ? 'selected' : ''}>${esc(r.ref)} — ${esc(r.subject.slice(0, 34))}${r.subject.length > 34 ? '…' : ''}</option>`
  ).join('');
  sel.disabled = state.template === 'periodic';
  document.getElementById('periodic-range-bar').classList.toggle('hidden', state.template !== 'periodic');
  document.querySelectorAll('.tpl-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tpl === state.template);
  });
  const tp = document.getElementById('toggle-stamp-preview');
  if (tp) tp.checked = state.settings.showStamp !== false;
}

function onPreviewSelectionChange() {
  state.selectedReportId = document.getElementById('preview-report-select').value;
  renderPreview();
}

function setTemplate(tpl) {
  state.template = tpl;
  if (tpl === 'periodic') {
    const fromEl = document.getElementById('p-from');
    const toEl = document.getElementById('p-to');
    if (!fromEl.value) {
      const dates = state.reports.map(r => r.date).sort();
      fromEl.value = dates[0] || getTodayISO();
    }
    if (!toEl.value) toEl.value = getTodayISO();
  }
  populatePreviewSelector();
  renderPreview();
}

function buildSignatureBlock() {
  const s = state.settings;
  const showStamp = s.showStamp !== false;
  const sigImg = s.signatureDataUrl
    ? `<img src="${s.signatureDataUrl}" alt="التوقيع" style="max-height:48px;max-width:160px;object-fit:contain;margin:0 auto;display:block;" />`
    : `<div style="height:38px;border-bottom:1px dashed #94a3b8;width:150px;margin:0 auto;"></div>`;

  const stampCell = showStamp ? `
    <div style="border:1px solid #cbd5e1;border-radius:4px;padding:10px 8px;">
      <div style="font-weight:700;color:#0c2340;margin-bottom:4px;">الختم الرسمي</div>
      <div style="font-size:11px;color:#475569;margin-bottom:6px;">${esc(s.unit)}</div>
      ${s.stampDataUrl
        ? `<img src="${s.stampDataUrl}" alt="ختم وحدة التشغيل الجوي" style="max-height:66px;max-width:90px;object-fit:contain;margin:0 auto;display:block;" />`
        : `<div style="width:64px;height:64px;border:1.5px dashed #94a3b8;border-radius:50%;margin:0 auto;display:flex;align-items:center;justify-content:center;font-size:9.5px;color:#94a3b8;text-align:center;padding:4px;">ختم التشغيل الجوي</div>`
      }
    </div>
  ` : '';

  const cols = showStamp ? '1fr 1fr 1fr' : '1fr 1fr';
  return `
    <div class="avoid-break" style="margin-top:20px;display:grid;grid-template-columns:${cols};gap:14px;text-align:center;font-size:12px;">
      <div style="border:1px solid #cbd5e1;border-radius:4px;padding:10px 8px;">
        <div style="font-weight:700;color:#0c2340;margin-bottom:4px;">مُعدّ التقرير</div>
        <div style="font-size:11px;color:#475569;margin-bottom:6px;">${esc(s.headName || 'رئيس وحدة التشغيل الجوي')}</div>
        ${sigImg}
        <div style="font-size:11px;color:#64748b;margin-top:4px;">التوقيع والتاريخ</div>
      </div>
      ${stampCell}
      <div style="border:1px solid #cbd5e1;border-radius:4px;padding:10px 8px;">
        <div style="font-weight:700;color:#0c2340;margin-bottom:4px;">اعتماد / استلام</div>
        <div style="font-size:11px;color:#475569;margin-bottom:6px;">إدارة التشغيل والسلامة</div>
        <div style="height:38px;border-bottom:1px dashed #94a3b8;width:150px;margin:0 auto;"></div>
        <div style="font-size:11px;color:#64748b;margin-top:4px;">التوقيع وتاريخ الاستلام</div>
      </div>
    </div>
  `;
}

function buildPhotosBlock(report) {
  if (!report.photos || !report.photos.length) return '';
  return `
    <div class="avoid-break" style="margin-top:14px;">
      <div style="font-weight:700;color:#0c2340;font-size:12.5px;margin-bottom:6px;border-right:3px solid #0c2340;padding-right:8px;">
        الصور والمرفقات التوثيقية (${report.photos.length})
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">
        ${report.photos.map((p, i) => `
          <div style="border:1px solid #cbd5e1;border-radius:4px;padding:5px;text-align:center;background:#f8fafc;">
            <img src="${p.dataUrl}" alt="مرفق ${i + 1}" style="width:100%;max-height:160px;object-fit:contain;border-radius:2px;" />
            <div style="font-size:10.5px;color:#475569;margin-top:3px;">صورة توثيقية رقم (${i + 1})</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function buildClassicSheet(r, forExport = false) {
  const s = state.settings;
  return `
    <article class="a4-sheet doc-font">
      <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;border-bottom:3px double #0c2340;padding-bottom:10px;margin-bottom:14px;">
        <div style="font-size:12px;line-height:1.7;">
          <div style="font-weight:800;font-size:14px;color:#0c2340;">${esc(s.country)}</div>
          ${s.authority ? `<div style="font-weight:700;color:#1e293b;">${esc(s.authority)}</div>` : ''}
          <div style="font-weight:800;font-size:13.5px;color:#0c2340;">${esc(s.airport)}</div>
          <div style="font-weight:600;font-size:12px;color:#334155;">${esc(s.unit)}</div>
        </div>
        <div style="text-align:center;">
          ${getLogoHTML(68, forExport)}
          <div style="font-family:monospace;font-size:10.5px;font-weight:700;color:#8a6d3b;margin-top:2px;" dir="ltr">${esc(s.codes)}</div>
        </div>
        <div style="font-size:11.5px;line-height:1.7;text-align:left;" dir="ltr">
          <div><strong style="color:#0c2340;">Ref:</strong> <span style="font-family:monospace;">${esc(r.ref)}</span></div>
          <div><strong style="color:#0c2340;">Date:</strong> ${esc(r.date)}</div>
          <div><strong style="color:#0c2340;">Time:</strong> ${esc(r.time)} (LT)</div>
          <div><strong style="color:#0c2340;">Type:</strong> ${esc(r.type)}</div>
        </div>
      </div>

      <div style="text-align:center;margin-bottom:14px;">
        <div style="display:inline-block;background:#0c2340;color:#ffffff;padding:5px 22px;border-radius:3px;font-size:14.5px;font-weight:800;">
          ${esc(r.type === 'شكوى رسمية' ? 'نموذج شكوى رسمية — إجراءات تشغيلية' : 'تقرير مخالفة تشغيلية وسلامة جوية')}
        </div>
        ${r.isSample ? `<div style="font-size:10.5px;color:#8a6d3b;margin-top:3px;">[ مثال توضيحي ]</div>` : ''}
      </div>

      <table style="margin-bottom:12px;font-size:12.5px;">
        <tr>
          <td style="width:18%;background:#f1f5f9;font-weight:700;color:#0c2340;">إلــى :</td>
          <td style="width:47%;font-weight:700;">${esc(r.recipient)}</td>
          <td style="width:15%;background:#f1f5f9;font-weight:700;color:#0c2340;">التاريخ :</td>
          <td style="width:20%;font-weight:600;">${formatDateArabic(r.date)}</td>
        </tr>
        <tr>
          <td style="background:#f1f5f9;font-weight:700;color:#0c2340;">مــن :</td>
          <td>${esc(s.headName || 'رئيس وحدة التشغيل الجوي')} — ${esc(s.unit)}</td>
          <td style="background:#f1f5f9;font-weight:700;color:#0c2340;">الخطورة :</td>
          <td><span class="${getSeverityClass(r.severity)}" style="padding:1px 8px;border-radius:10px;font-size:11.5px;font-weight:700;">${esc(r.severity)}</span></td>
        </tr>
        <tr>
          <td style="background:#f1f5f9;font-weight:700;color:#0c2340;">الموضوع :</td>
          <td colspan="3" style="font-weight:800;color:#0c2340;">${esc(r.subject)}</td>
        </tr>
        ${r.cc ? `<tr><td style="background:#f1f5f9;font-weight:700;color:#0c2340;">نسخة إلى :</td><td colspan="3" style="font-size:11.5px;color:#334155;">${esc(r.cc)}</td></tr>` : ''}
      </table>

      <div style="font-weight:700;color:#0c2340;font-size:12.5px;margin-bottom:5px;border-right:3px solid #8a6d3b;padding-right:8px;">
        أولاً: بيانات الواقعة والطرف المعني
      </div>
      <table style="margin-bottom:12px;font-size:12px;">
        <tr>
          <td style="width:20%;background:#f8fafc;font-weight:700;color:#334155;">اسم الموظف / الطرف</td>
          <td style="width:30%;font-weight:600;">${esc(r.empName)}</td>
          <td style="width:20%;background:#f8fafc;font-weight:700;color:#334155;">القسم / الجهة</td>
          <td style="width:30%;">${esc(r.empDept)}</td>
        </tr>
        <tr>
          <td style="background:#f8fafc;font-weight:700;color:#334155;">المسمى الوظيفي</td>
          <td>${esc(r.empRole || '—')}</td>
          <td style="background:#f8fafc;font-weight:700;color:#334155;">رقم البطاقة / التصريح</td>
          <td style="font-family:monospace;">${esc(r.empBadge || '—')}</td>
        </tr>
        <tr>
          <td style="background:#f8fafc;font-weight:700;color:#334155;">الموقع داخل المطار</td>
          <td>${esc(r.location)}</td>
          <td style="background:#f8fafc;font-weight:700;color:#334155;">المناوبة / التوقيت</td>
          <td>${esc(r.shift)} (${esc(r.time)})</td>
        </tr>
        <tr>
          <td style="background:#f8fafc;font-weight:700;color:#334155;">التصنيف</td>
          <td>${esc(r.category)}</td>
          <td style="background:#f8fafc;font-weight:700;color:#334155;">الرحلة / المعدة</td>
          <td>${esc(r.flight || '—')}</td>
        </tr>
        <tr>
          <td style="background:#f8fafc;font-weight:700;color:#334155;">الشهود</td>
          <td>${esc(r.witnesses || 'لا يوجد')}</td>
          <td style="background:#f8fafc;font-weight:700;color:#334155;">الحالة الحالية</td>
          <td style="font-weight:700;color:#0c2340;">${esc(r.status)}</td>
        </tr>
      </table>

      <div class="avoid-break" style="margin-bottom:11px;">
        <div style="font-weight:700;color:#0c2340;font-size:12.5px;margin-bottom:4px;border-right:3px solid #8a6d3b;padding-right:8px;">
          ثانياً: وصف الوقائع والتفاصيل
        </div>
        <div style="border:1px solid #cbd5e1;border-radius:3px;padding:10px 12px;background:#fff;min-height:82px;white-space:pre-line;font-size:12.5px;line-height:1.75;">${esc(r.details)}</div>
      </div>

      <div class="avoid-break" style="margin-bottom:11px;">
        <div style="font-weight:700;color:#0c2340;font-size:12.5px;margin-bottom:4px;border-right:3px solid #8a6d3b;padding-right:8px;">
          ثالثاً: الإجراء الفوري المتخذ ميدانياً
        </div>
        <div style="border:1px solid #cbd5e1;border-radius:3px;padding:9px 12px;background:#f8fafc;white-space:pre-line;font-size:12.5px;line-height:1.7;">${esc(r.immediateAction || 'لم يُسجّل إجراء فوري محدد.')}</div>
      </div>

      <div class="avoid-break" style="margin-bottom:11px;">
        <div style="font-weight:700;color:#0c2340;font-size:12.5px;margin-bottom:4px;border-right:3px solid #0c2340;padding-right:8px;">
          رابعاً: التوصية والمقترح المرفوع لإدارة التشغيل والسلامة
        </div>
        <div style="border:1.5px solid #0c2340;border-radius:3px;padding:9px 12px;background:#f4f6f9;white-space:pre-line;font-size:12.5px;line-height:1.7;font-weight:600;">${esc(r.recommendation || 'يرجى الاطلاع والتوجيه بما ترونه مناسباً.')}</div>
      </div>

      ${buildPhotosBlock(r)}
      ${buildSignatureBlock()}

      <div style="margin-top:22px;border-top:1px solid #cbd5e1;padding-top:7px;display:flex;justify-content:space-between;font-size:10.5px;color:#64748b;">
        <span>${esc(s.airport)} (${esc(s.codes)}) — ${esc(s.unit)}</span>
        <span style="font-family:monospace;" dir="ltr">REF: ${esc(r.ref)} · PAGE 1/1</span>
      </div>
    </article>
  `;
}

function buildModernSheet(r, forExport = false) {
  const s = state.settings;
  const sevHex = getSeverityColorHex(r.severity);
  return `
    <article class="a4-sheet doc-font" style="padding:12mm 14mm;">
      <div style="background:#0c2340;color:#ffffff;border-radius:6px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="background:#ffffff;padding:6px 9px;border-radius:6px;display:flex;align-items:center;justify-content:center;">
            ${getLogoHTML(46, forExport)}
          </div>
          <div>
            <div style="font-size:11.5px;color:#d4b46c;font-weight:700;">${esc(s.country)}${s.authority ? ` · ${esc(s.authority)}` : ''}</div>
            <div style="font-size:15.5px;font-weight:800;">${esc(s.airport)}</div>
            <div style="font-size:11.5px;color:#cbd5e1;">${esc(s.unit)} · موجّه إلى: ${esc(r.recipient)}</div>
          </div>
        </div>
        <div style="text-align:left;background:rgba(255,255,255,0.96);color:#0c2340;border-radius:5px;padding:6px 10px;">
          <div style="font-size:10px;color:#64748b;font-weight:700;">رقم المرجع</div>
          <div style="font-family:monospace;font-size:12px;font-weight:800;" dir="ltr">${esc(r.ref)}</div>
          ${generateBarcodeSVG(r.ref)}
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;border:1px solid #e2e8f0;border-right:5px solid ${sevHex};background:#f8fafc;border-radius:5px;padding:10px 14px;margin-bottom:14px;">
        <div>
          <div style="font-size:11px;color:#64748b;">${esc(r.type)} · ${esc(r.category)} ${r.isSample ? '· (مثال توضيحي)' : ''}</div>
          <div style="font-size:15px;font-weight:800;color:#0f172a;">${esc(r.subject)}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:10px;color:#64748b;margin-bottom:2px;">مستوى الخطورة</div>
          <span style="display:inline-block;background:${sevHex};color:#fff;padding:3px 14px;border-radius:20px;font-size:12px;font-weight:700;">${esc(r.severity)}</span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;font-size:11.5px;">
        <div style="border:1px solid #e2e8f0;border-radius:5px;padding:8px 10px;">
          <div style="color:#64748b;font-size:10.5px;">التاريخ والوقت</div>
          <div style="font-weight:700;color:#0c2340;margin-top:2px;">${formatDateArabic(r.date)}</div>
          <div style="color:#475569;">${esc(r.time)} · ${esc(r.shift)}</div>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:5px;padding:8px 10px;">
          <div style="color:#64748b;font-size:10.5px;">الموظف / الطرف المعني</div>
          <div style="font-weight:700;color:#0c2340;margin-top:2px;">${esc(r.empName)}</div>
          <div style="color:#475569;">${esc(r.empRole || r.empBadge || '—')}</div>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:5px;padding:8px 10px;">
          <div style="color:#64748b;font-size:10.5px;">القسم / الجهة</div>
          <div style="font-weight:700;color:#0c2340;margin-top:2px;">${esc(r.empDept)}</div>
          <div style="color:#475569;">تصريح: ${esc(r.empBadge || 'غير مسجل')}</div>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:5px;padding:8px 10px;">
          <div style="color:#64748b;font-size:10.5px;">الموقع الميداني</div>
          <div style="font-weight:700;color:#0c2340;margin-top:2px;">${esc(r.location)}</div>
          <div style="color:#475569;">${esc(r.flight || '—')}</div>
        </div>
      </div>

      <div class="avoid-break" style="border:1px solid #e2e8f0;border-radius:6px;margin-bottom:10px;overflow:hidden;">
        <div style="background:#f1f5f9;padding:6px 12px;font-weight:800;font-size:12.5px;color:#0c2340;border-bottom:1px solid #e2e8f0;">
          تفاصيل الواقعة والرصد الميداني
        </div>
        <div style="padding:11px 13px;font-size:12.5px;line-height:1.75;white-space:pre-line;min-height:80px;">${esc(r.details)}</div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
        <div class="avoid-break" style="border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;">
          <div style="background:#f8fafc;padding:6px 12px;font-weight:700;font-size:12px;color:#0c2340;border-bottom:1px solid #e2e8f0;">
            الإجراء الفوري المتخذ
          </div>
          <div style="padding:10px 12px;font-size:12px;line-height:1.65;white-space:pre-line;">${esc(r.immediateAction || '—')}</div>
        </div>
        <div class="avoid-break" style="border:1px solid #0c2340;border-radius:6px;overflow:hidden;">
          <div style="background:#0c2340;padding:6px 12px;font-weight:700;font-size:12px;color:#ffffff;">
            التوصية لإدارة التشغيل والسلامة
          </div>
          <div style="padding:10px 12px;font-size:12px;line-height:1.65;white-space:pre-line;background:#f4f6f9;font-weight:600;">${esc(r.recommendation || '—')}</div>
        </div>
      </div>

      <div style="font-size:11.5px;color:#475569;padding:6px 10px;background:#f8fafc;border-radius:4px;border:1px solid #e2e8f0;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
        <span><strong>الشهود:</strong> ${esc(r.witnesses || 'لا يوجد')}</span>
        <span><strong>الحالة:</strong> ${esc(r.status)}</span>
        ${r.cc ? `<span><strong>نسخة إلى:</strong> ${esc(r.cc)}</span>` : ''}
      </div>

      ${buildPhotosBlock(r)}
      ${buildSignatureBlock()}

      <div style="margin-top:20px;border-top:2px solid #0c2340;padding-top:6px;display:flex;justify-content:space-between;font-size:10.5px;color:#64748b;">
        <span>${esc(s.airport)} (${esc(s.codes)}) — ${esc(s.unit)}</span>
        <span>وثيقة سلامة تشغيلية داخلية</span>
      </div>
    </article>
  `;
}

function buildPeriodicSheet(forExport = false) {
  const s = state.settings;
  const from = document.getElementById('p-from')?.value || '2000-01-01';
  const to = document.getElementById('p-to')?.value || '2099-12-31';
  const title = document.getElementById('p-title')?.value || 'التقرير الدوري لمخالفات وشكاوى وحدة التشغيل الجوي';

  const items = state.reports
    .filter(r => r.date >= from && r.date <= to)
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const countBySev = { 'حرجة': 0, 'عالية': 0, 'متوسطة': 0, 'منخفضة': 0 };
  const countByDept = {};
  items.forEach(r => {
    countBySev[r.severity] = (countBySev[r.severity] || 0) + 1;
    countByDept[r.empDept] = (countByDept[r.empDept] || 0) + 1;
  });

  const deptRows = Object.entries(countByDept)
    .sort((a, b) => b[1] - a[1])
    .map(([dept, count]) => `
      <div style="display:flex;align-items:center;gap:8px;font-size:11.5px;">
        <span style="width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(dept)}</span>
        <div style="flex:1;height:10px;background:#e2e8f0;border-radius:5px;overflow:hidden;">
          <div style="height:100%;width:${items.length ? Math.round((count / items.length) * 100) : 0}%;background:#0c2340;"></div>
        </div>
        <strong style="width:24px;text-align:center;">${count}</strong>
      </div>
    `).join('');

  return `
    <article class="a4-sheet doc-font">
      <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;border-bottom:3px double #0c2340;padding-bottom:10px;margin-bottom:12px;">
        <div style="font-size:12px;line-height:1.65;">
          <div style="font-weight:800;font-size:13.5px;color:#0c2340;">${esc(s.country)}</div>
          ${s.authority ? `<div style="font-weight:600;color:#1e293b;">${esc(s.authority)}</div>` : ''}
          <div style="font-weight:800;color:#0c2340;">${esc(s.airport)}</div>
          <div style="font-size:11.5px;color:#475569;">${esc(s.unit)}</div>
        </div>
        <div style="text-align:center;">${getLogoHTML(60, forExport)}</div>
        <div style="font-size:11.5px;text-align:left;line-height:1.7;">
          <div><strong>إلى:</strong> ${esc(s.recipient)}</div>
          <div><strong>الإصدار:</strong> ${formatDateArabic(getTodayISO())}</div>
          <div><strong>الفترة:</strong> ${formatDateArabic(from)} ← ${formatDateArabic(to)}</div>
        </div>
      </div>

      <div style="text-align:center;margin-bottom:12px;">
        <div style="display:inline-block;background:#0c2340;color:#ffffff;padding:5px 22px;border-radius:3px;font-size:14.5px;font-weight:800;">
          ${esc(title)}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:12px;text-align:center;">
        <div style="border:1px solid #cbd5e1;border-radius:4px;padding:7px;background:#f8fafc;">
          <div style="font-size:10.5px;color:#475569;">الإجمالي</div>
          <div style="font-size:18px;font-weight:800;color:#0c2340;">${items.length}</div>
        </div>
        <div style="border:1px solid #fecaca;border-radius:4px;padding:7px;background:#fef2f2;">
          <div style="font-size:10.5px;color:#991b1b;">حرجة</div>
          <div style="font-size:18px;font-weight:800;color:#991b1b;">${countBySev['حرجة']}</div>
        </div>
        <div style="border:1px solid #fdba74;border-radius:4px;padding:7px;background:#fff7ed;">
          <div style="font-size:10.5px;color:#9a3412;">عالية</div>
          <div style="font-size:18px;font-weight:800;color:#9a3412;">${countBySev['عالية']}</div>
        </div>
        <div style="border:1px solid #fde68a;border-radius:4px;padding:7px;background:#fffbeb;">
          <div style="font-size:10.5px;color:#92400e;">متوسطة</div>
          <div style="font-size:18px;font-weight:800;color:#92400e;">${countBySev['متوسطة']}</div>
        </div>
        <div style="border:1px solid #a7f3d0;border-radius:4px;padding:7px;background:#ecfdf5;">
          <div style="font-size:10.5px;color:#065f46;">منخفضة</div>
          <div style="font-size:18px;font-weight:800;color:#065f46;">${countBySev['منخفضة']}</div>
        </div>
      </div>

      <div style="font-weight:700;color:#0c2340;font-size:12.5px;margin-bottom:5px;border-right:3px solid #8a6d3b;padding-right:8px;">
        كشف المخالفات والشكاوى المرصودة خلال الفترة
      </div>
      <table style="font-size:11px;margin-bottom:14px;">
        <thead>
          <tr style="background:#0c2340;color:#ffffff;">
            <th style="width:4%;">#</th>
            <th style="width:14%;">المرجع والتاريخ</th>
            <th style="width:12%;">النوع / الخطورة</th>
            <th style="width:18%;">المعني / الجهة</th>
            <th style="width:32%;">ملخص المخالفة والموقع</th>
            <th style="width:20%;">الإجراء / الحالة</th>
          </tr>
        </thead>
        <tbody>
          ${items.length ? items.map((r, i) => `
            <tr class="avoid-break" style="background:${i % 2 === 1 ? '#f8fafc' : '#ffffff'};">
              <td style="text-align:center;font-weight:700;">${i + 1}</td>
              <td>
                <div style="font-family:monospace;font-weight:700;color:#0c2340;" dir="ltr">${esc(r.ref)}</div>
                <div style="color:#475569;">${formatDateArabic(r.date)}</div>
              </td>
              <td>
                <div style="font-weight:700;">${esc(r.type)}</div>
                <span class="${getSeverityClass(r.severity)}" style="display:inline-block;padding:0 6px;border-radius:8px;font-size:10px;font-weight:700;margin-top:2px;">${esc(r.severity)}</span>
              </td>
              <td>
                <div style="font-weight:700;">${esc(r.empName)}</div>
                <div style="color:#475569;font-size:10px;">${esc(r.empDept)}</div>
              </td>
              <td>
                <div style="font-weight:700;color:#0f172a;">${esc(r.subject)}</div>
                <div style="color:#475569;font-size:10px;">الموقع: ${esc(r.location)}</div>
              </td>
              <td>
                <div style="font-weight:700;color:#0c2340;">${esc(r.status)}</div>
                <div style="color:#475569;font-size:10px;">${esc((r.recommendation || '').slice(0, 58))}${(r.recommendation || '').length > 58 ? '…' : ''}</div>
              </td>
            </tr>
          `).join('') : `<tr><td colspan="6" style="text-align:center;padding:18px;color:#64748b;">لا توجد تقارير ضمن الفترة الزمنية المحددة.</td></tr>`}
        </tbody>
      </table>

      ${deptRows ? `
        <div class="avoid-break" style="border:1px solid #cbd5e1;border-radius:4px;padding:10px 12px;background:#f8fafc;margin-bottom:12px;">
          <div style="font-weight:700;color:#0c2340;font-size:12px;margin-bottom:6px;">توزيع الحالات حسب القسم / الجهة</div>
          <div style="display:flex;flex-direction:column;gap:5px;">${deptRows}</div>
        </div>
      ` : ''}

      <div class="avoid-break" style="border:1px solid #cbd5e1;border-radius:4px;padding:9px 12px;font-size:12px;">
        <strong style="color:#0c2340;">ملخص التوصية العامة:</strong>
        يرفع هذا الكشف الدوري إلى ${esc(s.recipient)} للاطلاع والمتابعة، مع التوصية باستمرار التوعية الوقائية بقواعد السلامة الأرضية (Airside Safety) ومتابعة إغلاق التقارير المفتوحة وذات الخطورة العالية.
      </div>

      ${buildSignatureBlock()}

      <div style="margin-top:20px;border-top:1px solid #cbd5e1;padding-top:6px;display:flex;justify-content:space-between;font-size:10.5px;color:#64748b;">
        <span>${esc(s.airport)} (${esc(s.codes)}) — ${esc(s.unit)}</span>
        <span>تقرير دوري مجمّع · عدد السجلات: ${items.length}</span>
      </div>
    </article>
  `;
}

function getCurrentSheetHTML(forExport = false) {
  if (state.template === 'periodic') return buildPeriodicSheet(forExport);
  const r = state.reports.find(x => x.id === state.selectedReportId) || state.reports[0];
  if (!r) return `<div class="a4-sheet doc-font" style="display:flex;align-items:center;justify-content:center;color:#64748b;">لا توجد تقارير للمعاينة بعد.</div>`;
  return state.template === 'modern' ? buildModernSheet(r, forExport) : buildClassicSheet(r, forExport);
}

function renderPreview() {
  document.getElementById('preview-sheet-container').innerHTML = getCurrentSheetHTML(false);
  applyZoom();
}

function applyZoom() {
  const wrap = document.getElementById('a4-zoom-wrap');
  const z = state.zoom;
  wrap.style.transform = z === 1 ? '' : `scale(${z})`;
  wrap.style.marginBottom = z < 1 ? `${(z - 1) * 1122}px` : '0px';
  document.getElementById('zoom-label').textContent = `${Math.round(z * 100)}%`;
}

function zoomPreview(delta) {
  state.zoom = Math.max(0.4, Math.min(1.3, +(state.zoom + delta).toFixed(2)));
  applyZoom();
}

function autoFitPreviewOnMobile() {
  const stageW = document.getElementById('preview-stage')?.clientWidth || window.innerWidth;
  state.zoom = stageW < 820 ? Math.max(0.42, Math.min(0.95, +((stageW - 28) / 794).toFixed(2))) : 1;
  applyZoom();
}

function printPDF() {
  document.getElementById('print-mount').innerHTML = getCurrentSheetHTML(false);
  showToast('اختر «حفظ بتنسيق PDF» بحجم A4 — وأوقف «الرؤوس والتذييلات» إن ظهرت');
  setTimeout(() => window.print(), 150);
}

function downloadStandaloneReportHTML() {
  const r = state.reports.find(x => x.id === state.selectedReportId) || state.reports[0];
  const fileRef = state.template === 'periodic' ? `periodic-${getTodayISO()}` : (r?.ref || 'report');
  const doc = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(fileRef)} — ${esc(state.settings.airport)}</title>
<style>
  body { margin:0; padding:16px; background:#e2e8f0; display:flex; flex-direction:column; align-items:center; font-family:'IBM Plex Sans Arabic','Cairo','Segoe UI',Tahoma,Arial,sans-serif; }
  .bar { margin-bottom:12px; }
  .bar button { padding:8px 18px; background:#0c2340; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:bold; font-size:13px; }
  .a4-sheet { background:#fff; color:#0f172a; width:210mm; min-height:297mm; padding:14mm 15mm; box-sizing:border-box; box-shadow:0 8px 24px rgba(0,0,0,0.15); line-height:1.55; font-size:13px; }
  .a4-sheet table { width:100%; border-collapse:collapse; }
  .a4-sheet th, .a4-sheet td { border:1px solid #cbd5e1; padding:6px 8px; vertical-align:top; }
  .badge-sev-low { background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0; }
  .badge-sev-medium { background:#fffbeb; color:#92400e; border:1px solid #fde68a; }
  .badge-sev-high { background:#fff7ed; color:#9a3412; border:1px solid #fdba74; }
  .badge-sev-critical { background:#fef2f2; color:#991b1b; border:1px solid #fecaca; }
  .avoid-break { break-inside:avoid; page-break-inside:avoid; }
  @page { size:A4 portrait; margin:0; }
  @media print {
    html, body { background:#fff !important; margin:0 !important; padding:0 !important; -webkit-print-color-adjust:exact !important; print-color-adjust:exact !important; }
    .bar { display:none !important; }
    .a4-sheet { width:210mm !important; min-height:auto !important; box-shadow:none !important; padding:12mm 14mm !important; margin:0 auto !important; box-decoration-break:clone !important; -webkit-box-decoration-break:clone !important; }
  }
</style>
</head>
<body>
  <div class="bar"><button onclick="window.print()">طباعة / حفظ بصيغة PDF</button></div>
  ${getCurrentSheetHTML(true)}
</body>
</html>`;
  triggerDownload(doc, `${fileRef}.html`, 'text/html;charset=utf-8');
  showToast('تم تنزيل نسخة التقرير المستقلة');
}

// WhatsApp
function buildWhatsAppMessage(r) {
  const s = state.settings;
  if (state.template === 'periodic' && !r) {
    const from = document.getElementById('p-from')?.value || '';
    const to = document.getElementById('p-to')?.value || '';
    const items = state.reports.filter(x => (!from || x.date >= from) && (!to || x.date <= to));
    const high = items.filter(x => x.severity === 'عالية' || x.severity === 'حرجة').length;
    return [
      `*${s.country} — ${s.airport}*`,
      `*${s.unit}*`,
      `📊 *التقرير الدوري للمخالفات والشكاوى*`,
      `• *موجّه إلى:* ${s.recipient}`,
      `• *الفترة:* ${formatDateArabic(from)} إلى ${formatDateArabic(to)}`,
      `• *إجمالي التقارير:* ${items.length} (منها ${high} عالية/حرجة)`,
      ``,
      ...items.slice(0, 6).map((x, i) => `${i + 1}. [${x.ref}] ${x.severity} — ${x.subject}`),
      items.length > 6 ? `... وعدد (${items.length - 6}) تقارير إضافية ضمن ملف PDF المرفق.` : '',
      ``,
      `_مرفق النسخة الرسمية PDF للاطلاع والتوجيه._`
    ].filter(Boolean).join('\n');
  }
  if (!r) return '';
  return [
    `*${s.country} — ${s.airport}*`,
    `*${s.unit}*`,
    `━━━━━━━━━━━━━━━━`,
    `📋 *${r.type}*`,
    `• *المرجع:* ${r.ref}`,
    `• *التاريخ:* ${formatDateArabic(r.date)} — ${r.time} (${r.shift})`,
    `• *إلى:* ${r.recipient}`,
    `• *درجة الخطورة:* ${r.severity}`,
    `• *الموضوع:* ${r.subject}`,
    `• *المعني:* ${r.empName} (${r.empDept})`,
    `• *الموقع:* ${r.location}`,
    ``,
    `*الوقائع:*`,
    r.details,
    r.immediateAction ? `\n*الإجراء الفوري:*\n${r.immediateAction}` : '',
    r.recommendation ? `\n*التوصية:*\n${r.recommendation}` : '',
    `━━━━━━━━━━━━━━━━`,
    `_يرجى الاطلاع والتوجيه — نسخة PDF الرسمية جاهزة للإرفاق._`
  ].filter(Boolean).join('\n');
}

function openWhatsAppModal(explicitId = null) {
  let r = null;
  if (explicitId) r = state.reports.find(x => x.id === explicitId) || null;
  else if (state.template !== 'periodic') r = state.reports.find(x => x.id === state.selectedReportId) || state.reports[0] || null;
  document.getElementById('wa-phone').value = state.settings.whatsappPhone || '';
  document.getElementById('wa-text').value = buildWhatsAppMessage(r);
  document.getElementById('native-share-btn').classList.toggle('hidden', !navigator.share);
  document.getElementById('wa-modal').classList.remove('hidden');
}

function closeWhatsAppModal() { document.getElementById('wa-modal').classList.add('hidden'); }

function copyWhatsAppText() {
  const txt = document.getElementById('wa-text').value;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(txt).then(() => showToast('تم نسخ نص التقرير للواتساب'));
  } else {
    const ta = document.getElementById('wa-text');
    ta.select();
    document.execCommand('copy');
    showToast('تم نسخ النص');
  }
}

function nativeShareReport() {
  const txt = document.getElementById('wa-text').value;
  if (navigator.share) {
    navigator.share({ title: `${state.settings.airport} — تقرير تشغيل جوي`, text: txt }).catch(() => {});
  }
}

function launchWhatsApp() {
  const phone = (document.getElementById('wa-phone').value || '').replace(/[^\d]/g, '');
  const text = encodeURIComponent(document.getElementById('wa-text').value);
  window.open(phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  showToast('تم فتح رابط واتساب');
}

// Export / Import
function triggerDownload(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportCSV() {
  const headers = ['المرجع', 'التاريخ', 'الوقت', 'النوبة', 'النوع', 'الخطورة', 'التصنيف', 'الموظف', 'القسم', 'الموقع', 'الموضوع', 'التفاصيل', 'الإجراء الفوري', 'التوصية', 'الحالة'];
  const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = state.reports.map(r => [
    r.ref, r.date, r.time, r.shift, r.type, r.severity, r.category,
    r.empName, r.empDept, r.location, r.subject, r.details,
    r.immediateAction, r.recommendation, r.status
  ].map(q).join(','));
  triggerDownload('\uFEFF' + [headers.map(q).join(','), ...rows].join('\r\n'), `sirte-gulf-air-ops-${getTodayISO()}.csv`, 'text/csv;charset=utf-8');
  showToast('تم تصدير جدول Excel (CSV)');
}

function exportBackupJSON() {
  const payload = JSON.stringify({ exportedAt: new Date().toISOString(), settings: state.settings, reports: state.reports }, null, 2);
  triggerDownload(payload, `sirte-gulf-air-ops-backup-${getTodayISO()}.json`, 'application/json');
  showToast('تم تنزيل النسخة الاحتياطية');
}

function importBackupJSON(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (Array.isArray(data.reports)) {
        state.reports = data.reports;
        safeSave(STORAGE_KEY_REPORTS, state.reports);
      }
      if (data.settings) {
        state.settings = { ...DEFAULT_SETTINGS, ...data.settings };
        safeSave(STORAGE_KEY_SETTINGS, state.settings);
      }
      syncBranding();
      populateSettingsForm();
      showToast('تم استيراد النسخة الاحتياطية بنجاح');
    } catch (err) {
      showToast('تعذّر قراءة ملف النسخة الاحتياطية');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// Settings, Logo, Stamp, Signature
function populateSettingsForm() {
  const s = state.settings;
  document.getElementById('s-country').value = s.country;
  document.getElementById('s-authority').value = s.authority || '';
  document.getElementById('s-airport').value = s.airport;
  document.getElementById('s-codes').value = s.codes;
  document.getElementById('s-unit').value = s.unit;
  document.getElementById('s-prefix').value = s.prefix;
  document.getElementById('s-recipient').value = s.recipient;
  document.getElementById('s-cc').value = s.cc;
  document.getElementById('s-head-name').value = s.headName;
  document.getElementById('s-whatsapp-phone').value = s.whatsappPhone;
  document.getElementById('s-show-stamp').checked = s.showStamp !== false;
  document.getElementById('sig-status').textContent = s.signatureDataUrl ? 'يوجد توقيع معتمد حالياً' : '';
  syncBranding();
}

function saveSettings() {
  state.settings.country = document.getElementById('s-country').value.trim() || DEFAULT_SETTINGS.country;
  state.settings.authority = document.getElementById('s-authority').value.trim();
  state.settings.airport = document.getElementById('s-airport').value.trim() || DEFAULT_SETTINGS.airport;
  state.settings.codes = document.getElementById('s-codes').value.trim() || DEFAULT_SETTINGS.codes;
  state.settings.unit = document.getElementById('s-unit').value.trim() || DEFAULT_SETTINGS.unit;
  state.settings.prefix = document.getElementById('s-prefix').value.trim() || DEFAULT_SETTINGS.prefix;
  state.settings.recipient = document.getElementById('s-recipient').value.trim() || DEFAULT_SETTINGS.recipient;
  state.settings.cc = document.getElementById('s-cc').value.trim();
  state.settings.headName = document.getElementById('s-head-name').value.trim();
  state.settings.whatsappPhone = document.getElementById('s-whatsapp-phone').value.trim();
  state.settings.showStamp = document.getElementById('s-show-stamp').checked;
  safeSave(STORAGE_KEY_SETTINGS, state.settings);
  syncBranding();
  showToast('تم حفظ الإعدادات وتحديث الترويسة الرسمية');
}

function handleLogoUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    state.settings.logoDataUrl = ev.target.result;
    safeSave(STORAGE_KEY_SETTINGS, state.settings);
    syncBranding();
    showToast('تم تحديث شعار المطار');
  };
  reader.readAsDataURL(file);
  e.target.value = '';
}

function clearLogo() {
  state.settings.logoDataUrl = '';
  safeSave(STORAGE_KEY_SETTINGS, state.settings);
  syncBranding();
  showToast('تم استعادة شعار مطار خليج سرت الرسمي');
}

function handleStampUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    state.settings.stampDataUrl = ev.target.result;
    state.settings.showStamp = true;
    safeSave(STORAGE_KEY_SETTINGS, state.settings);
    syncBranding();
    showToast('تم اعتماد صورة ختم وحدة التشغيل الجوي');
  };
  reader.readAsDataURL(file);
  e.target.value = '';
}

function clearStampImage() {
  state.settings.stampDataUrl = '';
  safeSave(STORAGE_KEY_SETTINGS, state.settings);
  syncBranding();
  showToast('تمت العودة للختم الدائري الفارغ');
}

let sigDrawing = false;
let sigHasInk = false;
function initSignaturePad() {
  const canvas = document.getElementById('sig-canvas');
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = '#0c2340';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const pos = ev => {
    const r = canvas.getBoundingClientRect();
    const p = ev.touches ? ev.touches[0] : ev;
    return { x: (p.clientX - r.left) * (canvas.width / r.width), y: (p.clientY - r.top) * (canvas.height / r.height) };
  };
  canvas.addEventListener('mousedown', ev => { sigDrawing = true; sigHasInk = true; const p = pos(ev); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
  canvas.addEventListener('mousemove', ev => { if (!sigDrawing) return; ev.preventDefault(); const p = pos(ev); ctx.lineTo(p.x, p.y); ctx.stroke(); });
  window.addEventListener('mouseup', () => { sigDrawing = false; });
  canvas.addEventListener('touchstart', ev => { sigDrawing = true; sigHasInk = true; const p = pos(ev); ctx.beginPath(); ctx.moveTo(p.x, p.y); }, { passive: false });
  canvas.addEventListener('touchmove', ev => { if (!sigDrawing) return; ev.preventDefault(); const p = pos(ev); ctx.lineTo(p.x, p.y); ctx.stroke(); }, { passive: false });
  window.addEventListener('touchend', () => { sigDrawing = false; });
}

function clearSignature() {
  const c = document.getElementById('sig-canvas');
  c.getContext('2d').clearRect(0, 0, c.width, c.height);
  sigHasInk = false;
  state.settings.signatureDataUrl = '';
  safeSave(STORAGE_KEY_SETTINGS, state.settings);
  document.getElementById('sig-status').textContent = 'تم مسح التوقيع';
  showToast('تم مسح التوقيع');
}

function saveSignatureFromCanvas() {
  if (!sigHasInk) { showToast('ارسم التوقيع أولاً'); return; }
  state.settings.signatureDataUrl = document.getElementById('sig-canvas').toDataURL('image/png');
  safeSave(STORAGE_KEY_SETTINGS, state.settings);
  document.getElementById('sig-status').textContent = '✓ تم اعتماد التوقيع';
  showToast('تم حفظ التوقيع الإلكتروني');
}

function restoreSampleData() {
  state.reports = buildSampleReports();
  state.selectedReportId = state.reports[0].id;
  safeSave(STORAGE_KEY_REPORTS, state.reports);
  syncBranding();
  renderArchive();
  showToast('تم استعادة الأمثلة (5 تقارير)');
}

function clearAllReports() {
  if (!confirm('هل تريد مسح جميع التقارير؟')) return;
  state.reports = [];
  state.selectedReportId = null;
  safeSave(STORAGE_KEY_REPORTS, state.reports);
  syncBranding();
  renderArchive();
  showToast('تم مسح السجل');
}

// =========================================================================
// PWA INSTALL & SERVICE WORKER
// =========================================================================
function openInstallGuideModal() { document.getElementById('install-modal').classList.remove('hidden'); }
function closeInstallGuideModal() { document.getElementById('install-modal').classList.add('hidden'); }

function dismissInstallBanner() {
  document.getElementById('install-banner').classList.add('hidden');
}

async function triggerInstall() {
  if (state.deferredInstallPrompt) {
    state.deferredInstallPrompt.prompt();
    const { outcome } = await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
    document.getElementById('btn-install-app').classList.add('hidden');
    document.getElementById('install-banner').classList.add('hidden');
    if (outcome === 'accepted') showToast('تم تثبيت التطبيق بنجاح على جهازك');
  } else {
    openInstallGuideModal();
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  document.getElementById('btn-install-app').classList.remove('hidden');
  document.getElementById('install-banner').classList.remove('hidden');
});

window.addEventListener('appinstalled', () => {
  state.deferredInstallPrompt = null;
  document.getElementById('btn-install-app').classList.add('hidden');
  document.getElementById('install-banner').classList.add('hidden');
  showToast('التطبيق الآن مثبّت وجاهز للاستخدام بدون إنترنت');
});

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

document.addEventListener('input', e => {
  if (e.target?.id === 'f-ref') document.getElementById('f-ref-preview').textContent = e.target.value;
});

// Bootstrap
initState();
cacheDefaultLogoAsDataUrl();
syncBranding();
renderPresetsAndChips();
resetForm();
initSignaturePad();
switchTab('archive');
window.addEventListener('resize', () => {
  if (state.activeTab === 'preview') autoFitPreviewOnMobile();
});
