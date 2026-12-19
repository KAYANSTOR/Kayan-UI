# Kayan Web Showcase

هذا هو تطبيق المعرض المستقل الرسمي للويب. يقرأ المكونات مباشرة من `catalog/components.json` ويعرضها في واجهة قابلة للبحث والتصفية، مع الوضع الداكن ودعم RTL.

## التشغيل

من جذر المستودع بعد تثبيت workspace dependencies:

```bash
npm install
npm run dev --workspace @kayan-ui/web-showcase
```

لإنشاء نسخة الإنتاج استخدم `npm run build`، ثم `npm run preview` لمعاينتها محليًا.
