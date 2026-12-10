import { describe, expect, it } from 'vitest';
import { buildSqlInserts } from './sql-insert-generator.logic';
describe('sql-insert-generator logic', () => {
  it('generates batch INSERT statements from JSON array', () => {
    const r = buildSqlInserts('users', '[{"id":1,"name":"Ada"}]');
    expect(r.sql).toBe("INSERT INTO users (id, name) VALUES (1, 'Ada');");
  });
});