# Circle Crop (`circle-crop`)

Recortador circular de avatares y fotos de perfil con zoom, desplazamiento X/Y, aro perimetral opcional y exportación PNG transparente.

## Funcionalidad real

- **Recorte circular real:** aplica `ctx.arc()` + `ctx.clip()` en Canvas 2D sobre fondo transparente en resoluciones `256×256`, `512×512` o `1024×1024`.
- **Encuadre interactivo:** escala tipo *cover* con zoom (`1×–3×`) y desplazamiento horizontal/vertical para centrar el rostro o sujeto.
- **Aro opcional:** permite añadir un borde circular de grosor y color configurables.

## Estructura del Vertical Slice

- `circle-crop.definition.ts` — Registro y carga diferida.
- `circle-crop.logic.ts` — `computeCircleDrawRect` y `renderCircleCrop`.
- `circle-crop.component.ts` / `.html` / `.scss` — Estudio de recorte circular sobre fondo ajedrez.
- `circle-crop.spec.ts` — Pruebas de cálculo *cover*, zoom y desplazamiento.

## Limitaciones reales

- Exporta únicamente PNG cuadrado con canal alfa para mantener el fondo exterior transparente.
