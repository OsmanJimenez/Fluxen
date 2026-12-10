# Hex Encoder (`hex-encoder`)

Codifica texto UTF-8 a bytes hexadecimales.

## Arquitectura
- `hex-encoder.logic.ts`: función pura `encodeHexUtf8` 100% local.
- `hex-encoder.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `hex-encoder.spec.ts`: prueba semántica determinista.
