// The logic behind every resolver, action, and trigger.
// Each function takes the store and the Jira client as arguments, so a test can pass fake ones.
import { createHash } from 'node:crypto';
import { evaluate } from '../core/evaluate.js';
import { buyerItems } from '../core/buyer-items.js';
import { sampleRecords } from '../core/samples.js';
import { maskId } from '../core/warnings.js';
import { RULES, WARNINGS, SOURCES, DOCUMENTS, BUYER_TYPES, UNIT_TYPES, ID_TYPES } from '../core/rules-data.js';

// Storage layout:
//   secret store  record#<issue key>       the full application record (personal data)
//   plain store   application#<issue key>  { issueKey, idHashes, refHash }, no personal data
//   plain store   sample#<number>          the issue key of one loaded sample buyer
const recordKey = (issueKey) => `record#${issueKey}`;
const indexKey = (issueKey) => `application#${issueKey}`;

// A one-way fingerprint. W7 and W8 compare fingerprints, so they never read another buyer's numbers.
// shortcut: a short ID number can be guessed by hashing every number, add a secret salt before real use.
export const hashValue = (value) =>
  createHash('sha256').update(String(value).toUpperCase().replace(/[^A-Z0-9]/g, '')).digest('hex');

// The fields that a person can save, with the type of each. Anything else in a payload is dropped.
const TYPES = {
  fullName: 'text', birthDate: 'date', buyerType: Object.keys(BUYER_TYPES), householdStaff: 'boolean',
  declaredMonthlyIncome: 'number', savingsMonths: 'number', lumpSumPaid: 'boolean', location: ['NCR', 'outside'],
  unitType: Object.keys(UNIT_TYPES), floorArea: 'number', price: 'number', loanAmount: 'number', termYears: 'number',
  paymentReferenceId: 'text',
  name: 'text', idType: Object.keys(ID_TYPES), idNumber: 'text', kind: ['certificate', 'itr2316', 'payslip', 'contract'],
  employer: 'text', grossMonthlyIncome: 'number', documentDate: 'date', annualIncome: 'number', taxYear: 'number',
  businessName: 'text', date: 'date', employerIdCopyAttached: 'boolean',
};
const SECTIONS = {
  buyer: ['fullName', 'birthDate', 'buyerType', 'householdStaff', 'declaredMonthlyIncome', 'savingsMonths', 'lumpSumPaid', 'location'],
  unit: ['unitType', 'floorArea', 'price', 'loanAmount', 'termYears'],
  reservation: ['paymentReferenceId'],
};

function cleanValue(field, value) {
  const type = TYPES[field];
  if (type === 'boolean') return value === true;
  if (value === undefined || value === null || value === '') return '';
  if (type === 'number') {
    const n = Number(String(value).replace(/,/g, ''));
    return Number.isFinite(n) && n >= 0 ? n : '';
  }
  if (type === 'date') return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
  if (Array.isArray(type)) return type.includes(value) ? value : '';
  return String(value).trim().slice(0, 200);
}
const cleanFields = (fields, values) => Object.fromEntries(fields.map((f) => [f, cleanValue(f, (values || {})[f])]));

const emptyRecord = (issueKey, applicationDate) => ({
  issueKey,
  applicationDate,
  buyer: {},
  unit: {},
  reservation: {},
  documents: { governmentId: null, secondId: null, proofOfIncome: null, itr1701: null, businessPermit: null, overseasProof: null },
  cleared: {},
  result: null,
  newDocument: false,
});

// The portal form saves { fields: [{ key, value }] } or { key: value }. Both become { key: value }.
function portalFacts(value) {
  if (!value || typeof value !== 'object') return null;
  const list = Array.isArray(value) ? value : value.fields;
  const facts = Array.isArray(list) ? Object.fromEntries(list.map((f) => [f.key, f.value])) : value;
  return Object.keys(facts).some((k) => SECTIONS.buyer.includes(k)) ? facts : null;
}

async function save(store, record) {
  const ids = ['governmentId', 'secondId'].map((k) => record.documents[k]).filter((d) => d && d.idNumber);
  const ref = record.reservation.paymentReferenceId;
  await store.setSecret(recordKey(record.issueKey), record);
  await store.set(indexKey(record.issueKey), {
    issueKey: record.issueKey,
    idHashes: ids.map((d) => hashValue(d.idNumber)),
    refHash: ref ? hashValue(ref) : null,
  });
}

