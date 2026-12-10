# Fancy Text to Plain Text (`fancy-to-plain-text`)

Normaliza texto estilizado con Unicode (negrita matemática, cursiva, burbujas, versalitas, tachado) de vuelta a texto plano legible y accesible.

## Archivos de la slice
- `fancy-to-plain-text.definition.ts`, `fancy-to-plain-text.logic.ts`, `fancy-to-plain-text.component.{ts,html,scss}`, `fancy-to-plain-text.spec.ts`.

## Limitaciones reales
- Aplica descomposición `NFKD` y limpieza de marcas combinadas de tachado/subrayado.
