library kayan_ui;

import 'package:material_ui/material_ui.dart';

class KayanButton extends StatelessWidget {
  const KayanButton(
      {super.key,
      required this.label,
      this.onPressed,
      this.variant = KayanButtonVariant.primary,
      this.loading = false,
      this.fullWidth = false});
  final String label;
  final VoidCallback? onPressed;
  final KayanButtonVariant variant;
  final bool loading;
  final bool fullWidth;

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    final style = switch (variant) {
      KayanButtonVariant.primary => FilledButton.styleFrom(
          backgroundColor: colorScheme.primary,
          foregroundColor: colorScheme.onPrimary),
      KayanButtonVariant.secondary => FilledButton.styleFrom(
          backgroundColor: colorScheme.secondaryContainer,
          foregroundColor: colorScheme.onSecondaryContainer),
      KayanButtonVariant.outline =>
        OutlinedButton.styleFrom(foregroundColor: colorScheme.primary),
      KayanButtonVariant.ghost =>
        TextButton.styleFrom(foregroundColor: colorScheme.primary),
      KayanButtonVariant.danger => FilledButton.styleFrom(
          backgroundColor: colorScheme.error,
          foregroundColor: colorScheme.onError),
    };
    final child = loading
        ? const SizedBox(
            width: 18,
            height: 18,
            child: CircularProgressIndicator(strokeWidth: 2))
        : Text(label);
    final button = switch (variant) {
      KayanButtonVariant.outline => OutlinedButton(
          onPressed: loading ? null : onPressed, style: style, child: child),
      KayanButtonVariant.ghost => TextButton(
          onPressed: loading ? null : onPressed, style: style, child: child),
      _ => FilledButton(
          onPressed: loading ? null : onPressed, style: style, child: child),
    };
    return fullWidth ? SizedBox(width: double.infinity, child: button) : button;
  }
}

enum KayanButtonVariant { primary, secondary, outline, ghost, danger }

class KayanCard extends StatelessWidget {
  const KayanCard(
      {super.key,
      required this.child,
      this.variant = KayanCardVariant.standard,
      this.onTap});
  final Widget child;
  final KayanCardVariant variant;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final card = Card(
      elevation: variant == KayanCardVariant.elevated ? 5 : 0,
      color: scheme.surface,
      shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
          side: variant == KayanCardVariant.outlined
              ? BorderSide(color: scheme.outline)
              : BorderSide.none),
      child: Padding(padding: const EdgeInsets.all(20), child: child),
    );
    return onTap == null
        ? card
        : InkWell(
            onTap: onTap, borderRadius: BorderRadius.circular(20), child: card);
  }
}

enum KayanCardVariant { standard, outlined, elevated, interactive }

class KayanField extends StatelessWidget {
  const KayanField(
      {super.key,
      this.label,
      this.hint,
      this.error,
      this.success,
      this.controller,
      this.enabled = true,
      this.obscureText = false});
  final String? label;
  final String? hint;
  final String? error;
  final String? success;
  final TextEditingController? controller;
  final bool enabled;
  final bool obscureText;

  @override
  Widget build(BuildContext context) => TextField(
        controller: controller,
        enabled: enabled,
        obscureText: obscureText,
        decoration: InputDecoration(
          labelText: label,
          hintText: hint,
          errorText: error,
          helperText: success ?? (error == null ? hint : null),
          border: const OutlineInputBorder(),
          focusedBorder: OutlineInputBorder(
              borderSide: BorderSide(
                  color: Theme.of(context).colorScheme.primary, width: 2)),
        ),
      );
}

class KayanStatePanel extends StatelessWidget {
  const KayanStatePanel(
      {super.key,
      required this.state,
      this.title,
      this.description,
      this.action});
  final KayanState state;
  final String? title;
  final String? description;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final values = <KayanState, (String, String, IconData)>{
      KayanState.loading: (
        'Loading',
        'Please wait while we prepare your content.',
        Icons.more_horiz
      ),
      KayanState.empty: (
        'Nothing here yet',
        'New content will appear here when it is available.',
        Icons.inbox_outlined
      ),
      KayanState.error: (
        'Something went wrong',
        'Try again or contact support.',
        Icons.error_outline
      ),
      KayanState.success: (
        'All set',
        'The operation completed successfully.',
        Icons.check_circle_outline
      ),
      KayanState.offline: (
        'You are offline',
        'Check your connection and try again.',
        Icons.cloud_off_outlined
      ),
    };
    final value = values[state]!;
    return Semantics(
        liveRegion: true,
        child: Center(
            child: Column(mainAxisSize: MainAxisSize.min, children: [
          Icon(value.$3, size: 42),
          const SizedBox(height: 12),
          Text(title ?? value.$1,
              style: Theme.of(context).textTheme.titleMedium),
          const SizedBox(height: 6),
          Text(description ?? value.$2, textAlign: TextAlign.center),
          if (action != null) ...[const SizedBox(height: 16), action!]
        ])));
  }
}

enum KayanState { loading, empty, error, success, offline }

class KayanSkeleton extends StatelessWidget {
  const KayanSkeleton({super.key, this.variant = KayanSkeletonVariant.card});
  final KayanSkeletonVariant variant;

