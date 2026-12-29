import React, { Suspense } from 'react';
import type { CatalogRecord } from '../catalog/catalogUtils';
import type { LabValues } from '../catalog/componentMeta';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';

/* -------------------------------------------------------------------------- */
/* Lazy-loaded phase bundles (Phase 12 Performance Optimization)              */
/* -------------------------------------------------------------------------- */
const LazyPhase5 = React.lazy(async () => {
  const m = await import('./Phase5Shaders3D');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'shader5-showcase-stage': return <m.ShowcaseStage3D mode={mode} lab={lab} />;
        case 'shader5-floating-glass-sparkles': return <m.FloatingGlassSparkles mode={mode} lab={lab} />;
        case 'shader5-constellation-particles': return <m.ConstellationParticles mode={mode} lab={lab} />;
        case 'shader5-waves-fog-hero': return <m.WavesFogHero mode={mode} lab={lab} />;
        case 'shader5-webgl-network-globe': return <m.NetworkGlobe mode={mode} lab={lab} />;
        case 'shader5-mesh-dot-orbit': return <m.MeshDotOrbitShader mode={mode} lab={lab} />;
        default: return null;
      }
    },
  };
});

const LazyPhase6 = React.lazy(async () => {
  const m = await import('./Phase6NavOverlays');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'nav6-smart-popover-tooltip': return <m.SmartPopoverTooltip mode={mode} lab={lab} />;
        case 'nav6-stacked-toast-system': return <m.StackedToastSystem mode={mode} lab={lab} />;
        case 'nav6-raycast-action-launcher': return <m.RaycastActionLauncher mode={mode} lab={lab} />;
        case 'nav6-dynamic-island-pill': return <m.DynamicIslandPill mode={mode} lab={lab} />;
        case 'nav6-snap-bottom-sheet': return <m.SnapBottomSheet mode={mode} lab={lab} />;
        case 'nav6-resizable-split-shell': return <m.ResizableSplitShell mode={mode} lab={lab} />;
        default: return null;
      }
    },
  };
});

const LazyPhase7 = React.lazy(async () => {
  const m = await import('./Phase7FormsInputs');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'form7-notion-slash-editor': return <m.NotionSlashEditor mode={mode} lab={lab} />;
        case 'form7-mentions-markdown-composer': return <m.MentionsMarkdownComposer mode={mode} lab={lab} />;
        case 'form7-ai-block-editor': return <m.AiBlockDocumentEditor mode={mode} lab={lab} />;
        case 'form7-multi-file-uploader': return <m.MultiFileUploader mode={mode} lab={lab} />;
        case 'form7-dual-date-range-picker': return <m.DualDateRangePicker mode={mode} lab={lab} />;
        case 'form7-animated-otp-input': return <m.AnimatedOtpInput mode={mode} lab={lab} />;
        default: return null;
      }
    },
  };
});

const LazyPhase8 = React.lazy(async () => {
  const m = await import('./Phase8Marketing');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'mkt8-saas-split-hero': return <m.SaasSplitHero mode={mode} lab={lab} />;
        case 'mkt8-interactive-pricing-matrix': return <m.InteractivePricingMatrix mode={mode} lab={lab} />;
        case 'mkt8-asymmetric-bento-grid': return <m.AsymmetricBentoGrid mode={mode} lab={lab} />;
        case 'mkt8-marquee-testimonials': return <m.MarqueeTestimonialsWall mode={mode} lab={lab} />;
        case 'mkt8-searchable-faq-accordion': return <m.SearchableFaqAccordion mode={mode} lab={lab} />;
        case 'mkt8-gradient-cta-footer': return <m.GradientCtaFooter mode={mode} lab={lab} />;
        default: return null;
      }
    },
  };
});

const LazyPhase9 = React.lazy(async () => {
  const m = await import('./Phase9Ecommerce');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'eco9-coverflow-product-carousel': return <m.CoverflowProductCarousel mode={mode} lab={lab} />;
        case 'eco9-zoom-gallery-lightbox': return <m.ZoomGalleryLightbox mode={mode} lab={lab} />;
        case 'eco9-product-card-cart-drawer': return <m.ProductCardCartDrawer mode={mode} lab={lab} />;
        case 'eco9-parallax-deals-carousel': return <m.ParallaxDealsCarousel mode={mode} lab={lab} />;
        case 'eco9-synced-thumbnail-slider': return <m.SyncedThumbnailSlider mode={mode} lab={lab} />;
        case 'eco9-express-checkout-widget': return <m.ExpressCheckoutWidget mode={mode} lab={lab} />;
        default: return null;
      }
    },
  };
});

