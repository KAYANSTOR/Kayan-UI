import 'package:flutter_test/flutter_test.dart';
import 'package:flutter/material.dart';
import '../lib/main.dart';

void main() {
  testWidgets('showcase boots', (tester) async {
    await tester.pumpWidget(const KayanShowcaseApp());
    expect(find.text('Kayan UI Showcase'), findsOneWidget);
  });
}
