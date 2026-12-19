import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kayan_icons/kayan_icons.dart';

void main() {
  testWidgets('renders accessible animated icon', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: KayanAnimatedIcon(selected: true, label: 'Assistant', inactive: KayanIcons.home, active: KayanIcons.assistant)));
    expect(find.bySemanticsLabel('Assistant'), findsOneWidget);
    expect(KayanIcons.search, Icons.search);
  });
}