const LazyPhase10 = React.lazy(async () => {
  const m = await import('./Phase10AiAgents');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'ai10-hitl-approval-card': return <m.AgentHitlApprovalCard mode={mode} lab={lab} />;
        case 'ai10-streaming-chat-thread': return <m.StreamingAiChatThread mode={mode} lab={lab} />;
        case 'ai10-chain-of-thought-markdown': return <m.ChainOfThoughtMarkdown mode={mode} lab={lab} />;
        case 'ai10-multimodal-prompt-composer': return <m.MultimodalPromptComposer mode={mode} lab={lab} />;
        case 'ai10-artifact-split-canvas': return <m.AiArtifactSplitCanvas mode={mode} lab={lab} />;
        default: return null;
      }
    },
  };
});

const LazyPhase11 = React.lazy(async () => {
  const m = await import('./Phase11FlowsDnd');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'flow11-sketch-whiteboard-canvas': return <m.SketchWhiteboardCanvas mode={mode} lab={lab} />;
        case 'flow11-node-workflow-builder': return <m.NodeWorkflowBuilder mode={mode} lab={lab} />;
        case 'flow11-dual-list-sortable': return <m.DualListSortable mode={mode} lab={lab} />;
        case 'flow11-resizable-widget-grid': return <m.ResizableWidgetGrid mode={mode} lab={lab} />;
        case 'flow11-kanban-board': return <m.InteractiveKanbanBoard mode={mode} lab={lab} />;
        case 'flow11-nested-tree-explorer': return <m.NestedTreeExplorer mode={mode} lab={lab} />;
        default: return null;
      }
    },
  };
});

interface RoadmapBlueprint {
  id: string;
  phase: 5 | 6 | 7 | 8 | 9 | 10 | 11;
  nameEn: string;
  titleAr: string;
  descriptionAr: string;
  section: GallerySectionId;
  kind: 'component' | 'effect' | 'pattern';
  category: string;
  repo: string;
  file: string;
  synonymsAr: string[];
}

