import { bytesToHex } from '../../../infrastructure/developer/encoding-helpers';
export function encodeHexUtf8(t: string): string { return bytesToHex(new TextEncoder().encode(t), ' '); }