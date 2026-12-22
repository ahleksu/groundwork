// The lines that the buyer sees in the customer portal.
// The buyer sees what to fix. The buyer never sees a warning ID, the warning text, or another buyer.
import { REQUIRED_DOCUMENTS, DOCUMENTS } from './rules-data.js';
import { documentComplete } from './rules.js';

// What each open warning asks the buyer to do. W7 and W8 name another buyer, so they have no line.
const FIXES = {
  W1: () => ['Name on your ID', 'Please confirm it'],
  W2: () => ['Birth date on your ID', 'Please confirm it'],
  W3: () => ['Monthly income', 'Please confirm it'],
  W4: (w) => [DOCUMENTS[w.key.split(':')[1]].label, 'Please send a newer copy'],
  W5: () => ['Certificate of employment', "Add your employer's ID copy"],
  W6: () => ['ID number', 'Please check it'],
};

export function buyerItems(record, evaluation) {
  const buyerType = (record.buyer || {}).buyerType;
  const documents = record.documents || {};
  const items = [];

  for (const key of REQUIRED_DOCUMENTS[buyerType] || []) {
    const received = documentComplete(key, documents[key]);
    items.push({ label: DOCUMENTS[key].label, text: received ? 'Received' : 'Not received yet', state: received ? 'done' : 'todo' });
  }

  const seen = new Set();
  for (const w of evaluation.warnings) {
    if (w.state !== 'open' || !FIXES[w.id]) continue;
    const [label, text] = FIXES[w.id](w);
    if (seen.has(label)) continue;
    seen.add(label);
    items.push({ label, text, state: 'fix' });
  }

  let status = 'We are checking your application';
  if (evaluation.preQualified) status = 'Pre-qualified';
  else if (items.some((i) => i.state !== 'done')) status = 'We need something from you';

  return { status, items };
}
