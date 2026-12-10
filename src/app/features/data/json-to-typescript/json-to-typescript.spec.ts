import { describe, expect, it } from 'vitest';
import { generateTypeScriptInterfaces } from './json-to-typescript.logic';

describe('json-to-typescript logic', () => {
  it('generates nested readonly TypeScript interfaces from JSON', () => {
    const ts = generateTypeScriptInterfaces('{"id":1,"profile":{"name":"Ada"}}', 'Account');
    expect(ts).toContain('export interface Account');
    expect(ts).toContain('export interface Profile');
    expect(ts).toContain('readonly id: number;');
  });
});
