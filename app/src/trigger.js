// Runs when a file is added to a request. It marks the application "New document to check". It reads no file.
import { store } from './backend/store.js';
import { jira } from './backend/jira.js';
import { markNewDocument } from './backend/service.js';

export async function onAttachment(event) {
  const issueId = event.attachment && event.attachment.issueId;
  if (!issueId) return;
  const issueKey = await jira.issueKeyById(issueId);
  if (issueKey) await markNewDocument(store, { issueKey });
}
