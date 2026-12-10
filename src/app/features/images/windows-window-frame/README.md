# Windows Window Frame (`windows-window-frame`)

Enmarca capturas de pantalla dentro de una ventana estilo Windows 11 con título alineado a la izquierda y controles minimizar, maximizar y cerrar (`—`, `□`, `✕`) a la derecha.

## Funcionalidad real

- **Barra estilo Windows:** barra superior de `40px` en tema claro u oscuro con tipografía Segoe UI y controles a la derecha.
- **Fondo y sombra:** gradientes configurables, margen, radio de esquinas y descarga PNG.

## Estructura del Vertical Slice

- `windows-window-frame.definition.ts` — Registro y carga diferida.
- `windows-window-frame.logic.ts` — `computeWindowsFrameSize`.
- `windows-window-frame.component.ts` / `.html` / `.scss` — Composición sobre `MockupStudioShellComponent`.
- `windows-window-frame.spec.ts` — Pruebas de dimensiones de marco Windows.

## Limitaciones reales

- Dibuja una barra de título Windows 11 estándar sin barra de menús secundaria.
