# معرض UI Moments داخل Kayan-UI

## النطاق

أُضيف إصدار النشر الثابت من [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments) إلى `showcase/web/public/ui-moments/`، وأُتيح من مسار **معرض UI Moments الأصلي** في تطبيق Kayan-UI. يحتوي هذا الإصدار على 325 مثالًا تفاعليًا: 144 عملًا مميزًا و181 مثالًا إضافيًا.

استخدام إصدار النشر كما هو مقصود للحفاظ على التصميمات الأصلية، حالات التفاعل، والحركة من دون إعادة رسمها أو تبسيطها أو فرض توكنز Kayan عليها. يُعرض داخل iframe مستقل، ويمكن فتح المعرض في نافذة منفصلة. كل ملفات الموقع الثابتة وملفات CREDITS وإشعارات التراخيص اللازمة موجودة ضمن المسار نفسه.

## المصدر والترخيص

- المصدر: `https://github.com/guanmo-ai/ui-moments`
- الفرع: `main`
- commit المصدر: `a82d4693aa965034e676f0abf3bd4fcbdac8243c`
- ترخيص مشروع UI Moments: MIT، محفوظ في `showcase/web/public/ui-moments/LICENSE`.
- تراخيص الحزم والأصول الخارجية محفوظة في `CREDITS.md` وملفات `THIRD_PARTY_LICENSES` وملفات التراخيص المضمّنة. يجب الاحتفاظ بها عند توزيع المعرض.

## حدود الاعتماد

هذه مجموعة مرجعية كاملة وليست 325 مكوّنًا canonical معتمدًا من Kayan. لا تغيّر قائمة مكونات Kayan الأساسية أو أرقامها، ولا تدّعي وجود تنفيذ Flutter أو مطابقة تلقائية لتوكنز Kayan. لا تُنسخ أمثلة المرجع إلى حزم Kayan كتنفيذ إنتاجي لمجرد ظهورها في المعرض.

إذا رُقّي عنصر بعينه لاحقًا إلى مكوّن Kayan، فيجب أولًا فحص تكراره وترخيصه، توثيق حالات الاستخدام، ربط قيمه بتوكنز دلالية، تهيئته لـ RTL وa11y، ثم إضافة معاينة واختبارات ووثائق وفق `docs/AGENT_EXTRACTION_CONTRACT.md`. يظل المستودع الأصلي كما هو؛ لم يُحذف أو يُعدّل.

## إعادة التوليد والتحديث

يُعاد توليد نسخة الموقع من مصدره باستخدام:

```sh
cd /path/to/ui-moments
npm run setup
npm run build
UI_MOMENTS_REPOSITORY=https://github.com/guanmo-ai/ui-moments \
UI_MOMENTS_REF=<tag-or-commit> npm run package:site
```

ثم تُنسخ محتويات `_site/` كاملة إلى `showcase/web/public/ui-moments/`. يجب تحديث `catalog/sources.json` و`catalog/migration-inventory.json` بهذا المرجع والـcommit الجديد، والإبقاء على ملفات الاعتماد والإشعارات.
