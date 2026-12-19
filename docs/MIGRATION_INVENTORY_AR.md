# جرد المستودعين القديمين وجدول النقل

## نطاق الجرد

هذا التقرير هو الجرد الأولي لمستودعي `kayan-flutter-uiux` و`kayan-web-uiux`. تمت قراءتهما فقط، ولم يتم تعديلهما أو نقل أي ملف منهما إلى `Kayan-UI` أثناء هذه المرحلة.

| المصدر | Commit المفحوص | الحجم المرصود | الملاحظات |
|---|---|---:|---|
| [kayan-flutter-uiux](https://github.com/KAYANSTOR/kayan-flutter-uiux) | `5513952f3471ea50dd4f98b58699a65532d4fd72` | 25,198 ملفًا / نحو 782.7 MB | يحتوي على 5 حزم Flutter فعلية، 80 مهارة، ولقطات upstream كبيرة. |
| [kayan-web-uiux](https://github.com/KAYANSTOR/kayan-web-uiux) | `a189dc02d22b2297bf470bd297a5a9a830eafef3` | 2,539 ملفًا / نحو 8.49 MB | كتالوج Web ومراجع وأمثلة وVendor؛ لا توجد مكتبة React أصلية مكتملة بعد. |

## الخلاصة التنفيذية

الجرد يعرض 19 وحدة نقل منطقية. لا توجد وحدة تنقل مباشرة قبل المراجعة. توجد 9 وحدات مناسبة للدمج بعد المراجعة، و5 وحدات يجب إعادة بنائها، و4 وحدات تبقى مراجع أرشيفية، ووحدة واحدة لا تنقل إلى `Kayan-UI` وهي مهارات الوكلاء؛ لأن مستودع المهارات يبقى منفصلًا كما طلب المستخدم.

يوجد حاليًا 46 مرشح مكون واضحًا في حزم Flutter ووثائق Web. الرقم ليس عدد المكونات النهائي؛ فكل مكون سيحتاج إلى تفكيك إلى variants وحالات ونسخ منصات قبل اعتماده.

## التصنيف العام

| التصنيف | المصدر الأساسي | القرار |
|---|---|---|
| Design Tokens | Flutter `design_tokens/tokens.json` وWeb `src/tokens/theme.css` | دمج القيم المتوافقة داخل مصدر Tokens واحد ثم توليد مخرجات Web وFlutter. |
| Flutter Components | `packages/kayan_ui` | نقل بعد ربطه بالـ Tokens المركزي وإضافة السجلات والمعرض. |
| Flutter Motion | `packages/kayan_motion` | نقل بعد مراجعة reduced motion والأداء. |
| Flutter Effects | `packages/kayan_effects` | نقل انتقائي بعد مراجعة GPU fallback والتراخيص. |
| Flutter Icons | `packages/kayan_icons` | نقل بعد توثيق مصادر الأيقونات والتراخيص. |
| Flutter AI UI | `packages/kayan_ai_ui` | نقل كحزمة اختيارية، وليس ضمن الأساس الإجباري. |
| Web Catalog | `CATALOG.md` و`data/catalog.json` و`categories/` | دمج كـ catalog مركزي، مع اعتماد خيار افتراضي واحد لكل مجال. |
| Web Styles | `src/tokens` و`src/styles` | إعادة بناء من Tokens، لا نسخ CSS كمصدر حقيقة. |
| Web Examples | `examples/vanilla` | تحويل المفيد إلى أمثلة React ومعرض Web. |
| Motion Guidelines | `docs/motion-interactions` | دمجها كقواعد قبول للمكونات والمعرض. |
| Sources and Licenses | `licenses/` و`docs/source-audits/` | دمجها في سجل المصادر وأداة فحص التراخيص. |
| Agent Skills | Flutter `skills/flutter` | لا تنقل إلى Kayan-UI ولا تعدل مستودع المهارات. |
| Upstream Archives | Flutter `upstream` وWeb `vendor/` | مراجع فقط؛ لا تُنسخ كاملة إلى مكتبة التنفيذ. |

## الحزم التنفيذية المكتشفة في Flutter

| الحزمة | المكونات/الواجهات المرشحة | ملفات lib | الاختبارات | القرار الأولي |
|---|---|---:|---:|---|
| `kayan_ui` | Button, Card, Field, StatePanel, Navigation, Sheet, Skeleton, MetricCard, SwipeConfirm, AdaptiveGrid | 2 | 3 | نقل بعد ربط Tokens |
| `kayan_motion` | Press, Reveal, Route, Spring, Morph, Stagger, Magnetic, Lottie, Rive | 4 | 3 | نقل بعد مراجعة الحركة |
| `kayan_effects` | Glass, Glow, Gradient, Particles, Mesh, Perspective, AnimatedBorder, LiquidGlass, Tilt | 4 | 4 | نقل انتقائي |
| `kayan_icons` | KayanIcons, AnimatedIcon | 1 | 1 | نقل بعد فحص المصدر |
| `kayan_ai_ui` | AgentOrb, ToolCard, FloatingAssistant, Waveform, Activity, ChatComposer, Voice | 6 | 5 | حزمة اختيارية |

## قرار التعامل مع Web

المستودع الحالي للويب ممتاز كمرجع وكتالوج، لكنه ليس بعد مكتبة React جاهزة للاستهلاك. لذلك لن ننقل `package.json` كاملًا إلى الحزمة. سيتم اختيار أقل مجموعة لازمة، ثم بناء `packages/web` كمكتبة React أصلية مرتبطة بالـ Tokens المركزي، مع Storybook أو معرض Kayan-UI واختبارات Vitest/Testing Library/Playwright حسب الحاجة.

أما `vendor/reactjs18-3d-portfolio` و`vendor/smoothui` فسيبقيان مراجع. إذا وجدنا مكونًا مناسبًا، نأخذه كعنصر محدد بعد فحص الترخيص، ثم نعيد بناء أو نكيف العنصر داخل Kayan بدل نسخ Vendor كامل.

## قرار التعامل مع Flutter

الحزم الخمس هي أقوى نقطة تنفيذية في المستودعين، ولذلك ستنتقل إلى `packages/flutter` بعد مراجعة الاعتماديات والـ APIs والاختبارات. لن تنتقل مجلدات `skills/` إلى Kayan-UI، ولن نخلط لقطات `upstream` مع كود Kayan الأصلي.

## قاعدة تصنيف المكونات

التصنيف المركزي موجود في [`catalog/component-taxonomy.json`](../catalog/component-taxonomy.json). يبدأ كل عنصر من إحدى الفئات التالية: foundations، primitives، forms، feedback، navigation، overlay، data-display، layout، motion، effects، media-assets، ai-ui، patterns، templates.

إذا كان العنصر نفسه متاحًا للويب وFlutter، يسجل كعنصر واحد في الكتالوج مع تنفيذين للمنصة، وليس كمكونين مكررين. أما إذا كان السلوك مختلفًا جذريًا، يسجل كـ platform variant تحت نفس الهوية canonical.

## جدول قرارات النقل

السجل الآلي الكامل موجود في [`catalog/migration-inventory.json`](../catalog/migration-inventory.json). كل وحدة تحتوي على المصدر، المسار، النوع، التصنيف، القرار، الوجهة، السبب، والخطوة التالية.

## ما لم يتم فعله

لم يتم تعديل `kayan-skill`. لم يتم تعديل `kayan-flutter-uiux`. لم يتم تعديل `kayan-web-uiux`. لم يتم حذف أي مستودع. لم يتم نقل كود أو أصول بعد؛ هذه المرحلة جرد وتصنيف فقط.

## الخطوة التالية

الخطوة التالية هي مراجعة `tokens` واختيار مجموعة الأساسات الأولى، ثم إعداد خطة نقل الحزمة `kayan_ui` وقراءة مكونات Web الأصلية الموجودة حاليًا قبل بناء أول مكونات canonical في Kayan-UI.
