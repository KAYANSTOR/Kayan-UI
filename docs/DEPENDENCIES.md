# التبعيات والإشعارات

## `material_ui`

- **الإصدار المثبت:** `1.13.0` عبر قيد `^1.13.0` في حزم Flutter والمعرض.
- **المصدر:** [Flutter packages / material_ui](https://github.com/flutter/packages/tree/main/packages/material_ui).
- **الترخيص:** BSD-3-Clause، وفق ملف `LICENSE` المرفق مع الحزمة.
- **السبب:** Flutter 3.50.3 يعلن `package:flutter/material.dart` deprecated وينقل واجهة Material إلى `package:material_ui/material_ui.dart`.
- **النطاق:** طبقات Flutter فقط؛ لا تُستخدم الحزمة في Web.
- **ملاحظات:** يجب إعادة تشغيل `flutter pub get` عند تغيير الإصدار، ومراجعة توافق API عند ترقية Flutter. لا تُعتبر إشعارات الإصدارات الأحدث غير المتوافقة فشلًا بحد ذاتها.

## سياسة المراجعة

أي تبعية جديدة يجب أن تسجل اسمها وإصدارها ومصدرها وترخيصها وسبب استخدامها وبديلها الممكن. يجب تشغيل فحص التراخيص ومراجعة ملفات lock قبل commit، وعدم إدخال تبعية مجهولة أو غير متوافقة مع أهداف المنصات.

في فحص npm بتاريخ 2026-12-19 تمت ترقية Vitest إلى 5.1.2 وStorybook إلى 11.0.7 وVite إلى 8.4.4، وإزالة addons القديمة غير المستخدمة. أصبحت نتيجة `npm audit` النهائية **0 vulnerabilities**. عُطّل optional docgen peer غير المطلوب، وأضيفت native bindings الخاصة بـARM64 لـRollup وOxc parser وOxc resolver وRolldown وLightning CSS حتى تعمل أدوات البناء في بيئة ARM64. يجب إبقاء هذه الحزم متزامنة مع المعمارية المستهدفة عند تحديث الأدوات.
