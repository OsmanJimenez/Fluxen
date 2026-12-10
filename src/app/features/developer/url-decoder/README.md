# URL Decoder (`url-decoder`)

Decodifica cadenas percent-encoded con decodeURIComponent.

## Arquitectura
- `url-decoder.logic.ts`: función pura `decodeUrlText` 100% local.
- `url-decoder.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `url-decoder.spec.ts`: prueba semántica determinista.
