import { applyCharMap, SMALL_CAPS_MAP } from '../../../infrastructure/text/unicode-maps';
export function toSmallCapsUnicode(text: string): string { return applyCharMap(text, SMALL_CAPS_MAP); }
