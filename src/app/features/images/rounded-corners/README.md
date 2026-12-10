# Rounded Corners (`rounded-corners`)

Recorta las esquinas de cualquier imagen con radio configurable y transparencia real en PNG, con opción de borde perimetral.

## Funcionalidad real

- **Recorte alfa real:** aplica un path redondeado con `ctx.clip()` sobre un lienzo transparente y exporta PNG con canal alfa intacto.
- **Control proporcional (`0–50%`):** escala el radio respecto al lado menor de la imagen (hasta forma de cápsula o círculo en imágenes cuadradas).
- **Borde opcional:** permite dibujar un trazo perimetral configurable en grosor y color.

## Estructura del Vertical Slice

- `rounded-corners.definition.ts` — Registro y carga diferida.
- `rounded-corners.logic.ts` — `computeCornerRadiusPx` y `applyRoundedCorners`.
- `rounded-corners.component.ts` / `.html` / `.scss` — Vista previa sobre fondo de transparencia (ajedrez).
- `rounded-corners.spec.ts` — Pruebas del mapeo porcentual de radio respecto al lado menor.

## Limitaciones reales

- Exporta siempre como PNG para preservar la transparencia de las esquinas recortadas.
