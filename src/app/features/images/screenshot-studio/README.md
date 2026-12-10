# Screenshot Studio (`screenshot-studio`)

Estudio integral para embellecer capturas de pantalla alternando entre marco limpio con sombra, ventana macOS, Windows 11, Navegador, Portátil y Teléfono.

## Funcionalidad real

- **6 estilos de marco en un solo estudio:** limpio, macOS, Windows 11, navegador, portátil y teléfono.
- **Control visual completo:** gradientes de fondo, margen, radio de esquinas, título editable y tema claro/oscuro.

## Estructura del Vertical Slice

- `screenshot-studio.definition.ts` — Registro y carga diferida.
- `screenshot-studio.logic.ts` — `STUDIO_FRAME_MODES` y `computeStudioDimensions`.
- `screenshot-studio.component.ts` / `.html` / `.scss` — Selector de estilo + `MockupStudioShellComponent`.
- `screenshot-studio.spec.ts` — Pruebas de los 6 modos de marco.

## Limitaciones reales

- Exporta composiciones estáticas en alta resolución; no incluye anotaciones vectoriales libres (flechas/recuadros).
