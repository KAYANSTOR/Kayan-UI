# حالة الترحيل الشاملة

## المنقول إلى Kayan-UI

- `kayan_ui`: مكونات الأساس ودفعة navigation/sheet/metric/swipe/grid.
- `kayan_motion`: الأساسيات وFadeScale وReveal وPress وSpringValue وMorph وStagger وMagnetic.
- `kayan_effects`: Glass وGlow وGradient وMesh وPerspective وAnimatedBorder وInteractiveTilt.
- `kayan_icons`: KayanIcons وKayanAnimatedIcon.
- `kayan_ai_ui`: طبقة اختيارية host-controlled تشمل Orb وStreaming Text وTool Card وFloating Assistant وWaveform وActivity وChat Composer وVoice Controls وStreaming Markdown، إضافة إلى تكاملات Markdown المتقدمة وتسجيل الصوت الاختيارية.
- قواعد الحركة والوصولية وقائمة التراخيص المرجعية من Web موجودة في `docs/`، مع أداة فحص أولية في `tools/check-licenses.mjs`.
- معرض Flutter وكتالوج مركزي محدثان لهذه العناصر.

## ما يزال معلقًا ولا يجوز اعتبار الترحيل مكتملًا

- Lottie وRive وLiquid Glass وMarkdown المتقدم وتسجيل الصوت أصبحت لها wrappers واعتماديات اختيارية، لكنها تحتاج `flutter pub get` و`flutter analyze/test` ومراجعة الأصول والترخيص واختبارات الجهاز قبل اعتمادها production.
- الشيدر وLiquid Glass يحتاجان تحقق GPU/Impeller وfallback واختبار جهاز فعلي.
- بقية أمثلة Web وطبقات الأيقونات/الحركة في المستودع المرجعي تحتاج قرارًا لكل عنصر؛ vendor وskills وupstream تبقى مراجع ولا تُنسخ.
- `flutter analyze` و`flutter test` لم يُشغلا لعدم توفر Flutter SDK في بيئة التنفيذ الحالية.

لا يتم حذف المستودعين القديمين قبل إغلاق هذه البنود، وتشغيل المشاريع المستهلكة، ومراجعة التراخيص، وإنشاء نسخة أرشيفية، ثم موافقة صريحة على الحذف.
