# Text Shadow Generator (`text-shadow-generator`)

Generador visual multicapa de sombras tipográficas CSS `text-shadow` con presets de extrusión 3D, neo-brutalismo y brillo neón.

## Funcionalidad real

- **Hasta 8 capas acumulables:** permite construir sombras suaves, extrusiones 3D escalonadas o efectos de doble contorno.
- **Controles por capa:** desplazamiento X/Y, desenfoque (`blur`), color y opacidad RGBA.
- **Escenario tipográfico editable:** cambia el texto, tamaño de fuente, color de texto y fondo en tiempo real.
- **Exportación CSS:** copia la declaración `text-shadow: ...;` lista para usar.

## Estructura del Vertical Slice

- `text-shadow-generator.definition.ts` — Definición y carga diferida.
- `text-shadow-generator.logic.ts` — `TEXT_SHADOW_PRESETS`, `buildTextShadowValue` y `buildTextShadowCss`.
- `text-shadow-generator.component.ts` / `.html` / `.scss` — Estudio visual de sombras tipográficas.
- `text-shadow-generator.spec.ts` — Pruebas de generación multicapa y presets.

## Limitaciones reales

- Genera únicamente `text-shadow` CSS estándar; no incluye trazos (`-webkit-text-stroke`) ni degradados de relleno de texto.
