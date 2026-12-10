import { describe, expect, it } from 'vitest';
import { buildCleanFileName, inferCleanFormat } from './remove-metadata.logic';

describe('remove-metadata.logic', () => {
  it('preserves original format category and appends -clean suffix', () => {
    expect(inferCleanFormat(new File(['a'], 'a.jpg', { type: 'image/jpeg' }))).toBe('jpg');
    expect(inferCleanFormat(new File(['a'], 'a.webp', { type: 'image/webp' }))).toBe('webp');
    expect(inferCleanFormat(new File(['a'], 'a.png', { type: 'image/png' }))).toBe('png');
    expect(buildCleanFileName('vacation.jpg', 'jpg')).toBe('vacation-clean.jpg');
  });
});
