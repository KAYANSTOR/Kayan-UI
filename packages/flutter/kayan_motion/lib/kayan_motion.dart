library kayan_motion;

import 'package:flutter/material.dart';
import 'package:flutter/physics.dart';
export 'advanced.dart'
    show KayanSpringValue, KayanMorph, KayanStagger, KayanMagnetic;
export 'lottie_asset.dart' show KayanLottieAsset;
export 'rive_asset.dart' show KayanRiveAsset;

/// Central motion settings. Widgets automatically honor MediaQuery animations.
class KayanMotion {
  const KayanMotion._();
  static const durationFast = Duration(milliseconds: 140);
  static const durationStandard = Duration(milliseconds: 240);
  static const durationSlow = Duration(milliseconds: 360);
  static const curve = Curves.easeOutCubic;
  static const spring = SpringDescription(mass: 1, stiffness: 320, damping: 30);

  static Duration duration(BuildContext context, Duration value) =>
      MediaQuery.maybeOf(context)?.disableAnimations == true
          ? Duration.zero
          : value;
}

class KayanFadeScale extends StatelessWidget {
  const KayanFadeScale(
      {super.key,
      required this.child,
      this.visible = true,
      this.duration = KayanMotion.durationStandard});
  final Widget child;
  final bool visible;
  final Duration duration;
  @override
  Widget build(BuildContext context) => AnimatedSwitcher(
        duration: KayanMotion.duration(context, duration),
        switchInCurve: KayanMotion.curve,
        transitionBuilder: (child, animation) => FadeTransition(
            opacity: animation,
            child: ScaleTransition(
                scale: Tween(begin: .96, end: 1.0).animate(animation),
                child: child)),
        child: visible
            ? KeyedSubtree(key: const ValueKey('visible'), child: child)
            : const SizedBox(key: ValueKey('hidden')),
      );
}

class KayanReveal extends StatelessWidget {
  const KayanReveal(
      {super.key,
      required this.child,
      this.visible = true,
      this.axis = Axis.vertical,
      this.duration = KayanMotion.durationStandard});
  final Widget child;
  final bool visible;
  final Axis axis;
  final Duration duration;
  @override
  Widget build(BuildContext context) => TweenAnimationBuilder<double>(
        key: ValueKey(visible),
        tween: Tween(begin: visible ? 0.0 : 1.0, end: visible ? 1.0 : 0.0),
        duration: KayanMotion.duration(context, duration),
        curve: KayanMotion.curve,
        builder: (context, value, child) => ClipRect(
            child: Align(
                alignment: Alignment.center,
                heightFactor: axis == Axis.vertical ? value : 1,
                widthFactor: axis == Axis.horizontal ? value : 1,
                child: Opacity(
                    opacity: value.clamp(0, 1).toDouble(), child: child))),
        child: child,
      );
}

class KayanPress extends StatefulWidget {
  const KayanPress(
      {super.key, required this.child, this.onPressed, this.scale = .97});
  final Widget child;
  final VoidCallback? onPressed;
  final double scale;
  @override
  State<KayanPress> createState() => _KayanPressState();
}

class _KayanPressState extends State<KayanPress> {
  bool pressed = false;
  @override
  Widget build(BuildContext context) => GestureDetector(
        onTap: widget.onPressed,
        onTapDown: widget.onPressed == null
            ? null
            : (_) => setState(() => pressed = true),
        onTapUp: widget.onPressed == null
            ? null
            : (_) => setState(() => pressed = false),
        onTapCancel: widget.onPressed == null
            ? null
            : () => setState(() => pressed = false),
        child: AnimatedScale(
            scale: pressed &&
                    MediaQuery.maybeOf(context)?.disableAnimations != true
                ? widget.scale
                : 1,
            duration: KayanMotion.duration(context, KayanMotion.durationFast),
            child: widget.child),
      );
}
