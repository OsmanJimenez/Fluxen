import { applyCharMap, ITALIC_MAP } from '../../../infrastructure/text/unicode-maps';
export function toItalicUnicode(text: string): string { return applyCharMap(text, ITALIC_MAP); }
