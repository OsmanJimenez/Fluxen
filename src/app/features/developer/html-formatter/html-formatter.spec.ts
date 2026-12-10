import { describe, expect, it } from 'vitest';
import { formatHtml } from './html-formatter.logic';
describe('html-formatter logic', () => { it('processes code cleanly', () => { expect(formatHtml('<div><p>Hi</p></div>')).toContain('  <p>'); }); });