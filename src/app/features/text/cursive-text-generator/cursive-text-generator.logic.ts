import { applyCharMap, CURSIVE_MAP } from '../../../infrastructure/text/unicode-maps';
export function toCursiveUnicode(text: string): string { return applyCharMap(text, CURSIVE_MAP); }
