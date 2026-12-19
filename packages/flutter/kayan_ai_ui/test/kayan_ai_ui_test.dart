import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kayan_ai_ui/kayan_ai_ui.dart';

void main() {
  testWidgets('renders AI primitives and validates links', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: KayanStreamingText(text: 'Hello', streaming: true)));
    expect(find.text('Hello'), findsOneWidget);
    expect(KayanAiSafety.safeHttpsLink('https://example.com/path'), isNotNull);
    expect(KayanAiSafety.safeHttpsLink('javascript:alert(1)'), isNull);
  });
}
