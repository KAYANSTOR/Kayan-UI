export type EmblaCategoryId = 'core' | 'plugins' | 'tweens' | 'advanced';

export interface EmblaComponentEntry {
  id: string;
  nameEn: string;
  titleAr: string;
  category: EmblaCategoryId;
  summaryAr: string;
  packages: string[];
  featuresAr: string[];
  codeTsx: string;
}

export const EMBLA_CATEGORIES: Array<{
  id: EmblaCategoryId | 'all';
  labelAr: string;
}> = [
  { id: 'all', labelAr: 'الكل (23)' },
  { id: 'core', labelAr: 'الأساسية والتخطيط (8)' },
  { id: 'plugins', labelAr: 'الإضافات الرسمية (6)' },
  { id: 'tweens', labelAr: 'فيزياء Tween (3)' },
  { id: 'advanced', labelAr: 'المتقدمة والتفاعلية (6)' },
];

export const EMBLA_CATALOG: EmblaComponentEntry[] = [
  // ================= CORE & LAYOUT (8) =================
  {
    id: 'embla-default',
    nameEn: 'Default',
    titleAr: 'شريط التمرير القياسي (Default)',
    category: 'core',
    summaryAr: 'المكوّن الأساسي لـ Embla مع أزرار السابق/التالي ونقاط التنقل وعرض رقم الشريحة النشطة.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['أزرار تنقل متزامنة مع canScrollPrev/Next', 'نقاط تنقل ديناميكية', 'عداد SelectedSnapDisplay'],
    codeTsx: `import useEmblaCarousel from 'embla-carousel-react';
import { PrevButton, NextButton, DotButton, SelectedSnapDisplay, usePrevNextButtons, useDotButton, useSelectedSnapDisplay } from './emblaControls';

export function EmblaDefaultCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ direction: 'rtl' });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);
  // Render viewport, slides, arrows, dots & snap display
}`,
  },
  {
    id: 'embla-loop',
    nameEn: 'Loop',
    titleAr: 'التكرار اللانهائي (Loop)',
    category: 'core',
    summaryAr: 'التفاف سلس ومستمر للشرائح عند الوصول للبداية أو النهاية بدون قفزة بصرية عبر slideLooper.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['خيار loop: true مدمج في المحرك', 'سحب لا نهائي في الاتجاهين', 'يدعم RTL'],
    codeTsx: `const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, direction: 'rtl' });`,
  },
  {
    id: 'embla-rtl',
    nameEn: 'Right to Left',
    titleAr: 'الاتجاه من اليمين لليسار (RTL)',
    category: 'core',
    summaryAr: 'إعداد Embla الأصلي للواجهات العربية باستخدام direction: "rtl" وعكس محاور السحب والأسهم بدقة.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['تبديل حي بين RTL وLTR للمقارنة', 'direction: "rtl" أصلي في محرك Embla', 'تنسيق dir متزامن'],
    codeTsx: `const [emblaRef, emblaApi] = useEmblaCarousel({ direction: 'rtl', loop: false });`,
  },
  {
    id: 'embla-slides-to-scroll',
    nameEn: 'Slides to Scroll',
    titleAr: 'تجميع الشرائح عند التمرير (Slides to Scroll)',
    category: 'core',
    summaryAr: 'عرض عدة شرائح معًا وتمريرها بمجموعات قابلة للضبط (تلقائي auto أو 1 أو 2 أو 3).',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['تبديل حي لقيمة slidesToScroll', 'حساب نقاط الالتقاط تلقائيًا', 'استجابة للشاشات الضيقة'],
    codeTsx: `const [emblaRef, emblaApi] = useEmblaCarousel({ slidesToScroll: 'auto', direction: 'rtl' });`,
  },
  {
    id: 'embla-drag-free',
    nameEn: 'Drag Free',
    titleAr: 'السحب الحر بالقصور الذاتي (Drag Free)',
    category: 'core',
    summaryAr: 'تمرير حر سلس يعتمد على سرعة السحب والقصور الذاتي بدل الالتقاط الصارم لكل شريحة.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['خيار dragFree: true مع فيزياء التباطؤ', 'خيار containScroll: "trimSnaps"', 'تبديل فوري مع Loop'],
    codeTsx: `const [emblaRef, emblaApi] = useEmblaCarousel({ dragFree: true, direction: 'rtl' });`,
  },
  {
    id: 'embla-align',
    nameEn: 'Align',
    titleAr: 'محاذاة الشرائح (Align: Start / Center / End)',
    category: 'core',
    summaryAr: 'التحكم الدقيق بنقطة محاذاة الشريحة النشطة داخل إطار العرض: بداية أو منتصف أو نهاية.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['مبدّل حي بين start وcenter وend', 'إظهار الشرائح المجاورة بوضوح', 'إعادة تهيئة فورية عبر Embla'],
    codeTsx: `const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'center', direction: 'rtl' });`,
  },
  {
    id: 'embla-variable-widths',
    nameEn: 'Variable Widths',
    titleAr: 'شرائح بأعراض متباينة (Variable Widths)',
    category: 'core',
    summaryAr: 'دعم شرائح بأحجام غير متساوية (30% حتى 82%) مع حساب ذكي لمواضع الالتقاط دون فراغ زائد.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['أعراض مختلفة لكل شريحة (flex: 0 0 auto)', 'محاذاة سلسة دون تشوّه', 'مناسب للبطاقات التحريرية'],
    codeTsx: `const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', dragFree: false, direction: 'rtl' });`,
  },
  {
    id: 'embla-y-axis',
    nameEn: 'Y-Axis (Vertical)',
    titleAr: 'المحور العمودي (Y-Axis Vertical)',
    category: 'core',
    summaryAr: 'تمرير عمودي كامل على محور Y باستخدام axis: "y" مع أزرار صعود وهبوط ونقاط جانبية.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['axis: "y" أصلي في Embla', 'سحب لمسي وماوس عمودي', 'مناسب للقصص والإشعارات الرأسية'],
    codeTsx: `const [emblaRef, emblaApi] = useEmblaCarousel({ axis: 'y', loop: true });`,
  },

  // ================= OFFICIAL PLUGINS (6) =================
  {
    id: 'embla-autoplay',
    nameEn: 'Autoplay Plugin',
    titleAr: 'التشغيل التلقائي + مؤقت التقدم (Autoplay)',
    category: 'plugins',
    summaryAr: 'إضافة embla-carousel-autoplay الرسمية مع زر تشغيل/إيقاف وشريط تقدم متزامن مع timeUntilNext.',
    packages: ['embla-carousel-react', 'embla-carousel-autoplay'],
    featuresAr: ['useAutoplay + useAutoplayProgress الفعليان', 'تعديل زمن التأخير Delay حيًا', 'إيقاف أو استئناف عند التفاعل'],
    codeTsx: `import Autoplay from 'embla-carousel-autoplay';
const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, direction: 'rtl' }, [
  Autoplay({ playOnInit: true, delay: 3000, stopOnInteraction: false }),
]);`,
  },
  {
    id: 'embla-auto-scroll',
    nameEn: 'Auto Scroll Plugin',
    titleAr: 'التمرير المستمر المتدفق (Auto Scroll)',
    category: 'plugins',
    summaryAr: 'إضافة embla-carousel-auto-scroll الرسمية لإنشاء شريط حركة مستمر (Marquee) قابل للتحكم بالسرعة والاتجاه.',
    packages: ['embla-carousel-react', 'embla-carousel-auto-scroll'],
    featuresAr: ['تعديل السرعة speed (0.8 / 1.6 / 3)', 'تغيير الاتجاه forward / backward', 'زر تشغيل وإيقاف فوري'],
    codeTsx: `import AutoScroll from 'embla-carousel-auto-scroll';
const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, direction: 'rtl' }, [
  AutoScroll({ playOnInit: true, speed: 1.6, stopOnInteraction: false }),
]);`,
  },
  {
    id: 'embla-auto-height',
    nameEn: 'Auto Height Plugin',
    titleAr: 'تكيّف الارتفاع التلقائي (Auto Height)',
    category: 'plugins',
    summaryAr: 'إضافة embla-carousel-auto-height الرسمية لضبط ارتفاع الحاوية بانسيابية حسب ارتفاع الشريحة النشطة.',
    packages: ['embla-carousel-react', 'embla-carousel-auto-height'],
    featuresAr: ['شرائح بارتفاعات حقيقية متباينة', 'انتقال CSS ناعم للارتفاع', 'مناسب للأسئلة والمقالات'],
    codeTsx: `import AutoHeight from 'embla-carousel-auto-height';
const [emblaRef, emblaApi] = useEmblaCarousel({ direction: 'rtl' }, [AutoHeight()]);`,
  },
  {
    id: 'embla-fade',
    nameEn: 'Fade Plugin',
    titleAr: 'انتقال التلاشي المتقاطع (Fade)',
    category: 'plugins',
    summaryAr: 'إضافة embla-carousel-fade الرسمية لاستبدال الانزلاق الأفقي بتلاشي متقاطع ناعم مع دعم السحب.',
    packages: ['embla-carousel-react', 'embla-carousel-fade'],
    featuresAr: ['تلاشي متقاطع فيزيائي مع السحب', 'containScroll: false + loop: true', 'أزرار ونقاط متزامنة'],
    codeTsx: `import Fade from 'embla-carousel-fade';
const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30, direction: 'rtl' }, [Fade()]);`,
  },
  {
    id: 'embla-class-names',
    nameEn: 'Class Names Plugin',
    titleAr: 'فئات الحالة التلقائية (Class Names)',
    category: 'plugins',
    summaryAr: 'إضافة embla-carousel-class-names الرسمية لإسناد فئات is-snapped وis-in-view وis-dragging تلقائيًا.',
    packages: ['embla-carousel-react', 'embla-carousel-class-names'],
    featuresAr: ['تمييز فوري للشرائح داخل العرض والنشطة', 'حالة السحب is-dragging', 'إبراز بصري عبر CSS دون جافاسكربت إضافي'],
    codeTsx: `import ClassNames from 'embla-carousel-class-names';
const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center', direction: 'rtl' }, [ClassNames()]);`,
  },
  {
    id: 'embla-accessibility',
    nameEn: 'Accessibility & Keyboard',
    titleAr: 'إتاحة الوصول ولوحة المفاتيح (Accessibility)',
    category: 'plugins',
    summaryAr: 'نمط WAI-ARIA الكامل لـ Embla مع إعلانات aria-live وتنقل الأسهم وHome/End وتركيز واضح.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['role="region" + aria-roledescription="carousel"', 'ArrowLeft / ArrowRight / Home / End', 'إعلان حي للشريحة النشطة لقارئ الشاشة'],
    codeTsx: `<section role="region" aria-roledescription="carousel" aria-label="عرض شرائح متاح للوصول">...</section>`,
  },

  // ================= TWEEN PHYSICS (3) =================
  {
    id: 'embla-parallax',
    nameEn: 'Parallax Tween',
    titleAr: 'تأثير العمق المتوازي (Parallax)',
    category: 'tweens',
    summaryAr: 'التنفيذ الكامل لـ Parallax في Embla عبر TWEEN_FACTOR_BASE وحساب loopPoints لتحريك الطبقة الداخلية.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['TWEEN_FACTOR_BASE = 0.2 مع slideLooper', 'تحريك طبقة .embla__parallax__layer لحظيًا', 'مزود بمؤشر عامل Parallax حي'],
    codeTsx: `const TWEEN_FACTOR_BASE = 0.2;
// Updates .emb-parallax__layer translateX(%) on scroll, reInit, and slideFocus using engine.slideLooper.loopPoints`,
  },
  {
    id: 'embla-scale',
    nameEn: 'Scale Tween',
    titleAr: 'التكبير المتدرج (Scale Tween)',
    category: 'tweens',
    summaryAr: 'تحجيم ديناميكي ناعم للشريحة الوسطى والشرائح المجاورة عبر tweenScale وحساب diffToTarget.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['TWEEN_FACTOR_BASE = 0.52', 'محافظة على الاستمرارية مع loop: true', 'تحويل GPU خالص عبر transform: scale()'],
    codeTsx: `const TWEEN_FACTOR_BASE = 0.52;
// Computes scale = numberWithinRange(1 - Math.abs(diffToTarget * tweenFactor), 0, 1)`,
  },
  {
    id: 'embla-opacity',
    nameEn: 'Opacity Tween',
    titleAr: 'الشفافية المتدرجة (Opacity Tween)',
    category: 'tweens',
    summaryAr: 'تلاشي ناعم للشرائح الطرفية مع بقاء الشريحة المركزية بوضوح كامل عبر tweenOpacity.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['TWEEN_FACTOR_BASE = 0.84', 'دعم حلقة loopPoints بلا قفزات', 'إبراز واضح للشريحة المختارة'],
    codeTsx: `const TWEEN_FACTOR_BASE = 0.84;
// Computes opacity = numberWithinRange(1 - Math.abs(diffToTarget * tweenFactor), 0, 1)`,
  },

  // ================= ADVANCED & MISCELLANEOUS (6) =================
  {
    id: 'embla-thumbs',
    nameEn: 'Thumbs Gallery',
    titleAr: 'معرض المصغّرات المتزامن (Thumbs)',
    category: 'advanced',
    summaryAr: 'مثيلان متزامنان من Embla: معرض رئيسي وشريط مصغّرات تفاعلي قابل للسحب والنقر.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['مزامنة ثنائية الاتجاه بين المعرض والمصغرات', 'containScroll: "keepSnaps" + dragFree: true', 'إبراز المصغّرة النشطة تلقائيًا'],
    codeTsx: `const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ direction: 'rtl' });
const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({ containScroll: 'keepSnaps', dragFree: true, direction: 'rtl' });`,
  },
  {
    id: 'embla-progress',
    nameEn: 'Scroll Progress',
    titleAr: 'شريط تقدم التمرير (Progress)',
    category: 'advanced',
    summaryAr: 'مؤشر تقدم انسيابي مرتبط مباشرة بدالة emblaApi.scrollProgress() بنسبة مئوية دقيقة.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['حساب scrollProgress فوري 0%–100%', 'متوافق مع dragFree والأسهم', 'قراءة رقمية tabular-nums'],
    codeTsx: `const onScroll = (api: EmblaCarouselType) => setScrollProgress(Math.max(0, Math.min(1, api.scrollProgress())) * 100);`,
  },
  {
    id: 'embla-scrollbar',
    nameEn: 'Interactive Scrollbar',
    titleAr: 'شريط التمرير التفاعلي المزدوج (Scroll Bar)',
    category: 'advanced',
    summaryAr: 'شريط تمرير تفاعلي متزامن بالاتجاهين مع محرك Embla الداخلي لسحب الشرائح أو تتبعها لحظيًا.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['سحب الشريط يحرك الشرائح بسلاسة عبر internalEngine', 'سحب الشرائح يحدث موضع الشريط', 'يدعم لوحة المفاتيح عبر input[type=range]'],
    codeTsx: `// Bidirectional sync between range slider and emblaApi.internalEngine() target/location`,
  },
  {
    id: 'embla-lazy-load',
    nameEn: 'Lazy Load',
    titleAr: 'التحميل الكسول للشرائح (Lazy Load)',
    category: 'advanced',
    summaryAr: 'تحميل محتوى الشرائح فقط عند دخولها إطار العرض عبر حدث slidesInView مع مؤشر تحميل وعداد حي.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['مراقبة slidesInView() الأصلية', 'حالة تحميل Spinner لكل شريحة غير محمّلة', 'زر إعادة ضبط الذاكرة لتجربة التحميل مجددًا'],
    codeTsx: `emblaApi.on('slidesInView', updateSlidesInView); // Loads slides strictly when entering viewport`,
  },
  {
    id: 'embla-infinite-scroll',
    nameEn: 'Infinite Scroll',
    titleAr: 'التمرير اللانهائي المتجدد (Infinite Scroll)',
    category: 'advanced',
    summaryAr: 'إضافة شرائح جديدة ديناميكيًا عند الاقتراب من شريحة التحميل الأخيرة مع الحفاظ على موضع التمرير.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['كشف تلقائي لشريحة التحميل الأخيرة', 'الحفاظ على الموضع عبر internalEngine عند reInit', 'زر إعادة ضبط القائمة'],
    codeTsx: `// Watches slidesInView for sentinel loader slide, appends batch & preserves scroll location via engine`,
  },
  {
    id: 'embla-ios-picker',
    nameEn: 'iOS Style 3D Wheel Picker',
    titleAr: 'منتقي عجلة iOS ثلاثي الأبعاد (Default & Loop)',
    category: 'advanced',
    summaryAr: 'التنفيذ الكامل لمنتقي iOS الأسطواني ثلاثي الأبعاد (ساعات ودقائق) بفيزياء rotateX وperspective 1000px.',
    packages: ['embla-carousel', 'embla-carousel-react'],
    featuresAr: ['عجلتان متزامنتان: الساعات (24) والدقائق (60)', 'تبديل حي بين وضع Default ووضع Loop اللانهائي', 'حسابات CIRCLE_DEGREES وrotateX الحقيقية'],
    codeTsx: `// Full IosPickerItem using axis: 'y', dragFree: true, perspective(1000px) & 3D rotateX cylinder projection`,
  },
];
