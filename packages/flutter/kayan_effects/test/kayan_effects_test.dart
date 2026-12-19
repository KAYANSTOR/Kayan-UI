import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kayan_effects/kayan_effects.dart';

void main() {
  testWidgets('renders effect surfaces and particles', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: KayanGlass(child: Text('Glass'))));
    expect(find.text('Glass'), findsOneWidget);
    await tester.pumpWidget(const MaterialApp(home: KayanParticles(progress: .5, color: Colors.blue)));
    expect(find.byType(KayanParticles), findsOneWidget);
  });
}
