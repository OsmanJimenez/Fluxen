import { base64DecodeUtf8, base64EncodeUtf8 } from '../../../infrastructure/developer/encoding-helpers';
export function encodeBase64(t: string): string { return base64EncodeUtf8(t); }
export function decodeBase64(b: string): string { return base64DecodeUtf8(b); }