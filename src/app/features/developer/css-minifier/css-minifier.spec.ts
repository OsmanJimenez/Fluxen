import { describe, expect, it } from 'vitest';
import { minifyCss } from './css-minifier.logic';
describe('css-minifier logic', () => { it('processes code cleanly', () => { expect(minifyCss('/* x */ a { color: red; }')).toBe('a{color:red}'); }); });