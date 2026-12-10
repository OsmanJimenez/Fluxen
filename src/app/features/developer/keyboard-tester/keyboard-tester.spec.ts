import { describe, expect, it } from 'vitest';
import { formatKeyEvent } from './keyboard-tester.logic';
describe('keyboard-tester logic', () => {
  it('formats modifier + key combinations cleanly', () => {
    const r = formatKeyEvent({ key: 'k', code: 'KeyK', ctrlKey: true, altKey: false, shiftKey: false, metaKey: false });
    expect(r.combo).toBe('Ctrl + k');
  });
});