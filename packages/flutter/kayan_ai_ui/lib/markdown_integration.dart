import 'package:material_ui/material_ui.dart';
import 'package:flutter_markdown_plus/flutter_markdown_plus.dart';
import 'safety.dart';

class KayanStreamingMarkdownView extends StatelessWidget {
  const KayanStreamingMarkdownView(
      {super.key,
      required this.text,
      this.streaming = false,
      this.statusLabel = 'جارٍ الكتابة',
      this.onOpenLink});
  final String text;
  final bool streaming;
  final String statusLabel;
  final ValueChanged<Uri>? onOpenLink;
  @override
  Widget build(BuildContext context) =>
      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        MarkdownBody(
            data: text,
            selectable: true,
            onTapLink: (text, href, title) {
              final uri = KayanAiSafety.safeHttpsLink(href);
              if (uri != null) onOpenLink?.call(uri);
            }),
        if (streaming)
          Semantics(
              label: statusLabel,
              liveRegion: true,
              child: const LinearProgressIndicator())
      ]);
}
