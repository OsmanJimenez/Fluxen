import { decryptTextAesGcm } from '../../../infrastructure/text/aes-text-crypto';
export async function decryptMessage(payload: string, password: string): Promise<string> {
  return decryptTextAesGcm(payload, password);
}
