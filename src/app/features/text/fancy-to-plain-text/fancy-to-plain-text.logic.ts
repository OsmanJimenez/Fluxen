import { normalizeFancyUnicodeToPlain } from '../../../infrastructure/text/unicode-maps';
export function convertFancyToPlain(text: string): string { return normalizeFancyUnicodeToPlain(text); }
