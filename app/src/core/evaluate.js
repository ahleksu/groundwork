// Runs every rule and every warning on one application and gives the result line.
import { allRules } from './rules.js';
import { singleRecordWarnings, w7, w8 } from './warnings.js';

const sameValues = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// record: one application. others: [{ issueKey, idHashes, refHash }] for W7 and W8.
export function evaluate(record, others = [], hash = (v) => v) {
  const rules = allRules.map((rule) => rule(record));
  const cleared = record.cleared || {};

  const warnings = [...singleRecordWarnings.flatMap((w) => w(record)), ...w7(record, others, hash), ...w8(record, others, hash)].map(
    (w) => {
      // A cleared warning stays cleared only while its two values stay the same.
      const c = cleared[w.key];
      const isCleared = !!c && sameValues(c.values || [], w.values);
      return { ...w, state: isCleared ? 'cleared' : 'open', cleared: isCleared ? { by: c.by, reason: c.reason, at: c.at } : null };
    }
  );

  const failedRules = rules.filter((r) => r.status === 'fail' || r.status === 'incomplete');
  const openWarnings = warnings.filter((w) => w.state === 'open');
  const ready = failedRules.length === 0 && openWarnings.length === 0;
  const preQualified = ready && !!record.result && record.result.status === 'preQualified';

  let summary;
  if (preQualified) summary = 'Pre-qualified';
  else if (ready) summary = 'Ready to mark';
  else {
    const parts = [];
    if (failedRules.length) parts.push(count(failedRules.length, 'rule'));
    if (openWarnings.length) parts.push(count(openWarnings.length, 'warning'));
    summary = `Not ready: ${parts.join(', ')}`;
  }

  return {
    rules,
    warnings,
    ready,
    preQualified,
    summary,
    failedRuleIds: failedRules.map((r) => r.id),
    openWarningIds: [...new Set(openWarnings.map((w) => w.id))],
  };
}
