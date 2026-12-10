import { escapeHtmlEntities } from '../../../infrastructure/developer/encoding-helpers';
export function encodeHtml(s: string): string { return escapeHtmlEntities(s); }