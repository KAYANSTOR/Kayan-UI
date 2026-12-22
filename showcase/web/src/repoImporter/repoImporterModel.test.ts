import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildImportedComponentId,
  importedRecordToResolvedEntry,
  isSafeHttpUrl,
  mergeImportedComponents,
  parseGitHubRepoUrl,
  parseImportedComponents,
  removeImportedComponentById,
  sanitizeImportedComponent,
} from './repoImporterModel';

test('parseGitHubRepoUrl accepts valid HTTPS GitHub repo URLs and rejects unsafe inputs', () => {
  assert.deepEqual(parseGitHubRepoUrl('https://github.com/ibelick/motion-primitives'), {
    owner: 'ibelick',
    repo: 'motion-primitives',
    fullName: 'ibelick/motion-primitives',
    canonicalUrl: 'https://github.com/ibelick/motion-primitives',
  });

  assert.deepEqual(parseGitHubRepoUrl('https://github.com/shadcn-ui/ui.git/'), {
    owner: 'shadcn-ui',
    repo: 'ui',
    fullName: 'shadcn-ui/ui',
    canonicalUrl: 'https://github.com/shadcn-ui/ui',
  });

  // Must reject non-HTTPS, other hosts, credentials, localhost, and missing segments
  assert.equal(parseGitHubRepoUrl('http://github.com/owner/repo'), null);
  assert.equal(parseGitHubRepoUrl('https://evil.com/owner/repo'), null);
  assert.equal(parseGitHubRepoUrl('https://user:pass@github.com/owner/repo'), null);
  assert.equal(parseGitHubRepoUrl('http://127.0.0.1:3000/owner/repo'), null);
  assert.equal(parseGitHubRepoUrl('https://github.com/onlyowner'), null);
  assert.equal(parseGitHubRepoUrl('javascript:alert(1)'), null);
});

test('isSafeHttpUrl allows only http/https schemes', () => {
  assert.equal(isSafeHttpUrl('https://github.com/a/b'), true);
  assert.equal(isSafeHttpUrl('http://example.com'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,<script>'), false);
  assert.equal(isSafeHttpUrl('not-a-url'), false);
});

test('sanitizeImportedComponent enforces safe URLs and builds a valid ResolvedWebEntry', () => {
  const valid = sanitizeImportedComponent({
    name: 'MagneticButton',
    titleAr: 'زر مغناطيسي',
    descriptionAr: 'زر يتفاعل مع مؤشر الفأرة.',
    kind: 'component',
    category: 'primitives',
    section: 'components',
    filePath: 'src/components/MagneticButton.tsx',
    fileUrl: 'https://github.com/acme/ui/blob/abc1234/src/components/MagneticButton.tsx',
    repoFullName: 'acme/ui',
    repoUrl: 'https://github.com/acme/ui',
    commitSha: 'abc1234567890',
    license: 'MIT',
    dependencies: ['react'],
    props: [{ name: 'strength', type: 'number', descriptionAr: 'قوة الجذب' }],
    codeSnippet: '<MagneticButton>جرّب</MagneticButton>',
    synonymsAr: ['مغناطيسي'],
  });

  assert.ok(valid);
  assert.equal(valid.id, buildImportedComponentId('acme/ui', 'MagneticButton'));

  const resolved = importedRecordToResolvedEntry(valid);
  assert.equal(resolved.previewStatus, 'live');
  assert.equal(resolved.section, 'components');
  assert.equal(resolved.record.provenance.license, 'MIT');
  assert.equal(resolved.canCopyCode, true);

  // Reject unsafe fileUrl
  assert.equal(
    sanitizeImportedComponent({
      ...valid,
      fileUrl: 'javascript:alert(1)',
    }),
    null,
  );
});

test('merge, parse, and remove imported components deduplicate by id', () => {
  const first = sanitizeImportedComponent({
    id: 'gh-acme-ui-card',
    name: 'SmartCard',
    titleAr: 'بطاقة ذكية',
    filePath: 'src/SmartCard.tsx',
    fileUrl: 'https://github.com/acme/ui/blob/main/src/SmartCard.tsx',
    repoFullName: 'acme/ui',
    repoUrl: 'https://github.com/acme/ui',
  });
  assert.ok(first);

  const merged = mergeImportedComponents([first], [{ ...first, titleAr: 'بطاقة ذكية محدّثة' }]);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].titleAr, 'بطاقة ذكية محدّثة');

  const reparsed = parseImportedComponents(JSON.stringify([first, first, { bad: true }]));
  assert.equal(reparsed.length, 1);

  assert.equal(removeImportedComponentById(merged, first.id).length, 0);
});
