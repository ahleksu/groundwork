import test from 'node:test';
import assert from 'node:assert/strict';
import * as service from '../src/backend/service.js';

// A fake store and a fake Jira, so the tests need no site.
const fakes = (portalValue = null) => {
  const plain = new Map();
  const secret = new Map();
  let next = 1;
  return {
    plain,
    secret,
    store: {
      get: async (k) => plain.get(k),
      set: async (k, v) => void plain.set(k, structuredClone(v)),
      getSecret: async (k) => structuredClone(secret.get(k)),
      setSecret: async (k, v) => void secret.set(k, structuredClone(v)),
      list: async (prefix) => [...plain].filter(([k]) => k.startsWith(prefix)).map(([, v]) => v),
    },
    jira: {
      getIssue: async (key) => ({ key, created: '2026-12-22T09:00:00.000+0800', reporterId: 'buyer-1' }),
      getPortalFacts: async () => portalValue,
      visibleIssues: async (keys) => Object.fromEntries(keys.map((k) => [k, 'Open'])),
      createRequest: async () => `HA-${next++}`,
      canEdit: async () => true,
    },
  };
};
const who = { accountId: 'staff-1', now: '2026-12-22T21:00:00+08:00', today: '2026-12-22' };
const loadAll = async (f) => {
  for (let index = 0; index < service.SAMPLE_COUNT; index++) await service.loadSample(f.store, f.jira, { index, serviceDeskId: '1', requestTypeId: '1', ...who });
};

test('sample data loads once and the list shows each expected result', async () => {
  const f = fakes();
  await loadAll(f);
  await loadAll(f);
  const rows = await service.listApplications(f.store, f.jira);
  assert.equal(rows.length, 13);
  const result = Object.fromEntries(rows.map((r) => [r.name, r.summary]));
  assert.equal(result['Maria Santos'], 'Pre-qualified');
  assert.equal(result['Jose Ramirez'], 'Not ready: 1 rule, 1 warning');
  assert.equal(result['Liza Navarro'], 'Not ready: 2 warnings');
  assert.equal(result['Eduardo Pascual'], 'Not ready: 2 warnings');
  assert.equal(result['Rosalinda Tolentino'], 'Ready to mark');
});

test('personal data is only in the secret store', async () => {
  const f = fakes();
  await loadAll(f);
  const plainText = JSON.stringify([...f.plain]);
  for (const word of ['Navarro', '1992-03-14', 'P1234567A', 'RES-2026-00417', '28000']) assert.ok(!plainText.includes(word), word);
  assert.ok(JSON.stringify([...f.secret]).includes('P1234567A'));
});

test('the panel gets a masked ID number and a save keeps the stored one', async () => {
  const f = fakes();
  await loadAll(f);
  const view = await service.getApplication(f.store, f.jira, { issueKey: 'HA-3' });
  const shown = view.record.documents.governmentId;
  assert.equal(shown.idNumber, '•••••567A');
  await service.saveSection(f.store, f.jira, { issueKey: 'HA-3', section: 'documents.governmentId', values: { ...shown, birthDate: '1992-03-14' }, ...who });
  assert.equal(f.secret.get('record#HA-3').documents.governmentId.idNumber, 'P1234567A');
});

test('clear two warnings with a reason, then mark pre-qualified', async () => {
  const f = fakes();
  await loadAll(f);
  const key = { issueKey: 'HA-3', ...who };
  await assert.rejects(service.markPreQualified(f.store, f.jira, key), /not ready/);
  let view = await service.getApplication(f.store, f.jira, key);
  await assert.rejects(service.clearWarning(f.store, f.jira, { ...key, warningKey: view.evaluation.warnings[0].key, reason: ' ' }), /reason/);
  for (const w of view.evaluation.warnings) await service.clearWarning(f.store, f.jira, { ...key, warningKey: w.key, reason: 'Buyer sent the copy.' });
  view = await service.markPreQualified(f.store, f.jira, key);
  assert.equal(view.evaluation.summary, 'Pre-qualified');
  assert.equal(view.record.result.by, 'staff-1');
  // A changed value needs a new decision.
  view = await service.saveSection(f.store, f.jira, { ...key, section: 'unit', values: { ...view.record.unit, termYears: 40 } });
  assert.equal(view.record.result, null);
  assert.deepEqual(view.evaluation.failedRuleIds, ['R2']);
});

