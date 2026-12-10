import { decryptBinaryFile } from '../../../infrastructure/utilities/file-crypto';
export async function decryptFilePayload(envelope: Uint8Array, password: string) {
  return decryptBinaryFile(envelope, password);
}