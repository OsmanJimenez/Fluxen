import { describe, expect, it } from 'vitest';
import { minifySql } from './sql-minifier.logic';
describe('sql-minifier logic', () => { it('processes code cleanly', () => { expect(minifySql('-- hi\nSELECT *\nFROM t')).toBe('SELECT * FROM t'); }); });