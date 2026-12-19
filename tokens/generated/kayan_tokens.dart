// Generated foundation output. Do not edit by hand.
// Source: tokens/source/tokens.json

import 'package:flutter/material.dart';

abstract final class KayanSpacing {
  static const xs = 4.0;
  static const sm = 8.0;
  static const md = 16.0;
  static const lg = 24.0;
  static const xl = 32.0;
  static const touchTarget = 48.0;
}

abstract final class KayanRadius {
  static const sm = 8.0;
  static const md = 14.0;
  static const lg = 20.0;
  static const xl = 28.0;
}

abstract final class KayanMotion {
  static const fast = Duration(milliseconds: 140);
  static const standard = Duration(milliseconds: 240);
  static const slow = Duration(milliseconds: 360);
}

abstract final class KayanColors {
  static const kayanPrimary = Color(0xFF1F3B22);
  static const kayanAccent = Color(0xFFF2D600);
  static const webReferencePrimary = Color(0xFF7C5CFF);
  static const webReferenceBackground = Color(0xFF0B1020);
}

ThemeData kayanDefaultLightTheme() => ThemeData(
  colorScheme: ColorScheme.fromSeed(seedColor: KayanColors.kayanPrimary),
  fontFamily: 'Tajawal',
  useMaterial3: true,
);

ThemeData kayanDefaultDarkTheme() => ThemeData(
  colorScheme: ColorScheme.fromSeed(seedColor: KayanColors.kayanPrimary, brightness: Brightness.dark),
  fontFamily: 'Tajawal',
  useMaterial3: true,
);