  @override
  Widget build(BuildContext context) {
    final size = switch (variant) {
      KayanSkeletonVariant.text => const Size(180, 16),
      KayanSkeletonVariant.avatar => const Size(48, 48),
      KayanSkeletonVariant.card => const Size(double.infinity, 128),
      KayanSkeletonVariant.list => const Size(double.infinity, 48)
    };
    return Semantics(
        label: 'Loading',
        child: SizedBox(
            width: size.width,
            height: size.height,
            child: DecoratedBox(
                decoration: BoxDecoration(
                    color:
                        Theme.of(context).colorScheme.surfaceContainerHighest,
                    borderRadius: BorderRadius.circular(10)))));
  }
}

enum KayanSkeletonVariant { text, avatar, card, list }

class KayanAdaptiveNavigation extends StatelessWidget {
  const KayanAdaptiveNavigation(
      {super.key,
      required this.items,
      required this.activeId,
      this.onChanged,
      this.mode = KayanNavigationMode.auto});
  final List<KayanNavigationItem> items;
  final String activeId;
  final ValueChanged<String>? onChanged;
  final KayanNavigationMode mode;
  @override
  Widget build(BuildContext context) => NavigationBar(
          selectedIndex: items.isEmpty
              ? 0
              : items
                  .indexWhere((item) => item.id == activeId)
                  .clamp(0, items.length - 1)
                  .toInt(),
          onDestinationSelected: (index) => onChanged?.call(items[index].id),
          destinations: [
            for (final item in items)
              NavigationDestination(
                  icon: item.icon ?? const Icon(Icons.circle_outlined),
                  label: item.label)
          ]);
}

class KayanNavigationItem {
  const KayanNavigationItem({required this.id, required this.label, this.icon});
  final String id, label;
  final Widget? icon;
}

enum KayanNavigationMode { auto, rail, bottom }

class KayanSheet extends StatelessWidget {
  const KayanSheet(
      {super.key, required this.title, required this.child, this.onClose});
  final String title;
  final Widget child;
  final VoidCallback? onClose;
  @override
  Widget build(BuildContext context) => SafeArea(
      child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(title,
                          style: Theme.of(context).textTheme.titleLarge),
                      IconButton(
                          tooltip: 'Close',
                          onPressed:
                              onClose ?? () => Navigator.of(context).pop(),
                          icon: const Icon(Icons.close))
                    ]),
                const SizedBox(height: 12),
                child
              ])));
  static Future<T?> show<T>(BuildContext context,
          {required String title, required Widget child}) =>
      showModalBottomSheet<T>(
          context: context,
          isScrollControlled: true,
          builder: (_) => KayanSheet(title: title, child: child));
}

class KayanMetricCard extends StatelessWidget {
  const KayanMetricCard(
      {super.key,
      required this.label,
      required this.value,
      this.change,
      this.trend = KayanMetricTrend.neutral,
      this.icon});
  final String label;
  final String value;
  final String? change;
  final KayanMetricTrend trend;
  final Widget? icon;
  @override
  Widget build(BuildContext context) {
    final color = trend == KayanMetricTrend.positive
        ? Colors.green
        : trend == KayanMetricTrend.negative
            ? Theme.of(context).colorScheme.error
            : Theme.of(context).colorScheme.onSurfaceVariant;
    return Card(
        child: Padding(
            padding: const EdgeInsets.all(20),
            child:
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [Text(label), if (icon != null) icon!]),
              const SizedBox(height: 8),
              Text(value, style: Theme.of(context).textTheme.headlineMedium),
              if (change != null)
                Text(
                    '${trend == KayanMetricTrend.positive ? '↑' : trend == KayanMetricTrend.negative ? '↓' : '•'} $change',
                    style: TextStyle(color: color, fontWeight: FontWeight.w600))
            ])));
  }
}

enum KayanMetricTrend { positive, negative, neutral }

class KayanSwipeConfirm extends StatefulWidget {
  const KayanSwipeConfirm(
      {super.key,
      this.label = 'Slide to confirm',
      this.confirmLabel = 'Confirmed',
      this.onConfirm,
      this.enabled = true});
  final String label, confirmLabel;
  final VoidCallback? onConfirm;
  final bool enabled;
  @override
  State<KayanSwipeConfirm> createState() => _KayanSwipeConfirmState();
}

class _KayanSwipeConfirmState extends State<KayanSwipeConfirm> {
  bool confirmed = false;
  @override
  Widget build(BuildContext context) => Container(
        decoration: BoxDecoration(
          color: confirmed
              ? Colors.green.withValues(alpha: .15)
              : Theme.of(context).colorScheme.secondaryContainer,
          borderRadius: BorderRadius.circular(999),
        ),
        padding: const EdgeInsets.all(4),
        child:
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
          Padding(
              padding: const EdgeInsets.symmetric(horizontal: 12),
              child: Text(confirmed ? widget.confirmLabel : widget.label)),
          IconButton(
              onPressed: !widget.enabled || confirmed
                  ? null
                  : () {
                      setState(() => confirmed = true);
                      widget.onConfirm?.call();
                    },
              icon: Icon(confirmed ? Icons.check : Icons.arrow_forward)),
        ]),
      );
}

class KayanAdaptiveGrid extends StatelessWidget {
  const KayanAdaptiveGrid(
      {super.key,
      required this.children,
      this.minItemWidth = 220,
      this.spacing = 16});
  final List<Widget> children;
  final double minItemWidth, spacing;
  @override
  Widget build(BuildContext context) =>
      LayoutBuilder(builder: (context, constraints) {
        final columns = (constraints.maxWidth / (minItemWidth + spacing))
            .floor()
            .clamp(1, 12)
            .toInt();
        return GridView.count(
            crossAxisCount: columns,
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            crossAxisSpacing: spacing,
            mainAxisSpacing: spacing,
            children: children);
      });
}
