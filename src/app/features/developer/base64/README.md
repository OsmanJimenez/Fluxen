# Base64 (`base64`)

Codifica y decodifica Base64 con soporte completo de UTF-8 y Base64URL.

## Arquitectura
- `base64.logic.ts`: funciones puras `encodeBase64` y `decodeBase64`.
- `base64.component.{ts,html,scss}`: interfaz bidireccional con intercambio directo.
- `base64.spec.ts`: prueba de ida y vuelta (round-trip).
