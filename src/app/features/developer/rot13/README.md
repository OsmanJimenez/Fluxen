# ROT13 (`rot13`)

Aplica cifrado simétrico de rotación ROT13 a letras latinas A–Z / a–z.

## Arquitectura
- `rot13.logic.ts`: función pura `applyRot13` 100% local.
- `rot13.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `rot13.spec.ts`: prueba semántica determinista.
