# Text ⇄ Octal (`octal-converter`)

Convierte texto UTF-8 a bytes octales y viceversa.

## Arquitectura
- `octal-converter.logic.ts`: funciones puras `textToOctal` y `octalToText`.
- `octal-converter.component.{ts,html,scss}`: interfaz bidireccional con intercambio directo.
- `octal-converter.spec.ts`: prueba de ida y vuelta (round-trip).
