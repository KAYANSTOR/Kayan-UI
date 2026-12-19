import 'dart:math' as math;
import 'package:material_ui/material_ui.dart';

class KayanParticles extends StatelessWidget {
  const KayanParticles(
      {super.key,
      required this.progress,
      required this.color,
      this.count = 24});
  final double progress;
  final Color color;
  final int count;
  @override
  Widget build(BuildContext context) => IgnorePointer(
      child: RepaintBoundary(
          child: CustomPaint(
              painter: _KayanParticlePainter(
                  (MediaQuery.maybeOf(context)?.disableAnimations ?? false)
                      ? 0
                      : progress,
                  color,
                  count.clamp(0, 80).toInt()),
              size: Size.infinite)));
}

class _KayanParticlePainter extends CustomPainter {
  _KayanParticlePainter(this.progress, this.color, this.count);
  final double progress;
  final Color color;
  final int count;
  @override
  void paint(Canvas canvas, Size size) {
    if (size.isEmpty || !size.isFinite) return;
    final paint = Paint()..color = color.withValues(alpha: .45);
    for (var i = 0; i < count; i++) {
      final phase = i * 2.399963 + progress * 6.28;
      final x = size.width * (.5 + .42 * math.sin(phase));
      final y = size.height * (.5 + .42 * math.cos(phase * 1.3));
      canvas.drawCircle(Offset(x, y), 1.5 + i % 3, paint);
    }
  }

  @override
  bool shouldRepaint(covariant _KayanParticlePainter oldDelegate) =>
      progress != oldDelegate.progress ||
      color != oldDelegate.color ||
      count != oldDelegate.count;
}
