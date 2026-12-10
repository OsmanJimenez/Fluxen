# path/case (`path-case`)

Convierte texto a formato path/case localmente.

## Arquitectura
- `path-case.logic.ts`: función pura `toPathCase` 100% local.
- `path-case.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `path-case.spec.ts`: prueba semántica determinista.
