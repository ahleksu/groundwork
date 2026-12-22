// Every call to Jira is here. Calls "as the user" make Jira check that user's permissions.
import api, { route } from '@forge/api';

const APP_UUID = 'feb82aeb-1b83-4ea0-906c-9585fd36c7f1'; // the UUID part of app.id in manifest.yml

const read = async (response, what) => {
  if (!response.ok) throw new Error(`${what} failed with status ${response.status}`);
  return response.json();
};
const headers = { Accept: 'application/json', 'Content-Type': 'application/json' };

export const jira = {
  // Throws when the current user cannot see the request.
  async getIssue(issueKey) {
    const issue = await read(await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}?fields=created,reporter`, { headers }), 'Read of the request');
    return { key: issue.key, created: issue.fields.created, reporterId: issue.fields.reporter ? issue.fields.reporter.accountId : null };
  },

  // The buyer facts that the Groundwork form in the portal saved, or null.
  async getPortalFacts(issueKey) {
    const response = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}/properties/${APP_UUID}`, { headers });
    if (!response.ok) return null;
    return (await response.json()).value || null;
  },

  // The requests among issueKeys that the current user can see, with the Jira status of each.
  // A bulk read, because a search misses requests that were created seconds ago.
  async visibleIssues(issueKeys) {
    const out = {};
    for (let i = 0; i < issueKeys.length; i += 100) { // Jira reads at most 100 at a time
      const body = JSON.stringify({ issueIdsOrKeys: issueKeys.slice(i, i + 100), fields: ['status'] });
      const response = await api.asUser().requestJira(route`/rest/api/3/issue/bulkfetch`, { method: 'POST', headers, body });
      const found = await read(response, 'Read of the requests');
      for (const issue of found.issues) out[issue.key] = issue.fields.status.name;
    }
    return out;
  },

  async listServiceDesks() {
    const desks = await read(await api.asUser().requestJira(route`/rest/servicedeskapi/servicedesk?limit=50`, { headers }), 'List of service projects');
    const out = [];
    for (const d of desks.values) {
      const types = await read(await api.asUser().requestJira(route`/rest/servicedeskapi/servicedesk/${d.id}/requesttype?limit=50`, { headers }), 'List of request types');
      out.push({ id: d.id, name: d.projectName, key: d.projectKey, requestTypes: types.values.map((t) => ({ id: t.id, name: t.name })) });
    }
    return out;
  },

  // True when the current user can edit the request. Every write needs this.
  async canEdit(issueKey) {
    const response = await api.asUser().requestJira(route`/rest/api/3/mypermissions?issueKey=${issueKey}&permissions=EDIT_ISSUES`, { headers });
    if (!response.ok) return false;
    return (await response.json()).permissions.EDIT_ISSUES.havePermission === true;
  },

  // Creates one request as the current user, so Jira checks that this user can raise it in that project.
  async createRequest({ serviceDeskId, requestTypeId, summary, description }) {
    const body = { serviceDeskId, requestTypeId, requestFieldValues: { summary, description } };
    const response = await api.asUser().requestJira(route`/rest/servicedeskapi/request`, { method: 'POST', headers, body: JSON.stringify(body) });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Jira did not create the request (status ${response.status}). Choose a request type that needs only a summary and a description. ${text.slice(0, 300)}`);
    }
    return (await response.json()).issueKey;
  },

  async issueKeyById(issueId) {
    const response = await api.asApp().requestJira(route`/rest/api/3/issue/${issueId}?fields=created`, { headers });
    return response.ok ? (await response.json()).key : null;
  },
};
