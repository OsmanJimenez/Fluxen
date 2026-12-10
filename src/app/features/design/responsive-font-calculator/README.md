# Responsive Font Calculator (`responsive-font-calculator`)

Calculadora de tipografía fluida que genera expresiones CSS `clamp()` exactas a partir de tamaños mínimo y máximo de fuente y ancho de viewport.

## Funcionalidad real

- **Cálculo lineal de pendiente e intercepto:** calcula `slope = (maxFont - minFont) / (maxVw - minVw)` en `vw` e `intercept` en `rem` respecto al tamaño raíz HTML configurable.
- **Tabla de puntos de control:** muestra el tamaño efectivo calculado en `360px`, `480px`, `768px`, `1024px`, `1280px` y `1440px`.
- **Simulador interactivo de viewport:** permite arrastrar un deslizador de `320px` a `1920px` y ver el texto de muestra escalando en vivo al tamaño exacto resultante.
- **Copia directa de CSS:** entrega la regla `font-size: clamp(...);` lista para producción.

## Estructura del Vertical Slice

- `responsive-font-calculator.definition.ts` — Definición y ruta lazy.
- `responsive-font-calculator.logic.ts` — `calculateFluidClamp` y `evaluateFontSizeAtViewport`.
- `responsive-font-calculator.component.ts` / `.html` / `.scss` — Interfaz interactiva con simulador de viewport.
- `responsive-font-calculator.spec.ts` — Verificación matemática de pendiente, intercepto, clamping y errores de entrada.

## Limitaciones reales

- El cálculo utiliza interpolación lineal estándar de CSS `clamp()` en unidades `rem` y `vw`; no aplica curvas no lineales ni container queries (`cqi`).
