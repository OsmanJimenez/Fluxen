# Sprite Sheet Generator (`sprite-sheet-generator`)

Empaqueta múltiples iconos o fotogramas en una única hoja PNG transparente y genera automáticamente sus clases CSS (`background-position`) y el atlas JSON.

## Funcionalidad real

- **Empaquetado en cuadrícula:** calcula coordenadas `x/y` por celda con padding configurable y dibuja el PNG con canal alfa intacto.
- **Código listo para producción:** genera `.sprite-*` en CSS y metadatos `{ meta, frames }` en JSON.
- **Paquete ZIP:** descarga `spritesheet.png`, `spritesheet.css` y `spritesheet.json` juntos.

## Estructura del Vertical Slice

- `sprite-sheet-generator.definition.ts` — Registro y carga diferida.
- `sprite-sheet-generator.logic.ts` — `sanitizeSpriteClassName`, `computeSpritePositions`, `formatSpriteCss`, `generateSpriteSheet` y `buildSpriteZip`.
- `sprite-sheet-generator.component.ts` / `.html` / `.scss` — Vista previa de hoja + visor CSS/JSON.
- `sprite-sheet-generator.spec.ts` — Pruebas de coordenadas de atlas y generación CSS.

## Limitaciones reales

- Empaqueta usando celdas uniformes del tamaño máximo entre los fotogramas cargados (no aplica *bin packing* irregular).
