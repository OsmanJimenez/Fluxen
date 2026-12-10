import { applyCharMap, BUBBLE_MAP } from '../../../infrastructure/text/unicode-maps';
export function toBubbleUnicode(text: string): string { return applyCharMap(text, BUBBLE_MAP); }
