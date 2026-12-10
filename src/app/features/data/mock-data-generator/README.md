# Mock Data Generator (`mock-data-generator`)

Genera registros JSON sintéticos (usuarios con ID, nombre, correo, rol, puntuación y estado) listos para poblar entornos de desarrollo y pruebas.

## Archivos de la slice
- `mock-data-generator.definition.ts`, `mock-data-generator.logic.ts`, `mock-data-generator.component.{ts,html,scss}`, `mock-data-generator.spec.ts`.

## Limitaciones reales
- Utiliza `crypto.getRandomValues` para aleatorización local sin semillas deterministas.
