import { applyCharMap, BOLD_MAP } from '../../../infrastructure/text/unicode-maps';
export function toBoldUnicode(text: string): string { return applyCharMap(text, BOLD_MAP); }
