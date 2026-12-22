// The real Forge storage. Tests pass a fake object with the same five functions.
import { kvs, WhereConditions } from '@forge/kvs';

export const store = {
  get: (key) => kvs.get(key),
  set: (key, value) => kvs.set(key, value),
  // The secret store adds encryption. A query cannot list its values.
  getSecret: (key) => kvs.getSecret(key),
  setSecret: (key, value) => kvs.setSecret(key, value),
  // Every plain value whose key starts with the prefix.
  async list(prefix) {
    const values = [];
    let cursor;
    do {
      let query = kvs.query().where('key', WhereConditions.beginsWith(prefix)).limit(100);
      if (cursor) query = query.cursor(cursor);
      const page = await query.getMany();
      values.push(...page.results.map((r) => r.value));
      cursor = page.nextCursor;
    } while (cursor);
    return values;
  },
};
