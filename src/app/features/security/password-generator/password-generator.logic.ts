import {
  calculateEntropyBits,
  classifyEntropyStrength,
  getSecureRandomInt,
  shuffleSecure,
  StrengthLevel,
} from '../../../infrastructure/security/csprng';

export interface PasswordGeneratorOptions {
  readonly length: number;
  readonly uppercase: boolean;
  readonly lowercase: boolean;
  readonly digits: boolean;
  readonly symbols: boolean;
  readonly excludeAmbiguous: boolean;
  readonly count: number;
}

export interface PasswordBatchResult {
  readonly passwords: readonly string[];
  readonly entropyBits: number;
  readonly strengthLabel: StrengthLevel;
  readonly strengthTone: 'error' | 'warning' | 'info' | 'success';
  readonly poolSize: number;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{}|;:,.<>?';
const AMBIGUOUS = new Set(['0', 'O', 'o', '1', 'l', 'I']);

function stripAmbiguous(chars: string, exclude: boolean): string {
  if (!exclude) return chars;
  return [...chars].filter((c) => !AMBIGUOUS.has(c)).join('');
}

export function generatePasswords(options: PasswordGeneratorOptions): PasswordBatchResult {
  const length = Math.max(4, Math.min(128, Math.floor(options.length)));
  const count = Math.max(1, Math.min(25, Math.floor(options.count)));

  const pools: string[] = [];
  if (options.uppercase) pools.push(stripAmbiguous(UPPER, options.excludeAmbiguous));
  if (options.lowercase) pools.push(stripAmbiguous(LOWER, options.excludeAmbiguous));
  if (options.digits) pools.push(stripAmbiguous(DIGITS, options.excludeAmbiguous));
  if (options.symbols) pools.push(SYMBOLS);

  const activePools = pools.filter((p) => p.length > 0);
  if (activePools.length === 0) {
    throw new Error('Activa al menos un conjunto de caracteres para generar contraseñas.');
  }

  const combined = activePools.join('');
  const passwords: string[] = [];

  for (let n = 0; n < count; n++) {
    const chars: string[] = [];
    // Guarantee at least one character from each enabled set when length permits
    for (const pool of activePools) {
      if (chars.length < length) {
        chars.push(pool[getSecureRandomInt(pool.length)]);
      }
    }
    while (chars.length < length) {
      chars.push(combined[getSecureRandomInt(combined.length)]);
    }
    passwords.push(shuffleSecure(chars).join(''));
  }

  const entropyBits = calculateEntropyBits(length, combined.length);
  const strength = classifyEntropyStrength(entropyBits);

  return {
    passwords,
    entropyBits,
    strengthLabel: strength.label,
    strengthTone: strength.tone,
    poolSize: combined.length,
  };
}
