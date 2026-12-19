library kayan_ai_ui;

import 'package:material_ui/material_ui.dart';
import 'package:kayan_motion/kayan_motion.dart';
import 'package:kayan_ui/kayan_ui.dart';
import 'voice_types.dart';
export 'markdown_integration.dart' show KayanStreamingMarkdownView;
export 'audio_integration.dart'
    show KayanAudioInput, KayanDeviceAudioInput, KayanVoiceSession;
export 'voice_recorder.dart' show KayanVoiceRecorder;
export 'safety.dart' show KayanAiSafety;

enum KayanAgentState { idle, thinking, writing, listening, success, error }

class KayanAgentOrb extends StatelessWidget {
  const KayanAgentOrb(
      {super.key, required this.state, required this.label, this.onTap});
  final KayanAgentState state;
  final String label;
  final VoidCallback? onTap;
  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final color = switch (state) {
      KayanAgentState.error => scheme.error,
      KayanAgentState.success => scheme.tertiary,
      KayanAgentState.idle => scheme.secondary,
      _ => scheme.primary
    };
    final icon = switch (state) {
      KayanAgentState.thinking => Icons.auto_awesome,
      KayanAgentState.writing => Icons.edit_note,
      KayanAgentState.listening => Icons.mic,
      KayanAgentState.success => Icons.check,
      KayanAgentState.error => Icons.error_outline,
      _ => Icons.chat_bubble_outline
    };
    return Semantics(
        label: label,
        liveRegion: true,
        child: KayanPress(
            onPressed: onTap,
            child: AnimatedContainer(
                duration:
                    KayanMotion.duration(context, KayanMotion.durationStandard),
                width: 64,
                height: 64,
                decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: RadialGradient(
                        colors: [color.withValues(alpha: .65), color])),
                child: Icon(icon, color: scheme.onPrimary))));
  }
}

class KayanStreamingText extends StatelessWidget {
  const KayanStreamingText(
      {super.key,
      required this.text,
      this.streaming = false,
      this.statusLabel = 'جارٍ الكتابة'});
  final String text, statusLabel;
  final bool streaming;
  @override
  Widget build(BuildContext context) =>
      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        SelectableText(text),
        if (streaming)
          Semantics(
              label: statusLabel,
              liveRegion: true,
              child:
                  const SizedBox(width: 28, child: LinearProgressIndicator()))
      ]);
}

class KayanToolCard extends StatelessWidget {
  const KayanToolCard(
      {super.key, required this.title, required this.status, this.details});
  final String title, status;
  final String? details;
  @override
  Widget build(BuildContext context) => KayanCard(
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [
          const Icon(Icons.build_outlined),
          const SizedBox(width: 8),
          Expanded(
              child:
                  Text(title, style: Theme.of(context).textTheme.titleMedium))
        ]),
        Text(status),
        if (details != null) Text(details!)
      ]));
}

class KayanFloatingAssistant extends StatefulWidget {
  const KayanFloatingAssistant(
      {super.key,
      required this.state,
      required this.label,
      required this.onTap});
  final KayanAgentState state;
  final String label;
  final VoidCallback onTap;
  @override
  State<KayanFloatingAssistant> createState() => _KayanFloatingAssistantState();
}

class _KayanFloatingAssistantState extends State<KayanFloatingAssistant> {
  Offset? position;
  @override
  Widget build(BuildContext context) =>
      LayoutBuilder(builder: (context, constraints) {
        final maxX =
            (constraints.maxWidth - 64).clamp(0, double.infinity).toDouble();
        final maxY =
            (constraints.maxHeight - 64).clamp(0, double.infinity).toDouble();
        Offset clamp(Offset p) => Offset(
            p.dx.clamp(0, maxX).toDouble(), p.dy.clamp(0, maxY).toDouble());
        final p = clamp(position ?? Offset(maxX, maxY * .8));
        return Stack(children: [
          Positioned(
              left: p.dx,
              top: p.dy,
              child: GestureDetector(
                  onPanUpdate: (d) =>
                      setState(() => position = clamp(p + d.delta)),
                  child: KayanAgentOrb(
                      state: widget.state,
                      label: widget.label,
                      onTap: widget.onTap)))
        ]);
      });
}

class KayanWaveform extends StatelessWidget {
  const KayanWaveform(
      {super.key,
      required this.samples,
      required this.label,
      this.height = 52});
  final List<double> samples;
  final String label;
  final double height;
  @override
  Widget build(BuildContext context) {
    final reduced = MediaQuery.maybeOf(context)?.disableAnimations == true;
    final recent =
        samples.length > 64 ? samples.sublist(samples.length - 64) : samples;
    return Semantics(
        label: label,
        child: SizedBox(
            height: height,
            width: double.infinity,
            child: CustomPaint(
                painter: _WavePainter(reduced ? const [] : recent,
                    Theme.of(context).colorScheme.primary))));
  }
}