const BLUEPRINTS: RoadmapBlueprint[] = [
  // Phase 5 — 3D & Shaders (6)
  { id: 'shader5-showcase-stage', phase: 5, nameEn: 'ShowcaseStage3D', titleAr: 'منصة العرض ثلاثية الأبعاد', descriptionAr: 'مجسم هندسي قابل للتدوير بالسحب مع تبديل فوري للخامات — مستلهم من react-three-fiber.', section: 'three-d', kind: 'effect', category: '3d', repo: 'https://github.com/pmndrs/react-three-fiber', file: 'showcase/web/src/roadmapSuite/Phase5Shaders3D.tsx', synonymsAr: ['3d', 'ثلاثي الابعاد', 'r3f', 'منصة عرض'] },
  { id: 'shader5-floating-glass-sparkles', phase: 5, nameEn: 'FloatingGlassSparkles', titleAr: 'خلفية الزجاج واللمعان العائم', descriptionAr: 'أجرام زجاجية وجسيمات مضيئة تتفاعل بنعومة مع المؤشر — مستلهم من drei.', section: 'three-d', kind: 'effect', category: '3d', repo: 'https://github.com/pmndrs/drei', file: 'showcase/web/src/roadmapSuite/Phase5Shaders3D.tsx', synonymsAr: ['زجاج', 'sparkles', 'drei', 'خلفية'] },
  { id: 'shader5-constellation-particles', phase: 5, nameEn: 'ConstellationParticles', titleAr: 'شبكة الجسيمات المتصلة (Canvas)', descriptionAr: 'خلفية Canvas لجسيمات تتفاعل مع حركة المؤشر مع إيقاف تلقائي خارج الشاشة — مستلهم من tsparticles.', section: 'three-d', kind: 'effect', category: '3d', repo: 'https://github.com/tsparticles/tsparticles', file: 'showcase/web/src/roadmapSuite/Phase5Shaders3D.tsx', synonymsAr: ['particles', 'tsparticles', 'جسيمات', 'canvas'] },
  { id: 'shader5-waves-fog-hero', phase: 5, nameEn: 'WavesFogHero', titleAr: 'خلفية الموجات والضباب ثلاثية الأبعاد', descriptionAr: 'طبقات موجات سلسة متوافقة تلقائيًا مع الوضع الفاتح والداكن — مستلهم من Vanta.', section: 'shapes-effects', kind: 'effect', category: 'shaders', repo: 'https://github.com/tengbao/vanta', file: 'showcase/web/src/roadmapSuite/Phase5Shaders3D.tsx', synonymsAr: ['vanta', 'waves', 'موجات', 'ضباب', 'خلفية'] },
  { id: 'shader5-webgl-network-globe', phase: 5, nameEn: 'NetworkGlobe', titleAr: 'كرة الشبكة التفاعلية (Globe)', descriptionAr: 'كرة أرضية شبكية خفيفة تعرض نقاط المدن العربية وأقواس اتصال متحركة — مستلهم من Cobe.', section: 'three-d', kind: 'effect', category: '3d', repo: 'https://github.com/shuding/cobe', file: 'showcase/web/src/roadmapSuite/Phase5Shaders3D.tsx', synonymsAr: ['cobe', 'globe', 'كرة ارضية', 'شبكة'] },
  { id: 'shader5-mesh-dot-orbit', phase: 5, nameEn: 'MeshDotOrbitShader', titleAr: 'شادر التدرّج الشبكي والمدار النقطي', descriptionAr: 'خلفية تدرّج شبكي حي ومدار نقطي بدون تبعيات ثقيلة — مستلهم من paper-design/shaders.', section: 'shapes-effects', kind: 'effect', category: 'shaders', repo: 'https://github.com/paper-design/shaders', file: 'showcase/web/src/roadmapSuite/Phase5Shaders3D.tsx', synonymsAr: ['shader', 'mesh gradient', 'تدرج شبكي', 'شادر'] },

  // Phase 6 — Navigation & Overlays (6)
  { id: 'nav6-smart-popover-tooltip', phase: 6, nameEn: 'SmartPopoverTooltip', titleAr: 'قائمة عائمة وتلميح ذكي الاتجاه', descriptionAr: 'يعيد التموضع تلقائيًا لتفادي حواف الشاشة مع سهم ديناميكي — مستلهم من Floating UI.', section: 'components', kind: 'component', category: 'overlays', repo: 'https://github.com/floating-ui/floating-ui', file: 'showcase/web/src/roadmapSuite/Phase6NavOverlays.tsx', synonymsAr: ['popover', 'tooltip', 'floating ui', 'تلميح', 'قائمة عائمة'] },
  { id: 'nav6-stacked-toast-system', phase: 6, nameEn: 'StackedToastSystem', titleAr: 'نظام إشعارات متراصة قابلة للتمديد', descriptionAr: 'إشعارات متراصة بحالات النجاح والخطأ والتحميل مع تمديد وإغلاق — مستلهم من Sonner.', section: 'states-loading', kind: 'component', category: 'feedback', repo: 'https://github.com/emilkowalski/sonner', file: 'showcase/web/src/roadmapSuite/Phase6NavOverlays.tsx', synonymsAr: ['sonner', 'toast', 'اشعارات', 'تنبيه'] },
  { id: 'nav6-raycast-action-launcher', phase: 6, nameEn: 'RaycastActionLauncher', titleAr: 'مشغّل أوامر متعدد الصفحات', descriptionAr: 'قائمة أوامر متداخلة بأسلوب Raycast مع تصفية فورية والعودة بـ Backspace — مستلهم من cmdk.', section: 'components', kind: 'component', category: 'navigation', repo: 'https://github.com/pacocoursey/cmdk', file: 'showcase/web/src/roadmapSuite/Phase6NavOverlays.tsx', synonymsAr: ['cmdk', 'raycast', 'مشغل اوامر', 'بحث'] },
  { id: 'nav6-dynamic-island-pill', phase: 6, nameEn: 'DynamicIslandPill', titleAr: 'كبسولة الحالة الديناميكية (Dynamic Island)', descriptionAr: 'كبسولة علوية تتمدد لعرض حالات المهام الجارية — مستلهم من react-hot-toast.', section: 'states-loading', kind: 'component', category: 'feedback', repo: 'https://github.com/timolins/react-hot-toast', file: 'showcase/web/src/roadmapSuite/Phase6NavOverlays.tsx', synonymsAr: ['dynamic island', 'pill', 'حالة', 'اشعار علوي'] },
  { id: 'nav6-snap-bottom-sheet', phase: 6, nameEn: 'SnapBottomSheet', titleAr: 'درج سفلي بنقاط توقف متعددة', descriptionAr: 'درج تفاعلي بنقاط 40% و75% و95% مع تصغير خفيف للخلفية — مستلهم من Vaul.', section: 'components', kind: 'component', category: 'overlays', repo: 'https://github.com/emilkowalski/vaul', file: 'showcase/web/src/roadmapSuite/Phase6NavOverlays.tsx', synonymsAr: ['vaul', 'bottom sheet', 'درج سفلي', 'drawer'] },
  { id: 'nav6-resizable-split-shell', phase: 6, nameEn: 'ResizableSplitShell', titleAr: 'ألواح منقسمة قابلة لتغيير العرض', descriptionAr: 'هيكل بألواح قابلة للتعديل والطيّ يعمل بسلاسة في اتجاه RTL — مستلهم من react-resizable-panels.', section: 'components', kind: 'pattern', category: 'layout', repo: 'https://github.com/bvaughn/react-resizable-panels', file: 'showcase/web/src/roadmapSuite/Phase6NavOverlays.tsx', synonymsAr: ['resizable', 'split pane', 'ألواح منقسمة', 'layout'] },

  // Phase 7 — Forms & Rich Inputs (6)
  { id: 'form7-notion-slash-editor', phase: 7, nameEn: 'NotionSlashEditor', titleAr: 'محرر نصوص غني بقائمة أوامر (/)', descriptionAr: 'شريط تنسيق سريع وقائمة أوامر فورية عند كتابة «/» — مستلهم من Tiptap.', section: 'components', kind: 'component', category: 'forms', repo: 'https://github.com/ueberdosis/tiptap', file: 'showcase/web/src/roadmapSuite/Phase7FormsInputs.tsx', synonymsAr: ['tiptap', 'notion', 'محرر نصوص', 'slash'] },
  { id: 'form7-mentions-markdown-composer', phase: 7, nameEn: 'MentionsMarkdownComposer', titleAr: 'حقل تعليقات بالإشارات (@) والوسوم (#)', descriptionAr: 'قائمة اقتراحات ذكية للإشارات والوسوم مع عداد أحرف — مستلهم من Meta Lexical.', section: 'components', kind: 'component', category: 'forms', repo: 'https://github.com/meta/lexical', file: 'showcase/web/src/roadmapSuite/Phase7FormsInputs.tsx', synonymsAr: ['lexical', 'mentions', 'اشارة', 'وسم', 'markdown'] },
  { id: 'form7-ai-block-editor', phase: 7, nameEn: 'AiBlockDocumentEditor', titleAr: 'محرر مستندات بالكتل وإعادة الترتيب', descriptionAr: 'كتل محتوى قابلة لإعادة الترتيب مع إجراء تلخيص سريع — مستلهم من Plate.', section: 'components', kind: 'component', category: 'forms', repo: 'https://github.com/udecode/plate', file: 'showcase/web/src/roadmapSuite/Phase7FormsInputs.tsx', synonymsAr: ['plate', 'blocks', 'مستندات', 'كتل'] },
  { id: 'form7-multi-file-uploader', phase: 7, nameEn: 'MultiFileUploader', titleAr: 'رافع ملفات متعدد بالسحب والإفلات', descriptionAr: 'منطقة سحب وإفلات مع قائمة ملفات وشريط تقدّم وإزالة فورية — مستلهم من FilePond.', section: 'components', kind: 'component', category: 'forms', repo: 'https://github.com/pqina/filepond', file: 'showcase/web/src/roadmapSuite/Phase7FormsInputs.tsx', synonymsAr: ['filepond', 'upload', 'رفع ملفات', 'سحب وافلات'] },
  { id: 'form7-dual-date-range-picker', phase: 7, nameEn: 'DualDateRangePicker', titleAr: 'منتقي نطاق تواريخ مع دعم الهجري', descriptionAr: 'اختيار نطاق تواريخ واختصارات جاهزة مع عرض الشهر الهجري — مستلهم من react-day-picker.', section: 'components', kind: 'component', category: 'forms', repo: 'https://github.com/gpbl/react-day-picker', file: 'showcase/web/src/roadmapSuite/Phase7FormsInputs.tsx', synonymsAr: ['date picker', 'تقويم', 'هجري', 'تاريخ'] },
  { id: 'form7-animated-otp-input', phase: 7, nameEn: 'AnimatedOtpInput', titleAr: 'حقل رمز تحقق OTP من 6 خانات', descriptionAr: 'إدخال أرقام LTR داخل RTL مع حالات النجاح والخطأ — مستلهم من input-otp.', section: 'components', kind: 'component', category: 'forms', repo: 'https://github.com/guilhermerodz/input-otp', file: 'showcase/web/src/roadmapSuite/Phase7FormsInputs.tsx', synonymsAr: ['otp', 'رمز تحقق', 'input-otp', '6 ارقام'] },

  // Phase 8 — Marketing & Landing (6)
  { id: 'mkt8-saas-split-hero', phase: 8, nameEn: 'SaasSplitHero', titleAr: 'قسم افتتاحي SaaS وشريط الشركاء', descriptionAr: 'مقدمة منقسمة مع شارة إصدار وزرّي إجراء وشريط شركاء — مستلهم من HyperUI.', section: 'sections-templates', kind: 'pattern', category: 'marketing', repo: 'https://github.com/markmead/hyperui', file: 'showcase/web/src/roadmapSuite/Phase8Marketing.tsx', synonymsAr: ['hero', 'hyperui', 'قسم افتتاحي', 'saas'] },
  { id: 'mkt8-interactive-pricing-matrix', phase: 8, nameEn: 'InteractivePricingMatrix', titleAr: 'جدول تسعير تفاعلي (شهري / سنوي)', descriptionAr: 'تبديل فوري للفوترة مع حساب نسبة التوفير وإبراز الباقة الأشهر — مستلهم من Flowbite.', section: 'sections-templates', kind: 'pattern', category: 'marketing', repo: 'https://github.com/themesberg/flowbite', file: 'showcase/web/src/roadmapSuite/Phase8Marketing.tsx', synonymsAr: ['pricing', 'flowbite', 'تسعير', 'باقات'] },
  { id: 'mkt8-asymmetric-bento-grid', phase: 8, nameEn: 'AsymmetricBentoGrid', titleAr: 'شبكة ميزات Bento غير متماثلة', descriptionAr: 'تخطيط Bento عصري يجمع بين البطاقات العريضة والمدمجة — مستلهم من Tailark.', section: 'sections-templates', kind: 'pattern', category: 'marketing', repo: 'https://github.com/tailark/blocks', file: 'showcase/web/src/roadmapSuite/Phase8Marketing.tsx', synonymsAr: ['bento', 'tailark', 'شبكة ميزات'] },
  { id: 'mkt8-marquee-testimonials', phase: 8, nameEn: 'MarqueeTestimonialsWall', titleAr: 'جدار شهادات العملاء المتحرك', descriptionAr: 'شريط آراء لا نهائي يتوقف عند التمرير مع ملخص التقييم — مستلهم من Preline.', section: 'sections-templates', kind: 'pattern', category: 'marketing', repo: 'https://github.com/htmlstreamofficial/preline', file: 'showcase/web/src/roadmapSuite/Phase8Marketing.tsx', synonymsAr: ['marquee', 'preline', 'شهادات عملاء', 'تقييمات'] },
  { id: 'mkt8-searchable-faq-accordion', phase: 8, nameEn: 'SearchableFaqAccordion', titleAr: 'أسئلة شائعة قابلة للبحث (FAQ)', descriptionAr: 'حقل بحث فوري مدمج مع أكورديون تفاعلي منظم — مستلهم من Cruip.', section: 'sections-templates', kind: 'pattern', category: 'marketing', repo: 'https://github.com/cruip/tailwind-landing-page-template', file: 'showcase/web/src/roadmapSuite/Phase8Marketing.tsx', synonymsAr: ['faq', 'cruip', 'اسئلة شائعة', 'اكورديون'] },
  { id: 'mkt8-gradient-cta-footer', phase: 8, nameEn: 'GradientCtaFooter', titleAr: 'شريط اشتراك CTA وتذييل مصغّر', descriptionAr: 'دعوة إجراء مع نموذج بريد إلكتروني وحالة خدمة — مستلهم من Tailblocks.', section: 'sections-templates', kind: 'pattern', category: 'marketing', repo: 'https://github.com/mertJF/tailblocks', file: 'showcase/web/src/roadmapSuite/Phase8Marketing.tsx', synonymsAr: ['cta', 'tailblocks', 'تذييل', 'نشرة بريدية'] },

  // Phase 9 — E-Commerce & Sliders (6)
  { id: 'eco9-coverflow-product-carousel', phase: 9, nameEn: 'CoverflowProductCarousel', titleAr: 'سلايدر منتجات Coverflow ثلاثي الأبعاد', descriptionAr: 'عرض منتجات بعمق منظوري وأسهم متوافقة مع RTL — مستلهم من Swiper.', section: 'tabs-cards', kind: 'component', category: 'ecommerce', repo: 'https://github.com/nolimits4web/swiper', file: 'showcase/web/src/roadmapSuite/Phase9Ecommerce.tsx', synonymsAr: ['swiper', 'coverflow', 'سلايدر منتجات', 'متجر'] },
  { id: 'eco9-zoom-gallery-lightbox', phase: 9, nameEn: 'ZoomGalleryLightbox', titleAr: 'معرض صور منتج قابل للتكبير', descriptionAr: 'مصغّرات متزامنة مع تكبير فوري للمنتج — مستلهم من PhotoSwipe.', section: 'tabs-cards', kind: 'component', category: 'ecommerce', repo: 'https://github.com/dimsemenov/photoswipe', file: 'showcase/web/src/roadmapSuite/Phase9Ecommerce.tsx', synonymsAr: ['photoswipe', 'lightbox', 'تكبير صور', 'معرض'] },
  { id: 'eco9-product-card-cart-drawer', phase: 9, nameEn: 'ProductCardCartDrawer', titleAr: 'بطاقة منتج وسلة تسوق حيّة', descriptionAr: 'تبديل مقاس، عداد كمية، كود خصم (KAYAN10) وحساب الضريبة لحظيًا — مستلهم من Vercel Commerce.', section: 'tabs-cards', kind: 'pattern', category: 'ecommerce', repo: 'https://github.com/vercel/commerce', file: 'showcase/web/src/roadmapSuite/Phase9Ecommerce.tsx', synonymsAr: ['commerce', 'cart', 'سلة تسوق', 'متجر', 'خصم'] },
  { id: 'eco9-parallax-deals-carousel', phase: 9, nameEn: 'ParallaxDealsCarousel', titleAr: 'سلايدر العروض بحركة انسيابية', descriptionAr: 'انتقال أفقي متوافق مع اتجاه RTL ومؤشرات تنقل — مستلهم من Embla Carousel.', section: 'tabs-cards', kind: 'component', category: 'ecommerce', repo: 'https://github.com/davidjerleke/embla-carousel', file: 'showcase/web/src/roadmapSuite/Phase9Ecommerce.tsx', synonymsAr: ['embla', 'deals', 'عروض', 'سلايدر'] },
  { id: 'eco9-synced-thumbnail-slider', phase: 9, nameEn: 'SyncedThumbnailSlider', titleAr: 'سلايدر متزامن بمصغرات وشريط تقدّم', descriptionAr: 'شريط تقدّم تلقائي مع إيقاف/تشغيل ومصغرات تفاعلية — مستلهم من Splide.', section: 'tabs-cards', kind: 'component', category: 'ecommerce', repo: 'https://github.com/Splidejs/splide', file: 'showcase/web/src/roadmapSuite/Phase9Ecommerce.tsx', synonymsAr: ['splide', 'thumbnails', 'شريط تقدم', 'سلايدر'] },
  { id: 'eco9-express-checkout-widget', phase: 9, nameEn: 'ExpressCheckoutWidget', titleAr: 'ودجت إتمام الطلب السريع', descriptionAr: 'اختيار طريقة الدفع وحساب رسوم الدفع عند الاستلام لحظيًا — مستلهم من Medusa.', section: 'sections-templates', kind: 'pattern', category: 'ecommerce', repo: 'https://github.com/medusajs/nextjs-starter-medusa', file: 'showcase/web/src/roadmapSuite/Phase9Ecommerce.tsx', synonymsAr: ['medusa', 'checkout', 'الدفع', 'اتمام الطلب'] },

  // Phase 10 — AI & Agent UI (5)
  { id: 'ai10-hitl-approval-card', phase: 10, nameEn: 'AgentHitlApprovalCard', titleAr: 'بطاقة موافقة إجراء الوكيل (HITL)', descriptionAr: 'تعرض استدعاء الأداة وتتيح اعتمادها أو رفضها فورًا — مستلهم من CopilotKit.', section: 'agents', kind: 'pattern', category: 'ai', repo: 'https://github.com/CopilotKit/CopilotKit', file: 'showcase/web/src/roadmapSuite/Phase10AiAgents.tsx', synonymsAr: ['copilotkit', 'hitl', 'وكيل', 'موافقة'] },
  { id: 'ai10-streaming-chat-thread', phase: 10, nameEn: 'StreamingAiChatThread', titleAr: 'محادثة ذكية بتدفق نص حي', descriptionAr: 'محاكاة تدفق النص حرفًا بحرف مع إعادة التشغيل — مستلهم من assistant-ui.', section: 'agents', kind: 'component', category: 'ai', repo: 'https://github.com/assistant-ui/assistant-ui', file: 'showcase/web/src/roadmapSuite/Phase10AiAgents.tsx', synonymsAr: ['assistant-ui', 'streaming', 'محادثة', 'تدفق نص'] },
  { id: 'ai10-chain-of-thought-markdown', phase: 10, nameEn: 'ChainOfThoughtMarkdown', titleAr: 'سلسلة التفكير وعارض الكود', descriptionAr: 'خطوات استنتاج قابلة للطيّ مع كتلة كود وزر نسخ — مستلهم من Ant Design X.', section: 'agents', kind: 'component', category: 'ai', repo: 'https://github.com/ant-design/x', file: 'showcase/web/src/roadmapSuite/Phase10AiAgents.tsx', synonymsAr: ['ant design x', 'chain of thought', 'تفكير', 'markdown'] },
  { id: 'ai10-multimodal-prompt-composer', phase: 10, nameEn: 'MultimodalPromptComposer', titleAr: 'شريط إدخال برومبت متعدد الوسائط', descriptionAr: 'شرائح اقتراح سريعة، تبديل النموذج، ومؤشر صوتي — مستلهم من prompt-kit.', section: 'agents', kind: 'component', category: 'ai', repo: 'https://github.com/ibelick/prompt-kit', file: 'showcase/web/src/roadmapSuite/Phase10AiAgents.tsx', synonymsAr: ['prompt-kit', 'composer', 'برومبت', 'صوت'] },
  { id: 'ai10-artifact-split-canvas', phase: 10, nameEn: 'AiArtifactSplitCanvas', titleAr: 'لوحة عرض المستند المولّد (Artifact)', descriptionAr: 'تبديل سلس بين المعاينة الحية والكود المصدري — مستلهم من Lobe UI.', section: 'agents', kind: 'component', category: 'ai', repo: 'https://github.com/lobehub/lobe-ui', file: 'showcase/web/src/roadmapSuite/Phase10AiAgents.tsx', synonymsAr: ['lobe-ui', 'artifact', 'معاينة كود', 'لوحة منقسمة'] },

  // Phase 11 — Drag & Drop & Flows (6)
  { id: 'flow11-sketch-whiteboard-canvas', phase: 11, nameEn: 'SketchWhiteboardCanvas', titleAr: 'لوحة رسم ومخططات تفاعلية', descriptionAr: 'رسم حر وأشكال مستطيلة مع مسح فوري متوافق مع الوضع الداكن — مستلهم من Excalidraw.', section: 'motion', kind: 'component', category: 'flows', repo: 'https://github.com/excalidraw/excalidraw', file: 'showcase/web/src/roadmapSuite/Phase11FlowsDnd.tsx', synonymsAr: ['excalidraw', 'whiteboard', 'رسم', 'مخططات'] },
  { id: 'flow11-node-workflow-builder', phase: 11, nameEn: 'NodeWorkflowBuilder', titleAr: 'محرر مسار عمل بالعُقد والروابط', descriptionAr: 'عُقد أتمتة متصلة بروابط حركية مع اختيار تفاعلي — مستلهم من xyflow.', section: 'motion', kind: 'pattern', category: 'flows', repo: 'https://github.com/xyflow/xyflow', file: 'showcase/web/src/roadmapSuite/Phase11FlowsDnd.tsx', synonymsAr: ['xyflow', 'react flow', 'workflow', 'مسار عمل', 'عقد'] },
  { id: 'flow11-dual-list-sortable', phase: 11, nameEn: 'DualListSortable', titleAr: 'قائمتان لنقل العناصر بينهما', descriptionAr: 'نقل تفاعلي فوري بين قائمة المتاح والمفعّل — مستلهم من SortableJS.', section: 'motion', kind: 'component', category: 'flows', repo: 'https://github.com/SortableJS/Sortable', file: 'showcase/web/src/roadmapSuite/Phase11FlowsDnd.tsx', synonymsAr: ['sortable', 'dual list', 'نقل عناصر', 'سحب'] },
  { id: 'flow11-resizable-widget-grid', phase: 11, nameEn: 'ResizableWidgetGrid', titleAr: 'شبكة بطاقات مرنة قابلة للتوسيع', descriptionAr: 'توسيع أي بطاقة إلى ضعف العرض مع زر استعادة التخطيط — مستلهم من react-grid-layout.', section: 'motion', kind: 'pattern', category: 'flows', repo: 'https://github.com/react-grid-layout/react-grid-layout', file: 'showcase/web/src/roadmapSuite/Phase11FlowsDnd.tsx', synonymsAr: ['grid layout', 'resizable', 'شبكة مرنة', 'بطاقات'] },
  { id: 'flow11-kanban-board', phase: 11, nameEn: 'InteractiveKanbanBoard', titleAr: 'لوحة كانبان متعددة الأعمدة', descriptionAr: 'نقل المهام بين انتظار وتنفيذ ومكتمل مع عدادات وأولوية وإضافة مهمة — مستلهم من dnd-kit.', section: 'motion', kind: 'pattern', category: 'flows', repo: 'https://github.com/clauderic/dnd-kit', file: 'showcase/web/src/roadmapSuite/Phase11FlowsDnd.tsx', synonymsAr: ['kanban', 'dnd-kit', 'كانبان', 'مهام'] },
  { id: 'flow11-nested-tree-explorer', phase: 11, nameEn: 'NestedTreeExplorer', titleAr: 'شجرة ملفات ومهام متداخلة', descriptionAr: 'طيّ وتوسيع الفروع مع إبراز العنصر النشط — مستلهم من pragmatic-drag-and-drop.', section: 'components', kind: 'component', category: 'flows', repo: 'https://github.com/atlassian/pragmatic-drag-and-drop', file: 'showcase/web/src/roadmapSuite/Phase11FlowsDnd.tsx', synonymsAr: ['tree', 'explorer', 'شجرة ملفات', 'مجلدات'] },
];

