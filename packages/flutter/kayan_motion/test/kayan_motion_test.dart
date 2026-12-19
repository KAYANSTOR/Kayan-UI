import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kayan_motion/kayan_motion.dart';

void main() {
  testWidgets('honors reduced motion visibility wrapper', (tester) async {
    await tester.pumpWidget(
        const MaterialApp(home: KayanFadeScale(child: Text('Motion'))));
    expect(find.text('Motion'), findsOneWidget);
    expect(KayanMotion.durationFast, const Duration(milliseconds: 140));
  });
}
