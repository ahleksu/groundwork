// Rules R1 to R7. Each function is pure: it takes one application record and returns one result.
// It reads no storage and calls no product, so a test needs no Jira site.
import { RULES, REQUIRED_DOCUMENTS, DOCUMENTS } from './rules-data.js';

const has = (v) => v !== undefined && v !== null && v !== '';
const money = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const money2 = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Full years between two 'YYYY-MM-DD' dates.
export function ageOn(birthDate, onDate) {
  const [by, bm, bd] = birthDate.split('-').map(Number);
  const [y, m, d] = onDate.split('-').map(Number);
  return y - by - (m < bm || (m === bm && d < bd) ? 1 : 0);
}

// Standard loan payment formula: equal monthly payments over the term.
export function monthlyPayment(loanAmount, yearlyRate, termYears) {
  const monthlyRate = yearlyRate / 12;
  const months = termYears * 12;
  return (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
}

// Builds one result. status is 'pass', 'fail', 'exempt', or 'incomplete'.
const result = (id, status, math) => ({ id, title: RULES[id].title, status, math, source: RULES[id].source });
const incomplete = (id, what) => result(id, 'incomplete', `Type ${what} first`);

export function r1(record) {
  const { buyer = {} } = record;
  if (!has(buyer.birthDate)) return incomplete('R1', 'the birth date');
  const age = ageOn(buyer.birthDate, record.applicationDate);
  return result('R1', age <= RULES.R1.maxAge ? 'pass' : 'fail', `${age} ≤ ${RULES.R1.maxAge}`);
}

export function r2(record) {
  const { buyer = {}, unit = {} } = record;
  if (!has(buyer.birthDate) || !has(unit.termYears)) return incomplete('R2', 'the birth date and the loan term');
  const age = ageOn(buyer.birthDate, record.applicationDate);
  const term = Number(unit.termYears);
  const { maxTermYears, maxAgeAtEnd } = RULES.R2;
  const ok = term <= maxTermYears && age + term <= maxAgeAtEnd;
  return result('R2', ok ? 'pass' : 'fail', `${term} ≤ ${maxTermYears}, ${age} + ${term} ≤ ${maxAgeAtEnd}`);
}

export function r3(record) {
  const { buyer = {} } = record;
  if (!has(buyer.savingsMonths)) return incomplete('R3', 'the months of savings');
  const months = Number(buyer.savingsMonths);
  if (months >= RULES.R3.minMonths) return result('R3', 'pass', `${months} ≥ ${RULES.R3.minMonths} months`);
  if (buyer.lumpSumPaid) return result('R3', 'pass', `${months} months, a lump sum covers the shortfall`);
  return result('R3', 'fail', `${months} ≥ ${RULES.R3.minMonths} months`);
}

// The ceiling for a unit type and a floor area, or null when the area is under 24 sq m.
export function priceCeiling(unitType, floorArea) {
  const { ceilings, minFloorArea, largeFloorArea } = RULES.R4;
  if (!ceilings[unitType] || floorArea < minFloorArea) return null;
  return ceilings[unitType][floorArea >= largeFloorArea ? 1 : 0];
}

export function r4(record) {
  const { unit = {} } = record;
  if (!has(unit.unitType) || !has(unit.floorArea) || !has(unit.price)) return incomplete('R4', 'the unit type, the floor area, and the price');
  const ceiling = priceCeiling(unit.unitType, Number(unit.floorArea));
  if (ceiling === null) return result('R4', 'fail', `${unit.floorArea} sq m is under ${RULES.R4.minFloorArea} sq m, no ceiling applies`);
  return result('R4', Number(unit.price) <= ceiling ? 'pass' : 'fail', `${money(unit.price)} ≤ ${money(ceiling)}`);
}

export function r5(record) {
  const { buyer = {} } = record;
  if (!has(buyer.buyerType)) return incomplete('R5', 'the buyer type');
  if (buyer.buyerType === 'overseas') return result('R5', 'exempt', 'overseas worker');
  if (!has(buyer.declaredMonthlyIncome) || !has(buyer.location)) return incomplete('R5', 'the income and the location');
  const limit = RULES.R5.limits[buyer.location];
  const income = Number(buyer.declaredMonthlyIncome);
  // The Pag-IBIG page says "below", so an income equal to the limit fails.
  return result('R5', income < limit ? 'pass' : 'fail', `${money(income)} < ${money(limit)}`);
}

export function r6(record) {
  const { buyer = {}, unit = {} } = record;
  if (!has(unit.loanAmount) || !has(unit.termYears) || !has(buyer.declaredMonthlyIncome)) {
    return incomplete('R6', 'the loan amount, the loan term, and the income');
  }
  const income = Number(buyer.declaredMonthlyIncome);
  if (income <= 0 || Number(unit.termYears) <= 0) return result('R6', 'fail', 'income and term must be above zero');
  const payment = monthlyPayment(Number(unit.loanAmount), RULES.R6.yearlyRate, Number(unit.termYears));
  const share = payment / income;
  const percent = (share * 100).toFixed(1);
  return result('R6', share <= RULES.R6.maxShare ? 'pass' : 'fail', `${money2(payment)} ÷ ${money(income)} = ${percent}% ≤ 35%`);
}

// True when a document exists and every one of its values is typed.
export function documentComplete(key, doc) {
  return !!doc && DOCUMENTS[key].fields.every((f) => has(doc[f]));
}

export function r7(record) {
  const { buyer = {}, documents = {} } = record;
  if (!has(buyer.buyerType)) return incomplete('R7', 'the buyer type');
  const missing = REQUIRED_DOCUMENTS[buyer.buyerType].filter((key) => !documentComplete(key, documents[key]));
  if (missing.length === 0) return result('R7', 'pass', 'every required document has its values');
  return result('R7', 'fail', `missing values: ${missing.map((k) => DOCUMENTS[k].label).join(', ')}`);
}

export const allRules = [r1, r2, r3, r4, r5, r6, r7];
