import { describe, expect, it } from 'vitest';
import { minifyHtml } from './html-minifier.logic';
describe('html-minifier logic', () => { it('processes code cleanly', () => { expect(minifyHtml('<!-- x --><div> <p>a</p> </div>')).toBe('<div><p>a</p></div>'); }); });