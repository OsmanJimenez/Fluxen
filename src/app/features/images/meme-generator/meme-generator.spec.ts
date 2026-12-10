import { describe, expect, it } from 'vitest';
import { wrapMemeLines } from './meme-generator.logic';

describe('meme-generator.logic', () => {
  it('wraps long meme captions cleanly into multiple lines without splitting words', () => {
    const lines = wrapMemeLines('THIS IS A VERY LONG CLASSIC MEME CAPTION TEXT', 18);
    expect(lines.length).toBeGreaterThanOrEqual(3);
    expect(lines.join(' ')).toBe('THIS IS A VERY LONG CLASSIC MEME CAPTION TEXT');
    expect(wrapMemeLines('   ')).toEqual([]);
  });
});