export const ROADMAP_ENTRIES: ResolvedWebEntry[] = BLUEPRINTS.map((bp) => {
  const record: CatalogRecord = {
    id: bp.id,
    name: bp.nameEn,
    kind: bp.kind,
    category: bp.category,
    platforms: ['web'],
    status: 'review',
    states: ['default', 'hover', 'focus', 'active'],
    variants: [`kayan-phase-${bp.phase}`],
    supports: {
      rtl: true,
      dark: true,
      light: true,
      reduced_motion: true,
      keyboard: true,
    },
    implementations: { web: bp.file },
    provenance: {
      type: 'kayan-original',
      source_id: `phase${bp.phase}:${bp.id}`,
      license: `Kayan-UI original implementation (inspired by ${bp.repo})`,
      attribution_required: true,
    },
  };

  return {
    record,
    section: bp.section,
    meta: {
      exportName: bp.nameEn,
      titleAr: bp.titleAr,
      descriptionAr: bp.descriptionAr,
      controls: [],
      defaultLab: {},
      props: [],
      codeExample: () => `// Inspired by ${bp.repo} — Kayan-UI Phase ${bp.phase}
import { ${bp.nameEn} } from '@kayan-ui/showcase/roadmapSuite/${bp.file.split('/').pop()?.replace('.tsx', '')}';

export function Example() {
  return (
    <div dir="rtl">
      <${bp.nameEn} mode="lab" />
    </div>
  );
}`,
    },
    previewStatus: 'live',
    componentKey: bp.nameEn,
    canonicalId: null,
    canCopyCode: true,
    dependencies: ['react', 'lucide-react'],
    synonymsAr: bp.synonymsAr,
    sourceRecord: {
      id: `ref-${bp.id}`,
      type: 'open-source-reference',
      repository: bp.repo,
      license: 'MIT',
      status: 'referenced',
      notes: `Phase ${bp.phase} reference inspiration`,
    },
    githubSourceUrl: `https://github.com/KAYANSTOR/Kayan-UI/blob/main/${bp.file}`,
    normalizedSearchText: normalizeSearchText(
      `${bp.id} ${bp.nameEn} ${bp.titleAr} ${bp.descriptionAr} ${bp.synonymsAr.join(' ')} ${bp.repo}`,
    ),
    isTrial: false,
  };
});

