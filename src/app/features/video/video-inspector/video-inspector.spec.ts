import { describe, expect, it } from 'vitest';
import { inspectVideoFile } from './video-inspector.logic';

describe('video-inspector logic', () => {
  it('exports Mediabunny video metadata inspector', () => {
    expect(typeof inspectVideoFile).toBe('function');
  });
});
