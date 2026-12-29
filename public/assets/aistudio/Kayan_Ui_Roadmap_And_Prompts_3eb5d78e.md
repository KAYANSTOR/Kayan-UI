# الدليل الشامل لتطوير مشروع Kayan UI — ملخص المحادثة والمستودعات والتعليمات (12 مرحلة)

## 1. ملخص المحادثة والسياق التنفيذي

دارت هذه المحادثة حول إعداد وتنفيذ خطة تطوير مرحلية لمشروع **Kayan UI** (المستودع المرتبط: `KAYANSTOR/Kayan-UI`) داخل **Google AI Studio** على مدار يومين (26–28 ديسمبر 2026) عبر مهمة مجدولة بعنوان **"تطوير مكونات مشروع Kayan UI"** تعمل كل 4 ساعات تقريباً، مقسمة إلى **12 مرحلة متتابعة**.

### القواعد والضوابط المتفق عليها
- **المنصة والرابط:** [Google AI Studio](https://aistudio.google.com/welcome) (حساب `kayansoft.yem@gmail.com`).
- **النماذج المسموحة فقط:** استخدام **Neon** ثم **Hydrogen** ثم **Helium** حصراً، مع الانتقال إلى النموذج التالي عند اكتمال حصة النموذج الحالي.
- **مزامنة الكود:** سحب أحدث التحديثات من مستودع GitHub المرتبط (`KAYANSTOR/Kayan-UI`) قبل تنفيذ كل مرحلة.
- **معايير الجودة الموحدة:** التوافق الكامل مع React وTailwind CSS، دعم اللغة العربية واتجاه RTL، الوضعان الفاتح والداكن (Light / Dark Mode)، معاينة حية تفاعلية، وزر نسخ الكود لكل مكون.
- **الحالة التقنية للتشغيل التلقائي:** عند محاولة فتح Google AI Studio عبر المتصفح الآلي، تعذّر إكمال تسجيل الدخول لأن تسجيل الدخول المباشر إلى خدمات Google (`aistudio.google.com`) محظور في المتصفح الآلي حتى في وضع التحكم اليدوي؛ وبناءً عليه تم تجهيز وتوثيق جميع المراحل الـ 12 كبرومبتات احترافية جاهزة للنسخ واللصق المباشر، وتم تعليم المهمة المجدولة كمكتملة بعد انتهاء المرحلة 12.

### إحصائيات الخطة المكتملة
- **إجمالي المراحل:** 12 مرحلة (المرحلة 1 لهيكل المعرض، المراحل 2–11 لإضافة المكونات، المرحلة 12 للتنظيم النهائي وتحسين الأداء).
- **إجمالي المستودعات المختارة:** 57 مستودعاً فريداً على GitHub بدون تكرار.
- **إجمالي المكونات المتقدمة:** 57 مكوناً موزعة على 10 تصنيفات رئيسية.

## 2. الفهرس الشامل للمستودعات المختارة (57 مستودعاً)

| المرحلة | التصنيف | المستودع | النجوم | المكون المتقدم المختار |
| :---: | :--- | :--- | :---: | :--- |
| 2 | المكونات الأساسية | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 131.6k | Command Palette & Multi-Select Combobox |
| 2 | المكونات الأساسية | [mantinedev/mantine](https://github.com/mantinedev/mantine) | 32.2k | Interactive Multi-Step Stepper |
| 2 | المكونات الأساسية | [heroui-inc/heroui](https://github.com/heroui-inc/heroui) | 31.5k | Animated Glass Pill Tabs |
| 2 | المكونات الأساسية | [tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui) | 28.9k | Accessible Multi-Level Combobox |
| 2 | المكونات الأساسية | [radix-ui/primitives](https://github.com/radix-ui/primitives) | 19.9k | Nested Context Menu & Smart Hover Card |
| 3 | الحركات والتفاعلات | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits?utm_source=opensourceprojects.dev&ref=opensourceprojects.dev) | 53.9k | Spotlight Tilt Card & Kinetic Text |
| 3 | الحركات والتفاعلات | [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | 24.5k | Animated Beam & Border Beam Card |
| 3 | الحركات والتفاعلات | [formkit/auto-animate](https://github.com/formkit/auto-animate) | 14.0k | Auto-Animating Filterable List & Grid |
| 3 | الحركات والتفاعلات | [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui) | 8.2k | Shift Card & Fluted Glass Panel |
| 3 | الحركات والتفاعلات | [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | 7.3k | Magnetic Dock & Morphing Dialog |
| 4 | البيانات والرسوم البيانية | [apache/echarts](https://github.com/apache/echarts) | 68.0k | Interactive Multi-Series Analytics & Radial Gauge |
| 4 | البيانات والرسوم البيانية | [TanStack/table](https://github.com/tanstack/table) | 28.8k | Enterprise Data Table |
| 4 | البيانات والرسوم البيانية | [recharts/recharts](https://github.com/recharts/recharts) | 28k | Gradient Composed Area & Bar Chart |
| 4 | البيانات والرسوم البيانية | [airbnb/visx](https://github.com/airbnb/visx) | 21.1k | Activity Heatmap Matrix & Brush Sparklines |
| 4 | البيانات والرسوم البيانية | [plouc/nivo](https://github.com/plouc/nivo) | 14.2k | Animated Sankey & Multi-Axis Radar Chart |
| 4 | البيانات والرسوم البيانية | [tremorlabs/tremor](https://github.com/tremorlabs/tremor) | 3.8k | KPI Metric Cards & Uptime Tracker Bar |
| 5 | ثلاثي الأبعاد والخلفيات | [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | 34.7k | Interactive 3D Showcase Stage |
| 5 | ثلاثي الأبعاد والخلفيات | [pmndrs/drei](https://github.com/pmndrs/drei) | 10.3k | Floating Glass & Sparkles Backdrop |
| 5 | ثلاثي الأبعاد والخلفيات | [tsparticles/tsparticles](https://github.com/tsparticles/tsparticles) | 9.2k | Interactive Constellation Particles Canvas |
| 5 | ثلاثي الأبعاد والخلفيات | [tengbao/vanta](https://github.com/tengbao/vanta) | 7.6k | 3D Animated Waves & Fog Hero Background |
| 5 | ثلاثي الأبعاد والخلفيات | [shuding/cobe](https://github.com/shuding/cobe) | 6.2k | Interactive WebGL Network Globe |
| 5 | ثلاثي الأبعاد والخلفيات | [paper-design/shaders](https://github.com/paper-design/shaders) | 4.3k | Mesh Gradient & Dot Orbit Shader |
| 6 | التنقل والنوافذ والإشعارات | [floating-ui/floating-ui](https://github.com/floating-ui/floating-ui) | 33.1k | Collision-Aware Smart Popover & Rich Tooltip |
| 6 | التنقل والنوافذ والإشعارات | [emilkowalski/sonner](https://github.com/emilkowalski/sonner?ref=reactjsexample.com) | 13.1k | Stacked Expandable Toast System |
| 6 | التنقل والنوافذ والإشعارات | [pacocoursey/cmdk](https://github.com/pacocoursey/cmdk?ref=journal.hexmos.com) | 13.0k | Multi-Page Raycast-Style Action Launcher |
| 6 | التنقل والنوافذ والإشعارات | [timolins/react-hot-toast](https://github.com/timolins/react-hot-toast) | 11k | Dynamic Island Async Status Pill |
| 6 | التنقل والنوافذ والإشعارات | [emilkowalski/vaul](https://github.com/emilkowalski/vaul) | 8.9k | Snap-Point Bottom Sheet Drawer |
| 6 | التنقل والنوافذ والإشعارات | [bvaughn/react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) | 5.5k | Collapsible Resizable Split-Pane Shell |
| 7 | النماذج والمحررات | [ueberdosis/tiptap](https://github.com/ueberdosis/tiptap) | 39.4k | Notion-Style Rich Text & Slash Editor |
| 7 | النماذج والمحررات | [meta/lexical](https://github.com/meta/lexical) | 24.1k | Smart Mentions & Markdown Composer |
| 7 | النماذج والمحررات | [udecode/plate](https://github.com/udecode/plate) | 16.7k | AI-Assisted Block Document Editor |
| 7 | النماذج والمحررات | [pqina/filepond](https://github.com/pqina/filepond) | 16.4k | Interactive Multi-File Uploader |
| 7 | النماذج والمحررات | [gpbl/react-day-picker](https://github.com/gpbl/react-day-picker) | 7k | Dual-Month Date Range Picker |
| 7 | النماذج والمحررات | [guilhermerodz/input-otp](https://github.com/guilhermerodz/input-otp) | 3.4k | Animated 6-Digit OTP Input |
| 8 | صفحات الهبوط والتسويق | [markmead/hyperui](https://github.com/markmead/hyperui) | 12.3k | SaaS Split Hero & Logo Cloud |
| 8 | صفحات الهبوط والتسويق | [themesberg/flowbite](https://github.com/themesberg/flowbite) | 9.4k | Interactive Pricing Matrix & Comparison |
| 8 | صفحات الهبوط والتسويق | [mertJF/tailblocks](https://github.com/mertJF/tailblocks) | 8.9k | Gradient CTA Banner & Multi-Column Footer |
| 8 | صفحات الهبوط والتسويق | [htmlstreamofficial/preline](https://github.com/htmlstreamofficial/preline) | 6.6k | Infinite Marquee Testimonials Wall |
| 8 | صفحات الهبوط والتسويق | [cruip/tailwind-landing-page-template](https://github.com/cruip/tailwind-landing-page-template) | 4.5k | Searchable Split FAQ Accordion |
| 8 | صفحات الهبوط والتسويق | [tailark/blocks](https://github.com/tailark/blocks) | 2.4k | Asymmetric Feature Bento Grid |
| 9 | التجارة الإلكترونية والسلايدرات | [nolimits4web/swiper](https://github.com/nolimits4web/swiper) | 41.9k | 3D Coverflow Product Carousel |
| 9 | التجارة الإلكترونية والسلايدرات | [dimsemenov/PhotoSwipe](https://github.com/dimsemenov/photoswipe) | 25.3k | Zoomable Product Gallery & Lightbox |
| 9 | التجارة الإلكترونية والسلايدرات | [vercel/commerce](https://github.com/vercel/commerce) | 14.3k | Interactive Product Card & Slide-Over Cart Drawer |
| 9 | التجارة الإلكترونية والسلايدرات | [davidjerleke/embla-carousel](https://github.com/davidjerleke/embla-carousel) | 8.7k | Fluid Parallax Deals Carousel |
| 9 | التجارة الإلكترونية والسلايدرات | [Splidejs/splide](https://github.com/Splidejs/splide) | 5.4k | Synced Thumbnail & Progress Showcase Slider |
| 9 | التجارة الإلكترونية والسلايدرات | [medusajs/nextjs-starter-medusa](https://github.com/medusajs/nextjs-starter-medusa) | 2.8k | Express Checkout & Order Summary Widget |
| 10 | واجهات الذكاء الاصطناعي | [CopilotKit/CopilotKit](https://github.com/copilotkit/copilotkit) | 39.4k | Agent HITL Approval & Generative UI Card |
| 10 | واجهات الذكاء الاصطناعي | [assistant-ui/assistant-ui](https://github.com/assistant-ui/assistant-ui) | 13.8k | Streaming AI Chat Thread |
| 10 | واجهات الذكاء الاصطناعي | [ant-design/x](https://github.com/ant-design/x) | 4.9k | Chain-of-Thought Reasoning & Streaming Markdown |
| 10 | واجهات الذكاء الاصطناعي | [ibelick/prompt-kit](https://github.com/ibelick/prompt-kit) | 3.2k | Multimodal Prompt Composer |
| 10 | واجهات الذكاء الاصطناعي | [lobehub/lobe-ui](https://github.com/lobehub/lobe-ui) | 2.3k | AI Artifact Split-View Canvas |
| 11 | السحب والإفلات والتدفق | [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw?ref=pickthebuild) | 137.4k | Interactive Sketch Whiteboard Canvas |
| 11 | السحب والإفلات والتدفق | [xyflow/xyflow](https://github.com/xyflow/xyflow) | 39.5k | Node-Based Workflow Builder |
| 11 | السحب والإفلات والتدفق | [SortableJS/Sortable](https://github.com/sortablejs/Sortable) | 31.2k | Dual-List Sortable Transfer |
| 11 | السحب والإفلات والتدفق | [react-grid-layout/react-grid-layout](https://github.com/react-grid-layout/react-grid-layout) | 22.5k | Draggable & Resizable Widget Grid |
| 11 | السحب والإفلات والتدفق | [clauderic/dnd-kit](https://github.com/clauderic/dnd-kit) | 18.1k | Interactive Multi-Column Kanban Board |
| 11 | السحب والإفلات والتدفق | [atlassian/pragmatic-drag-and-drop](https://github.com/atlassian/pragmatic-drag-and-drop) | 12.8k | Nested Tree-View File & Task Explorer |

## 3. جميع التعليمات والبرومبتات الجاهزة للتنفيذ (المراحل 1 إلى 12)

> **تذكير قبل لصق كل مرحلة في Google AI Studio:**
> 1. اسحب أحدث التحديثات من مستودع `KAYANSTOR/Kayan-UI` إن وُجدت.
> 2. اختر أحد النماذج المسموحة فقط: **Neon** ← ثم **Hydrogen** ← ثم **Helium** عند اكتمال الحصة.

### المرحلة 1: إعادة تصميم وتطوير معرض المكونات (Component Gallery & Showcase)

> قم بتطوير وتحسين مشروع Kayan UI بالكامل مع التركيز على إعادة تصميم معرض المكونات (Component Gallery & Showcase) ليعرض جميع المكونات بطريقة احترافية وسهلة الاستخدام:
> - تصميم شبكة بطاقات (Card Grid) حديثة ومنظمة تعرض كل مكون بوضوح مع معاينة حية تفاعلية مباشرة (Live Preview) دون أخطاء أو تداخل.
> - إضافة شريط بحث فوري سريع وفلترة متقدمة حسب التصنيفات والوسوم وعدد المكونات في كل تصنيف.
> - توفير نافذة أو صفحة معاينة تفصيلية لكل مكون تشمل التبديل بين العرض (Preview) والكود (Code) مع زر نسخ الكود بنقرة واحدة، واختيار مقاسات الشاشة (Desktop / Tablet / Mobile).
> - ضمان دعم كامل ومتقن للغة العربية واتجاه RTL مع تبديل سلس بين الوضع الفاتح والداكن (Light / Dark Mode).
> - تحسين الأداء، تنظيم هيكل الملفات والمكونات، وجعل إضافة مكونات جديدة لاحقاً منظمة وسهلة.

### المرحلة 2: مكتبات المكونات الأساسية (Core UI)

> أضف الدفعة الثانية من المكونات الأساسية المتقدمة إلى معرض مشروع Kayan UI (ضمن تصنيف "المكونات الأساسية المتقدمة / Core UI") مع ضمان توافقها الكامل مع React وTailwind CSS، ودعم كامل للغة العربية واتجاه RTL والوضعين الفاتح والداكن، ومعاينة حية تفاعلية وزر نسخ الكود لكل مكون:
> 1. **Command Palette & Multi-Select Combobox** (مستوحى من `https://github.com/shadcn-ui/ui`): لوحة أوامر تفتح عبر اختصار `Ctrl/Cmd + K` مع بحث فوري، مجموعات إجراءات، واختيار متعدد بوسوم قابلة للإزالة.
> 2. **Interactive Multi-Step Stepper** (مستوحى من `https://github.com/mantinedev/mantine`): مكون خطوات متعدد المراحل يدعم التحقق الفوري من المدخلات، حالات (مكتمل / نشط / خطأ)، وحركة انتقال سلسة وتخطيط أفقي/عمودي متجاوب.
> 3. **Animated Glass Pill Tabs** (مستوحى من `https://github.com/heroui-inc/heroui`): تبويبات احترافية بمؤشر منزلق حي، تأثير زجاجي أنيق، وشارات عداد حية، وتبديل محتوى سلس.
> 4. **Accessible Multi-Level Combobox** (مستوحى من `https://github.com/tailwindlabs/headlessui`): قائمة منسدلة متعددة المستويات مع بحث حي، تنقل كامل بلوحة المفاتيح، وتحديد ذكي للنتائج المطابقة.
> 5. **Nested Context Menu & Smart Hover Card** (مستوحى من `https://github.com/radix-ui/primitives`): قائمة سياق متداخلة بالنقر الأيمن تدعم الاختصارات والفاصلات، مع بطاقة معاينة غنية تظهر عند التمرير بتأخير ذكي وتموضع تلقائي لا يخرج عن حدود الشاشة.
>
> تأكد من دمج جميع المكونات في شبكة المعرض الرئيسية مع بطاقات واضحة ومعاينات تعمل بدون أخطاء.

### المرحلة 3: الحركات والتفاعلات الدقيقة (Motion & Micro-interactions)

> أضف الدفعة الثالثة من المكونات الحركية والتفاعلات الدقيقة إلى معرض مشروع Kayan UI (ضمن تصنيف "الحركات والتفاعلات الدقيقة / Motion & Micro-interactions") مع ضمان توافقها الكامل مع React وTailwind CSS، وأداء سلس 60fps، ودعم كامل للغة العربية واتجاه RTL والوضعين الفاتح والداكن، ومعاينة حية تفاعلية وزر نسخ الكود لكل مكون:
> 1. **Spotlight Tilt Card & Kinetic Text** (مستوحى من `https://github.com/DavidHDev/react-bits`): بطاقة تميل بثلاثة أبعاد وتتبع مؤشر الفأرة بإضاءة ناعمة، مع مكون نص حركي يظهر تدريجياً بأسلوب أنيق يدعم العربية واللاتينية.
> 2. **Animated Beam & Border Beam Card** (مستوحى من `https://github.com/magicuidesign/magicui`): مكون يربط عدة عقد بحزم ضوئية متحركة لإظهار التكاملات وسير العمل، بالإضافة إلى بطاقة بإطار مضيء يدور حول الحواف بسلاسة.
> 3. **Auto-Animating Filterable List & Grid** (مستوحى من `https://github.com/formkit/auto-animate`): قائمة وشبكة بطاقات تفاعلية تُعيد ترتيب العناصر بحركة تلقائية ناعمة عند الإضافة أو الحذف أو تغيير الترتيب أو الفلترة.
> 4. **Shift Card & Fluted Glass Panel** (مستوحى من `https://github.com/nolly-studio/cult-ui`): بطاقة متحولة تكشف محتوى وأزراراً إضافية بانسيابية عند التمرير أو النقر، مع لوحة بتأثير الزجاج المضلع الحديث.
> 5. **Magnetic Dock & Morphing Dialog** (مستوحى من `https://github.com/ibelick/motion-primitives`): شريط أيقونات سفلي يتكبر بتأثير مغناطيسي فيزيائي عند اقتراب المؤشر، مع نافذة تفصيلية تتمدد بسلاسة من البطاقة نفسها باستخدام انتقال مشترك.
>
> ادمج جميع المكونات في شبكة المعرض الرئيسية مع بطاقات واضحة ومعاينات تعمل بدون أخطاء، مع احترام إعداد `prefers-reduced-motion`.

### المرحلة 4: الرسوم البيانية ولوحات البيانات والجداول المتقدمة (Data & Charts)

> أضف الدفعة الرابعة من مكونات الرسوم البيانية ولوحات البيانات والجداول المتقدمة إلى معرض مشروع Kayan UI (ضمن تصنيف "البيانات والرسوم البيانية / Data & Charts") مع ضمان توافقها الكامل مع React وTailwind CSS، ودعم كامل للغة العربية واتجاه RTL وتنسيق الأرقام، والوضعين الفاتح والداكن، ومعاينة حية تفاعلية وزر نسخ الكود لكل مكون:
> 1. **Interactive Multi-Series Analytics & Radial Gauge** (مستوحى من `https://github.com/apache/echarts`): مخطط تحليلي متعدد السلاسل مع شريط تكبير وتحديد النطاق الزمني (DataZoom)، ومقياس أداء دائري حي مع تلميحات تفاعلية عند التمرير.
> 2. **Enterprise Data Table** (مستوحى من `https://github.com/tanstack/table`): جدول بيانات احترافي يدعم الفرز المتعدد، البحث الفوري، الفلترة لكل عمود، إظهار وإخفاء الأعمدة، تثبيت الأعمدة (Pinning)، التحديد الجماعي للصفوف، وترقيم الصفحات.
> 3. **Gradient Composed Area & Bar Chart** (مستوحى من `https://github.com/recharts/recharts`): مخطط مركب يجمع بين المساحات المتدرجة والأعمدة مع أزرار تبديل الفترات الزمنية (أسبوع / شهر / سنة) ومفتاح ألوان تفاعلي لتشغيل وإخفاء كل سلسلة.
> 4. **Activity Heatmap Matrix & Brush Sparklines** (مستوحى من `https://github.com/airbnb/visx`): خريطة حرارية تفاعلية لعرض كثافة النشاط حسب الأيام والساعات مع تلميحات فورية، بالإضافة إلى بطاقات مخططات مصغرة (Sparklines) تدعم تحديد النطاق.
> 5. **Animated Sankey & Multi-Axis Radar Chart** (مستوحى من `https://github.com/plouc/nivo`): مخطط تدفق (Sankey) لتوضيح مسار التحويلات ومخطط راداري متعدد الأبعاد لمقارنة المقاييس بحركات انتقال سلسة.
> 6. **KPI Metric Cards & Uptime Tracker Bar** (مستوحى من `https://github.com/tremorlabs/tremor`): مجموعة بطاقات مؤشرات أداء رئيسية بشارات نسبة النمو والتغير ومخطط مصغر مدمج، مع شريط تتبع حالة الخدمة اليومي بتفاصيل تفاعلية لكل يوم.
>
> ادمج جميع المكونات في شبكة المعرض الرئيسية ببيانات عربية واقعية ومعاينات متجاوبة تعمل بدون أخطاء.

### المرحلة 5: المؤثرات ثلاثية الأبعاد والخلفيات التفاعلية (3D & Shaders)

> أضف الدفعة الخامسة من مكونات المؤثرات ثلاثية الأبعاد والخلفيات التفاعلية إلى معرض مشروع Kayan UI (ضمن تصنيف "ثلاثي الأبعاد والخلفيات التفاعلية / 3D & Shaders") مع ضمان خفة الأداء، إيقاف التصيير عند خروج المكون من الشاشة (IntersectionObserver)، التوافق الكامل مع React وTailwind CSS، ودعم العربية واتجاه RTL والوضعين الفاتح والداكن، ومعاينة حية وزر نسخ الكود لكل مكون:
> 1. **Interactive 3D Showcase Stage** (مستوحى من `https://github.com/pmndrs/react-three-fiber`): مشهد ثلاثي الأبعاد خفيف يعرض بطاقة أو مجسماً هندسياً قابلاً للتدوير بالسحب مع إضاءة ديناميكية وتغيير خامة فوري.
> 2. **Floating Glass & Sparkles Backdrop** (مستوحى من `https://github.com/pmndrs/drei`): خلفية تفاعلية بمجسمات زجاجية عائمة وجسيمات لامعة تستجيب لحركة المؤشر بلطف.
> 3. **Interactive Constellation Particles Canvas** (مستوحى من `https://github.com/tsparticles/tsparticles`): خلفية Canvas لشبكة جسيمات متصلة تتفاعل مع حركة المؤشر والنقر مع لوحة تحكم مصغرة بالسرعة والكثافة.
> 4. **3D Animated Waves & Fog Hero Background** (مستوحى من `https://github.com/tengbao/vanta`): خلفية موجات وضباب ثلاثية الأبعاد سلسة مخصصة لأقسام الهبوط مع ألوان متوافقة تلقائياً مع الوضع الفاتح والداكن.
> 5. **Interactive WebGL Network Globe** (مستوحى من `https://github.com/shuding/cobe`): كرة أرضية WebGL خفيفة قابلة للتدوير تعرض نقاط مدن عربية وعالمية وأقواس اتصال متحركة بينها.
> 6. **Mesh Gradient & Dot Orbit Shader** (مستوحى من `https://github.com/paper-design/shaders`): خلفية شادر تدرج شبكي حي ومدار نقطي بدون تبعيات ثقيلة مع أزرار تبديل الألوان وسرعة الحركة.
>
> ادمج جميع المكونات في شبكة المعرض الرئيسية مع بديل أنيق (Fallback) للأجهزة الضعيفة واحترام إعداد `prefers-reduced-motion`.

### المرحلة 6: التنقل وقوائم الأوامر والنوافذ المنبثقة والإشعارات (Navigation & Overlays)

> أضف الدفعة السادسة من مكونات التنقل والنوافذ المنبثقة والإشعارات إلى معرض مشروع Kayan UI (ضمن تصنيف "التنقل والنوافذ والإشعارات / Navigation & Overlays") مع ضمان توافقها الكامل مع React وTailwind CSS، وإدارة سليمة للطبقات (z-index) ومنع التداخل، ودعم كامل للغة العربية واتجاه RTL والوضعين الفاتح والداكن، ومعاينة حية تفاعلية وزر نسخ الكود لكل مكون:
> 1. **Collision-Aware Smart Popover & Rich Tooltip** (مستوحى من `https://github.com/floating-ui/floating-ui`): نظام قوائم وتلميحات عائمة تعيد تموضعها تلقائياً عند الاقتراب من حواف الشاشة مع سهم ديناميكي ومحتوى غني ودعم كامل للوحة المفاتيح.
> 2. **Stacked Expandable Toast System** (مستوحى من `https://github.com/emilkowalski/sonner`): إشعارات متراصة تتمدد بسلاسة عند التمرير، وتدعم حالات (نجاح / خطأ / تحميل Promise) مع زر تراجع (Undo) وإمكانية السحب للإغلاق.
> 3. **Multi-Page Raycast-Style Action Launcher** (مستوحى من `https://github.com/pacocoursey/cmdk`): مشغل أوامر متعدد الصفحات يدعم التنقل داخل قوائم فرعية متداخلة مع زر عودة (Backspace) واختصارات لوحة المفاتيح وتصفية فورية.
> 4. **Dynamic Island Async Status Pill** (مستوحى من `https://github.com/timolins/react-hot-toast`): كبسولة إشعارات علوية تفاعلية تتمدد وتنكمش بسلاسة لعرض حالات المهام الجارية (جاري الحفظ، تم الإرسال، تنبيه خطأ) مع أزرار تجربة مباشرة.
> 5. **Snap-Point Bottom Sheet Drawer** (مستوحى من `https://github.com/emilkowalski/vaul`): درج سفلي تفاعلي بالسحب يدعم نقاط توقف متعددة (40% / 75% / 95%) مع تأثير تصغير خفيف للخلفية وتجربة سلسة على الجوال وسطح المكتب.
> 6. **Collapsible Resizable Split-Pane Shell** (مستوحى من `https://github.com/bvaughn/react-resizable-panels`): هيكل واجهة بألواح قابلة لتغيير العرض بالسحب مع شريط جانبي قابل للطي والتوسيع ومقبض سحب واضح يعمل بسلاسة في اتجاه RTL.
>
> ادمج جميع المكونات في شبكة المعرض الرئيسية مع أزرار تشغيل حية داخل كل معاينة دون أخطاء.

### المرحلة 7: النماذج المتقدمة ومحررات النصوص الغنية وحقول الإدخال (Forms & Rich Inputs)

> أضف الدفعة السابعة من مكونات النماذج المتقدمة ومحررات النصوص الغنية وحقول الإدخال إلى معرض مشروع Kayan UI (ضمن تصنيف "النماذج والمحررات / Forms & Rich Inputs") مع ضمان توافقها الكامل مع React وTailwind CSS، ودعم كامل للغة العربية واتجاه RTL والوضعين الفاتح والداكن، ومعاينة حية تفاعلية وزر نسخ الكود لكل مكون:
> 1. **Notion-Style Rich Text & Slash Editor** (مستوحى من `https://github.com/ueberdosis/tiptap`): محرر نصوص غني يدعم قائمة الأوامر عند كتابة `/`، شريط تنسيق عائم عند تحديد النص (عريض، مائل، رابط، عنوان، كود)، ومعاينة فورية.
> 2. **Smart Mentions & Markdown Composer** (مستوحى من `https://github.com/meta/lexical`): حقل كتابة تعليقات يدعم الإشارة للأشخاص بـ `@` والوسوم بـ `#` مع قائمة اقتراحات منبثقة واختصارات Markdown وعداد أحرف.
> 3. **AI-Assisted Block Document Editor** (مستوحى من `https://github.com/udecode/plate`): محرر مستندات مقسم إلى كتل قابلة لإعادة الترتيب مع قائمة إجراءات سريعة (تحسين الصياغة / تلخيص / تحويل لقائمة).
> 4. **Interactive Multi-File Uploader** (مستوحى من `https://github.com/pqina/filepond`): منطقة سحب وإفلات لرفع عدة ملفات مع معاينة فورية للصور، شريط تقدم محاكى، التحقق من الصيغة والحجم، وأزرار إلغاء وحذف.
> 5. **Dual-Month Date Range Picker** (مستوحى من `https://github.com/gpbl/react-day-picker`): منتقي نطاق تواريخ يعرض شهرين متجاورين مع اختصارات جاهزة (آخر 7 أيام / آخر 30 يوماً / هذا الشهر)، ودعم عرض التاريخ العربي والهجري واتجاه RTL.
> 6. **Animated 6-Digit OTP Input** (مستوحى من `https://github.com/guilhermerodz/input-otp`): حقل رمز تحقق OTP من 6 خانات يدعم اللصق التلقائي، الانتقال السريع بين الخانات، مؤشر كتابة نابض، وحالات النجاح والخطأ (مع الحفاظ على اتجاه الأرقام من اليسار لليمين داخل واجهة RTL).
>
> ادمج جميع المكونات في شبكة المعرض الرئيسية مع إمكانية التجربة الفعلية والكتابة داخل كل معاينة بدون أخطاء.

### المرحلة 8: أقسام صفحات الهبوط والتسويق (Marketing & Landing)

> أضف الدفعة الثامنة من أقسام صفحات الهبوط والتسويق إلى معرض مشروع Kayan UI (ضمن تصنيف "صفحات الهبوط والتسويق / Marketing & Landing") مع ضمان توافقها الكامل مع React وTailwind CSS، وتجاوبها المثالي مع الشاشات الصغيرة والكبيرة، ودعم كامل للغة العربية واتجاه RTL والوضعين الفاتح والداكن، ومعاينة حية تفاعلية وزر نسخ الكود لكل قسم:
> 1. **SaaS Split Hero & Logo Cloud** (مستوحى من `https://github.com/markmead/hyperui`): قسم افتتاحي احترافي يضم شارة إعلان علوية، عنواناً رئيسياً بارزاً، زرين للإجراء (رئيسي وثانوي)، معاينة واجهة منتج أنيقة، وشريط شعارات شركاء متحرك بسلاسة.
> 2. **Interactive Pricing Matrix & Comparison** (مستوحى من `https://github.com/themesberg/flowbite`): قسم تسعير بثلاث باقات مع مفتاح تبديل حي بين الفوترة الشهرية والسنوية (مع تحديث الأسعار تلقائياً وشارة نسبة التوفير)، إبراز الباقة الأكثر طلباً، ومقارنة ميزات واضحة.
> 3. **Asymmetric Feature Bento Grid** (مستوحى من `https://github.com/tailark/blocks`): شبكة Bento غير متماثلة تعرض أبرز الميزات في بطاقات متفاوتة الحجم تضم إحصائيات مصغرة، مؤشرات بصرية، وتأثيرات تمرير ناعمة.
> 4. **Infinite Marquee Testimonials Wall** (مستوحى من `https://github.com/htmlstreamofficial/preline`): جدار شهادات عملاء متحرك يتوقف بسلاسة عند تمرير المؤشر، مع ملخص التقييم العام بالنجوم وبطاقات آراء عملاء عربية واقعية.
> 5. **Searchable Split FAQ Accordion** (مستوحى من `https://github.com/cruip/tailwind-landing-page-template`): قسم أسئلة شائعة مقسوم إلى عمود تعريفي مع حقل بحث فوري وعمود أكورديون تفاعلي يفتح ويغلق بسلاسة.
> 6. **Gradient CTA Banner & Multi-Column Footer** (مستوحى من `https://github.com/mertJF/tailblocks`): شريط دعوة لاتخاذ إجراء بخلفية متدرجة ونموذج اشتراك نشرة بريدية مع تحقق فوري، متبوعاً بتذييل صفحة متكامل متعدد الأعمدة ومؤشر حالة الخدمة.
>
> ادمج جميع الأقسام في شبكة المعرض الرئيسية مع خيار معاينة العرض الكامل (Full-width Preview) وبدون أخطاء.

### المرحلة 9: التجارة الإلكترونية والمعارض والسلايدرات (E-Commerce & Sliders)

> أضف الدفعة التاسعة من مكونات التجارة الإلكترونية والمعارض والسلايدرات إلى معرض مشروع Kayan UI (ضمن تصنيف "التجارة الإلكترونية والمعارض / E-Commerce & Sliders") مع ضمان توافقها الكامل مع React وTailwind CSS، وتجاوبها المثالي للمس على الجوال، ودعم كامل للغة العربية واتجاه RTL (بما في ذلك اتجاه السحب والأسهم) والوضعين الفاتح والداكن، ومعاينة حية تفاعلية وزر نسخ الكود لكل مكون:
> 1. **3D Coverflow Product Carousel** (مستوحى من `https://github.com/nolimits4web/swiper`): سلايدر منتجات احترافي بتأثير Coverflow ثلاثي الأبعاد، يدعم السحب باللمس والفأرة، ومؤشرات تنقل وأسهم متوافقة تماماً مع اتجاه RTL.
> 2. **Zoomable Product Gallery & Lightbox** (مستوحى من `https://github.com/dimsemenov/photoswipe`): معرض صور منتج بمصغرات متزامنة، عدسة تكبير سلسة عند التمرير، ونافذة عرض كاملة (Lightbox) تدعم التكبير والتنقل بلوحة المفاتيح.
> 3. **Interactive Product Card & Slide-Over Cart Drawer** (مستوحى من `https://github.com/vercel/commerce`): بطاقة منتج متقدمة بتبديل فوري للألوان والمقاسات وشارة خصم وزر إضافة سريعة، مرتبطة بسلة تسوق جانبية حية تحسب الإجمالي والضريبة وتدعم تعديل الكمية وكود الخصم.
> 4. **Fluid Parallax Deals Carousel** (مستوحى من `https://github.com/davidjerleke/embla-carousel`): سلايدر عروض متعدد البطاقات بحركة فيزيائية ناعمة وتأثير Parallax للصور، مع تشغيل تلقائي يتوقف فور التفاعل.
> 5. **Synced Thumbnail & Progress Showcase Slider** (مستوحى من `https://github.com/Splidejs/splide`): سلايدر مجموعات متزامن مع شريط مصغرات سفلي وشريط تقدم مرئي وزر إيقاف/تشغيل مؤقت.
> 6. **Express Checkout & Order Summary Widget** (مستوحى من `https://github.com/medusajs/nextjs-starter-medusa`): واجهة إتمام طلب مختصرة ومتجاوبة تضم اختيار العنوان، الشحن، طرق الدفع (بطاقة / محفظة رقمية / الدفع عند الاستلام)، وملخص طلب يتحدث لحظياً.
>
> ادمج جميع المكونات في شبكة المعرض الرئيسية بمنتجات وأسعار عربية واقعية ومعاينات تعمل بدون أخطاء.

### المرحلة 10: واجهات الذكاء الاصطناعي والمحادثة وتدفق النصوص (AI & Agent UI)

> أضف الدفعة العاشرة من مكونات واجهات الذكاء الاصطناعي والمحادثة وتدفق النصوص إلى معرض مشروع Kayan UI (ضمن تصنيف "واجهات الذكاء الاصطناعي / AI & Agent UI") مع ضمان توافقها الكامل مع React وTailwind CSS، ومحاكاة حية لتدفق النصوص (Streaming Simulation) داخل المعاينة، ودعم كامل للغة العربية واتجاه RTL والوضعين الفاتح والداكن، وزر نسخ الكود لكل مكون:
> 1. **Agent HITL Approval & Generative UI Card** (مستوحى من `https://github.com/copilotkit/copilotkit`): بطاقة تفاعلية لوكيل ذكاء اصطناعي تعرض خطوات استدعاء الأدوات (Tool Calls) وتطلب موافقة المستخدم (اعتماد / تعديل / رفض) مع تحديث فوري لحالة التنفيذ.
> 2. **Streaming AI Chat Thread** (مستوحى من `https://github.com/assistant-ui/assistant-ui`): واجهة محادثة كاملة تدعم تدفق النص حرفاً بحرف، التمرير التلقائي الذكي، شريط إجراءات أسفل كل رد (نسخ / إعادة توليد / تقييم)، والتبديل بين نسخ الردود (Branching).
> 3. **Chain-of-Thought Reasoning & Streaming Markdown** (مستوحى من `https://github.com/ant-design/x`): مكون قابل للطي يعرض خطوات التفكير والتحليل مع مؤقت زمني، متبوعاً بعارض Markdown يدعم الجداول وكتل الكود الملوّنة وزر نسخ لكل كتلة كود.
> 4. **Multimodal Prompt Composer** (مستوحى من `https://github.com/ibelick/prompt-kit`): شريط إدخال برومبت متطور يتمدد تلقائياً مع قائمة اختيار النموذج، شرائح أسئلة مقترحة، إرفاق صور/ملفات، وزر إدخال صوتي بمؤشر موجة صوتية متحركة.
> 5. **AI Artifact Split-View Canvas** (مستوحى من `https://github.com/lobehub/lobe-ui`): لوحة جانبية منقسمة تفتح بجوار المحادثة لعرض المستند أو الكود المولّد مع تبويب (معاينة حية / كود مصدري)، تبديل الإصدارات، وزر نسخ وتنزيل.
>
> ادمج جميع المكونات في شبكة المعرض الرئيسية بمحتوى عربي واقعي وأزرار تشغيل محاكاة حية بدون أخطاء.

### المرحلة 11: السحب والإفلات ولوحات كانبان ومخططات التدفق (Drag & Drop & Flows)

> أضف الدفعة الحادية عشرة من مكونات السحب والإفلات ولوحات كانبان ومخططات التدفق إلى معرض مشروع Kayan UI (ضمن تصنيف "السحب والإفلات والتدفق / Drag & Drop & Flows") مع ضمان توافقها الكامل مع React وTailwind CSS، وسلاسة التفاعل بالفأرة واللمس ولوحة المفاتيح، ودعم كامل للغة العربية واتجاه RTL والوضعين الفاتح والداكن، ومعاينة حية وزر نسخ الكود لكل مكون:
> 1. **Interactive Sketch Whiteboard Canvas** (مستوحى من `https://github.com/excalidraw/excalidraw`): لوحة رسم ومخططات تفاعلية خفيفة تضم أدوات (رسم حر، مستطيل، دائرة، سهم، نص) مع أزرار تراجع/إعادة ومسح وتصدير كصورة PNG.
> 2. **Node-Based Workflow Builder** (مستوحى من `https://github.com/xyflow/xyflow`): محرر مخططات تدفق تفاعلي (مثلاً مسار أتمتة: محفّز → معالجة ذكاء اصطناعي → إرسال إشعار) يدعم سحب العُقد، توصيل الروابط المتحركة، التكبير والتصغير، وخريطة مصغرة (MiniMap).
> 3. **Dual-List Sortable Transfer** (مستوحى من `https://github.com/sortablejs/Sortable`): قائمتان تفاعليتان تدعمان إعادة ترتيب العناصر وسحبها ونقلها بين القائمتين بمقبض سحب واضح وحركة انزلاق ناعمة.
> 4. **Draggable & Resizable Widget Grid** (مستوحى من `https://github.com/react-grid-layout/react-grid-layout`): شبكة لوحة تحكم تسمح بسحب البطاقات وتغيير أحجامها بحرية مع محاذاة تلقائية للشبكة وزر استعادة التخطيط الافتراضي.
> 5. **Interactive Multi-Column Kanban Board** (مستوحى من `https://github.com/clauderic/dnd-kit`): لوحة كانبان بثلاثة أعمدة (قيد الانتظار / قيد التنفيذ / مكتمل) تدعم سحب البطاقات بين الأعمدة، إضافة مهمة جديدة، شارات الأولوية، وعداد لكل عمود.
> 6. **Nested Tree-View File & Task Explorer** (مستوحى من `https://github.com/atlassian/pragmatic-drag-and-drop`): شجرة عناصر ومجلدات متداخلة تدعم السحب والإفلات لإعادة الهيكلة بين المستويات مع خط مؤشر إفلات واضح (Drop Indicator) وطيّ وتوسيع الفروع.
>
> ادمج جميع المكونات في شبكة المعرض الرئيسية ببيانات عربية واقعية ومعاينات قابلة للتجربة الفعلية بدون أخطاء.

### المرحلة 12 (الأخيرة): المراجعة الشاملة والتنظيم النهائي وتحسين الأداء

> نفّذ المراجعة الشاملة والتنظيم النهائي لمشروع Kayan UI بالكامل لضمان جاهزيته للإطلاق بأعلى جودة وأداء:
> 1. **تنظيم سجل المكونات وإزالة التكرار:** راجع جميع المكونات المضافة عبر المراحل السابقة، أزل أي مكون أو ملف أو استيراد مكرر أو غير مستخدم، ونظّمها بدقة ضمن التصنيفات الـ 10 الرئيسية (المكونات الأساسية، الحركات والتفاعلات، البيانات والرسوم البيانية، ثلاثي الأبعاد والخلفيات، التنقل والإشعارات، النماذج والمحررات، صفحات الهبوط والتسويق، التجارة الإلكترونية والسلايدرات، واجهات الذكاء الاصطناعي، السحب والإفلات والتدفق) مع عدّاد دقيق لعدد المكونات في كل تصنيف.
> 2. **تحسين الأداء وسرعة التحميل:** طبّق التحميل الكسول (`React.lazy` و`Suspense` مع Skeleton أنيق) للمكونات الثقيلة خصوصاً مكونات 3D/WebGL والرسوم البيانية ومحررات النصوص، وأوقف الحركات والـ Canvas تلقائياً عند خروج البطاقة من الشاشة (`IntersectionObserver`) مع احترام `prefers-reduced-motion`.
> 3. **توحيد تجربة المعرض والنسخ:** تأكد من أن كل بطاقة مكون تحتوي على: معاينة حية تفاعلية، تبديل حجم الشاشة (جوال / تابلت / سطح مكتب)، زر عرض الكود ونسخه بنقرة واحدة مع إشعار تأكيد، ورابط المستودع الملهم، وأن البحث الفوري والفلترة بالتصنيفات والوسوم يعملان بسلاسة تامة.
> 4. **تدقيق RTL والوضعين الفاتح والداكن والاستقرار:** افحص جميع الشاشات والمكونات لضمان عدم وجود تداخل `z-index` أو قص في النوافذ المنبثقة والأدراج، وتباين ألوان مريح في الوضعين الفاتح والداكن، وعمل المشروع بالكامل بدون أي أخطاء TypeScript أو Console errors، ثم أضف صفحة/قسم ملخص سريع بإحصائيات المكتبة.
