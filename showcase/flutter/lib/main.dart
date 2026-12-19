import 'package:material_ui/material_ui.dart';
import 'package:kayan_ui/kayan_ui.dart';
import 'package:kayan_motion/kayan_motion.dart';
import 'package:kayan_effects/kayan_effects.dart';
import 'package:kayan_icons/kayan_icons.dart';
import 'package:kayan_ai_ui/kayan_ai_ui.dart';

void main() => runApp(const KayanShowcaseApp());

class KayanShowcaseApp extends StatefulWidget {
  const KayanShowcaseApp({super.key});
  @override
  State<KayanShowcaseApp> createState() => _KayanShowcaseAppState();
}

class _KayanShowcaseAppState extends State<KayanShowcaseApp> {
  ThemeMode mode = ThemeMode.light;
  bool rtl = false;
  bool webReference = false;

  @override
  Widget build(BuildContext context) => MaterialApp(
        debugShowCheckedModeBanner: false,
        themeMode: mode,
        theme: ThemeData(
            colorScheme: ColorScheme.fromSeed(
                seedColor: webReference
                    ? const Color(0xFF7C5CFF)
                    : const Color(0xFF1F3B22)),
            useMaterial3: true,
            fontFamily: 'Tajawal'),
        darkTheme: ThemeData.dark(useMaterial3: true).copyWith(
            colorScheme: ColorScheme.fromSeed(
                seedColor: webReference
                    ? const Color(0xFF7C5CFF)
                    : const Color(0xFF1F3B22),
                brightness: Brightness.dark)),
        home: Directionality(
            textDirection: rtl ? TextDirection.rtl : TextDirection.ltr,
            child: ShowcaseHome(
                onModeChanged: (value) => setState(() => mode = value),
                onRtlChanged: (value) => setState(() => rtl = value),
                onBrandChanged: (value) => setState(() => webReference = value),
                mode: mode,
                rtl: rtl,
                webReference: webReference)),
      );
}

class ShowcaseHome extends StatelessWidget {
  const ShowcaseHome(
      {super.key,
      required this.onModeChanged,
      required this.onRtlChanged,
      required this.onBrandChanged,
      required this.mode,
      required this.rtl,
      required this.webReference});
  final ValueChanged<ThemeMode> onModeChanged;
  final ValueChanged<bool> onRtlChanged;
  final ValueChanged<bool> onBrandChanged;
  final ThemeMode mode;
  final bool rtl;
  final bool webReference;

  @override
  Widget build(BuildContext context) => Scaffold(
        appBar: AppBar(
          title: const Text('Kayan UI Showcase'),
          actions: [
            IconButton(
              tooltip: 'Toggle dark mode',
              onPressed: () => onModeChanged(
                  mode == ThemeMode.dark ? ThemeMode.light : ThemeMode.dark),
              icon: Icon(
                  mode == ThemeMode.dark ? Icons.light_mode : Icons.dark_mode),
            ),
            IconButton(
              tooltip: 'Toggle RTL',
              onPressed: () => onRtlChanged(!rtl),
              icon: const Icon(Icons.format_textdirection_r_to_l),
            ),
          ],
        ),
        body: CustomScrollView(
          slivers: [
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(20, 20, 20, 8),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Foundation components',
                        style: Theme.of(context).textTheme.headlineSmall),
                    const SizedBox(height: 8),
                    Text(
                        'Browse components, variants, states, properties, brands and modes.',
                        style: Theme.of(context).textTheme.bodyMedium),
                    const SizedBox(height: 16),
                    Row(
                      children: [
                        const Text('Brand'),
                        const SizedBox(width: 12),
                        DropdownButton<bool>(
                          value: webReference,
                          items: const [
                            DropdownMenuItem(
                                value: false, child: Text('Kayan Default')),
                            DropdownMenuItem(
                                value: true, child: Text('Web Reference')),
                          ],
                          onChanged: (value) {
                            if (value != null) onBrandChanged(value);
                          },
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
            SliverPadding(
              padding: const EdgeInsets.all(20),
              sliver: SliverList(
                delegate: SliverChildListDelegate([
                  const ButtonGallery(),
                  const SizedBox(height: 24),
                  const CardGallery(),
                  const SizedBox(height: 24),
                  const FieldGallery(),
                  const SizedBox(height: 24),
                  const StateGallery(),
                  const SizedBox(height: 24),
                  const SkeletonGallery(),
                  const SizedBox(height: 24),
                  const ExtendedGallery(),
                  const SizedBox(height: 24),
                  const MotionEffectsGallery(),
                  const SizedBox(height: 24),
                  const AiGallery(),
                ]),
              ),
            ),
          ],
        ),
      );
}

class GallerySection extends StatelessWidget {
  const GallerySection({super.key, required this.title, required this.child});
  final String title;
  final Widget child;
  @override
  Widget build(BuildContext context) => KayanCard(
      variant: KayanCardVariant.outlined,
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(title, style: Theme.of(context).textTheme.titleLarge),
        const SizedBox(height: 16),
        child
      ]));
}

