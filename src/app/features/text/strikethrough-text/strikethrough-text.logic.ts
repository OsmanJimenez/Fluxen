import { applyCombiningMark } from '../../../infrastructure/text/unicode-maps';
export function toStrikethroughUnicode(text: string): string { return applyCombiningMark(text, '\u0336'); }
