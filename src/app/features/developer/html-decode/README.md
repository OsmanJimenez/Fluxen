# HTML Decoder (`html-decode`)

Decodifica entidades HTML nombradas y numéricas (decimal/hex) a texto.

## Arquitectura
- `html-decode.logic.ts`: función pura `decodeHtml` 100% local.
- `html-decode.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `html-decode.spec.ts`: prueba semántica determinista.
