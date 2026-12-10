import {
  calculateEntropyBits,
  getSecureRandomInt,
} from '../../../infrastructure/security/csprng';

export interface PinGeneratorOptions {
  readonly digits: number;
  readonly count: number;
  readonly avoidConsecutiveRepeats: boolean;
  readonly avoidSequentialRuns: boolean;
}

export interface PinBatchResult {
  readonly pins: readonly string[];
  readonly entropyBits: number;
}

export function hasSequentialRun(pin: string): boolean {
  if (pin.length < 3) return false;
  for (let i = 0; i <= pin.length - 3; i++) {
    const a = Number(pin[i]);
    const b = Number(pin[i + 1]);
    const c = Number(pin[i + 2]);
    if ((b === a + 1 && c === b + 1) || (b === a - 1 && c === b - 1)) {
      return true;
    }
  }
  return false;
}

function generateSinglePin(
  digits: number,
  avoidConsecutiveRepeats: boolean,
  avoidSequentialRuns: boolean,
): string {
  for (let attempt = 0; attempt < 200; attempt++) {
    let out = '';
    for (let i = 0; i < digits; i++) {
      let next = getSecureRandomInt(10);
      if (avoidConsecutiveRepeats && i > 0) {
        const prev = Number(out[i - 1]);
        while (next === prev) {
          next = getSecureRandomInt(10);
        }
      }
      out += String(next);
    }
    if (!avoidSequentialRuns || !hasSequentialRun(out)) {
      return out;
    }
  }
  // Fallback without sequential filter if constraints are impossible
  let out = '';
  for (let i = 0; i < digits; i++) {
    out += String(getSecureRandomInt(10));
  }
  return out;
}

export function generatePins(options: PinGeneratorOptions): PinBatchResult {
  const digits = Math.max(4, Math.min(16, Math.floor(options.digits)));
  const count = Math.max(1, Math.min(25, Math.floor(options.count)));
  const pins: string[] = [];

  for (let i = 0; i < count; i++) {
    pins.push(
      generateSinglePin(digits, options.avoidConsecutiveRepeats, options.avoidSequentialRuns),
    );
  }

  return {
    pins,
    entropyBits: calculateEntropyBits(digits, 10),
  };
}
