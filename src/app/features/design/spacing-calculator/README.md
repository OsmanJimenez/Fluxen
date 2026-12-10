# Spacing Calculator (`spacing-calculator`)

Calculadora bidireccional de unidades `px ⇄ rem` y generador de escalas de espaciado exportables como CSS Custom Properties o tokens JSON.

## Funcionalidad real

- **Conversión bidireccional `px ⇄ rem`:** actualiza dinámicamente el valor en `rem` o `px` según el tamaño de fuente raíz configurado (`16px` por defecto, editable).
- **Generador de escalas:** soporta cuatro progresiones matemáticas (`tailwind`, `linear`, `geometric ×1.5` y `fibonacci`) sobre cualquier unidad base (`4px`, `8px`, etc.), con prefijo CSS sanitizado y número configurable de pasos (4–20).
- **Vista previa proporcional:** muestra cada token con su barra visual relativa, equivalencia en `px` y `rem`.
- **Exportación directa:** alterna entre `:root { --space-*: ...rem; }` y JSON de tokens con copia en un clic.

## Estructura del Vertical Slice

- `spacing-calculator.definition.ts` — Metadatos del catálogo y `loadComponent` diferido.
- `spacing-calculator.logic.ts` — Funciones puras `pxToRem`, `remToPx`, `generateSpacingScale`, `formatSpacingCss` y `formatSpacingJson`.
- `spacing-calculator.component.ts` / `.html` / `.scss` — Interfaz autónoma con `FeaturePageShellComponent` y componentes de `@osmanjimenez/atralume`.
- `spacing-calculator.spec.ts` — Pruebas unitarias de conversión, progresiones y exportación CSS/JSON.

## Limitaciones reales

- El cálculo asume un tamaño raíz fijo (`html { font-size }`); no inspecciona hojas de estilo externas.
