# Image Flipper (`image-flip`)

Herramienta directa de volteo horizontal y vertical de imágenes con vista previa instantánea y exportación local en PNG, WebP o JPG.

## Funcionalidad real

- **Volteo real de píxeles:** aplica transformación afín (`translate` + `scale`) sobre Canvas 2D para invertir los ejes horizontal, vertical o ambos.
- **Controles inmediatos:** sin formularios extensos; botones directos de espejo horizontal, espejo vertical y restablecer.
- **Exportación flexible:** descarga el resultado volteado como PNG, WebP o JPG.

## Estructura del Vertical Slice

- `image-flip.definition.ts` — Registro y carga diferida.
- `image-flip.logic.ts` — `flipRgbaBuffer` (verificación determinista de píxeles) y `flipImageFile`.
- `image-flip.component.ts` / `.html` / `.scss` — Estudio visual directo de volteo.
- `image-flip.spec.ts` — Pruebas de espejo horizontal, vertical y combinado sobre matriz RGBA 2×2.

## Limitaciones reales

- Para rotaciones arbitrarias (`90°`, `180°`, `270°` o ángulo libre) utiliza `image-rotate`.
