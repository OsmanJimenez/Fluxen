# Encrypt Text (`encrypt-text`)

Cifra mensajes de texto localmente con **AES-256-GCM** y derivación de clave **PBKDF2-SHA256** (100 000 iteraciones, salt de 16 bytes e IV aleatorio de 12 bytes) mediante Web Crypto API.

## Archivos de la slice
- `encrypt-text.definition.ts`, `encrypt-text.logic.ts`, `encrypt-text.component.{ts,html,scss}`, `encrypt-text.spec.ts`.

## Limitaciones reales
- Si pierdes la contraseña no es posible recuperar el mensaje; compatible directamente con `decrypt-text`.
