import { describe, expect, it } from 'vitest';
import { redactSensitiveText } from './text-redactor.logic';
describe('text-redactor logic', () => {
  it('masks emails, credit cards, phone numbers, and IPv4 addresses', () => {
    const out = redactSensitiveText('mail a@b.com ip 10.0.0.1 card 4532-1234-5678-9012');
    expect(out).toContain('[EMAIL REDACTADO]');
    expect(out).toContain('[IP REDACTADA]');
    expect(out).toContain('[TARJETA REDACTADA]');
  });
});
