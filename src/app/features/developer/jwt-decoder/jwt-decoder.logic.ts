import { decodeJwtUnverified } from '../../../infrastructure/developer/crypto-dev-helpers';
export function inspectJwtToken(token: string) {
  try { return { data: decodeJwtUnverified(token), error: null as string | null }; }
  catch (e) { return { data: null, error: e instanceof Error ? e.message : 'JWT inválido' }; }
}