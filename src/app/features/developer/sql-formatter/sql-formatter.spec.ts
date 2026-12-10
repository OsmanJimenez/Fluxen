import { describe, expect, it } from 'vitest';
import { formatSql } from './sql-formatter.logic';
describe('sql-formatter logic', () => { it('processes code cleanly', () => { expect(formatSql('select id from users where id=1')).toContain('SELECT'); expect(formatSql('select id from users where id=1')).toContain('\nFROM'); }); });