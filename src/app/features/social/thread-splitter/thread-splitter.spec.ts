import { describe, expect, it } from 'vitest';
import { splitIntoThreadPosts } from './thread-splitter.logic';

describe('thread-splitter logic', () => {
  it('splits long text into numbered posts without exceeding the platform character limit', () => {
    const longText = Array.from({ length: 45 }, (_, i) => `palabra${i + 1}`).join(' ');
    const posts = splitIntoThreadPosts(longText, { maxLength: 120, numbering: 'fraction' });

    expect(posts.length).toBeGreaterThan(2);
    for (const post of posts) {
      expect(post.length).toBeLessThanOrEqual(120);
      expect(post.text).toContain(`(${post.index}/${post.total})`);
    }
  });
});
