# Text ⇄ ASCII Codes (`ascii-converter`)

Convierte caracteres a códigos decimales ASCII/UTF-8 y viceversa.

## Arquitectura
- `ascii-converter.logic.ts`: funciones puras `textToAsciiCodes` y `asciiCodesToText`.
- `ascii-converter.component.{ts,html,scss}`: interfaz bidireccional con intercambio directo.
- `ascii-converter.spec.ts`: prueba de ida y vuelta (round-trip).
