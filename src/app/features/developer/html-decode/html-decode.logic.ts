import { decodeHtmlEntities } from '../../../infrastructure/developer/encoding-helpers';
export function decodeHtml(s: string): string { return decodeHtmlEntities(s); }