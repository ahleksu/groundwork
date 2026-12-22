import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate } from '../src/core/evaluate.js';
import { buyerItems } from '../src/core/buyer-items.js';
import { sampleRecords } from '../src/core/samples.js';

const samples = sampleRecords('2026-12-22').map((s, i) => ({ ...s, record: { ...s.record, issueKey: `HA-${i + 1}` } }));
const indexOf = (r) => ({
  issueKey: r.issueKey,
  idHashes: [r.documents.governmentId.idNumber],
  refHash: r.reservation.paymentReferenceId,
});
const othersOf = (record) => samples.filter((s) => s.record !== record).map((s) => indexOf(s.record));
const liza = () => structuredClone(samples.find((s) => s.record.buyer.fullName === 'Liza Navarro').record);

test('sample buyers give their expected results', () => {
  assert.equal(samples.length, 13);
  for (const { record, expected, markPreQualified } of samples) {
    const r = markPreQualified ? { ...record, result: { status: 'preQualified' } } : record;
    const e = evaluate(r, othersOf(record));
    const name = record.buyer.fullName;
    assert.deepEqual(e.failedRuleIds, expected.failedRules, `${name} rules`);
    assert.deepEqual(e.openWarningIds.sort(), expected.openWarnings, `${name} warnings`);
    assert.equal(e.summary, expected.listResult, `${name} result`);
    for (const rule of e.rules) if (rule.status !== 'exempt' && rule.id !== 'R7') assert.equal(rule.math, expected.arithmetic[rule.id], `${name} ${rule.id}`);
  }
});

test('a cleared warning opens again when a value changes', () => {
  const record = liza();
  const open = evaluate(record, []).warnings.find((w) => w.id === 'W2');
  record.cleared[open.key] = { by: 'a', reason: 'Buyer sent a corrected form.', at: 'now', values: open.values };
  assert.equal(evaluate(record, []).warnings.find((w) => w.id === 'W2').state, 'cleared');
  record.documents.governmentId.birthDate = '1992-03-18';
  assert.equal(evaluate(record, []).warnings.find((w) => w.id === 'W2').state, 'open');
});

test('a warning blocks the result until a person clears it', () => {
  const record = liza();
  let e = evaluate(record, []);
  assert.equal(e.ready, false);
  for (const w of e.warnings) record.cleared[w.key] = { by: 'a', reason: 'Checked.', at: 'now', values: w.values };
  e = evaluate(record, []);
  assert.equal(e.ready, true);
  assert.equal(e.summary, 'Ready to mark');
});

test('buyer items never show a warning ID or the word warning', () => {
  for (const { record } of samples) {
    const text = JSON.stringify(buyerItems(record, evaluate(record, othersOf(record))));
    assert.doesNotMatch(text, /W[1-8]\b|warning|fraud|HA-\d+/i, record.buyer.fullName);
  }
  const items = buyerItems(liza(), evaluate(liza(), [])).items.map((i) => `${i.label}: ${i.text}`);
  assert.ok(items.includes("Certificate of employment: Add your employer's ID copy"));
  assert.ok(items.includes('Birth date on your ID: Please confirm it'));
});
