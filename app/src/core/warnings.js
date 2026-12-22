// Warnings W1 to W8. A warning compares two values and names both.
// A warning is a reason for a person to look. It is not a finding of fraud.
// Each function is pure and returns a list, empty when nothing conflicts.
import { WARNINGS, ID_TYPES, DOCUMENTS } from './rules-data.js';

const has = (v) => v !== undefined && v !== null && v !== '';
const money = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
const normalizeName = (s) => String(s).toLowerCase().split(/\s+/).filter(Boolean).join(' ');

// key identifies one warning on one document, so a person can clear exactly that one.
const warning = (id, key, detail, values) => ({ id, key, title: WARNINGS[id].title, detail, values: values.map(String) });

// The IDs that the buyer gave: the government ID and the optional second ID.
const ids = (record) =>
  ['governmentId', 'secondId'].map((key) => [key, (record.documents || {})[key]]).filter(([, doc]) => !!doc);

// Shows only the last four characters of an ID number.
export const maskId = (idNumber) => {
  const s = String(idNumber || '');
  return s.length <= 4 ? s : '•'.repeat(s.length - 4) + s.slice(-4);
};

// 'YYYY-MM-DD' moved back by a number of calendar months.
export function monthsBefore(date, months) {
  const [y, m, d] = date.split('-').map(Number);
  const moved = new Date(Date.UTC(y, m - 1 - months, 1));
  const lastDay = new Date(Date.UTC(moved.getUTCFullYear(), moved.getUTCMonth() + 1, 0)).getUTCDate();
  moved.setUTCDate(Math.min(d, lastDay));
  return moved.toISOString().slice(0, 10);
}

export function w1(record) {
  const formName = (record.buyer || {}).fullName;
  if (!has(formName)) return [];
  return ids(record)
    .filter(([, doc]) => has(doc.name) && normalizeName(doc.name) !== normalizeName(formName))
    .map(([key, doc]) => warning('W1', `W1:${key}`, `Request form ${formName} · ${DOCUMENTS[key].label} ${doc.name}`, [formName, doc.name]));
}

export function w2(record) {
  const formDate = (record.buyer || {}).birthDate;
  if (!has(formDate)) return [];
  return ids(record)
    .filter(([, doc]) => has(doc.birthDate) && doc.birthDate !== formDate)
    .map(([key, doc]) => warning('W2', `W2:${key}`, `Request form ${formDate} · ${DOCUMENTS[key].label} ${doc.birthDate}`, [formDate, doc.birthDate]));
}

// The monthly income that the buyer's income document shows, with the name of the document.
export function documentIncome(record) {
  const d = record.documents || {};
  if (d.proofOfIncome && has(d.proofOfIncome.grossMonthlyIncome)) return ['Proof of income', Number(d.proofOfIncome.grossMonthlyIncome)];
  if (d.itr1701 && has(d.itr1701.annualIncome)) return ['Tax return', Number(d.itr1701.annualIncome) / 12];
  if (d.overseasProof && has(d.overseasProof.grossMonthlyIncome)) return ['Contract or certificate', Number(d.overseasProof.grossMonthlyIncome)];
  return null;
}

export function w3(record) {
  const declared = Number((record.buyer || {}).declaredMonthlyIncome);
  const found = documentIncome(record);
  if (!declared || !found) return [];
  const [label, income] = found;
  if (Math.abs(declared - income) / declared <= WARNINGS.W3.maxDifference) return [];
  return [warning('W3', 'W3', `Declared ${money(declared)} · ${label} ${money(income)} a month`, [declared, Math.round(income)])];
}

export function w4(record) {
  const d = record.documents || {};
  const out = [];
  const check = (key, doc, months, name) => {
    if (!doc || !has(doc.documentDate)) return;
    const oldest = monthsBefore(record.applicationDate, months);
    if (doc.documentDate < oldest) {
      out.push(warning('W4', `W4:${key}`, `${name} dated ${doc.documentDate} · must be ${oldest} or later`, [doc.documentDate, oldest]));
    }
  };
  if (d.proofOfIncome && d.proofOfIncome.kind === 'payslip') check('proofOfIncome', d.proofOfIncome, WARNINGS.W4.payslipMonths, 'Payslip');
  check('overseasProof', d.overseasProof, WARNINGS.W4.overseasMonths, 'Contract or certificate');
  return out;
}

export function w5(record) {
  const doc = (record.documents || {}).overseasProof;
  const householdStaff = (record.buyer || {}).householdStaff;
  if (!doc || !householdStaff || doc.kind !== 'certificate' || doc.employerIdCopyAttached !== false) return [];
  return [warning('W5', 'W5', 'Certificate of employment · household staff · no copy of the employer ID or passport', ['certificate', 'no copy'])];
}

export function w6(record) {
  return ids(record)
    .filter(([, doc]) => has(doc.idNumber) && ID_TYPES[doc.idType] && !ID_TYPES[doc.idType].pattern.test(doc.idNumber))
    .map(([key, doc]) =>
      warning('W6', `W6:${key}`, `${ID_TYPES[doc.idType].label} ${maskId(doc.idNumber)} · expected ${ID_TYPES[doc.idType].hint}`, [maskId(doc.idNumber), doc.idType])
    );
}

// others is a list of { issueKey, idHashes, refHash } for the other applications.
// hash turns a value into the form that others holds. The tests pass no hash, so values compare as typed.
export function w7(record, others = [], hash = (v) => v) {
  const out = [];
  for (const [key, doc] of ids(record)) {
    if (!has(doc.idNumber)) continue;
    const match = others.find((o) => (o.idHashes || []).includes(hash(doc.idNumber)));
    if (match) out.push(warning('W7', `W7:${key}`, `${DOCUMENTS[key].label} ${maskId(doc.idNumber)} · also on ${match.issueKey}`, [maskId(doc.idNumber), match.issueKey]));
  }
  return out;
}

export function w8(record, others = [], hash = (v) => v) {
  const ref = (record.reservation || {}).paymentReferenceId;
  if (!has(ref)) return [];
  const match = others.find((o) => o.refHash === hash(ref));
  return match ? [warning('W8', 'W8', `Payment reference ${ref} · also on ${match.issueKey}`, [ref, match.issueKey])] : [];
}

export const singleRecordWarnings = [w1, w2, w3, w4, w5, w6];
