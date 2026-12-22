// The one function that the buyer's screen in the customer portal can call. It only reads.
import Resolver from '@forge/resolver';
import { store } from '../backend/store.js';
import { getBuyerView } from '../backend/service.js';

const resolver = new Resolver();

resolver.define('getBuyerView', async (req) => {
  // The portal shows this screen only on a request that the customer can open. Jira signs the key in the context.
  const request = req.context.extension.request;
  if (!request || !request.key) return { status: 'We received your request', items: [] };
  return getBuyerView(store, { issueKey: request.key });
});

export const handler = resolver.getDefinitions();
