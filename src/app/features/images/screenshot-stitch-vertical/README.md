# Stitch Screenshots (Vertical) (`screenshot-stitch-vertical`)

Une dos o más capturas de pantalla de arriba hacia abajo en una sola imagen vertical continua, con controles para reordenar `↑`/`↓` antes de exportar.

## Funcionalidad real

- **Reordenamiento vertical:** permite mover cada captura arriba o abajo antes de unir.
- **Unión sin costuras:** separación por defecto `0px` (ajustable hasta `60px`), alineación horizontal y exportación PNG/WebP/JPG.

## Estructura del Vertical Slice

- `screenshot-stitch-vertical.definition.ts` — Registro y carga diferida.
- `screenshot-stitch-vertical.logic.ts` — `computeVerticalStitchSize` y `stitchVertical`.
- `screenshot-stitch-vertical.component.ts` / `.html` / `.scss` — Lista vertical reordenable + vista previa.
- `screenshot-stitch-vertical.spec.ts` — Pruebas de suma vertical de alturas y ancho máximo.

## Limitaciones reales

- No elimina automáticamente barras de estado repetidas ni detecta regiones solapadas entre capturas.
