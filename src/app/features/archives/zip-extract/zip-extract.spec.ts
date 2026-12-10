import { describe, expect, it } from 'vitest';
import { extractBaseName } from './zip-extract.logic';

describe('zip-extract.logic', () => {
  it('extracts clean filename from nested ZIP paths', () => {
    expect(extractBaseName('assets/img/logo.png')).toBe('logo.png');
    expect(extractBaseName('readme.txt')).toBe('readme.txt');
  });
});
