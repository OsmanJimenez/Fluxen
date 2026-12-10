import { bytesToHex, getSecureRandomBytes } from '../../../infrastructure/security/csprng';

export type HexFormatStyle = 'plain' | 'prefixed' | 'colon';

export interface RandomHexOptions {
  readonly byteLength: number;
  readonly count: number;
  readonly uppercase: boolean;
  readonly style: HexFormatStyle;
}

export interface RandomHexBatchResult {
  readonly values: readonly string[];
  readonly bitLength: number;
  readonly hexCharCount: number;
}

export function formatHexBytes(
  bytes: Uint8Array,
  uppercase: boolean,
  style: HexFormatStyle,
): string {
  const raw = bytesToHex(bytes, uppercase);
  if (style === 'prefixed') {
    return `0x${raw}`;
  }
  if (style === 'colon') {
    const pairs: string[] = [];
    for (let i = 0; i < raw.length; i += 2) {
      pairs.push(raw.slice(i, i + 2));
    }
    return pairs.join(':');
  }
  return raw;
}

export function generateRandomHexBatch(options: RandomHexOptions): RandomHexBatchResult {
  const byteLength = Math.max(2, Math.min(256, Math.floor(options.byteLength)));
  const count = Math.max(1, Math.min(25, Math.floor(options.count)));
  const values: string[] = [];

  for (let i = 0; i < count; i++) {
    const bytes = getSecureRandomBytes(byteLength);
    values.push(formatHexBytes(bytes, options.uppercase, options.style));
  }

  return {
    values,
    bitLength: byteLength * 8,
    hexCharCount: byteLength * 2,
  };
}
