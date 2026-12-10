# dot.case (`dot-case`)

Convierte texto a formato dot.case localmente.

## Arquitectura
- `dot-case.logic.ts`: función pura `toDotCase` 100% local.
- `dot-case.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `dot-case.spec.ts`: prueba semántica determinista.
