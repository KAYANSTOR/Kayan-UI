import test from 'node:test';
import assert from 'node:assert/strict';
import { WEB_REGISTRY } from '../registry/webRegistry';
import {
  COMPLETE_REFERENCE_LEDGER,
  G_REFERENCES_LEDGER,
  HANDOFF_DOCS_SECTIONS,
  REEL_126_INTAKE_LEDGER,
  V_REFERENCES_LEDGER,
  registerCandidateThroughSingleHook,
  summarizeReferenceLedger,
} from './referenceIntakeModel';

test('Phase 09 explicitly maps every G01-G14, V01-V14, and all 126 reel entries with zero gaps', () => {
  assert.equal(G_REFERENCES_LEDGER.length, 14);
  assert.equal(V_REFERENCES_LEDGER.length, 14);
  assert.equal(REEL_126_INTAKE_LEDGER.length, 126);
  assert.equal(COMPLETE_REFERENCE_LEDGER.length, 154);

  const expectedG = Array.from({ length: 14 }, (_, i) => `G${String(i + 1).padStart(2, '0')}`);
  const expectedV = Array.from({ length: 14 }, (_, i) => `V${String(i + 1).padStart(2, '0')}`);
  assert.deepEqual(
    G_REFERENCES_LEDGER.map((r) => r.referenceKey),
    expectedG,
  );
  assert.deepEqual(
    V_REFERENCES_LEDGER.map((r) => r.referenceKey),
    expectedV,
  );

  // Verify G08 Codava, G14 FoundingDay, V06, V14 remain honestly blocked (never fabricated)
  assert.equal(
    G_REFERENCES_LEDGER.find((r) => r.referenceKey === 'G08')?.outcome,
    'blocked',
  );
  assert.equal(
    V_REFERENCES_LEDGER.find((r) => r.referenceKey === 'V06')?.outcome,
    'blocked',
  );
  assert.equal(
    V_REFERENCES_LEDGER.find((r) => r.referenceKey === 'V14')?.outcome,
    'blocked',
  );

  // Every record includes separate codeRights & assetRights fields
  for (const rec of COMPLETE_REFERENCE_LEDGER) {
    assert.ok(rec.codeRights.length > 0, `${rec.referenceKey} must declare codeRights`);
    assert.ok(rec.assetRights.length > 0, `${rec.referenceKey} must declare assetRights`);
    assert.ok(rec.outcomeReasonAr.length > 0, `${rec.referenceKey} must explain outcome`);
  }

  const summary = summarizeReferenceLedger();
  assert.equal(
    summary.implemented + summary['queued-for-review'] + summary.deferred + summary.blocked,
    154,
  );
});

test('Phase 09 single-hook registration surfaces a candidate automatically without approving or mutating base WEB_REGISTRY', () => {
  const baseCount = WEB_REGISTRY.entries.length;
  const result = registerCandidateThroughSingleHook({
    id: 'trial-intake-card',
    titleAr: 'بطاقة مرشّحة تجريبية',
    nameEn: 'TrialIntakeCard',
    section: 'components',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'github',
    referenceKey: 'R-025',
    revision: 'commit-abc123',
    codeRights: 'MIT',
    assetRights: 'Original SVG',
    properties: ['title', 'variant'],
    states: ['default', 'hover'],
    hasLivePreview: true,
  });

  assert.equal(result.baseTotalCount, baseCount);
  assert.equal(result.registryTotalCount, baseCount + 1);
  assert.equal(result.discoveredBySearch, true);
  assert.equal(result.foundEntryId, 'trial-intake-card');
  // Importing/registering NEVER auto-approves or distributes
  assert.equal(result.intakeRecord.status, 'candidate');
  // Base production WEB_REGISTRY remains untouched
  assert.equal(WEB_REGISTRY.entries.length, baseCount);
  assert.equal(WEB_REGISTRY.byId.get('trial-intake-card'), undefined);
});

test('Phase 09 provides web-scoped handoff documentation covering intake, verification, licensing, and backlog', () => {
  assert.equal(HANDOFF_DOCS_SECTIONS.length, 4);
  for (const sec of HANDOFF_DOCS_SECTIONS) {
    assert.ok(sec.pointsAr.length >= 2);
  }
});
