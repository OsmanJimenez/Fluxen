# Calculadora de Relación de Aspecto (`aspect-ratio`)

## Propósito
Calcula la proporción simplificada (`W:H` mediante máximo común divisor), escala dimensiones manteniendo el bloqueo de relación de aspecto, muestra una vista previa geométrica proporcional en vivo y genera la propiedad CSS `aspect-ratio` lista para copiar.

## Controles e interfaz implementados
- **Presets rápidos:** `16:9 Full HD`, `16:9 4K UHD`, `9:16 Vertical / Story`, `1:1 Cuadrado`, `4:3 Clásico`, `21:9 Ultrawide` y `4:5 Instagram`.
- **Ancho y Alto (`px`):** Campos numéricos reactivos. Con la casilla **Bloquear proporción** activa, modificar el ancho recalcula automáticamente el alto exacto (y viceversa).
- **Intercambiar dimensiones (`⇄`):** Invierte ancho y alto manteniendo la proporción invertida.
- **Vista previa proporcional en vivo:** Caja geométrica con `aspect-ratio` dinámico mostrando el rectángulo real y su resolución.
- **Salida CSS:** Fragmento `aspect-ratio: W / H;` con botón de copia directa (`atrCopyButton`).

## Archivos de la feature
- `aspect-ratio.definition.ts` — Metadatos y `FeatureManifest` con carga diferida.
- `aspect-ratio.logic.ts` — Funciones puras `computeGcd`, `analyzeAspectRatio`, `scaleHeightForWidth` y `scaleWidthForHeight`.
- `aspect-ratio.component.ts` / `aspect-ratio.component.html` / `aspect-ratio.component.scss` — Componente standalone con plantilla y estilos separados.
- `aspect-ratio.spec.ts` — Pruebas semánticas sobre simplificación de proporciones, escalado bloqueado y rechazo de valores no positivos.
- `README.md` — Esta documentación.

## Limitaciones
- Las dimensiones escaladas se redondean al píxel entero más cercano (`Math.round`).
