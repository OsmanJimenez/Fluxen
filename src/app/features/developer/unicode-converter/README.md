# Unicode Escape Converter (`unicode-converter`)

Convierte texto a secuencias de escape \uXXXX / \u{XXXXX} y viceversa.

## Arquitectura
- `unicode-converter.logic.ts`: funciones puras `toUnicodeEscapes` y `fromUnicodeEscapes`.
- `unicode-converter.component.{ts,html,scss}`: interfaz bidireccional con intercambio directo.
- `unicode-converter.spec.ts`: prueba de ida y vuelta (round-trip).
