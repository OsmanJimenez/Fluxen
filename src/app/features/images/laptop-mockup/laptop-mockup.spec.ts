import { describe, expect, it } from 'vitest';
import { computeLaptopMockupSize } from './laptop-mockup.logic';

describe('laptop-mockup.logic', () => {
  it('adds 24px bezel and 36px metallic base around screenshot dimensions', () => {
    const d = computeLaptopMockupSize(1440, 900, 60);
    expect(d.bezel).toBe(24);
    expect(d.extraBottom).toBe(36);
    expect(d.width).toBe(1440 + 168);
  });
});
