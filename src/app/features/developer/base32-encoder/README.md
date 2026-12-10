# Base32 Encode / Decode (`base32-encoder`)

Codificador/decodificador RFC 4648 Base32 compatible con secretos TOTP.

## Arquitectura
- `base32-encoder.logic.ts`: funciones puras `encodeBase32Text` y `decodeBase32Text`.
- `base32-encoder.component.{ts,html,scss}`: interfaz bidireccional con intercambio directo.
- `base32-encoder.spec.ts`: prueba de ida y vuelta (round-trip).
