import { base64DecodeUtf8 } from '../../../infrastructure/developer/encoding-helpers';
export function decodeBase64Strict(raw: string): string { return raw.trim() ? base64DecodeUtf8(raw) : ''; }