export const ROADMAP_BY_ID = new Map<string, ResolvedWebEntry>(
  ROADMAP_ENTRIES.map((e) => [e.record.id, e]),
);

const PHASE_BY_ID = new Map<string, RoadmapBlueprint['phase']>(
  BLUEPRINTS.map((b) => [b.id, b.phase]),
);

export function hasRoadmapPreview(id: string): boolean {
  return PHASE_BY_ID.has(id);
}

export const ROADMAP_CATEGORY_STATS: Array<{
  id: string;
  phase: string;
  labelAr: string;
  count: number;
  section: GallerySectionId;
}> = [
  { id: 'core', phase: '02', labelAr: 'الأساسية', count: 5, section: 'components' },
  { id: 'motion', phase: '03', labelAr: 'الحركات', count: 5, section: 'motion' },
  { id: 'data', phase: '04', labelAr: 'البيانات', count: 6, section: 'tabs-cards' },
  { id: '3d', phase: '05', labelAr: '3D والشادر', count: 6, section: 'three-d' },
  { id: 'nav', phase: '06', labelAr: 'التنقل والنوافذ', count: 6, section: 'components' },
  { id: 'forms', phase: '07', labelAr: 'النماذج والمحررات', count: 6, section: 'components' },
  { id: 'mkt', phase: '08', labelAr: 'الهبوط والتسويق', count: 6, section: 'sections-templates' },
  { id: 'eco', phase: '09', labelAr: 'التجارة والسلايدر', count: 6, section: 'tabs-cards' },
  { id: 'ai', phase: '10', labelAr: 'الذكاء الاصطناعي', count: 5, section: 'agents' },
  { id: 'flows', phase: '11', labelAr: 'التدفق وكانبان', count: 6, section: 'motion' },
];

export function RoadmapPreview({
  id,
  mode = 'card',
  lab,
}: {
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
}) {
  const phase = PHASE_BY_ID.get(id);
  if (!phase) return null;

  const fallback = (
    <div className="rm-skeleton" aria-busy="true" aria-label="جاري تحميل المعاينة">
      <div className="rm-skel-bar is-wide" />
      <div className="rm-skel-box" />
    </div>
  );

  return (
    <Suspense fallback={fallback}>
      {phase === 5 && <LazyPhase5 id={id} mode={mode} lab={lab} />}
      {phase === 6 && <LazyPhase6 id={id} mode={mode} lab={lab} />}
      {phase === 7 && <LazyPhase7 id={id} mode={mode} lab={lab} />}
      {phase === 8 && <LazyPhase8 id={id} mode={mode} lab={lab} />}
      {phase === 9 && <LazyPhase9 id={id} mode={mode} lab={lab} />}
      {phase === 10 && <LazyPhase10 id={id} mode={mode} lab={lab} />}
      {phase === 11 && <LazyPhase11 id={id} mode={mode} lab={lab} />}
    </Suspense>
  );
}
