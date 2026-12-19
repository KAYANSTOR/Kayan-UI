library kayan_effects;

import 'package:material_ui/material_ui.dart';
export 'advanced.dart' show KayanMesh, KayanPerspective, KayanAnimatedBorder;
export 'interactive_tilt.dart' show KayanInteractiveTilt;
export 'liquid_glass.dart' show KayanLiquidGlassLayer, KayanLiquidGlassSurface;
export 'particles.dart' show KayanParticles;

class KayanGlass extends StatelessWidget {
  const KayanGlass(
      {super.key,
      required this.child,
      this.opacity = .72,
      this.borderRadius = 20,
      this.padding = const EdgeInsets.all(16)});
  final Widget child;
  final double opacity;
  final double borderRadius;
  final EdgeInsetsGeometry padding;
  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Container(
        padding: padding,
        decoration: BoxDecoration(
            color: scheme.surface.withValues(alpha: opacity.clamp(0, 1).toDouble()),
            borderRadius: BorderRadius.circular(borderRadius),
            border: Border.all(color: scheme.outline.withValues(alpha: .35)),
            boxShadow: [
              BoxShadow(
                  color: scheme.shadow.withValues(alpha: .12),
                  blurRadius: 20,
                  offset: const Offset(0, 8))
            ]),
        child: child);
  }
}

class KayanGlow extends StatelessWidget {
  const KayanGlow(
      {super.key,
      required this.child,
      this.color,
      this.radius = 24,
      this.spread = 4});
  final Widget child;
  final Color? color;
  final double radius;
  final double spread;
  @override
  Widget build(BuildContext context) {
    final glow = color ?? Theme.of(context).colorScheme.primary;
    return DecoratedBox(
        decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(radius),
            boxShadow: [
              BoxShadow(
                  color: glow.withValues(alpha: .28),
                  blurRadius: radius,
                  spreadRadius: spread)
            ]),
        child: child);
  }
}

class KayanGradient extends StatelessWidget {
  const KayanGradient(
      {super.key,
      required this.child,
      this.colors,
      this.begin = Alignment.topLeft,
      this.end = Alignment.bottomRight,
      this.borderRadius = 20});
  final Widget child;
  final List<Color>? colors;
  final AlignmentGeometry begin;
  final AlignmentGeometry end;
  final double borderRadius;
  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return DecoratedBox(
        decoration: BoxDecoration(
            gradient: LinearGradient(
                begin: begin,
                end: end,
                colors: colors ?? [scheme.primary, scheme.secondary]),
            borderRadius: BorderRadius.circular(borderRadius)),
        child: child);
  }
}
