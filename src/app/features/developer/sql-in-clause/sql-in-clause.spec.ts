import { describe, expect, it } from 'vitest';
import { buildSqlInClause } from './sql-in-clause.logic';
describe('sql-in-clause logic', () => {
  it('escapes quotes and generates SQL IN clause', () => {
    expect(buildSqlInClause("O'Reilly\nAda", true)).toBe("IN ('O''Reilly', 'Ada')");
    expect(buildSqlInClause('1, 2, 3', false)).toBe('IN (1, 2, 3)');
  });
});