import { signJwtHs256 } from '../../../infrastructure/developer/crypto-dev-helpers';
export async function createSignedJwt(payloadJson: string, secret: string): Promise<string> {
  const payload = JSON.parse(payloadJson) as Record<string, unknown>;
  return signJwtHs256({ alg: 'HS256', typ: 'JWT' }, payload, secret);
}