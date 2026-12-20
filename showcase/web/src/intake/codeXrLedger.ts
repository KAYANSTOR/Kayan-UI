export type CodeXrIntakeStatus =
  | 'ADDED'
  | 'UPDATED'
  | 'ALREADY EXISTS'
  | 'OUT OF SCOPE'
  | 'BLOCKED';

export interface CodeXrLedgerEntry {
  index: number;
  batch: number;
  reelId: string;
  reelUrl: string;
  descAr: string;
  observedTitleEn: string;
  status: CodeXrIntakeStatus;
  previewId?: string;
  route?: string;
  file?: string;
  evidenceAr: string;
}

export interface CodeXrBatchCheckpoint {
  batch: number;
  startIndex: number;
  endIndex: number;
  count: number;
  added: number;
  updated: number;
  alreadyExists: number;
  outOfScope: number;
  blocked: number;
  verifiedVisually: number;
  checkpointNoteAr: string;
}

const F_CONTROLS = 'showcase/web/src/intake/previews/ControlsIntakePreviews.tsx';
const F_CARDS_FX = 'showcase/web/src/intake/previews/CardsMotionEffectsPreviews.tsx';
const F_TEMPLATES = 'showcase/web/src/intake/previews/TemplatesIntakePreviews.tsx';
const F_MOTION_LAB = 'showcase/web/src/phase5/MotionReferenceDemos.tsx';
const F_PHASE6 = 'showcase/web/src/phase6/AgentsWorkbench.tsx';
const F_PHASE7 = 'showcase/web/src/phase7/TemplatesWorkbench.tsx';
const F_ATHEROS = 'showcase/web/src/atheros/AtherosWorkspaceAndCommerce.tsx';

function reel(
  index: number,
  reelId: string,
  descAr: string,
  observedTitleEn: string,
  status: CodeXrIntakeStatus,
  evidenceAr: string,
  opts?: { previewId?: string; route?: string; file?: string },
): CodeXrLedgerEntry {
  const batch = Math.ceil(index / 10);
  return {
    index,
    batch,
    reelId,
    reelUrl: `https://www.facebook.com/reel/${reelId}/`,
    descAr,
    observedTitleEn,
    status,
    previewId: opts?.previewId,
    route: opts?.route,
    file: opts?.file,
    evidenceAr,
  };
}

