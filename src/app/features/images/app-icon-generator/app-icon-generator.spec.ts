import { describe, expect, it } from 'vitest';
import { APP_ICON_SPECS, filterIconSpecs } from './app-icon-generator.logic';

describe('app-icon-generator.logic', () => {
  it('filters iOS and Android icon specifications cleanly', () => {
    expect(filterIconSpecs(true, true)).toHaveLength(APP_ICON_SPECS.length);
    expect(filterIconSpecs(true, false).every((s) => s.platform === 'iOS')).toBe(true);
    expect(filterIconSpecs(false, true).every((s) => s.platform === 'Android')).toBe(true);
    expect(filterIconSpecs(false, false)).toHaveLength(0);
  });
});
