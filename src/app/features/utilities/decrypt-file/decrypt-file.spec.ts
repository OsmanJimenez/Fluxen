import { describe, expect, it } from 'vitest';
import { encryptBinaryFile } from '../../../infrastructure/utilities/file-crypto';
import { decryptFilePayload } from './decrypt-file.logic';
describe('decrypt-file logic', () => {
  it('rejects wrong password with authentication error', async () => {
    const enc = await encryptBinaryFile(new Uint8Array([7, 8, 9]), 'good', { name: 'a.txt', type: 'text/plain', size: 3 });
    await expect(decryptFilePayload(enc, 'bad')).rejects.toThrow();
  });
});