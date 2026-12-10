import { describe, expect, it } from 'vitest';
import { validateXmlStructure } from './xml-validator.logic';
describe('xml-validator logic', () => {
  it('validates balanced XML and detects mismatched closing tags', () => {
    expect(validateXmlStructure('<a><b/></a>').valid).toBe(true);
    expect(validateXmlStructure('<a><b></a>').valid).toBe(false);
  });
});