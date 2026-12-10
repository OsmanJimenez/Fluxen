# Font Pairing (`font-pairing`)

Laboratorio interactivo para probar combinaciones de tipografías de encabezado y cuerpo de texto 100 % offline usando pilas tipográficas nativas y modernas.

## Funcionalidad real

- **5 presets curados:** Editorial Moderno, Producto SaaS, Documentación Técnica, Contraste Didone y Titular Slab.
- **8 pilas tipográficas offline:** Sans-serif, Serif, Slab y Monospace sin dependencias de CDNs externos.
- **Vista previa editable en vivo:** permite editar directamente el título y el párrafo (`contenteditable`), intercambiar fuentes, ajustar tamaños e interlineado y alternar fondo claro/oscuro.
- **Exportación CSS:** genera `:root` (`--font-heading`, `--font-body`) junto con reglas para `h1..h3` y `body`.

## Estructura del Vertical Slice

- `font-pairing.definition.ts` — Definición y ruta lazy.
- `font-pairing.logic.ts` — `FONT_STACKS`, `FONT_PAIR_PRESETS`, `findFontStack` y `buildFontPairingCss`.
- `font-pairing.component.ts` / `.html` / `.scss` — Estudio interactivo de parejas tipográficas.
- `font-pairing.spec.ts` — Pruebas de integridad de presets y generación de CSS.

## Limitaciones reales

- Para garantizar privacidad y operación 100 % offline, utiliza pilas tipográficas del sistema y fuentes locales; no descarga fuentes externas de Google Fonts.
