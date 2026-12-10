# Text ⇄ Unicode Code Points (`code-point-converter`)

Convierte caracteres a notación U+XXXX y viceversa, incluyendo pares sustitutos y emojis.

## Arquitectura
- `code-point-converter.logic.ts`: funciones puras `textToCodePoints` y `codePointsToText`.
- `code-point-converter.component.{ts,html,scss}`: interfaz bidireccional con intercambio directo.
- `code-point-converter.spec.ts`: prueba de ida y vuelta (round-trip).
