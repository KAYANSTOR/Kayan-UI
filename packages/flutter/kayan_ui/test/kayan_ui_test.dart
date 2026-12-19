import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kayan_ui/kayan_ui.dart';

void main() {
  testWidgets('renders foundation components', (tester) async {
    await tester
        .pumpWidget(const MaterialApp(home: KayanButton(label: 'Save')));
    expect(find.text('Save'), findsOneWidget);
    await tester.pumpWidget(
        const MaterialApp(home: KayanStatePanel(state: KayanState.empty)));
    expect(find.text('Nothing here yet'), findsOneWidget);
  });
}
