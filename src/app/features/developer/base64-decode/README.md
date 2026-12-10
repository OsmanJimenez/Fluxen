# Base64 Decoder (`base64-decode`)

Decodifica cadenas Base64 y Base64URL a texto UTF-8 limpio.

## Arquitectura
- `base64-decode.logic.ts`: función pura `decodeBase64Strict` 100% local.
- `base64-decode.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `base64-decode.spec.ts`: prueba semántica determinista.
