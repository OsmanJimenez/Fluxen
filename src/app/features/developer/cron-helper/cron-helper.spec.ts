import { describe, expect, it } from 'vitest';
import { explainCronAndNextRuns } from './cron-helper.logic';
describe('cron-helper logic', () => {
  it('computes upcoming cron occurrences deterministically', () => {
    const r = explainCronAndNextRuns('0 * * * *', 3, new Date('2026-01-01T00:00:00Z'));
    expect(r.nextRuns.length).toBe(3);
  });
});