import { describe, expect, it } from 'vitest';
import { buildCsvStudioPreview } from './csv-studio.logic';

describe('csv-studio logic', () => {
  it('parses CSV and filters preview rows by query', () => {
    const res = buildCsvStudioPreview('a,b\nuno,1\ndos,2', 'dos');
    expect(res.headers).toEqual(['a', 'b']);
    expect(res.rows).toEqual([['dos', '2']]);
  });
});
