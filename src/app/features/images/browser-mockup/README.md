# Browser Mockup (`browser-mockup`)

Enmarca cualquier captura de pantalla dentro de una ventana de navegador web con barra de direcciones editable, tema claro/oscuro y fondo degradado.

## Funcionalidad real

- **Barra de navegador real en Canvas:** dibuja barra superior de `52px` con botones semáforo y campo de URL editable.
- **Personalización:** tema de barra claro u oscuro, margen (`16–160px`), radio de esquinas, presets de gradiente y descarga PNG.

## Estructura del Vertical Slice

- `browser-mockup.definition.ts` — Registro y carga diferida.
- `browser-mockup.logic.ts` — `computeBrowserMockupSize`.
- `browser-mockup.component.ts` / `.html` / `.scss` — Composición sobre `MockupStudioShellComponent`.
- `browser-mockup.spec.ts` — Pruebas de cálculo de altura de barra de navegador y márgenes.

## Limitaciones reales

- Dibuja una barra de navegador minimalista estilo escritorio sin pestañas múltiples.
