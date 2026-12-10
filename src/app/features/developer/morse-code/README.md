# Morse Code Translator (`morse-code`)

Traduce texto al código Morse internacional y viceversa.

## Arquitectura
- `morse-code.logic.ts`: funciones puras `encodeMorse` y `decodeMorse`.
- `morse-code.component.{ts,html,scss}`: interfaz bidireccional con intercambio directo.
- `morse-code.spec.ts`: prueba de ida y vuelta (round-trip).