class ButtonGallery extends StatelessWidget {
  const ButtonGallery({super.key});
  @override
  Widget build(BuildContext context) => GallerySection(
      title: 'Button · variants and states',
      child: Wrap(spacing: 8, runSpacing: 12, children: [
        for (final v in KayanButtonVariant.values)
          KayanButton(label: v.name, variant: v),
        const KayanButton(label: 'Loading', loading: true),
        const KayanButton(label: 'Disabled', onPressed: null)
      ]));
}

class CardGallery extends StatelessWidget {
  const CardGallery({super.key});
  @override
  Widget build(BuildContext context) => GallerySection(
      title: 'Card · surfaces',
      child: Column(children: [
        for (final v in KayanCardVariant.values)
          Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: KayanCard(
                  variant: v,
                  onTap: v == KayanCardVariant.interactive ? () {} : null,
                  child: Text('${v.name} card')))
      ]));
}

class FieldGallery extends StatelessWidget {
  const FieldGallery({super.key});
  @override
  Widget build(BuildContext context) => GallerySection(
      title: 'Field · validation states',
      child: const Column(children: [
        KayanField(label: 'Default', hint: 'Enter a value'),
        SizedBox(height: 16),
        KayanField(label: 'Error', error: 'Please enter a valid value.'),
        SizedBox(height: 16),
        KayanField(label: 'Success', success: 'Looks good.'),
        SizedBox(height: 16),
        KayanField(label: 'Disabled', enabled: false)
      ]));
}

class StateGallery extends StatelessWidget {
  const StateGallery({super.key});
  @override
  Widget build(BuildContext context) => GallerySection(
      title: 'State panel · system states',
      child: Column(children: [
        for (final state in KayanState.values)
          Padding(
              padding: const EdgeInsets.only(bottom: 20),
              child:
                  SizedBox(height: 150, child: KayanStatePanel(state: state)))
      ]));
}

class SkeletonGallery extends StatelessWidget {
  const SkeletonGallery({super.key});
  @override
  Widget build(BuildContext context) => GallerySection(
      title: 'Skeleton · loading placeholders',
      child: const Column(children: [
        KayanSkeleton(variant: KayanSkeletonVariant.avatar),
        SizedBox(height: 12),
        KayanSkeleton(variant: KayanSkeletonVariant.text),
        SizedBox(height: 12),
        KayanSkeleton(variant: KayanSkeletonVariant.list),
        SizedBox(height: 12),
        KayanSkeleton(variant: KayanSkeletonVariant.card)
      ]));
}

class ExtendedGallery extends StatefulWidget {
  const ExtendedGallery({super.key});
  @override
  State<ExtendedGallery> createState() => _ExtendedGalleryState();
}

