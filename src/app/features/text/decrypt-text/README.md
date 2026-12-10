# Decrypt Text (`decrypt-text`)

Descifra mensajes `FX1:...` creados con `encrypt-text` verificando integridad autenticada AES-256-GCM mediante Web Crypto API.

## Archivos de la slice
- `decrypt-text.definition.ts`, `decrypt-text.logic.ts`, `decrypt-text.component.{ts,html,scss}`, `decrypt-text.spec.ts`.

## Limitaciones reales
- Rechaza explícitamente contraseñas incorrectas o textos cifrados alterados.
