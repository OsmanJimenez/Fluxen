import { convertArbitraryBase } from '../../../infrastructure/developer/encoding-helpers';
export function convertNumberBases(value: string, fromBase: number, toBase: number) {
  try {
    return {
      target: convertArbitraryBase(value, fromBase, toBase),
      bin: convertArbitraryBase(value, fromBase, 2),
      oct: convertArbitraryBase(value, fromBase, 8),
      dec: convertArbitraryBase(value, fromBase, 10),
      hex: convertArbitraryBase(value, fromBase, 16),
      error: null as string | null,
    };
  } catch (e) {
    return { target: '', bin: '', oct: '', dec: '', hex: '', error: e instanceof Error ? e.message : 'Error' };
  }
}