# تقدم الحركة والتأثيرات

أضيفت طبقة أولية أصلية إلى Flutter:

- `kayan_motion`: KayanFadeScale وKayanReveal وKayanPress.
- `kayan_effects`: KayanGlass وKayanGlow وKayanGradient.

كل أدوات الحركة تحترم `MediaQuery.disableAnimations`، بينما التأثيرات البصرية لا تعتمد على shader أو حزم خارجية وتملك fallback بسيطًا. لم يتم نقل Lottie أو Rive أو مؤثرات GPU قبل مراجعة المصادر والتراخيص.
