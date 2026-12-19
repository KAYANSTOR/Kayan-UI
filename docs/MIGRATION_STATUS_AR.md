# حالة الترحيل الشاملة

## المنقول إلى Kayan-UI

نُقلت وأُعيد بناء طبقات Web وFlutter وStorybook والمعرض داخل المستودع المركزي. تشمل حزم Flutter `kayan_ui` و`kayan_motion` و`kayan_effects` و`kayan_icons` و`kayan_ai_ui`، إضافة إلى معرض `showcase/flutter`. يحتوي الكتالوج المركزي على 42 سجلًا canonical، مع تغطية Motion وEffects وIcons وAI UI وParticles وVoiceRecorder.

قواعد الحركة والوصولية وسجل المصادر وفحص التراخيص موجودة في `docs/` و`catalog/`، وتبقى `skills/` و`upstream/` و`vendor/` مراجع لا تُنسخ كاملة. أضيف عقد التنفيذ في `docs/AGENT_EXTRACTION_CONTRACT.md` لتوحيد فحص المصدر والترخيص والتوكنز والاختبارات.

## نتائج التحقق الحالية

- Flutter `3.50.3` وDart `3.14.3` متاحان، ونجح `flutter pub get` للحزم الخمس والمعرض.
- بعد ترحيل imports إلى `material_ui` وإصلاح `withOpacity` إلى `withValues`، نجح `flutter analyze` للحزم الخمس والمعرض. أُصلح أيضًا استيراد `SpringSimulation` وإشعار material assets في `kayan_effects`.
- بدأت اختبارات الدخان فعليًا، لكنها لا تكتمل في هذه البيئة لأن Flutter SDK المتاح هو `linux-x64` بينما البيئة `aarch64`؛ يخرج `flutter_tester` بـ`segmentation fault` قبل تحميل بعض الاختبارات. كما ظهرت أخطاء compilation عابرة أثناء الإصلاح وتمت معالجة `SpringSimulation`، ويجب إعادة تشغيل الاختبارات على بيئة Flutter أصلية متوافقة قبل الإغلاق.
- لا تُعد ملاحظات dependency updates أو deprecation وحدها فشلًا؛ أما segfault فهو عائق تحقق حقيقي ومُسجّل.

## ما يزال معلقًا ولا يجوز اعتبار الترحيل مكتملًا

Lottie وRive وLiquid Glass وMarkdown المتقدم وتسجيل الصوت أصبحت لها wrappers واعتماديات اختيارية، لكنها تحتاج تشغيل اختبارات Flutter كاملة على بيئة أصلية، ومراجعة الأصول والترخيص، واختبارات الجهاز قبل اعتمادها production. الشيدر وLiquid Glass يحتاجان تحقق GPU/Impeller وfallback واختبار جهاز فعلي.

يجب إكمال فحوص Web وStorybook والكتالوج والتراخيص والأصول والقوالب وreport previews، ثم مراجعة diff النهائي وتشغيل `git diff --check`. تبقى المستودعات القديمة مرجعًا للقراءة فقط ولا تُحذف أو يُطلب حذفها قبل الإغلاق النهائي والموافقة الصريحة من المالك.

## قرار المستودعات القديمة

لا يتم حذف `KAYANSTOR/kayan-flutter-uiux` أو `KAYANSTOR/kayan-web-uiux` قبل إغلاق الاختبارات والفحوص والمراجعة والتوثيق، وإنشاء نسخة أرشيفية عند الحاجة، والحصول على موافقة صريحة منفصلة على الحذف.