export const CODE_XR_126_LEDGER: CodeXrLedgerEntry[] = [
  // ── Batch 01 (01–10) ──────────────────────────────────────────────────────
  reel(1, '1315684650756541', 'مفتاح تبديل مجسّم بحركة قصيرة.', 'Switch Button Animation', 'ADDED',
    'تحقّق بصري (5.9s): مفتاح تبديل شمس/قمر بنقاط LED مجسّمة وهالة دافئة/باردة؛ نُفّذ أصليًا بتوكنز كيان.',
    { previewId: 'xr-dotmatrix-theme-switch', route: '#/item/xr-dotmatrix-theme-switch', file: F_CONTROLS }),
  reel(2, '1726378488845410', 'لوحة V65 بواجهة لافندر وتوازن بين البطاقات والعناصر التفاعلية.', 'Dashboard V65', 'ADDED',
    'تحقّق بصري (5.9s): لوحة تحليلات فاتحة متعددة العروض (نظرة عامة / فوري) مع مخطط ومقياس نصف دائري.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(3, '2376530109761298', 'لوحة V15؛ عرض عام لتنسيق واجهة تحكم.', 'Unavailable Facebook Reel', 'BLOCKED',
    'فشل التحقق البصري في محاولتين: أعاد Facebook رسالة «This page isn\'t available at the moment» دون إطار فيديو (readyState=0)؛ لم يتم التخمين.'),
  reel(4, '1007801791926859', 'تذييل متحرك؛ انتقالات واستجابة عند المرور بالمؤشر.', 'Footer UI Animation', 'ADDED',
    'تحقّق بصري (6.1s): تذييل تحريري زجاجي بشعار عريض ووسوم روابط وأيقونات تواصل تفاعلية.',
    { previewId: 'xr-interactive-footer', route: '#/item/xr-interactive-footer', file: F_TEMPLATES }),
  reel(5, '1775909963506876', 'لوحة زجاجية V30؛ اعتماد الشفافية في تصميم اللوحة.', 'Glassy Dashboard V30', 'ADDED',
    'تحقّق بصري (5.5s): لوحة زجاجية داكنة متعددة الألواح تنتقل بين النظرة العامة ومسار الصفقات (Pipeline).',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(6, '1913746010066705', 'لوحة إدارة V30؛ عرض تنسيق مخصّص للوحة.', 'Admin Dashboard V30', 'ALREADY EXISTS',
    'تحقّق بصري (6.0s): نفس عائلة اللوحة الزجاجية متعددة التبويبات المغطّاة في #005 وfluid-dashboard (منع التكرار).',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(7, '2349296562312590', 'OTP V11 بأسلوب ألعاب 8-بت ورسومات بكسل.', 'OTP Verification V11 (8-bit Pixel)', 'ADDED',
    'تحقّق بصري (5.6s): إدخال رمز تحقق 4 أرقام بمصفوفة بكسل LED تتحول عند الاكتمال إلى علامة صح بكسلية مضيئة.',
    { previewId: 'xr-pixel-otp-verify', route: '#/item/xr-pixel-otp-verify', file: F_CONTROLS }),
  reel(8, '1450749853428422', 'Dashboard V63 بأبيض وعنّابي وحركة ناعمة.', 'Dashboard V63 (White & Burgundy)', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): اختلاف لوحة ألوان فقط لنمط لوحة التحليلات متعددة العروض المغطّى في #002 مع استوديو السمات.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(9, '1701839704665064', 'واجهة دفع V5؛ تصميم بطاقات الدفع والتفاعل معها.', 'Payment Checkout V5', 'ADDED',
    'تحقّق بصري (4.0s): بطاقة خطة دفع مدمجة تتحوّل عبر حالة المعالجة إلى إيصال إتمام أخضر مفصّل (عرض فقط بلا دفع).',
    { previewId: 'xr-payment-checkout-morph', route: '#/item/xr-payment-checkout-morph', file: F_CONTROLS }),
  reel(10, '1680278640211536', 'عرض لحركة الانتقال بين عناصر لوحة تحكم.', 'Dashboard Animation UI', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): تبديل عروض لوحة فاتحة مغطّى بالكامل في #002 وfluid-dashboard.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),

  // ── Batch 02 (11–20) ──────────────────────────────────────────────────────
  reel(11, '1675552587696091', 'تصور لوحة إدارة للذكاء الاصطناعي تعرض تحليلات وبيانات مرئية.', 'AI Dashboard', 'ADDED',
    'تحقّق بصري (6.4s): كرة ذكاء اصطناعي مركزية نابضة تتوسّع إلى لوحة تحليلات ذكية ببطاقات مؤشرات.',
    { previewId: 'xr-ai-orb-dashboard', route: '#/item/xr-ai-orb-dashboard', file: F_CARDS_FX }),
  reel(12, '1153984906992406', 'زر رفع V2 بتدرجات وتغذية بصرية أثناء الرفع.', 'Upload Animation V2', 'ADDED',
    'تحقّق بصري (6.6s): كبسولة «أفلت للرفع» ينحدر نحوها ملف PDF فتتبدّل إلى شريط تقدّم واكتمال.',
    { previewId: 'xr-file-drop-upload', route: '#/item/xr-file-drop-upload', file: F_CONTROLS }),
  reel(13, '1748049183708678', 'لوحة V2 تحاكي خامة الجلد والتطريز والظلال المجسّمة.', 'Skeuomorphism Dashboard V2', 'ADDED',
    'تحقّق بصري (5.6s): خامة جلدية مطرّزة بغرز متقطّعة وبطاقات ورقية محفورة بظلال واقعية مجسّمة.',
    { previewId: 'xr-tactile-leather-panel', route: '#/item/xr-tactile-leather-panel', file: F_CARDS_FX }),
  reel(14, '1154849014093600', 'Future of E-commerce؛ رفوف للتصفح ثم معاينة كبيرة لمنتج بجوار تفاصيله والسلة.', 'Future of E-commerce (Spatial Shelves)', 'ADDED',
    'تحقّق بصري (7.6s): رفوف عرض متجر مكانية بمنظور عمق تتقارب نحو بطاقة منتج مكبّرة وتفاصيل سلة تفاعلية.',
    { previewId: 'xr-spatial-shelf-commerce', route: '#/item/xr-spatial-shelf-commerce', file: F_TEMPLATES }),
  reel(15, '2720031465120689', 'لوحة زجاجية V58 بأزرق داكن ونيون.', 'Glassy Dashboard V58', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): تنويع لوني لنمط اللوحة الزجاجية متعددة الألواح المغطّى في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(16, '1843972663311722', 'لوحة إدارة V25 زجاجية، بيضاء وبنفسجية.', 'Admin Dashboard V25', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة إدارة زجاجية داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(17, '1757224305367075', 'Curved Sidekick V2؛ شريط تنقل منحني بأبيض وذهبي.', 'Curved Sidebar V2', 'ADDED',
    'تحقّق بصري (5.4s): شريط تنقل جانبي زجاجي منحني يتمدّد من كبسولة أيقونات إلى قائمة كاملة مع بطاقة ملف وإصدار.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),
  reel(18, '1196645339359726', 'نشر آخر يحمل وصف لوحة V25 البيضاء والبنفسجية.', 'Admin Dashboard V25 (Repost)', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): إعادة نشر مطابقة بصريًا لـ #016 ومغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(19, '1859790751999444', 'كاروسل V20؛ بطاقات وانتقالات مجسّمة.', 'Carousel Animation V20 (Particle Edge)', 'ADDED',
    'تحقّق بصري (6.4s): كاروسل بطاقات قياس متدرّجة تنتقل بتبدّد جسيمي نقطي على الحواف الجانبية.',
    { previewId: 'xr-particle-card-carousel', route: '#/item/xr-particle-card-carousel', file: F_CARDS_FX }),
  reel(20, '969819385999447', 'لوحة V60 بأبيض وعنّابي، بطبقات زجاجية.', 'Dashboard V60', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): لوحة زجاجية عنّابية/بيضاء مطابقة لعائلة #005 و#008.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),

  // ── Batch 03 (21–30) ──────────────────────────────────────────────────────
  reel(21, '1128581433318119', 'عنصر تنقل Glassy V20؛ ضبابية وطبقات شفافة.', 'Glassy Sidebar V20', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): شريط جانبي زجاجي قابل للطي مغطّى في #017 وSidebar Astra.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),
  reel(22, '1145889431633985', 'لوحة V55؛ بطاقات زجاجية وحركة خفيفة.', 'Dashboard V55', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): لوحة تحليلات بيضاء بمخططات دائرية مغطّاة في #002 وfluid-dashboard.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(23, '1852501752606902', 'لوحة إدارة V2؛ واجهة زجاجية نظيفة وتفاعلات.', 'Admin Dashboard V2', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): لوحة زجاجية زرقاء مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(24, '1139143865483826', 'واجهة تنقل زجاجية V20 مع إبراز مضيء.', 'Glassy Navigation Tabs V20 + Radial Dial', 'ADDED',
    'تحقّق بصري (5.9s): كبسولة تنقّل علوية زجاجية مع زر دائري يفتح مروحة إجراءات مقوّسة مضيئة.',
    { previewId: 'xr-glass-nav-radial-dial', route: '#/item/xr-glass-nav-radial-dial', file: F_CONTROLS }),
  reel(25, '2777599482654755', 'عنصر تنقل Glassy V15 مع تأثيرات زجاجية.', 'Glassy Sidebar V15', 'ALREADY EXISTS',
    'تحقّق بصري (5.1s): شريط جانبي زجاجي قابل للطي مع تلميح عائم مغطّى في #017.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),
  reel(26, '1678554486975383', 'لوحة زجاجية V43 برسوم انتقال بين عناصرها.', 'Glassy Dashboard V43', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): لوحة زجاجية داكنة متعددة العروض مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(27, '1414379220714463', 'لوحة V50؛ استخدام الزجاج مع تخطيط نظيف.', 'Dashboard V50', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة فاتحة بتبديل شاشات مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(28, '1849252396215925', 'Glassy OTP V20؛ نموذج تحقق بتأثير شفاف.', 'Glassy OTP V20', 'ADDED',
    'تحقّق بصري (5.6s): أيقونة زجاجية متوهّجة تتوسّع إلى بوابة إدخال رمز تحقق OTP من 4 خانات زجاجية.',
    { previewId: 'xr-glass-otp-portal', route: '#/item/xr-glass-otp-portal', file: F_CONTROLS }),
  reel(29, '1462253721997023', 'CRM V10؛ إدارة العملاء بتخطيط واضح وأسطح زجاجية.', 'CRM Dashboard V10', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة إدارة عملاء فاتحة بمخطط ومقياس مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(30, '1171157865784176', 'نموذج واجهة زجاجية تفاعلية؛ التطبيق الوظيفي غير محدد في الوصف.', 'Glassy Sidebar V10', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): تبيّن من الفيديو أنه Glassy Sidebar V10 القابل للطي؛ مغطّى في #017.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),

  // ── Batch 04 (31–40) ──────────────────────────────────────────────────────
  reel(31, '1719711979724498', 'لوحة إدارة حديثة بترتيب بسيط وتفاعلات.', 'Admin Dashboard V20', 'ALREADY EXISTS',
    'تحقّق بصري (5.2s): لوحة إدارة زجاجية زرقاء مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(32, '29166808006332720', 'واجهة إدخال رمز تحقق OTP بتأثير زجاجي.', 'Glassy OTP V15 (Constellation Verify)', 'UPDATED',
    'تحقّق بصري (5.5s): تم تحديث xr-glass-otp-portal (#028) بمرحلة دوران وتجمّع الخانات الأربع في تشكيل ماسي أخضر عند التحقّق.',
    { previewId: 'xr-glass-otp-portal', route: '#/item/xr-glass-otp-portal', file: F_CONTROLS }),
  reel(33, '1801140084441757', 'لوحة إدارة تعرض تحليلات تفاعلية وانتقالات.', 'Admin Dashboard V15', 'ALREADY EXISTS',
    'تحقّق بصري (6.2s): لوحة تحليلات فاتحة مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(34, '2203796410551580', 'لوحة بيضاء وزرقاء بزجاج وتوهج خفيف.', 'Dashboard V40', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): لوحة بيضاء وزرقاء مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(35, '1126372856849152', 'شريط تنقل زجاجي بطبقات شفافة وظلال خفيفة.', 'Glassy Navbar V10', 'ADDED',
    'تحقّق بصري (5.6s): شريط تنقل علوي زجاجي عائم بكبسولة منزلقة ناعمة وزر دعوة للإجراء.',
    { previewId: 'xr-glass-navbar-pill', route: '#/item/xr-glass-navbar-pill', file: F_CONTROLS }),
  reel(36, '1005909559229309', 'لوحة مالية؛ ملخص التدفقات والتقارير المالية.', 'Finance Dashboard (Aperture Reveal)', 'ADDED',
    'تحقّق بصري (6.0s): افتتاحية عدسة دائرية متوسّعة تكشف لوحة تدفقات مالية ببطاقة رصيد وحدود إنفاق.',
    { previewId: 'xr-finance-aperture-dashboard', route: '#/item/xr-finance-aperture-dashboard', file: F_TEMPLATES }),
  reel(37, '1005226978636450', 'لوحة بيضاء ووردية بملامح زجاجية مضيئة.', 'Dashboard V35', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة مؤشرات فاتحة مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(38, '1457908213119632', 'قائمة زجاجية متحركة وشفافة.', 'Glassy Menu Navigation', 'ADDED',
    'تحقّق بصري (5.5s): قائمة زجاجية عمودية بطباعة تحريرية تبرز العنصر النشط بنقطة مضيئة وتخفت البقية.',
    { previewId: 'xr-glass-editorial-menu', route: '#/item/xr-glass-editorial-menu', file: F_CONTROLS }),
  reel(39, '1682496669953597', 'واجهة بنفسجية شديدة الشفافية بحواف متوهجة؛ الوظيفة غير محددة.', 'Curved Sidebar (Slim Dock)', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): تبيّن أنه شريط جانبي زجاجي نحيف بتلميح عائم؛ مغطّى في #017.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),
  reel(40, '1697679165277649', 'لوحة عرض بنفسجية وبيضاء وانتقالات ناعمة.', 'Dashboard V32 (Light/Dark Toggle)', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة تحليلات بتبديل فاتح/داكن مغطّاة في #002 مع كشف السمة V07.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),

  // ── Batch 05 (41–50) ──────────────────────────────────────────────────────
  reel(41, '1041438578355804', 'لوحة بتفاصيل نسيج وتطريز وظلال واقعية.', 'Skeuomorphism Dashboard', 'ALREADY EXISTS',
    'تحقّق بصري (5.8s): تكرار لنمط الخامة الجلدية المطرّزة المغطّى في #013.',
    { previewId: 'xr-tactile-leather-panel', route: '#/item/xr-tactile-leather-panel', file: F_CARDS_FX }),
  reel(42, '1611826883456646', 'لوحة إدارة بأحمر داكن وبطاقات وخلفيات لافتة.', 'Dashboard V29', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة فاتحة بلمسة قرمزية مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(43, '1437161341956585', 'لوحة بتدرجات وردية وبيضاء وتأثير زجاجي.', 'Glassy Dashboard V31', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): لوحة صفقات زجاجية داكنة مطابقة لعائلة #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(44, '1150527807930009', 'تسجيل دخول زجاجي بأبيض وأصفر ومصباح متوهج.', 'Lamp Login V5', 'ADDED',
    'تحقّق بصري (5.6s): مصباح أرضي يُسحب حبله فيضيء مخروط ضوء دافئ يكشف بطاقة تسجيل الدخول الزجاجية بجواره.',
    { previewId: 'xr-lamp-pull-login', route: '#/item/xr-lamp-pull-login', file: F_TEMPLATES }),
  reel(45, '1842253546909673', 'لوحة إدارة وردية وبيضاء بتصميم زجاجي.', 'Admin Dashboard V7 (Emerald Glass)', 'ALREADY EXISTS',
    'تحقّق بصري (5.8s): لوحة إدارة زجاجية مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(46, '3561272040712843', 'واجهة تنقل رمادية وبيضاء مع انتقال زجاجي.', 'Navigation Tabs V10 (3-Tier Glass Docks)', 'ADDED',
    'تحقّق بصري (5.5s): منظومة 3 أشرطة تنقّل زجاجية متراصّة (كبسولة صلبة، كبسولة أيقونة متمدّدة، رصيف زجاجي بفقاعة مضيئة).',
    { previewId: 'xr-multi-dock-nav-tabs', route: '#/item/xr-multi-dock-nav-tabs', file: F_CARDS_FX }),
  reel(47, '1681054346987833', 'لوحة زجاجية بلمسات زرقاء.', 'Dashboard V28 (Emerald Reveal)', 'ALREADY EXISTS',
    'تحقّق بصري (5.8s): لوحة تحليلات فاتحة مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(48, '1148973244253395', 'لوحة زجاجية بإضاءات بنفسجية.', 'Glassy Dashboard V30 (Variant)', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): مطابقة مباشرة لـ #005 (Glassy Dashboard V30).',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(49, '1849953512911367', 'عرض لمساعد برمجة بالذكاء الاصطناعي؛ الوصف لا يثبت قدراته.', 'Promo: What if Bee fixes your code?', 'OUT OF SCOPE',
    'تحقّق بصري (11.6s): إعلان ترويجي لمنتج مساعد برمجي بشخصية نحلة مكعّبة؛ لا يتضمن نمط واجهة UI قابلًا للتحقق أو التعميم.'),
  reel(50, '1473019171455677', 'لوحة عرض زجاجية بلمسات بنفسجية وتفاعلات.', 'Dashboard V26', 'ALREADY EXISTS',
    'تحقّق بصري (5.2s): لوحة مبيعات فاتحة بلمسة بنفسجية مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),

  // ── Batch 06 (51–60) ──────────────────────────────────────────────────────
  reel(51, '1152453637325932', 'افتتاحية تطبيق بطبقات زجاج سائل وتدرجات بنفسجية.', 'Liquid Glass Hero Section', 'ADDED',
    'تحقّق بصري (5.7s): افتتاحية زجاج سائل متموّج فوق شرائط ضوئية منشورية مع شريط علوي شفاف وزر إجراء متلألئ.',
    { previewId: 'xr-liquid-glass-hero', route: '#/item/xr-liquid-glass-hero', file: F_TEMPLATES }),
  reel(52, '1148714117889088', 'نموذج واجهة زجاجية بنفسجية؛ الوصف عام.', 'Glassy SideBar V7', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): تبيّن أنه Glassy SideBar V7 (شريط جانبي زجاجي بشارات عددية)؛ مغطّى في #017.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),
  reel(53, '1686381546352991', 'لوحة تحكم زجاجية زرقاء متوهجة.', 'Glassy Dashboard V24', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة زجاجية دافئة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(54, '2258188434726724', 'لوحة عرض زجاجية زرقاء أخرى.', 'Dashboard V22', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): لوحة بطاقات بيضاء مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(55, '1420413350203649', 'واجهة تنقل زجاجية بلمسات بنفسجية.', 'Glassy Navigation Tabs V7', 'ALREADY EXISTS',
    'تحقّق بصري (5.2s): 3 أشرطة تبويبات زجاجية متراصّة مغطّاة في #046.',
    { previewId: 'xr-multi-dock-nav-tabs', route: '#/item/xr-multi-dock-nav-tabs', file: F_CARDS_FX }),
  reel(56, '3288329891353388', 'لوحة إدارة بزجاج وتوهج أحمر وعناصر مجسّمة.', 'Admin Dashboard V5', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة إدارة زجاجية قرمزية مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(57, '1169089658979277', 'واجهة تنقل زجاجية بلمسات زرقاء.', 'Glassy Navigation Tabs V5', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): أشرطة تبويبات زجاجية متراصّة مع زر + مركزي مغطّاة في #046.',
    { previewId: 'xr-multi-dock-nav-tabs', route: '#/item/xr-multi-dock-nav-tabs', file: F_CARDS_FX }),
  reel(58, '1478753724183505', 'لوحة إدارة بيضاء بها بطاقات تحليلات ورسوم بيانية.', 'Admin Dashboard V2 (Repost)', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): مطابقة بصرية لـ #023 ومغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(59, '1809793493566294', 'CRM Dashboard V2؛ عنوان قصير دون شرح الوظائف.', 'CRM Dashboard UI V2', 'ALREADY EXISTS',
    'تحقّق بصري (5.4s): لوحة عملاء فاتحة بمخطط موجي مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(60, '2197212871195780', 'إتمام الدفع الزجاجي V2؛ مرجع بصري لتخطيط checkout.', 'Glassy Payment Checkout V2', 'ADDED',
    'تحقّق بصري (6.0s): واجهة دفع زجاجية مقسّمة ببطاقة ائتمان زجاجية حيّة تتفاعل وتدور بجوار حقول الدفع التجريبية.',
    { previewId: 'xr-glass-card-checkout', route: '#/item/xr-glass-card-checkout', file: F_CONTROLS }),

  // ── Batch 07 (61–70) ──────────────────────────────────────────────────────
  reel(61, '1507213481466627', 'لوحة زجاجية V21؛ وصف مختصر.', 'Dashboard V21', 'ALREADY EXISTS',
    'تحقّق بصري (5.8s): لوحة مالية فاتحة مغطّاة في #002 و#036.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(62, '1142281088336710', 'لوحة زجاجية V20 بعناصر ناعمة تحاكي الصلصال.', 'Dashboard V20 — Clay Style Edition', 'ADDED',
    'تحقّق بصري (5.6s): أسلوب صلصالي ناعم (Claymorphism) ببطاقات منتفخة وحواف مضيئة داخلية وظلال ناعمة ثلاثية الأبعاد.',
    { previewId: 'xr-claymorphism-cards', route: '#/item/xr-claymorphism-cards', file: F_CARDS_FX }),
  reel(63, '2228424571889751', 'لوحة زجاجية V8؛ تخطيط مبسط.', 'Glassy Dashboard V18', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): لوحة زجاجية داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(64, '1109788201921234', 'لوحة زجاجية V7؛ مرجع لاستخدام الشفافية.', 'Glassy Dashboard V7 + CRM', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): لوحة زجاجية داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(65, '1177877494734797', 'لوحة ذكية V2؛ واجهة بسيطة.', 'Dashboard with AI V2', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): لوحة بتبديل إلى مساعد ذكي عائم مغطّاة في #011 وfluid-bot.',
    { previewId: 'xr-ai-orb-dashboard', route: '#/item/xr-ai-orb-dashboard', file: F_CARDS_FX }),
  reel(66, '1515661630612432', 'موقع لمنتج برمجي بتصميم بسيط حسب الوصف المترجم.', 'Developer Portfolio Clean & Minimal', 'ADDED',
    'تحقّق بصري (17.0s عند الثانية 5.2): معرض أعمال تحريري فائق البساطة يبدّل شريط الأعمال بين أوضاع «عرض / قائمة / منزلق».',
    { previewId: 'xr-editorial-portfolio-switcher', route: '#/item/xr-editorial-portfolio-switcher', file: F_TEMPLATES }),
  reel(67, '1644050597299191', 'لوحة V4 بتخطيط بسيط وحديث.', 'Glassy Dashboard V4', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): لوحة زجاجية شفافة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(68, '4605589043092360', 'لوحة زجاجية V2 بتخطيط خفيف.', 'Glassy Dashboard V2', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): لوحة زجاجية شفافة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(69, '1483230063699252', 'Dashboard V18؛ واجهة حديثة قليلة الزخارف.', 'Dashboard V18 (Duplicate of #054)', 'ALREADY EXISTS',
    'تحقّق بصري (5.8s): مطابقة بصرية لـ #054 ومغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(70, '1082284978012012', 'لوحة مستقبلية تجمع عرضًا ثلاثي الأبعاد وهوية مرتبطة بالذكاء الاصطناعي.', '3D Dashboard With AI Office', 'ALREADY EXISTS',
    'تحقّق بصري (6.9s): مكتب ثلاثي الأبعاد لوكلاء الذكاء الاصطناعي مغطّى بالكامل في المرحلة 06 (مختبر الوكلاء والمشهد ثلاثي الأبعاد).',
    { route: '#/gallery?section=three-d', file: F_PHASE6 }),

  // ── Batch 08 (71–80) ──────────────────────────────────────────────────────
  reel(71, '872374222632405', 'خزانة ملابس رقمية؛ فكرة لتنظيم وعرض الأزياء.', 'Clothes Closet Website in 2026', 'ADDED',
    'تحقّق بصري (5.9s): علاّقة أزياء أفقية تفاعلية تبرز القطعة المحددة بانزلاق سلس (بتصاميم هندسية أصلية دون شعارات تجارية).',
    { previewId: 'xr-wardrobe-rail-selector', route: '#/item/xr-wardrobe-rail-selector', file: F_CARDS_FX }),
  reel(72, '1755998739861178', 'مجموعة أزرار؛ مرجع للحالات والتفاعلات.', 'New Button UI + Organic Liquid Button', 'ADDED',
    'تحقّق بصري (5.6s): أزرار كبسولية لامعة بتمدّد حواف عضوي سائل وتوهج لمسي عند التفاعل.',
    { previewId: 'xr-organic-fluid-buttons', route: '#/item/xr-organic-fluid-buttons', file: F_CONTROLS }),
  reel(73, '1705299194540840', 'Dashboard V15؛ عرض لوحة إدارة.', 'Dashboard V15', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): لوحة تعليمية فاتحة مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(74, '1648005373366316', 'حركة شاشة رمز التحقق OTP V15.', 'OTP Animation V15', 'ALREADY EXISTS',
    'تحقّق بصري (6.0s): تحقق OTP بتموّج أخضر عند النجاح مغطّى في #028/#032 و#007.',
    { previewId: 'xr-glass-otp-portal', route: '#/item/xr-glass-otp-portal', file: F_CONTROLS }),
  reel(75, '2353521235493235', 'حركة تحميل بأسلوب أنمي.', 'Anime Loading Animation — Sharingan UI', 'OUT OF SCOPE',
    'تحقّق بصري (7.2s): يعتمد على رمز عين Sharingan المحمي بحقوق ملكية أنمي؛ خارج النطاق تجنّبًا لنسخ العلامات المحمية.'),
  reel(76, '1772222594000585', 'AI Dashboard؛ العنوان لا يشرح الوظائف.', 'AI Dashboard (Repost of #011)', 'ALREADY EXISTS',
    'تحقّق بصري (6.4s): مطابقة بصرية لـ #011 (كرة الذكاء الاصطناعي المتوسّعة).',
    { previewId: 'xr-ai-orb-dashboard', route: '#/item/xr-ai-orb-dashboard', file: F_CARDS_FX }),
  reel(77, '958793103511151', 'نشر آخر بعنوان AI Dashboard؛ الوظائف غير مشروحة.', 'AI Dashboard (Repost 2 of #011)', 'ALREADY EXISTS',
    'تحقّق بصري (10.8s): إعادة نشر ثانية لنفس لوحة الذكاء الاصطناعي #011.',
    { previewId: 'xr-ai-orb-dashboard', route: '#/item/xr-ai-orb-dashboard', file: F_CARDS_FX }),
  reel(78, '1533708952133989', 'Dashboard V14؛ عنوان موجز دون تفاصيل.', 'Dashboard V14', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): لوحة تحليلات فاتحة مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(79, '1086431674156122', 'شاشة تسجيل زجاجية V3.', 'Glassy Login Form V3', 'ADDED',
    'تحقّق بصري (5.6s): شعار زجاجي أزرق متوهّج ينفتح بسلاسة إلى بطاقة تسجيل دخول زجاجية متكاملة (عرض فقط بلا إرسال).',
    { previewId: 'xr-glass-login-portal', route: '#/item/xr-glass-login-portal', file: F_CONTROLS }),
  reel(80, '2095126051114609', 'لوحة تحكم بتخطيط نظيف؛ وصف عام.', 'Dashboards UI', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): لوحة مشاريع ورسائل فاتحة مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),

  // ── Batch 09 (81–90) ──────────────────────────────────────────────────────
  reel(81, '1463851838947252', 'افتتاحية متجر أزياء إلكتروني.', 'Clothing E-Commerce Website (VELVET)', 'ALREADY EXISTS',
    'تحقّق بصري (15.9s): افتتاحية ستارة شعار ومتجر أزياء مغطّاة في fluid-logo-wipe والمرحلة 07 (sf-editorial-split-hero) دون صور أزياء مقلّدة.',
    { route: '#/gallery?section=sections-templates', file: F_PHASE7 }),
  reel(82, '1135832959183214', 'Glassy Navbar V3؛ شريط تنقل شفاف.', 'Glassy Sidebar V3', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): شريط جانبي زجاجي بنفسجي مغطّى في #017.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),
  reel(83, '1116254034716732', 'Lamp Loading V3؛ تحميل بحركة مستوحاة من المصباح.', 'Lamp Login V3', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): تبيّن من الفيديو أنه Lamp Login V3 (تسجيل دخول بالمصباح) وهو مطابق لـ #044.',
    { previewId: 'xr-lamp-pull-login', route: '#/item/xr-lamp-pull-login', file: F_TEMPLATES }),
  reel(84, '976494232180195', 'تسجيل الحساب متبوعًا بانسيابية إدخال رمز التحقق.', 'Login and OTP Animation (Split Flow)', 'ADDED',
    'تحقّق بصري (8.8s): شاشة دخول مقسّمة مع بطاقة إحصاءات جانبية تنتقل بسلاسة مباشرة إلى خطوة تحقق OTP.',
    { previewId: 'xr-split-auth-otp-flow', route: '#/item/xr-split-auth-otp-flow', file: F_TEMPLATES }),
  reel(85, '29560004523650226', 'Dashboard V13 بتصميم زجاجي مستقبلي.', 'Dashboard V13', 'ALREADY EXISTS',
    'تحقّق بصري (5.8s): لوحة جدول وإدارة مستخدمين مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(86, '1085772777427792', 'CRM زجاجي؛ تنظيم واجهة إدارة علاقات العملاء.', 'Glassy CRM Dashboard', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): لوحة عملاء زجاجية داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(87, '1420428510180008', 'محرر أو لوحة جانبية V2 بنيون بنفسجي وفق الوصف.', 'Side bar v2', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): شريط جانبي زجاجي داكن مع بحث مغطّى في #017 وSidebar Astra.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),
  reel(88, '3356971024504956', 'نشر ثانٍ بالوصف نفسه للوحة الجانبية V2.', 'Side bar v2 (Repost)', 'ALREADY EXISTS',
    'تحقّق بصري (5.7s): إعادة نشر مطابقة لـ #087 ومغطّاة في #017.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/item/xr-curved-glass-sidebar', file: F_CONTROLS }),
  reel(89, '1755711692357095', 'واجهة تطبيق محادثة وعرض الرسائل.', 'Chats App UI', 'ADDED',
    'تحقّق بصري (5.6s): مساحة محادثات زجاجية بقائمة محادثات وفقاعات رسائل ومؤشّر كتابة حيّ (محاكاة آمنة).',
    { previewId: 'xr-glass-chat-workspace', route: '#/item/xr-glass-chat-workspace', file: F_TEMPLATES }),
  reel(90, '1611869037184551', 'انتقال بصري بإضاءة نيون؛ نوع المكوّن غير واضح في الوصف.', 'Particle Animation (Dispersion Sphere)', 'ADDED',
    'تحقّق بصري (8.0s): كشف الفيديو عن كرة جسيمات مضيئة تتبدّد إلى سحابة نجوم ثم تتجمّع مجددًا بتحكم تقليل الحركة.',
    { previewId: 'xr-particle-sphere-effect', route: '#/item/xr-particle-sphere-effect', file: F_CARDS_FX }),

  // ── Batch 10 (91–100) ─────────────────────────────────────────────────────
  reel(91, '995580433555555', 'Dashboard V12؛ تصميم لوحة احترافي بسيط.', 'Dashboard V12', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): لوحة زجاجية داكنة ببطاقات برتقالية مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(92, '1442188978014074', 'كاروسل زجاجي؛ حركة استعراض بين البطاقات.', 'Glassy Carousel V2 (3D Coverflow)', 'ADDED',
    'تحقّق بصري (5.3s): كاروسل بطاقات زجاجية بمنظور ثلاثي الأبعاد يبرز البطاقة الوسطى مع إمالة البطاقات الجانبية.',
    { previewId: 'xr-glass-coverflow-carousel', route: '#/item/xr-glass-coverflow-carousel', file: F_CARDS_FX }),
  reel(93, '1418865460431674', 'إعادة تنفيذ حركة مستوحاة من Apple؛ الوصف لا يحدد التقنية.', 'Floating Magnifying Dock v2', 'ADDED',
    'تحقّق بصري (5.3s): رصيف أيقونات عائم يرفع الأيقونة النشطة داخل فقاعة زجاجية ملوّنة بتكبير انسيابي.',
    { previewId: 'xr-magnifying-floating-dock', route: '#/item/xr-magnifying-floating-dock', file: F_CONTROLS }),
  reel(94, '1540762474744916', 'عرض آخر للوحة زجاجية V2.', 'Glassy Dashboard V2', 'ALREADY EXISTS',
    'تحقّق بصري (5.8s): لوحة زجاجية داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(95, '950071997697465', 'حركة إظهار الفاتورة؛ فكرة للتغذية الراجعة البصرية.', 'Receipt Animation (Thermal Printer)', 'ADDED',
    'تحقّق بصري (5.9s): منفذ طابعة إيصالات حرارية يخرج منه إيصال ورقي مسنّن مع أزرار طباعة وقصّ وإعادة (بلا صوت).',
    { previewId: 'xr-thermal-receipt-printer', route: '#/item/xr-thermal-receipt-printer', file: F_CARDS_FX }),
  reel(96, '1406011171706234', 'عرض واجهة V10؛ الوصف المترجم لا يحدد وظيفة دقيقة.', 'Navigation Tabs V10 (Light)', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): تبيّن أنها أشرطة تنقّل Navigation Tabs V10؛ مغطّاة في #046.',
    { previewId: 'xr-multi-dock-nav-tabs', route: '#/item/xr-multi-dock-nav-tabs', file: F_CARDS_FX }),
  reel(97, '1591042739167903', 'مؤشر تحميل بحركة كرة سلة.', 'Basketball Upload Animation', 'ADDED',
    'تحقّق بصري (5.5s): منطقة رفع ملفات تفاعلية تُسقِط الملف في قوس داخل شبكة سلة تهتز عند الرفع مع عدّاد فوري.',
    { previewId: 'xr-hoop-shot-upload', route: '#/item/xr-hoop-shot-upload', file: F_CARDS_FX }),
  reel(98, '1606786894320220', 'تسجيل دخول بتأثير زجاجي.', 'Glassy Login Form V2 (Split Slide)', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): تبديل تسجيل الدخول/إنشاء الحساب المقسّم مغطّى في V01 بالمرحلة 05 (v01-fixed-frame-auth).',
    { route: '#/gallery?section=motion', file: F_MOTION_LAB }),
  reel(99, '1641846844255270', 'الدفع عند التسليم V4؛ عرض بصري لا يثبت تنفيذ وسيلة الدفع.', 'Payment Checkout V4', 'ALREADY EXISTS',
    'تحقّق بصري (5.0s): نموذج دفع مع شاشة معالجة مغطّى في #009 و#060.',
    { previewId: 'xr-payment-checkout-morph', route: '#/item/xr-payment-checkout-morph', file: F_CONTROLS }),
  reel(100, '1805107017073058', 'Dashboard V10؛ العنوان فقط لا يوضح الوظائف.', 'Dashboard V10', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): لوحة تحليلات داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),

  // ── Batch 11 (101–110) ────────────────────────────────────────────────────
  reel(101, '1643128884128440', 'افتتاحية مطعم متحركة.', 'Restaurant Animated Landing Page', 'ADDED',
    'تحقّق بصري (7.9s): افتتاحية مطعم نظيفة ينزلق فيها طبق تقديم متجهي أصلي بحركة انسيابية مع خيارات القائمة.',
    { previewId: 'xr-culinary-glide-hero', route: '#/item/xr-culinary-glide-hero', file: F_TEMPLATES }),
  reel(102, '1118302237367447', 'Glassy OTP 2؛ شاشة تحقق زجاجية.', 'Glassy OTP V2', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): نموذج OTP زجاجي من 4 خانات مغطّى في #028/#032.',
    { previewId: 'xr-glass-otp-portal', route: '#/item/xr-glass-otp-portal', file: F_CONTROLS }),
  reel(103, '1413993910179556', 'Dashboard V8؛ عنوان موجز.', 'Dashboard V8', 'ALREADY EXISTS',
    'تحقّق بصري (5.2s): لوحة زجاجية داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(104, '1412707127636846', 'شريط تنقل زجاجي؛ الوصف مختصر.', 'Glassy Navbar UI', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): شريط تنقل علوي زجاجي داكن مغطّى في #035.',
    { previewId: 'xr-glass-navbar-pill', route: '#/item/xr-glass-navbar-pill', file: F_CONTROLS }),
  reel(105, '1069395735710496', 'SideBar UI؛ تنقل زجاجي قابل للطي، وبحث وأقسام وإشارات عددية.', 'SideBar UI (Collapsible Glass)', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): شريط جانبي زجاجي قابل للطي مع بحث وشارات عددية مغطّى في #017 وSidebar Astra.',
    { previewId: 'xr-curved-glass-sidebar', route: '#/atheros', file: F_ATHEROS }),
  reel(106, '1715087026246230', 'لوحة إدارة V7 بتفاعل وتخطيط نظيف.', 'Admin Dashboard V7', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): لوحة إدارة زجاجية داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(107, '1519011740254329', 'Dashboard V5؛ واجهة تعرض التحليلات.', 'Dashboard V5', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): لوحة تحليلات فاتحة مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(108, '1597915168655545', 'تصميم تفاصيل مستوحى من Apple، إصدار V2.', 'Minimal Floating Icon Toolbar V2', 'ALREADY EXISTS',
    'تحقّق بصري (5.0s): شريط أيقونات عائم بتلميح علوي مغطّى في #093 و#035.',
    { previewId: 'xr-magnifying-floating-dock', route: '#/item/xr-magnifying-floating-dock', file: F_CONTROLS }),
  reel(109, '2242492879657401', 'افتتاحية ثلاثية الأبعاد لتأجير السيارات.', '3D Car Rental Landing Page (Mercedes-Benz)', 'OUT OF SCOPE',
    'تحقّق بصري (6.5s): يعتمد على علامة Mercedes-Benz ومجسّم سيارة 3D تجاري محمي؛ المشهد ثلاثي الأبعاد الإجرائي الأصلي متاح في #/gallery?section=three-d.'),
  reel(110, '1422047519853084', 'Dashboard V3؛ الوصف يشير إلى كود مصدري، لم أفحصه.', 'Navigation Tabs V5 (Captioned Dashboard V3)', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): كشف الفيديو أن المحتوى الفعلي هو Navigation Tabs V5؛ مغطّى في #046.',
    { previewId: 'xr-multi-dock-nav-tabs', route: '#/item/xr-multi-dock-nav-tabs', file: F_CARDS_FX }),

  // ── Batch 12 (111–120) ────────────────────────────────────────────────────
  reel(111, '2352070965596734', 'نشر آخر بعنوان Dashboard V3، يركز على نظافة الواجهة وتفاعلها.', 'Dashboards V3', 'ALREADY EXISTS',
    'تحقّق بصري (5.3s): لوحة فاتحة متعددة التبويبات مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(112, '1629204082083459', 'بطاقات معلّقة بحركة؛ مرجع لحركة البطاقات لا للوظيفة التجارية.', 'Hanging Card (Pendulum Lanyard Badge)', 'ADDED',
    'تحقّق بصري (5.5s): بطاقة تعريف معلّقة بشريط علوي تتأرجح بفيزياء بندول مخمّدة مع لمعان سطحي لطيف.',
    { previewId: 'xr-hanging-lanyard-badge', route: '#/item/xr-hanging-lanyard-badge', file: F_CARDS_FX }),
  reel(113, '1728019601801205', 'بطاقات تسعير مرتبة وتفاعلية.', 'Pricing Cards Animation', 'ADDED',
    'تحقّق بصري (5.6s): بطاقتا تسعير تتوهّج حدود البطاقة المحدّدة منهما بهالة لونية وارتفاع انسيابي واضح.',
    { previewId: 'xr-interactive-pricing-cards', route: '#/item/xr-interactive-pricing-cards', file: F_CARDS_FX }),
  reel(114, '1369665859561482', 'حركة تسجيل دخول V8.', 'Login Animation V8 (Interactive Mascots)', 'ADDED',
    'تحقّق بصري (5.7s): شخصيات هندسية أصلية تتابع حقل البريد بأعينها وتغلق أعينها عند التركيز على كلمة المرور.',
    { previewId: 'xr-mascot-peek-login', route: '#/item/xr-mascot-peek-login', file: F_CARDS_FX }),
  reel(115, '4539537049671820', 'شريط تنقل بسيط مستوحى من Apple.', 'Minimal Dark Glass Navbar', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): شريط علوي داكن بسيط مغطّى في #035.',
    { previewId: 'xr-glass-navbar-pill', route: '#/item/xr-glass-navbar-pill', file: F_CONTROLS }),
  reel(116, '1490692663081100', 'مجموعة أزرار زجاجية.', 'Dashboards V2 (Captioned Glassy Buttons)', 'ALREADY EXISTS',
    'تحقّق بصري (6.0s): كشف الفيديو أن المحتوى الفعلي هو Dashboards V2 الفاتحة؛ مغطّاة في #002.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),
  reel(117, '28043197182029006', 'واجهة إتمام دفع زجاجية؛ عرض بصري.', 'Glassy Payment Checkout (Amber)', 'ALREADY EXISTS',
    'تحقّق بصري (5.4s): دفع زجاجي ببطاقة افتراضية مغطّى في #060.',
    { previewId: 'xr-glass-card-checkout', route: '#/item/xr-glass-card-checkout', file: F_CONTROLS }),
  reel(118, '1084251554212511', 'لوحة زجاجية بتخطيط نظيف وتفاعلات.', 'Glassy Dashboard', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): لوحة زجاجية داكنة مغطّاة في #005.',
    { previewId: 'xr-glass-pipeline-dashboard', route: '#/item/xr-glass-pipeline-dashboard', file: F_TEMPLATES }),
  reel(119, '4590809837857409', 'حركة عند إدخال OTP؛ مرجع للإشارات البصرية.', 'Glassy OTP Animation (Tumble Verify)', 'ALREADY EXISTS',
    'تحقّق بصري (5.2s): حركة تجمّع خانات OTP الزجاجية عند التحقّق مغطّاة بالتحديث #032 على xr-glass-otp-portal.',
    { previewId: 'xr-glass-otp-portal', route: '#/item/xr-glass-otp-portal', file: F_CONTROLS }),
  reel(120, '1840673246918507', 'لوحة تحليلات تركز على تبسيط البيانات المعقدة.', 'Clean vs Legacy Dashboard Critique', 'ALREADY EXISTS',
    'تحقّق بصري (5.2s): مقارنة مرئية توصي بلوحات نظيفة مغطّاة بالفعل في #002 و#005.',
    { previewId: 'xr-analytics-dashboard-shell', route: '#/item/xr-analytics-dashboard-shell', file: F_TEMPLATES }),

  // ── Batch 13 (121–126) ────────────────────────────────────────────────────
  reel(121, '1593890125534471', 'نموذج تسجيل V5 بحركة وتفاعل.', 'Login Form V5 (Split Slide)', 'ALREADY EXISTS',
    'تحقّق بصري (5.5s): تبديل تسجيل/دخول مقسّم مغطّى في V01 بالمرحلة 05 (v01-fixed-frame-auth).',
    { route: '#/gallery?section=motion', file: F_MOTION_LAB }),
  reel(122, '1407335858197375', 'صفحة تسجيل V7 بإشارات وتفاعلات واضحة.', 'Login Form V7 (Glass Morph)', 'ALREADY EXISTS',
    'تحقّق بصري (6.0s): نموذج دخول زجاجي متحوّل مغطّى في #079.',
    { previewId: 'xr-glass-login-portal', route: '#/item/xr-glass-login-portal', file: F_CONTROLS }),
  reel(123, '3204212309777792', 'واجهة تنقل V2؛ توزيع عناصر وحركة.', 'Navigation Tabs V2', 'ALREADY EXISTS',
    'تحقّق بصري (5.6s): أشرطة تنقّل متعددة الأنماط مع شارة قلب مرتفعة مغطّاة في #046.',
    { previewId: 'xr-multi-dock-nav-tabs', route: '#/item/xr-multi-dock-nav-tabs', file: F_CARDS_FX }),
  reel(124, '1654012140070420', 'نموذج تسجيل دخول بطابع رسومي وشخصية طفل.', 'Boy Login Form Animation (3D Character)', 'OUT OF SCOPE',
    'تحقّق بصري (12.7s): يعتمد على شخصية طفل ثلاثية الأبعاد مملوكة لطرف ثالث؛ بديل الشخصيات المتجهية الأصلية منفّذ في #114.'),
  reel(125, '1388719283428663', 'عنصر تنقل V4 متحرك.', 'Navigation Tabs V4', 'ALREADY EXISTS',
    'تحقّق بصري (5.9s): شريط تنقّل بكبسولة متوسّعة مغطّى في #046.',
    { previewId: 'xr-multi-dock-nav-tabs', route: '#/item/xr-multi-dock-nav-tabs', file: F_CARDS_FX }),
  reel(126, '2325670278238368', 'إعلان عن ميزة جديدة؛ الوصف العام لا يحدد اسم الميزة.', 'New Cart Feature (Fly-to-Cart Morph)', 'ADDED',
    'تحقّق بصري (6.9s): كشف الفيديو عن تفاعل إضافة إلى السلة مع انتقال نقطة منتج وتحوّل الزر فورًا إلى «تمت الإضافة ✓».',
    { previewId: 'xr-fly-to-cart-card', route: '#/item/xr-fly-to-cart-card', file: F_CARDS_FX }),
];

