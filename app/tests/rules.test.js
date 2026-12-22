import test from 'node:test';
import assert from 'node:assert/strict';
import { r1, r2, r3, r4, r5, r6, r7, monthlyPayment } from '../src/core/rules.js';

const rec = (buyer = {}, unit = {}, documents = {}) => ({ applicationDate: '2026-12-22', buyer, unit, documents });
const status = (result) => result.status;

test('r1 age is 65 or less', () => {
  assert.equal(status(r1(rec({ birthDate: '1992-03-14' }))), 'pass');
  assert.equal(r1(rec({ birthDate: '1992-03-14' })).math, '34 ≤ 65');
  assert.equal(status(r1(rec({ birthDate: '1960-01-01' }))), 'fail');
});

test('r2 term is 30 or less and age plus term is 70 or less', () => {
  assert.equal(status(r2(rec({ birthDate: '1992-03-14' }, { termYears: 30 }))), 'pass');
  assert.equal(status(r2(rec({ birthDate: '1981-02-14' }, { termYears: 30 }))), 'fail');
  assert.equal(status(r2(rec({ birthDate: '1992-03-14' }, { termYears: 31 }))), 'fail');
});

test('r3 savings are 12 months or a lump sum', () => {
  assert.equal(status(r3(rec({ savingsMonths: 18 }))), 'pass');
  assert.equal(status(r3(rec({ savingsMonths: 8, lumpSumPaid: false }))), 'fail');
  assert.equal(status(r3(rec({ savingsMonths: 8, lumpSumPaid: true }))), 'pass');
});

test('r4 price is at or under the ceiling', () => {
  assert.equal(status(r4(rec({}, { unitType: 'houseAndLot', floorArea: 27, price: 950000 }))), 'pass');
  assert.equal(status(r4(rec({}, { unitType: 'houseAndLot', floorArea: 25, price: 900000 }))), 'fail');
  assert.equal(status(r4(rec({}, { unitType: 'houseAndLot', floorArea: 20, price: 500000 }))), 'fail');
});

test('r5 income is below the limit or the buyer is overseas', () => {
  assert.equal(status(r5(rec({ buyerType: 'local', location: 'outside', declaredMonthlyIncome: 30000 }))), 'pass');
  assert.equal(status(r5(rec({ buyerType: 'selfEmployed', location: 'NCR', declaredMonthlyIncome: 52000 }))), 'fail');
  assert.equal(status(r5(rec({ buyerType: 'local', location: 'NCR', declaredMonthlyIncome: 47855.82 }))), 'fail');
  assert.equal(status(r5(rec({ buyerType: 'overseas', declaredMonthlyIncome: 90000 }))), 'exempt');
});

test('r6 payment is 35 percent of income or less', () => {
  const pass = r6(rec({ declaredMonthlyIncome: 28000 }, { loanAmount: 950000, termYears: 30 }));
  assert.equal(pass.status, 'pass');
  assert.equal(pass.math, '4,005.24 ÷ 28,000 = 14.3% ≤ 35%');
  assert.equal(status(r6(rec({ declaredMonthlyIncome: 10000 }, { loanAmount: 950000, termYears: 30 }))), 'fail');
});

test('r7 every required document has its values', () => {
  const id = { name: 'A B', birthDate: '1990-01-01', idType: 'passport', idNumber: 'P1234567A' };
  const proof = { kind: 'payslip', employer: 'Lakeview Garments', grossMonthlyIncome: 30000, documentDate: '2026-11-22' };
  assert.equal(status(r7(rec({ buyerType: 'local' }, {}, { governmentId: id, proofOfIncome: proof }))), 'pass');
  assert.equal(status(r7(rec({ buyerType: 'local' }, {}, { governmentId: id, proofOfIncome: { ...proof, employer: '' } }))), 'fail');
});

test('a rule with a missing value is incomplete, not passed', () => {
  assert.equal(status(r1(rec())), 'incomplete');
  assert.equal(status(r6(rec())), 'incomplete');
});

test('monthly payment matches the Pag-IBIG page', () => {
  assert.equal(monthlyPayment(950000, 0.03, 30).toFixed(2), '4005.24');
  assert.equal(monthlyPayment(844440, 0.03, 30).toFixed(2), '3560.19');
  assert.equal(monthlyPayment(1800000, 0.03, 30).toFixed(2), '7588.87');
});
