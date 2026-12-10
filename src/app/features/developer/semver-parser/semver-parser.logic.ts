import { parseSemVer } from '../../../infrastructure/developer/crypto-dev-helpers';
export function inspectSemVer(raw: string) { return parseSemVer(raw); }