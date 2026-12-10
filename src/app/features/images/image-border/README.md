# Add Border & Frame (`image-border`)

Enmarcador local que agrega margen exterior, borde sólido, esquinas redondeadas y sombra proyectada alrededor de cualquier fotografía o captura.

## Funcionalidad real

- **Composición real en Canvas:** expande el lienzo con margen configurable (`0–160px`), recorta esquinas redondeadas, dibuja sombra paralela (`shadowBlur`) y aplica borde perimetral.
- **Previsualización inmediata:** actualiza el marco en tiempo real antes de descargar.

## Estructura del Vertical Slice

- `image-border.definition.ts` — Registro y carga diferida.
- `image-border.logic.ts` — `computeFramedDimensions` y `renderFramedImage`.
- `image-border.component.ts` / `.html` / `.scss` — Estudio de enmarcado.
- `image-border.spec.ts` — Pruebas de cálculo de dimensiones con margen.

## Limitaciones reales

- Usa fondo de color sólido; para fondos con gradiente y marcos de ventana de sistema operativo utiliza `screenshot-studio` o `macos-window-frame`.
