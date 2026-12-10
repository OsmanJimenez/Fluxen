# macOS Window Frame (`macos-window-frame`)

Enmarca capturas de pantalla dentro de una ventana estilo macOS con los clásicos controles de semáforo (rojo, amarillo, verde), título centrado opcional y sombra suave.

## Funcionalidad real

- **Barra macOS en Canvas:** dibuja barra de título de `40px` en modo claro u oscuro con los 3 botones circulares a la izquierda y título centrado.
- **Exportación PNG en alta resolución:** conserva los píxeles originales de tu captura sin escalado destructivo.

## Estructura del Vertical Slice

- `macos-window-frame.definition.ts` — Registro y carga diferida.
- `macos-window-frame.logic.ts` — `computeMacosFrameSize`.
- `macos-window-frame.component.ts` / `.html` / `.scss` — Composición sobre `MockupStudioShellComponent`.
- `macos-window-frame.spec.ts` — Pruebas de cálculo de barra macOS de 40px.

## Limitaciones reales

- Dibuja una barra de título macOS estándar de una línea sin barra de herramientas personalizada.
