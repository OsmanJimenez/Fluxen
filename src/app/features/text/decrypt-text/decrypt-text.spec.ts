import { describe, expect, it } from 'vitest';
import { encryptTextAesGcm } from '../../../infrastructure/text/aes-text-crypto';
import { decryptMessage } from './decrypt-text.logic';

describe('decrypt-text logic', () => {
  it('decrypts valid AES-256-GCM payload and rejects wrong password', async () => {
    const enc = await encryptTextAesGcm('Hola mundo', 'pass123');
    expect(await decryptMessage(enc, 'pass123')).toBe('Hola mundo');
    await expect(decryptMessage(enc, 'wrong')).rejects.toThrow(/Contraseña incorrecta/);
  });
});