test('a save drops unknown fields and wrong types', async () => {
  const f = fakes();
  const view = await service.saveSection(f.store, f.jira, {
    issueKey: 'HA-9', section: 'buyer', ...who,
    values: { fullName: ' Ana Cruz ', buyerType: 'admin', declaredMonthlyIncome: '25,000', birthDate: 'yesterday', role: 'x' },
  });
  assert.deepEqual(
    { ...view.record.buyer, by: undefined, at: undefined },
    { fullName: 'Ana Cruz', birthDate: '', buyerType: '', householdStaff: false, declaredMonthlyIncome: 25000, savingsMonths: '', lumpSumPaid: false, location: '', source: 'staff', by: undefined, at: undefined }
  );
  await assert.rejects(service.saveSection(f.store, f.jira, { issueKey: 'HA-9', section: 'result', values: {}, ...who }), /Unknown section/);
});

test('buyer facts from the portal form fill a new application', async () => {
  const f = fakes({ fields: [{ key: 'fullName', value: 'Ana Cruz' }, { key: 'buyerType', value: 'local' }] });
  const view = await service.getApplication(f.store, f.jira, { issueKey: 'HA-9' });
  assert.equal(view.record.buyer.fullName, 'Ana Cruz');
  assert.equal(view.record.buyer.source, 'portal');
  assert.equal(f.secret.size, 0, 'a view saves nothing');
});

test('the buyer view and the agent get no warning text and no personal number', async () => {
  const f = fakes();
  await loadAll(f);
  const buyer = JSON.stringify(await service.getBuyerView(f.store, { issueKey: 'HA-11' }));
  assert.doesNotMatch(buyer, /warning|HA-12|W7|W8/i);
  const agent = JSON.stringify(await service.applicationStatus(f.store, f.jira, { issueKey: 'HA-3' }));
  for (const word of ['1992', 'P1234567A', '28,000', '28000', 'Navarro']) assert.ok(!agent.includes(word), word);
  assert.match(agent, /W2/);
  assert.equal((await service.blockedApplications(f.store, f.jira)).length, 11);
  assert.equal(service.ruleInfo({ ruleId: 'r5' }).values.limits.NCR, 47855.82);
});

test('a new upload marks the application', async () => {
  const f = fakes();
  await loadAll(f);
  assert.equal(await service.markNewDocument(f.store, { issueKey: 'HA-1' }), true);
  assert.equal(await service.markNewDocument(f.store, { issueKey: 'HA-99' }), false);
  assert.equal((await service.listApplications(f.store, f.jira))[0].newDocument, true);
});

test('a write needs edit permission, and a hidden request is not named', async () => {
  const f = fakes();
  await loadAll(f);
  f.jira.canEdit = async () => false;
  const key = { issueKey: 'HA-13', ...who };
  await assert.rejects(service.markPreQualified(f.store, f.jira, key), /permission to edit/);
  await assert.rejects(service.saveSection(f.store, f.jira, { ...key, section: 'unit', values: {} }), /permission to edit/);
  await assert.rejects(service.clearWarning(f.store, f.jira, { ...key, warningKey: 'W2:governmentId', reason: 'x' }), /permission to edit/);
  assert.equal(f.secret.get('record#HA-13').result, null);

  let view = await service.getApplication(f.store, f.jira, { issueKey: 'HA-11' });
  assert.match(JSON.stringify(view.evaluation.warnings), /also on HA-12/);
  f.jira.visibleIssues = async () => ({});
  view = await service.getApplication(f.store, f.jira, { issueKey: 'HA-11' });
  const text = JSON.stringify(view.evaluation.warnings);
  assert.doesNotMatch(text, /HA-12/);
  assert.match(text, /also on another application/);

  f.jira.visibleIssues = async (keys) => Object.fromEntries(keys.map((k) => [k, {}]));
  f.jira.canEdit = async () => true;
  await service.clearWarning(f.store, f.jira, { issueKey: 'HA-11', warningKey: view.evaluation.warnings.find((w) => w.id === 'W7').key, reason: 'checked', ...who });
  f.jira.visibleIssues = async () => ({});
  view = await service.getApplication(f.store, f.jira, { issueKey: 'HA-11' });
  assert.doesNotMatch(JSON.stringify(view), /HA-12/);
});
