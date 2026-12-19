import 'dart:async';
import 'dart:typed_data';
import 'package:flutter/foundation.dart';
import 'package:record/record.dart';

abstract interface class KayanAudioInput {
  Future<bool> hasPermission();
  Future<Stream<Uint8List>> start();
  Future<void> stop();
  Future<void> cancel();
  Future<void> dispose();
}

class KayanDeviceAudioInput implements KayanAudioInput {
  final AudioRecorder _recorder = AudioRecorder();
  @override
  Future<bool> hasPermission() => _recorder.hasPermission();
  @override
  Future<Stream<Uint8List>> start() => _recorder.startStream(const RecordConfig(
      encoder: AudioEncoder.pcm16bits, sampleRate: 16000, numChannels: 1));
  @override
  Future<void> stop() async {
    await _recorder.stop();
  }

  @override
  Future<void> cancel() => _recorder.cancel();
  @override
  Future<void> dispose() => _recorder.dispose();
}

/// Host-owned lifecycle boundary. No upload, storage, or background recording.
class KayanVoiceSession extends ChangeNotifier {
  KayanVoiceSession({KayanAudioInput? input})
      : _input = input ?? KayanDeviceAudioInput();
  final KayanAudioInput _input;
  StreamSubscription<Uint8List>? _subscription;
  final BytesBuilder bytes = BytesBuilder(copy: true);
  bool recording = false;
  Future<void> start() async {
    if (recording || !await _input.hasPermission()) return;
    recording = true;
    notifyListeners();
    _subscription = (await _input.start()).listen(bytes.add);
  }

  Future<void> stop() async {
    if (!recording) return;
    await _input.stop();
    await _subscription?.cancel();
    recording = false;
    notifyListeners();
  }

  Future<void> cancel() async {
    await _input.cancel();
    await _subscription?.cancel();
    bytes.clear();
    recording = false;
    notifyListeners();
  }

  @override
  void dispose() {
    unawaited(_subscription?.cancel());
    unawaited(_input.dispose());
    super.dispose();
  }
}
