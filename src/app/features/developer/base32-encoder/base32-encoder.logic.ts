import { base32Decode, base32Encode } from '../../../infrastructure/developer/encoding-helpers';
export function encodeBase32Text(t: string): string { return base32Encode(new TextEncoder().encode(t)); }
export function decodeBase32Text(b: string): string { return new TextDecoder().decode(base32Decode(b)); }