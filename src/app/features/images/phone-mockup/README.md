# Phone Mockup (`phone-mockup`)

Coloca capturas móviles dentro del marco de un smartphone moderno con bisel redondeado, isla superior, indicador de inicio inferior y fondo degradado.

## Funcionalidad real

- **Marco móvil vectorial en Canvas:** dibuja bisel de `18px`, isla superior centrada, indicador *home* inferior y sombra suave.
- **Exportación PNG:** conserva nítidamente la resolución original de la captura móvil.

## Estructura del Vertical Slice

- `phone-mockup.definition.ts` — Registro y carga diferida.
- `phone-mockup.logic.ts` — `computePhoneMockupSize`.
- `phone-mockup.component.ts` / `.html` / `.scss` — Composición sobre `MockupStudioShellComponent`.
- `phone-mockup.spec.ts` — Pruebas de dimensiones de bisel, isla y barra inferior.

## Limitaciones reales

- Genera vista frontal 2D en alta resolución (ideal para capturas en relación `9:19.5` o `9:16`).
