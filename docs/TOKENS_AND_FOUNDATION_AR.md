# توحيد Tokens وأول مجموعة مكونات

## ما تم توحيده

تم دمج القيم المرجعية من Flutter وWeb في مصدر واحد داخل `tokens/source/tokens.json`. القيم الحالية هي Foundation Draft وليست إصدارًا نهائيًا؛ لأنها تجمع مصدرين مختلفين وتحتاج مراجعة بصرية في المعرض.

تم الاحتفاظ بهويتين في البداية:

- `kayan-default`: ألوان Kayan الخضراء والصفراء الموجودة في مرجع Flutter.
- `web-reference`: ألوان مرجع Web البنفسجية لاستخدامها كهوية أو مرجع منفصل، وليس كبديل صامت للهوية الأساسية.

## المخرجات

- `tokens/generated/kayan.css`: CSS Variables للويب.
- `tokens/generated/kayan_tokens.dart`: ثوابت وThemes أولية لـ Flutter.

هذه الملفات مولدة مبدئيًا، والمصدر المعتمد هو `tokens/source/tokens.json`.

## أول مجموعة مكونات

تم تسجيل خمسة مكونات canonical من `kayan_ui` كمرحلة Foundation:

| المعرف | الفئة | المنصات | الحالات الأولية |
|---|---|---|---|
| `button` | primitives | Web + Flutter | default, hover, focus, pressed, disabled, loading |
| `card` | data-display | Web + Flutter | default, hover, focused, selected, disabled |
| `field` | forms | Web + Flutter | empty, filled, focused, disabled, loading, error, success |
| `state-panel` | feedback | Web + Flutter | loading, empty, error, success, offline |
| `skeleton` | feedback | Web + Flutter | loading, reduced-motion |

## ما لم يحدث بعد

لم يتم نقل كود التنفيذ من المستودع القديم بعد. السجلات الحالية تحدد العقدة canonical والوجهة المستهدفة فقط. النقل الفعلي سيبدأ بعد مراجعة هذه القيم في معرض Kayan-UI، ثم بناء نسخة Flutter ونسخة React مع اختبارات وحالات متطابقة.
