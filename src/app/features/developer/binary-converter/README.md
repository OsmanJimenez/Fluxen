# Text ⇄ Binary (`binary-converter`)

Convierte texto UTF-8 a bytes binarios de 8 bits y viceversa.

## Arquitectura
- `binary-converter.logic.ts`: funciones puras `textToBinary` y `binaryToText`.
- `binary-converter.component.{ts,html,scss}`: interfaz bidireccional con intercambio directo.
- `binary-converter.spec.ts`: prueba de ida y vuelta (round-trip).
