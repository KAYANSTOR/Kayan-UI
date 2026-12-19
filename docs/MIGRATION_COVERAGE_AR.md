# تقرير تغطية الترحيل

## حزم Flutter التنفيذية

| الحزمة | النطاق canonical | الوضع الحالي | `pub get` | `analyze` | `test` |
|---|---|---|---|---|---|
| `kayan_ui` | الأساسات ومكونات navigation/sheet/metric/swipe/grid | منقول/معاد بناء | ناجح | ناجح | بدأ ثم تعذر بسبب `flutter_tester` x64 على بيئة aarch64 |
| `kayan_motion` | FadeScale وReveal وPress وSpringValue وMorph وStagger وMagnetic وwrappers | منقول/معاد بناء | ناجح | ناجح بعد إصلاح `SpringSimulation` | يحتاج بيئة تشغيل متوافقة |
| `kayan_effects` | Glass وGlow وGradient وMesh وPerspective وAnimatedBorder وParticles وLiquid Glass وTilt | منقول/معاد بناء | ناجح | ناجح | بدأ ثم تعذر بسبب `flutter_tester` x64 على بيئة aarch64 |
| `kayan_icons` | KayanIcons وKayanAnimatedIcon | منقول/معاد بناء | ناجح | ناجح | بدأ ثم تعذر بسبب `flutter_tester` x64 على بيئة aarch64 |
| `kayan_ai_ui` | Orb وStreaming Text وTool Card وAssistant وWaveform وActivity وChat وVoice | منقول/معاد بناء | ناجح | ناجح | يحتاج بيئة تشغيل متوافقة |
| `showcase/flutter` | معرض Flutter واختبار الإقلاع | منقول/معاد بناء | ناجح | ناجح | يحتاج بيئة تشغيل متوافقة |

## ما تم تحسينه في هذه الجولة

أضيفت حزمة `material_ui` الرسمية المتوافقة مع Flutter 3.50.3، ووُثّق ترخيصها BSD-3-Clause. استُبدلت استدعاءات `withOpacity` بـ`withValues`، وحُذفت الاستيرادات الزائدة، وأُصلح استيراد `SpringSimulation`، وفُعّل `uses-material-design` في `kayan_effects` لمعالجة إشعار الأصول.

## عناصر لم تُنسخ عمدًا

اختبارات المستودعات القديمة لم تُنسخ آليًا لأنها مرتبطة بواجهات واعتماديات قديمة؛ أضيفت اختبارات دخان محلية، لكن اعتمادها النهائي يتطلب تشغيلًا ناجحًا على Flutter SDK أصلي لنفس معمارية الجهاز. `skills/` لا تنتقل إلى Kayan-UI حسب القرار المعتمد. `upstream/` و`vendor/` لا تُنسخ؛ تبقى مراجع بسبب التراخيص والحجم. Templates وassets وreport previews تحتاج قرارًا مستقلًا لكل أصل قبل إعادة الاستخدام.

لا تُنقل مشاريع Web vendor كاملة؛ الأمثلة المنقولة للاسترشاد، ووثائق الحركة والوصولية والتراخيص أصبحت في `docs/`. لا يُعتبر بقاء هذه المراجع نقصًا في الترحيل، بل قرار حفظ مصدر قابل للتدقيق دون نسخ غير مصرح به.

## شرط الإغلاق

تغطية ملفات `lib` ونجاح `analyze` لا يكفيان وحدهما للإغلاق. يتطلب الإغلاق نجاح اختبارات Flutter الفعلية، فحص الأصول والاعتماديات والتراخيص، تشغيل مشاريع Web/Storybook المستهلكة، مراجعة الكتالوج والتقارير، ثم تقريرًا نهائيًا يوضح ما نُقل وما لم يُنقل. لا يجوز حذف المستودعين القديمين قبل موافقة صريحة منفصلة من المالك.
