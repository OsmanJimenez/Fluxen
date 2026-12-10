# Background Generator (`background-generator`)

Generador de fondos de pantalla en alta resolución (Aurora, Lineal, Mesh y Geométrico) con presets para escritorio FHD/QHD, móvil y redes sociales.

## Funcionalidad real

- **4 estilos generativos:** Aurora, Gradiente Lineal, Mesh suave y Bandas Geométricas.
- **Resoluciones hasta 4K (`3840×3840`):** renderiza directamente en Canvas y exporta como PNG, WebP o JPG.

## Estructura del Vertical Slice

- `background-generator.definition.ts` — Registro y carga diferida.
- `background-generator.logic.ts` — `WALLPAPER_PRESETS`, `buildWallpaperPreviewCss` y `renderWallpaperBlob`.
- `background-generator.component.ts` / `.html` / `.scss` — Estudio visual de wallpapers.
- `background-generator.spec.ts` — Pruebas de estilos generativos y presets.

## Limitaciones reales

- Genera composiciones vectoriales/gradientes en Canvas 2D sin texturas fotográficas externas.
