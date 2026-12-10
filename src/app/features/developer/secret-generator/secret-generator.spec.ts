import { describe, expect, it } from 'vitest';
import { generateSecretKey } from './secret-generator.logic';
describe('secret-generator logic', () => {
  it('generates 256-bit (64 hex char) CSPRNG secret', () => {
    expect(generateSecretKey(32).hex.length).toBe(64);
  });
});