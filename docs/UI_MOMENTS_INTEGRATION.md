# UI Moments داخل معرض Kayan-UI

## المصدر والنطاق

- المستودع: [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)
- النسخة المثبتة: commit `a82d4693aa965034e676f0abf3bd4fcbdac8243c`
- الحجم: 325 مثالًا (144 مميزًا و181 إضافيًا).
- الترخيص: مشروع UI Moments تحت MIT. تُحفظ إشعارات وتراخيص الأطراف الثالثة ضمن `showcase/web/public/ui-moments/CREDITS.md` وملفات `THIRD_PARTY_LICENSES` المضمّنة.

## طريقة العرض

تُسجّل الأمثلة في قسم `UI Moments · مراجع خارجية` ضمن شبكة المعرض الرئيسية، وتستخدم نفس `CatalogCard` ومرحلة المعاينة ومسارات التفاصيل الخاصة ببطاقات Kayan. بيانات العناصر مولّدة من كتالوج النسخة المنشورة بواسطة `showcase/web/scripts/generateUiMomentsCatalog.mjs` إلى `showcase/web/src/data/uiMomentsCatalog.json`.

كل بطاقة تعرض معاينة المصدر الأصلية من الملفات المحلية تحت `showcase/web/public/ui-moments/`؛ لا تعتمد على رابط موقع خارجي في مرحلة المعاينة. أمثلة Fluent UI وAstryx تستخدم صفحات العرض الفردية المضمّنة، وأمثلة UI Moments الأصلية تستخدم صفحاتها ذاتها. أمثلة التحميل الـ18 تستخدم `loader-preview.html` الذي يستدعي `originalLoaders` و`createLoaderPreview` من ملفات المصدر المضمّنة، من دون إعادة رسم شكلها.

## حدود الملكية والتوافق

هذه سجلات عرض `reference-only` فقط: لا تُضاف إلى `catalog/components.json` بوصفها مكونات Kayan canonical، ولا تدّعي وجود تنفيذ Flutter أو توافق RTL/الوضع الداكن/لوحة المفاتيح مع Kayan. شيفرات الأمثلة ليست قابلة للنسخ كاستخدامات Kayan. تحفظ بطاقات المصدر إسناد الترخيص ورابط المستودع الأصلي، وتُخفى عنها أزرار اعتماد مكونات Kayan.

## التحقق

يجب أن يثبت الاختبار 325 معرّفًا فريدًا (144 + 181)، وروابط معاينة محلية موجودة، وتسجيل المرجع في قسم المعرض مع `referenceOnly: true` و`canCopyCode: false`. يتطلب أي تحديث للمصدر إعادة توليد الملف عبر سكربت التوليد، ثم مراجعة الملفات والتراخيص وتشغيل فحوص الويب قبل الدمج.
