# معمارية Kayan-UI

## الطبقات

```text
Design Tokens
    ↓
Brand Themes
    ↓
Platform Packages
    ├── Web / React
    └── Flutter / Mobile
    ↓
Showcase and Documentation
    ↓
Consumer Projects
```

## مصدر الحقيقة

المصدر الأساسي للتصميم هو `tokens/source/`. لا تكتب المكونات قيم الألوان أو المسافات الأساسية مباشرة. يتم توليد مخرجات المنصات من المصدر المركزي.

## الحزم

- `packages/web`: مكونات React ومساعدات الويب.
- `packages/flutter/kayan_ui`: مكونات Flutter الأساسية.
- `packages/flutter/kayan_motion`: الحركة والانتقالات.
- `packages/flutter/kayan_effects`: التأثيرات الرسومية.
- `packages/flutter/kayan_icons`: الأيقونات.
- `packages/flutter/kayan_ai_ui`: مكونات واجهات الذكاء الاصطناعي.

## الكتالوج

الكتالوج هو طبقة الفهرسة، وليس مكانًا لنصوص المكونات. يحوي metadata ومسارات التنفيذ والمعرض والمصادر. كل اسم canonical يجب أن يكون فريدًا.

## مصادر خارجية

المصدر الخارجي لا يصبح جزءًا من المكتبة تلقائيًا. يسجل أولًا في `catalog/sources.json`، ثم يمر بفحص الترخيص والتكرار والجودة. تحفظ الأصول الخارجية في مسارات منفصلة مع إشعار المصدر.

## الهويات

المكون يعتمد على semantic tokens، وتوفر `brands/` قيم الهويات المختلفة. تغيير الهوية لا يتطلب نسخ المكون.

## المعرض

المعرض هو الواجهة البشرية لاكتشاف النظام. يجب أن يربط كل مكون بصفحة أو مثال، وأن يعرض حالة Web وحالة Flutter عندما تكونان متاحتين.
