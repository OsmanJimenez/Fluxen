import { describe, expect, it } from 'vitest';
import { validateCsvSyntax } from './csv-validator.logic';

describe('csv-validator logic', () => {
  it('detects ragged rows and duplicate headers', () => {
    const rep = validateCsvSyntax('a,a\n1,2\n3');
    expect(rep.valid).toBe(false);
    expect(rep.issues.some((i) => i.message.includes('duplicado'))).toBe(true);
    expect(rep.issues.some((i) => i.message.includes('desalineada'))).toBe(true);
  });
});