// The stored record, or a new one that holds the buyer facts from the portal form. A new one is not saved yet.
async function load(store, jira, issueKey) {
  const issue = await jira.getIssue(issueKey); // throws when the user cannot see the request
  const stored = await store.getSecret(recordKey(issueKey));
  if (stored) return stored;
  const record = emptyRecord(issueKey, issue.created.slice(0, 10));
  const facts = portalFacts(await jira.getPortalFacts(issueKey));
  if (facts) record.buyer = { ...cleanFields(SECTIONS.buyer, facts), source: 'portal', by: issue.reporterId, at: issue.created };
  return record;
}

// Reading needs "can see the request". Writing needs "can edit the request".
async function loadForWrite(store, jira, issueKey) {
  const record = await load(store, jira, issueKey);
  if (!(await jira.canEdit(issueKey))) throw new Error('You need permission to edit this request.');
  return record;
}

const othersOf = async (store, issueKey) => (await store.list('application#')).filter((o) => o.issueKey !== issueKey);

// What the staff panel gets. An ID number shows only its last four characters after a save.
// W7 and W8 name the other request only when the current user can see that request.
async function staffView(store, jira, record) {
  const evaluation = evaluate(record, await othersOf(store, record.issueKey), hashValue);
  const named = evaluation.warnings.filter((w) => w.id === 'W7' || w.id === 'W8');
  const visible = await jira.visibleIssues([...new Set(named.map((w) => w.values[1]))]);
  evaluation.warnings = evaluation.warnings.map(({ values, ...w }) =>
    named.includes(evaluation.warnings.find((x) => x.key === w.key)) && !(values[1] in visible)
      ? { ...w, detail: w.detail.replace(values[1], 'another application') }
      : w
  );
  const shown = JSON.parse(JSON.stringify(record));
  delete shown.cleared; // holds the compared values, which can name a hidden request. The panel reads evaluation.warnings.
  for (const key of ['governmentId', 'secondId']) {
    if (shown.documents[key] && shown.documents[key].idNumber) shown.documents[key].idNumber = maskId(shown.documents[key].idNumber);
  }
  return { record: shown, evaluation };
}

export async function getApplication(store, jira, { issueKey }) {
  return staffView(store, jira, await load(store, jira, issueKey));
}

// section is 'buyer', 'unit', 'reservation', or 'documents.<document key>'. values null removes a document.
export async function saveSection(store, jira, { issueKey, section, values, accountId, now }) {
  const record = await loadForWrite(store, jira, issueKey);
  const stamp = { by: accountId, at: now };
  if (SECTIONS[section]) {
    const source = section === 'buyer' ? { source: 'staff' } : {};
    record[section] = { ...cleanFields(SECTIONS[section], values), ...source, ...stamp };
  } else if (section.startsWith('documents.') && DOCUMENTS[section.slice(10)]) {
    const key = section.slice(10);
    if (values === null) record.documents[key] = null;
    else {
      const cleaned = cleanFields(DOCUMENTS[key].fields, values);
      // The panel sends the masked ID number back when the person did not retype it.
      const before = record.documents[key];
      if (before && String(values.idNumber || '').includes('•')) cleaned.idNumber = before.idNumber;
      record.documents[key] = { ...cleaned, ...stamp };
    }
    record.newDocument = false;
  } else {
    throw new Error('Unknown section');
  }
  record.result = null; // a changed value needs a new decision
  await save(store, record);
  return staffView(store, jira, record);
}

export async function clearWarning(store, jira, { issueKey, warningKey, reason, accountId, now }) {
  const text = String(reason || '').trim().slice(0, 500);
  if (!text) throw new Error('Type a reason to clear a warning.');
  const record = await loadForWrite(store, jira, issueKey);
  const evaluation = evaluate(record, await othersOf(store, issueKey), hashValue);
  const warning = evaluation.warnings.find((w) => w.key === warningKey && w.state === 'open');
  if (!warning) throw new Error('This warning is not open.');
  record.cleared[warningKey] = { by: accountId, reason: text, at: now, values: warning.values };
  await save(store, record);
  return staffView(store, jira, record);
}

export async function markPreQualified(store, jira, { issueKey, accountId, now }) {
  const record = await loadForWrite(store, jira, issueKey);
  const evaluation = evaluate(record, await othersOf(store, issueKey), hashValue);
  if (!evaluation.ready) throw new Error(`The application is not ready. ${evaluation.summary}.`);
  record.result = { status: 'preQualified', by: accountId, at: now };
  await save(store, record);
  return staffView(store, jira, record);
}