class _ExtendedGalleryState extends State<ExtendedGallery> {
  String active = 'home';
  @override
  Widget build(BuildContext context) => Column(children: [
        GallerySection(
            title: 'Adaptive navigation',
            child: KayanAdaptiveNavigation(
                items: const [
                  KayanNavigationItem(
                      id: 'home',
                      label: 'Home',
                      icon: Icon(Icons.home_outlined)),
                  KayanNavigationItem(
                      id: 'reports',
                      label: 'Reports',
                      icon: Icon(Icons.analytics_outlined)),
                  KayanNavigationItem(
                      id: 'settings',
                      label: 'Settings',
                      icon: Icon(Icons.settings_outlined))
                ],
                activeId: active,
                onChanged: (id) => setState(() => active = id))),
        const SizedBox(height: 16),
        GallerySection(
            title: 'Metric cards and adaptive grid',
            child: KayanAdaptiveGrid(children: const [
              KayanMetricCard(
                  label: 'Revenue',
                  value: '\$24,560',
                  change: '12.4%',
                  trend: KayanMetricTrend.positive),
              KayanMetricCard(
                  label: 'Tickets',
                  value: '184',
                  change: '4.1%',
                  trend: KayanMetricTrend.negative)
            ])),
        const SizedBox(height: 16),
        GallerySection(
            title: 'Sheet and swipe confirm',
            child: Column(children: [
              KayanButton(
                  label: 'Open sheet',
                  onPressed: () => KayanSheet.show(context,
                      title: 'Quick actions',
                      child: const Text('Reusable bottom sheet content.'))),
              const SizedBox(height: 12),
              KayanSwipeConfirm(onConfirm: () {})
            ]))
      ]);
}

class MotionEffectsGallery extends StatelessWidget {
  const MotionEffectsGallery({super.key});
  @override
  Widget build(BuildContext context) => Column(children: [
        GallerySection(
            title: 'Motion · reduced-motion aware',
            child: Column(children: [
              KayanFadeScale(
                  child: KayanCard(
                      variant: KayanCardVariant.outlined,
                      child: const Text('Fade + scale transition'))),
              const SizedBox(height: 12),
              KayanReveal(
                  child: KayanCard(
                      variant: KayanCardVariant.outlined,
                      child: const Text('Reveal transition'))),
              const SizedBox(height: 12),
              KayanPress(
                  onPressed: () {},
                  child: KayanButton(label: 'Press interaction'))
            ])),
        const SizedBox(height: 16),
        GallerySection(
            title: 'Effects · graceful visual layers',
            child: KayanAdaptiveGrid(children: [
              KayanGlass(child: const Text('Glass surface')),
              KayanGlow(
                  child: const SizedBox(
                      height: 72, child: Center(child: Text('Glow')))),
              KayanGradient(
                  child: const SizedBox(
                      height: 72, child: Center(child: Text('Gradient'))))
            ]))
      ]);
}

class AiGallery extends StatefulWidget {
  const AiGallery({super.key});
  @override
  State<AiGallery> createState() => _AiGalleryState();
}

class _AiGalleryState extends State<AiGallery> {
  final controller = TextEditingController();
  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => GallerySection(
      title: 'AI UI · optional host-controlled primitives',
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Wrap(
            spacing: 12,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              const KayanAgentOrb(
                  state: KayanAgentState.thinking, label: 'Assistant'),
              KayanAnimatedIcon(
                  selected: true,
                  label: 'Assistant',
                  inactive: KayanIcons.assistant,
                  active: Icons.auto_awesome)
            ]),
        const SizedBox(height: 12),
        const KayanToolCard(
            title: 'Search tool',
            status: 'Completed',
            details: 'Host-provided activity item'),
        const SizedBox(height: 12),
        KayanStreamingText(text: 'مرحبًا، أنا مساعد Kayan.', streaming: true),
        const SizedBox(height: 12),
        KayanChatComposer(
            controller: controller, onSend: (_) {}, onVoice: () {})
      ]));
}
