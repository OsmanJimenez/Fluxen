# Laptop Mockup (`laptop-mockup`)

Coloca capturas de aplicaciones o sitios web dentro de la pantalla de un portátil moderno con bisel oscuro, base metálica y fondo degradado.

## Funcionalidad real

- **Renderizado vectorial en Canvas:** dibuja bisel de `24px`, sombra de profundidad y chasis base inferior metálico con muesca de apertura.
- **Sin deformación:** preserva la resolución exacta de tu captura dentro de la pantalla.

## Estructura del Vertical Slice

- `laptop-mockup.definition.ts` — Registro y carga diferida.
- `laptop-mockup.logic.ts` — `computeLaptopMockupSize`.
- `laptop-mockup.component.ts` / `.html` / `.scss` — Composición sobre `MockupStudioShellComponent`.
- `laptop-mockup.spec.ts` — Pruebas de cálculo de bisel y base metálica.

## Limitaciones reales

- Genera vista frontal 2D en alta resolución (sin perspectiva isométrica 3D).
