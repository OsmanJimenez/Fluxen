import { describe, expect, it } from 'vitest';
import { generateRequestCode } from './httpie-generator.logic';
describe('httpie-generator logic', () => {
  it('generates valid request snippet with headers and body', () => {
    const out = generateRequestCode('POST', 'https://api.test/x', 'Accept: application/json', '{"a":1}');
    expect(out).toContain('https://api.test/x');
  });
});