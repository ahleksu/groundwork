// The functions that the staff screens call: the request panel, the setup page, and the queue page.
import Resolver from '@forge/resolver';
import { store } from '../backend/store.js';
import { jira } from '../backend/jira.js';
import * as service from '../backend/service.js';

const resolver = new Resolver();

// Manila time, because the buyers and the staff are in the Philippines.
const manila = () => new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 19) + '+08:00';

// Wraps one function: refuses a caller with no Jira license, and sends an error to the screen as text.
const define = (name, fn) =>
  resolver.define(name, async (req) => {
    try {
      if (req.context.accountType !== 'licensed') throw new Error('Only staff can use this screen.');
      const now = manila();
      return await fn(req, { accountId: req.context.accountId, now, today: now.slice(0, 10) });
    } catch (e) {
      console.error(`${name} failed: ${e.message}`); // the message holds no typed value
      return { error: e.message };
    }
  });

// The request key comes from the context that Jira signs, never from the payload.
const issueKeyOf = (req) => {
  const key = req.context.extension.issue && req.context.extension.issue.key;
  if (!key) throw new Error('Open this screen from a request.');
  return key;
};

define('getApplication', (req) => service.getApplication(store, jira, { issueKey: issueKeyOf(req) }));
define('saveSection', (req, who) =>
  service.saveSection(store, jira, { issueKey: issueKeyOf(req), section: req.payload.section, values: req.payload.values, ...who })
);
define('clearWarning', (req, who) =>
  service.clearWarning(store, jira, { issueKey: issueKeyOf(req), warningKey: req.payload.warningKey, reason: req.payload.reason, ...who })
);
define('markPreQualified', (req, who) => service.markPreQualified(store, jira, { issueKey: issueKeyOf(req), ...who }));
define('listApplications', async (req) => {
  // The queue page lists one project. The page in the Apps menu lists every project that the user can see.
  const project = req.context.extension.project;
  return { rows: await service.listApplications(store, jira, { projectKey: project && project.key }) };
});
define('listServiceDesks', async () => ({ desks: await jira.listServiceDesks(), sampleCount: service.SAMPLE_COUNT }));
define('loadSample', (req, who) =>
  service.loadSample(store, jira, {
    index: Number(req.payload.index),
    serviceDeskId: String(req.payload.serviceDeskId),
    requestTypeId: String(req.payload.requestTypeId),
    ...who,
  })
);

export const handler = resolver.getDefinitions();
