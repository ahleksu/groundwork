// Turns the invented buyers of sample-data.js into application records.
import data from './sample-data.js';

const daysBefore = (today, days) => {
  if (days === null || days === undefined) return '';
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
};

// today is 'YYYY-MM-DD'. Each daysBeforeLoad becomes a date counted back from today.
export function sampleRecords(today) {
  return data.buyers.map((b) => {
    const documents = {};
    for (const [key, doc] of Object.entries(b.documents)) {
      if (!doc) { documents[key] = null; continue; }
      const { daysBeforeLoad, ...rest } = doc;
      documents[key] = { ...rest };
      if ('daysBeforeLoad' in doc) documents[key][key === 'businessPermit' ? 'date' : 'documentDate'] = daysBefore(today, daysBeforeLoad);
    }
    return {
      request: b.request,
      markPreQualified: b.markPreQualifiedOnLoad,
      expected: b.expected,
      record: {
        applicationDate: today,
        buyer: { ...b.buyer, source: 'sample' },
        unit: { ...b.unit },
        reservation: { ...b.reservation },
        documents,
        cleared: {},
        result: null,
        newDocument: false,
      },
    };
  });
}