class _WavePainter extends CustomPainter {
  _WavePainter(this.samples, this.color);
  final List<double> samples;
  final Color color;
  @override
  void paint(Canvas canvas, Size size) {
    if (size.isEmpty || !size.isFinite) return;
    final paint = Paint()
      ..color = color
      ..strokeWidth = 2;
    if (samples.isEmpty) {
      canvas.drawLine(Offset(0, size.height / 2),
          Offset(size.width, size.height / 2), paint);
      return;
    }
    final step = size.width / samples.length;
    for (var i = 0; i < samples.length; i++) {
      final v =
          samples[i].isFinite ? samples[i].abs().clamp(0, 1).toDouble() : 0.0;
      final half = 1 + v * (size.height / 2 - 1);
      final x = (i + .5) * step;
      canvas.drawLine(Offset(x, size.height / 2 - half),
          Offset(x, size.height / 2 + half), paint);
    }
  }

  @override
  bool shouldRepaint(covariant _WavePainter oldDelegate) => true;
}

class KayanAgentEvent {
  const KayanAgentEvent(
      {required this.id,
      required this.title,
      required this.status,
      this.details});
  final String id, title, status;
  final String? details;
}

class KayanAgentActivity extends StatelessWidget {
  const KayanAgentActivity(
      {super.key, required this.events, required this.emptyLabel});
  final List<KayanAgentEvent> events;
  final String emptyLabel;
  @override
  Widget build(BuildContext context) => events.isEmpty
      ? Text(emptyLabel)
      : ListView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: events.length,
          itemBuilder: (context, index) {
            final e = events[index];
            return KayanToolCard(
                key: ValueKey(e.id),
                title: e.title,
                status: e.status,
                details: e.details);
          });
}

class KayanChatComposer extends StatelessWidget {
  const KayanChatComposer(
      {super.key,
      required this.controller,
      required this.onSend,
      this.onStop,
      this.onAttach,
      this.onVoice,
      this.streaming = false,
      this.enabled = true,
      this.hint = 'اكتب رسالة',
      this.sendLabel = 'إرسال',
      this.stopLabel = 'إيقاف الرد',
      this.attachLabel = 'إرفاق',
      this.voiceLabel = 'الميكروفون'});
  final TextEditingController controller;
  final ValueChanged<String> onSend;
  final VoidCallback? onStop, onAttach, onVoice;
  final bool streaming, enabled;
  final String hint, sendLabel, stopLabel, attachLabel, voiceLabel;
  @override
  Widget build(BuildContext context) => DecoratedBox(
      decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.surfaceContainer,
          borderRadius: BorderRadius.circular(24),
          border:
              Border.all(color: Theme.of(context).colorScheme.outlineVariant)),
      child: Padding(
          padding: const EdgeInsets.all(8),
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            TextField(
                controller: controller,
                enabled: enabled,
                minLines: 1,
                maxLines: 5,
                decoration: InputDecoration(
                    hintText: hint,
                    border: InputBorder.none,
                    contentPadding: const EdgeInsets.all(12))),
            Row(children: [
              if (onAttach != null)
                IconButton(
                    tooltip: attachLabel,
                    onPressed: enabled ? onAttach : null,
                    icon: const Icon(Icons.add_circle_outline)),
              if (onVoice != null)
                IconButton(
                    tooltip: voiceLabel,
                    onPressed: enabled && !streaming ? onVoice : null,
                    icon: const Icon(Icons.mic_none)),
              const Spacer(),
              ValueListenableBuilder<TextEditingValue>(
                  valueListenable: controller,
                  builder: (context, value, _) => IconButton.filled(
                      tooltip: streaming ? stopLabel : sendLabel,
                      onPressed: !enabled
                          ? null
                          : streaming
                              ? onStop
                              : value.text.trim().isEmpty
                                  ? null
                                  : () => onSend(controller.text.trim()),
                      icon: Icon(
                          streaming ? Icons.stop_rounded : Icons.arrow_upward)))
            ])
          ])));
}

class KayanVoiceControls extends StatelessWidget {
  const KayanVoiceControls(
      {super.key,
      required this.state,
      required this.statusLabel,
      required this.startLabel,
      required this.stopLabel,
      required this.cancelLabel,
      required this.onStart,
      required this.onStop,
      required this.onCancel,
      this.samples = const []});
  final KayanVoiceState state;
  final String statusLabel, startLabel, stopLabel, cancelLabel;
  final VoidCallback onStart, onStop, onCancel;
  final List<double> samples;
  @override
  Widget build(BuildContext context) {
    final recording = state == KayanVoiceState.recording;
    final busy = state == KayanVoiceState.requestingPermission ||
        state == KayanVoiceState.stopping;
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Semantics(liveRegion: true, child: Text(statusLabel)),
      if (recording) KayanWaveform(samples: samples, label: statusLabel),
      Wrap(spacing: 8, children: [
        FilledButton.icon(
            onPressed: busy
                ? null
                : recording
                    ? onStop
                    : onStart,
            icon: Icon(recording ? Icons.stop : Icons.mic),
            label: Text(recording ? stopLabel : startLabel)),
        if (recording)
          OutlinedButton(onPressed: onCancel, child: Text(cancelLabel))
      ])
    ]);
  }
}

class KayanStreamingMarkdown extends StatelessWidget {
  const KayanStreamingMarkdown(
      {super.key,
      required this.text,
      this.streaming = false,
      this.statusLabel = 'جارٍ الكتابة'});
  final String text, statusLabel;
  final bool streaming;
  @override
  Widget build(BuildContext context) =>
      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        SelectableText(text),
        if (streaming)
          Semantics(
              label: statusLabel,
              liveRegion: true,
              child: const LinearProgressIndicator())
      ]);
}
