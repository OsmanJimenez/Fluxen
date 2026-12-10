# Color Blindness Simulator (`color-blindness-simulator`)

Simulador de daltonismo (Protanopia, Deuteranopia, Tritanopia y Acromatopsia) sobre paletas de referencia e imágenes/interfaces reales mediante matrices cromáticas en Canvas.

## Funcionalidad real

- **Paleta comparativa inmediata:** muestra 8 colores estándar comparados mitad original / mitad simulado antes incluso de subir una imagen.
- **Simulación píxel a píxel:** aplica las matrices de transformación RGB sobre cada píxel de la imagen cargada y permite descargar el resultado PNG.

## Estructura del Vertical Slice

- `color-blindness-simulator.definition.ts` — Registro y carga diferida.
- `color-blindness-simulator.logic.ts` — `CVD_TEST_PALETTE`, `simulateCvdRgb`, `simulateCvdHex`, `simulateCvdBuffer` y `simulateCvdImage`.
- `color-blindness-simulator.component.ts` / `.html` / `.scss` — Comparador de paletas e imágenes.
- `color-blindness-simulator.spec.ts` — Pruebas de transformación matricial y acromatopsia.

## Limitaciones reales

- Usa aproximaciones matriciales sRGB estándar para auditoría rápida de accesibilidad visual.
