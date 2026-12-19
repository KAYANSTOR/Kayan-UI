# Kayan Flutter Showcase

معرض Flutter الرسمي لمكونات Kayan-UI. يعرض المكونات والحالات والخصائص والثيمات والاتجاه RTL والحركة والتأثيرات من تطبيق واحد.

## التشغيل

من هذا المجلد:

```bash
flutter pub get
flutter run
```

## الحزم المعروضة

- `kayan_ui`: Button وCard وField وState Panel وSkeleton وبقية مكونات الأساس.
- `kayan_motion`: Fade Scale وReveal وPress، مع احترام `MediaQuery.disableAnimations`.
- `kayan_effects`: Glass وGlow وGradient كتأثيرات اختيارية ذات fallback بسيط.

يجب إضافة أي مكون أو حركة أو تأثير جديد إلى `catalog/components.json` وإلى المعرض قبل اعتباره جاهزًا للاستخدام. لم تُنقل مؤثرات Lottie/Rive أو مؤثرات GPU الخارجية بعد مراجعة المصدر والترخيص.
