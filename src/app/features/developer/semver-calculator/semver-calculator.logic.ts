import { compareSemVer, parseSemVer } from '../../../infrastructure/developer/crypto-dev-helpers';
export function computeSemVerOps(v1: string, v2: string) {
  const a = parseSemVer(v1); const b = parseSemVer(v2);
  if (!a) return { error: 'Versión A inválida', cmp: '', nextPatch: '', nextMinor: '', nextMajor: '' };
  const cmp = !b ? 'Versión B inválida' : compareSemVer(a, b) === 0 ? 'Iguales (A = B)' : compareSemVer(a, b) > 0 ? 'A > B' : 'A < B';
  return { error: null as string | null, cmp, nextPatch: `${a.major}.${a.minor}.${a.patch + 1}`, nextMinor: `${a.major}.${a.minor + 1}.0`, nextMajor: `${a.major + 1}.0.0` };
}