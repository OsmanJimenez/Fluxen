import { describe, expect, it } from 'vitest';
import { generateLoremIpsum } from './lorem-ipsum.logic';
describe('lorem-ipsum logic', () => {
  it('generates exact paragraph and word counts', () => {
    expect(generateLoremIpsum('paragraphs', 3).split('\n\n')).toHaveLength(3);
    expect(generateLoremIpsum('words', 12).split(/\s+/)).toHaveLength(12);
  });
});
