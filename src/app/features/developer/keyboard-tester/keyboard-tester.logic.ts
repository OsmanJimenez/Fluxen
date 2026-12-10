export interface KeyCapture { key: string; code: string; ctrl: boolean; alt: boolean; shift: boolean; meta: boolean; combo: string; }
export function formatKeyEvent(e: { key: string; code: string; ctrlKey: boolean; altKey: boolean; shiftKey: boolean; metaKey: boolean }): KeyCapture {
  const mods = [e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.shiftKey && 'Shift', e.metaKey && 'Meta'].filter(Boolean) as string[];
  const combo = [...mods, e.key === ' ' ? 'Space' : e.key].join(' + ');
  return { key: e.key, code: e.code, ctrl: e.ctrlKey, alt: e.altKey, shift: e.shiftKey, meta: e.metaKey, combo };
}