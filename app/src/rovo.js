// The four actions of the Groundwork agent. Each one only reads. The agent explains and decides nothing.
import { store } from './backend/store.js';
import { jira } from './backend/jira.js';
import * as service from './backend/service.js';

// The request that the staff member has open wins over a key that the model typed, because the model can be wrong.
const issueKeyOf = (payload) => {
  const key = (payload.context && payload.context.jira && payload.context.jira.issueKey) || payload.issueKey;
  if (!key || !/^[A-Z][A-Z0-9_]*-\d+$/.test(key)) throw new Error('Give a request key, for example HA-12.');
  return key;
};
const safe = (fn) => async (payload) => {
  try {
    return await fn(payload);
  } catch (e) {
    return { error: e.message };
  }
};

export const getApplicationStatus = safe((payload) => service.applicationStatus(store, jira, { issueKey: issueKeyOf(payload) }));
export const getBuyerItems = safe((payload) => service.buyerItemsFor(store, jira, { issueKey: issueKeyOf(payload) }));
export const listBlockedApplications = safe(async () => ({ applications: await service.blockedApplications(store, jira) }));
export const getRule = safe(async (payload) => service.ruleInfo({ ruleId: payload.ruleId }));
