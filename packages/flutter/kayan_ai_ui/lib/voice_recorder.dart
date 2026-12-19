import 'dart:async';
import 'dart:typed_data';
import 'package:flutter/foundation.dart';

import 'audio_integration.dart' show KayanAudioInput, KayanDeviceAudioInput;
import 'voice_types.dart' show KayanVoiceState;

/// Local in-memory recorder. The host owns permissions and platform setup.
/// It never uploads or persists microphone bytes.
class KayanVoiceRecorder extends ChangeNotifier {
  KayanVoiceRecorder(
      {KayanAudioInput? input, this.maxDuration = const Duration(seconds: 60)})
      : _input = input ?? KayanDeviceAudioInput() {
    if (maxDuration <= Duration.zero ||
        maxDuration > const Duration(minutes: 5))
      throw ArgumentError.value(maxDuration, 'maxDuration');
  }
  final KayanAudioInput _input;
  final Duration maxDuration;
  final BytesBuilder _bytes = BytesBuilder(copy: true);
  StreamSubscription<Uint8List>? _subscription;
  Timer? _timer;
  KayanVoiceState _state = KayanVoiceState.idle;
  bool _closed = false;
  KayanVoiceState get state => _state;
  Uint8List? takeRecording() => _bytes.isEmpty ? null : _bytes.takeBytes();
  void _set(KayanVoiceState value) {
    _state = value;
    if (!_closed) notifyListeners();
  }

  Future<void> start() async {
    if (_closed || _state == KayanVoiceState.recording) return;
    _set(KayanVoiceState.requestingPermission);
    if (!await _input.hasPermission()) {
      _set(KayanVoiceState.denied);
      return;
    }
    try {
      final stream = await _input.start();
      if (_closed) {
        await _input.cancel();
        return;
      }
      _set(KayanVoiceState.recording);
      _subscription = stream.listen((data) => _bytes.add(data),
          onError: (_) => unawaited(cancel()));
      _timer = Timer(maxDuration, () => unawaited(stop()));
    } catch (_) {
      _set(KayanVoiceState.error);
    }
  }

  Future<void> stop() async {
    if (_state != KayanVoiceState.recording) return;
    _set(KayanVoiceState.stopping);
    _timer?.cancel();
    _timer = null;
    try {
      await _input.stop();
      await _subscription?.cancel();
      _subscription = null;
      _set(KayanVoiceState.idle);
    } catch (_) {
      await cancel();
    }
  }

  Future<void> cancel() async {
    _timer?.cancel();
    _timer = null;
    try {
      await _input.cancel();
    } finally {
      await _subscription?.cancel();
      _subscription = null;
      _bytes.clear();
      _set(KayanVoiceState.idle);
    }
  }

  @override
  void dispose() {
    _closed = true;
    unawaited(cancel());
    unawaited(_input.dispose());
    super.dispose();
  }
}