export function buildBatchCheckpoints(
  entries: CodeXrLedgerEntry[] = CODE_XR_126_LEDGER,
): CodeXrBatchCheckpoint[] {
  const checkpoints: CodeXrBatchCheckpoint[] = [];
  for (let b = 1; b <= 13; b++) {
    const startIndex = (b - 1) * 10 + 1;
    const endIndex = b === 13 ? 126 : b * 10;
    const slice = entries.filter((e) => e.batch === b);
    const added = slice.filter((e) => e.status === 'ADDED').length;
    const updated = slice.filter((e) => e.status === 'UPDATED').length;
    const alreadyExists = slice.filter((e) => e.status === 'ALREADY EXISTS').length;
    const outOfScope = slice.filter((e) => e.status === 'OUT OF SCOPE').length;
    const blocked = slice.filter((e) => e.status === 'BLOCKED').length;
    checkpoints.push({
      batch: b,
      startIndex,
      endIndex,
      count: slice.length,
      added,
      updated,
      alreadyExists,
      outOfScope,
      blocked,
      verifiedVisually: slice.length - blocked,
      checkpointNoteAr: `الدفعة ${String(b).padStart(2, '0')} (${startIndex}–${endIndex}): ${added} مضاف، ${updated} محدّث، ${alreadyExists} موجود مسبقًا، ${outOfScope} خارج النطاق، ${blocked} محجوب.`,
    });
  }
  return checkpoints;
}

export const CODE_XR_BATCH_CHECKPOINTS: CodeXrBatchCheckpoint[] = buildBatchCheckpoints();

export function reconcileCodeXrLedger(entries: CodeXrLedgerEntry[] = CODE_XR_126_LEDGER) {
  const totals: Record<CodeXrIntakeStatus, number> = {
    ADDED: 0,
    UPDATED: 0,
    'ALREADY EXISTS': 0,
    'OUT OF SCOPE': 0,
    BLOCKED: 0,
  };
  for (const item of entries) {
    totals[item.status] += 1;
  }
  const sum =
    totals.ADDED +
    totals.UPDATED +
    totals['ALREADY EXISTS'] +
    totals['OUT OF SCOPE'] +
    totals.BLOCKED;
  return {
    total: entries.length,
    reconciledSum: sum,
    matches126: entries.length === 126 && sum === 126,
    ...totals,
  };
}
