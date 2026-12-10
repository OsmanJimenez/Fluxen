# Meme Generator (`meme-generator`)

Creador clásico de memes con texto superior e inferior estilo Impact blanco con contorno negro, ajuste automático de líneas y exportación local.

## Funcionalidad real

- **Composición en Canvas:** dibuja texto superior e inferior con contorno negro grueso, ajuste automático por palabras (`wrapMemeLines`) y opción de mayúsculas forzadas.
- **Escala proporcional:** el tamaño de fuente se adapta automáticamente al ancho real de la imagen multiplicado por el factor elegido (`0.6×–1.8×`).

## Estructura del Vertical Slice

- `meme-generator.definition.ts` — Registro y carga diferida.
- `meme-generator.logic.ts` — `wrapMemeLines` y `renderMemeImage`.
- `meme-generator.component.ts` / `.html` / `.scss` — Estudio visual de memes.
- `meme-generator.spec.ts` — Pruebas de salto de línea por palabras.

## Limitaciones reales

- Usa la fuente `Impact` / `Arial Black` instalada en el sistema operativo (100 % offline sin fuentes externas).
