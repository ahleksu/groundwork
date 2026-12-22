import test from 'node:test';
import assert from 'node:assert/strict';
import { w1, w2, w3, w4, w5, w6, w7, w8 } from '../src/core/warnings.js';

const id = (over = {}) => ({ name: 'Maria Santos', birthDate: '1992-03-14', idType: 'passport', idNumber: 'P1234567A', ...over });
const rec = (buyer = {}, documents = {}, reservation = {}) => ({
  applicationDate: '2026-12-22',
  buyer: { fullName: 'Maria Santos', birthDate: '1992-03-14', ...buyer },
  documents,
  reservation,
});

test('w1 name on the form and the ID', () => {
  assert.equal(w1(rec({}, { governmentId: id({ name: 'maria  santos' }) })).length, 0);
  assert.equal(w1(rec({}, { governmentId: id({ name: 'Maria Santo' }) })).length, 1);
});

test('w2 birth date on the form and the ID', () => {
  assert.equal(w2(rec({}, { governmentId: id() })).length, 0);
  const found = w2(rec({}, { governmentId: id({ birthDate: '1992-03-17' }) }));
  assert.deepEqual(found[0].values, ['1992-03-14', '1992-03-17']);
});

test('w3 declared income and proof of income', () => {
  assert.equal(w3(rec({ declaredMonthlyIncome: 30000 }, { proofOfIncome: { grossMonthlyIncome: 29000 } })).length, 0);
  assert.equal(w3(rec({ declaredMonthlyIncome: 52000 }, { itr1701: { annualIncome: 456000 } })).length, 1);
});

test('w4 payslip within 3 months, overseas proof within 12', () => {
  const payslip = (documentDate) => ({ proofOfIncome: { kind: 'payslip', documentDate } });
  assert.equal(w4(rec({}, payslip('2026-11-15'))).length, 0);
  assert.equal(w4(rec({}, payslip('2026-08-01'))).length, 1);
  assert.equal(w4(rec({}, { overseasProof: { kind: 'contract', documentDate: '2026-01-05' } })).length, 0);
  assert.equal(w4(rec({}, { overseasProof: { kind: 'contract', documentDate: '2025-12-01' } })).length, 1);
});

test('w5 household staff certificate has the employer ID copy', () => {
  const proof = (employerIdCopyAttached) => ({ overseasProof: { kind: 'certificate', employerIdCopyAttached } });
  assert.equal(w5(rec({ householdStaff: true }, proof(true))).length, 0);
  assert.equal(w5(rec({ householdStaff: true }, proof(false))).length, 1);
  assert.equal(w5(rec({ householdStaff: false }, proof(false))).length, 0);
});

test('w6 ID number matches its ID type', () => {
  assert.equal(w6(rec({}, { governmentId: id() })).length, 0);
  assert.equal(w6(rec({}, { governmentId: id({ idNumber: '12345' }) })).length, 1);
  assert.equal(w6(rec({}, { governmentId: id({ idType: 'nationalId', idNumber: '1234-5678-9012-3456' }) })).length, 0);
  assert.equal(w6(rec({}, { governmentId: id({ idType: 'driversLicense', idNumber: 'N01-23-456789' }) })).length, 0);
});

test('w7 ID number is unique', () => {
  const record = rec({}, { governmentId: id() });
  assert.equal(w7(record, [{ issueKey: 'HA-2', idHashes: ['P7654321B'] }]).length, 0);
  const found = w7(record, [{ issueKey: 'HA-2', idHashes: ['P1234567A'] }]);
  assert.equal(found.length, 1);
  assert.ok(!found[0].detail.includes('P1234567A'), 'the detail shows a masked number');
});

test('w8 payment reference is unique', () => {
  const record = rec({}, {}, { paymentReferenceId: 'RES-2026-00417' });
  assert.equal(w8(record, [{ issueKey: 'HA-2', refHash: 'RES-2026-00001' }]).length, 0);
  assert.equal(w8(record, [{ issueKey: 'HA-2', refHash: 'RES-2026-00417' }]).length, 1);
});
