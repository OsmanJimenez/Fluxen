# Hex Decoder (`hex-decoder`)

Decodifica bytes hexadecimales a texto UTF-8.

## Arquitectura
- `hex-decoder.logic.ts`: función pura `decodeHexUtf8` 100% local.
- `hex-decoder.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `hex-decoder.spec.ts`: prueba semántica determinista.
