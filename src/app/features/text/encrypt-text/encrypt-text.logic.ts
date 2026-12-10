import { encryptTextAesGcm } from '../../../infrastructure/text/aes-text-crypto';
export async function encryptMessage(plaintext: string, password: string): Promise<string> {
  return encryptTextAesGcm(plaintext, password);
}