// One row for each application that the current user can see in Jira.
export async function listApplications(store, jira, { projectKey } = {}) {
  const index = (await store.list('application#')).filter((o) => !projectKey || o.issueKey.startsWith(`${projectKey}-`));
  const statuses = await jira.visibleIssues(index.map((o) => o.issueKey));
  const rows = [];
  for (const entry of index) {
    if (!(entry.issueKey in statuses)) continue;
    const record = await store.getSecret(recordKey(entry.issueKey));
    if (!record) continue;
    const evaluation = evaluate(record, index.filter((o) => o.issueKey !== entry.issueKey), hashValue);
    rows.push({
      issueKey: entry.issueKey,
      name: record.buyer.fullName || '',
      buyerType: BUYER_TYPES[record.buyer.buyerType] || '',
      status: statuses[entry.issueKey],
      summary: evaluation.summary,
      ready: evaluation.ready,
      preQualified: evaluation.preQualified,
      blockers: [...evaluation.failedRuleIds, ...evaluation.openWarningIds].join(', '),
      newDocument: !!record.newDocument,
    });
  }
  const number = (key) => Number(key.split('-').pop());
  return rows.sort((a, b) => number(a.issueKey) - number(b.issueKey));
}

export const SAMPLE_COUNT = sampleRecords('2026-01-01').length;

// Creates the request and the record of one sample buyer. A second call for the same buyer creates nothing.
export async function loadSample(store, jira, { index, serviceDeskId, requestTypeId, accountId, today, now }) {
  const loaded = await store.get(`sample#${index}`);
  if (loaded) return { issueKey: loaded, created: false };
  const sample = sampleRecords(today)[index];
  if (!sample) throw new Error('No such sample buyer');
  const issueKey = await jira.createRequest({
    serviceDeskId,
    requestTypeId,
    summary: sample.request.summary,
    description: `${sample.request.description}\n\nSample data. This buyer is invented.`,
  });
  const stamp = { by: accountId, at: now };
  const record = { ...sample.record, issueKey };
  for (const key of ['buyer', 'unit', 'reservation']) Object.assign(record[key], stamp);
  for (const doc of Object.values(record.documents)) if (doc) Object.assign(doc, stamp);
  if (sample.markPreQualified) record.result = { status: 'preQualified', ...stamp };
  await save(store, record);
  await store.set(`sample#${index}`, issueKey);
  return { issueKey, created: true };
}

// What the buyer sees in the portal. It has no warning text and no other buyer.
export async function getBuyerView(store, { issueKey }) {
  const record = await store.getSecret(recordKey(issueKey));
  if (!record) return { status: 'We received your request', items: [] };
  const evaluation = evaluate(record, await othersOf(store, issueKey), hashValue);
  return buyerItems(record, evaluation);
}

// --- Rovo actions. They return results and document names. They return no ID number, birth date, or income. ---

const sourceOf = (key) => `${SOURCES[key].name}, ${SOURCES[key].date}`;

export async function applicationStatus(store, jira, { issueKey }) {
  await jira.getIssue(issueKey);
  const record = await store.getSecret(recordKey(issueKey));
  if (!record) return { issueKey, result: 'No values are typed for this request yet.' };
  const evaluation = evaluate(record, await othersOf(store, issueKey), hashValue);
  return {
    issueKey,
    buyerType: BUYER_TYPES[record.buyer.buyerType] || 'not typed',
    result: evaluation.summary,
    rules: evaluation.rules.map((r) => ({ id: r.id, title: r.title, status: r.status, source: sourceOf(r.source) })),
    openWarnings: evaluation.warnings.filter((w) => w.state === 'open').map((w) => ({ id: w.id, title: w.title, source: sourceOf(WARNINGS[w.id].source) })),
    clearedWarnings: evaluation.warnings.filter((w) => w.state === 'cleared').map((w) => ({ id: w.id, title: w.title, reason: w.cleared.reason })),
    note: 'Fixed rules gave this result. A checker decides. A warning is a reason to look and is not a finding of fraud.',
  };
}

export async function buyerItemsFor(store, jira, { issueKey }) {
  await jira.getIssue(issueKey);
  return { issueKey, ...(await getBuyerView(store, { issueKey })) };
}

export async function blockedApplications(store, jira) {
  const rows = await listApplications(store, jira);
  return rows.filter((r) => !r.ready).map((r) => ({ issueKey: r.issueKey, buyerType: r.buyerType, result: r.summary, blockers: r.blockers }));
}

export function ruleInfo({ ruleId }) {
  const id = String(ruleId || '').toUpperCase();
  const item = RULES[id] || WARNINGS[id];
  if (!item) return { error: 'Use a rule ID from R1 to R7 or a warning ID from W1 to W8.' };
  const { title, source, ...values } = item;
  return { id, title, values, source: sourceOf(source), sourceLink: SOURCES[source].url };
}

// A new upload marks the application "New document to check".
export async function markNewDocument(store, { issueKey }) {
  const record = await store.getSecret(recordKey(issueKey));
  if (!record) return false;
  record.newDocument = true;
  await store.setSecret(recordKey(issueKey), record);
  return true;
}
