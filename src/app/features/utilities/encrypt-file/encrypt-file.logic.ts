import { encryptBinaryFile } from '../../../infrastructure/utilities/file-crypto';
export async function encryptFilePayload(bytes: Uint8Array, password: string, name: string, type: string): Promise<Uint8Array> {
  return encryptBinaryFile(bytes, password, { name, type, size: bytes.length });
}