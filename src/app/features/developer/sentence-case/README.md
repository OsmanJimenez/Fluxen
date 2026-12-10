# Sentence case (`sentence-case`)

Convierte texto a formato Sentence case localmente.

## Arquitectura
- `sentence-case.logic.ts`: función pura `toSentenceCase` 100% local.
- `sentence-case.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `sentence-case.spec.ts`: prueba semántica determinista.
