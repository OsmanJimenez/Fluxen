import { describe, expect, it } from 'vitest';
import { formatCss } from './css-formatter.logic';
describe('css-formatter logic', () => { it('processes code cleanly', () => { expect(formatCss('a{color:red;margin:0}')).toContain('  color:red;'); }); });