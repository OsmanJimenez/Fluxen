import { describe, expect, it } from 'vitest';
import { convertJsonToSqlInserts } from './json-to-sql.logic';

describe('json-to-sql logic', () => {
  it('generates SQL INSERT statements with proper null, boolean, number, and string escaping', () => {
    const sql = convertJsonToSqlInserts(
      JSON.stringify([{ id: 1, name: "O'Neal", ok: true, note: null }]),
      'players',
    );
    expect(sql).toBe("INSERT INTO players (id, name, ok, note) VALUES (1, 'O''Neal', TRUE, NULL);");
  });
});
