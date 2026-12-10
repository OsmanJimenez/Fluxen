import { describe, expect, it } from 'vitest';
import { convertCsvToSql } from './csv-to-sql.logic';

describe('csv-to-sql logic', () => {
  it('generates CREATE TABLE and properly escaped INSERT statements', () => {
    const sql = convertCsvToSql("name,price\nO'Reilly,45", 'books', true);
    expect(sql).toContain('CREATE TABLE books');
    expect(sql).toContain("INSERT INTO books (name, price) VALUES ('O''Reilly', 45);");
  });
});
