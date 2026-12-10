import { describe, expect, it } from 'vitest';
import { formatHashtags } from './hashtag-formatter.logic';

describe('hashtag-formatter logic', () => {
  it('converts phrases into unique #CamelCase hashtags, strips accents, and counts duplicates', () => {
    const res = formatHashtags('diseño web, Diseño Web; #open source!\nprivacidad local', {
      caseStyle: 'camel',
      stripAccents: true,
      deduplicate: true,
      maxTags: 30,
    });

    expect(res.tags).toEqual(['#DisenoWeb', '#OpenSource', '#PrivacidadLocal']);
    expect(res.duplicateCount).toBe(1);
    expect(res.output).toBe('#DisenoWeb #OpenSource #PrivacidadLocal');
  });
});
