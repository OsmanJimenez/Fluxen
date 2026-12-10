# PascalCase (`pascal-case`)

Convierte texto a formato PascalCase localmente.

## Arquitectura
- `pascal-case.logic.ts`: función pura `toPascalCase` 100% local.
- `pascal-case.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `pascal-case.spec.ts`: prueba semántica determinista.
