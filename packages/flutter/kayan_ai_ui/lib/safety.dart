/// URL validation helpers shared by AI UI integrations.
abstract final class KayanAiSafety {
  static Uri? safeHttpsLink(String? href) {
    if (href == null || href.contains(RegExp(r'[\x00-\x20\x7f]'))) return null;
    final uri = Uri.tryParse(href);
    return uri == null ||
            uri.scheme != 'https' ||
            uri.host.isEmpty ||
            uri.userInfo.isNotEmpty
        ? null
        : uri;
  }
}
