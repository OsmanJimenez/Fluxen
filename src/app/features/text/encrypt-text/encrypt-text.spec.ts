import { describe, expect, it } from 'vitest';
import { decryptTextAesGcm } from '../../../infrastructure/text/aes-text-crypto';
import { encryptMessage } from './encrypt-text.logic';

describe('encrypt-text logic', () => {
  it('encrypts text with AES-256-GCM and random salt/IV so two runs differ yet decrypt identically', async () => {
    const c1 = await encryptMessage('Secreto 123', 'clave-fuerte');
    const c2 = await encryptMessage('Secreto 123', 'clave-fuerte');
    expect(c1).not.toBe(c2);
    expect(await decryptTextAesGcm(c1, 'clave-fuerte')).toBe('Secreto 123');
  });
});
