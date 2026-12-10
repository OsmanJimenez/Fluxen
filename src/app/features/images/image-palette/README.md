# Palette from Image (`image-palette`)

Genera una paleta de tokens de diseño lista para producción (`CSS Custom Properties`, configuración `Tailwind` y `JSON`) a partir de los colores dominantes de cualquier fotografía.

## Funcionalidad real

- **Extracción real en Canvas:** cuantiza los píxeles de la imagen y asigna roles semánticos (`primary`, `secondary`, `accent`, `surface`, `muted`, `contrast`).
- **3 formatos exportables:** `:root { --img-*: #...; }`, bloque `theme.extend.colors` de Tailwind y JSON plano.

## Estructura del Vertical Slice

- `image-palette.definition.ts` — Registro y carga diferida.
- `image-palette.logic.ts` — `extractPaletteFromRgba`, `formatImagePalette` y `extractPaletteFromImageFile`.
- `image-palette.component.ts` / `.html` / `.scss` — Vista de paleta + exportador de código.
- `image-palette.spec.ts` — Pruebas de roles semánticos y formateo CSS/Tailwind/JSON.

## Limitaciones reales

- La asignación de roles se ordena por frecuencia cromática dominante en la fotografía; puedes ajustar la cantidad de tonos (`3–8`).
