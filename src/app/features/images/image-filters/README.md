# Image Filters (`image-filters`)

Aplicador de 7 estilos fotográficos cinematográficos (`Noir`, `Warm`, `Matte`, `Cool Cinema`, `Vintage`, `Vivid` y `Faded`) con control de intensidad mediante procesamiento real de píxeles en Canvas.

## Funcionalidad real

- **7 perfiles de etalonaje:** transforma píxeles RGBA con interpolación lineal de intensidad (`0–100%`).
- **Previsualización real:** genera y muestra el resultado exacto antes de exportar.

## Estructura del Vertical Slice

- `image-filters.definition.ts` — Registro y carga diferida.
- `image-filters.logic.ts` — `FILM_LOOK_PRESETS`, `applyFilmLookToRgba` y `renderFilmLookImage`.
- `image-filters.component.ts` / `.html` / `.scss` — Estudio de filtros fotográficos.
- `image-filters.spec.ts` — Pruebas de etalonaje `noir`, `warm` e intensidad `0%`.

## Limitaciones reales

- Aplica un perfil de película a la vez; para ajustes manuales de brillo/contraste/saturación utiliza `photo-editor`.
