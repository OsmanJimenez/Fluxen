# Neumorphism Generator (`neumorphism-generator`)

Generador de superficies Soft UI (neumorfismo) con cálculo automático de sombras claras/oscuras y soporte para los cuatro perfiles clásicos: `flat`, `concave`, `convex` y `pressed`.

## Funcionalidad real

- **Cálculo dinámico de luz y sombra:** ajusta la luminancia del color base según la intensidad configurada para generar el par de sombras opuestas.
- **4 modos de relieve:** Flat, Cóncava (gradiente entrante), Convexa (gradiente saliente) y Hundida (`inset`).
- **4 direcciones de luz:** Superior izquierda, superior derecha, inferior izquierda e inferior derecha.
- **Exportación CSS:** entrega `border-radius`, `background` y `box-shadow` listos para copiar.

## Estructura del Vertical Slice

- `neumorphism-generator.definition.ts` — Registro y carga diferida.
- `neumorphism-generator.logic.ts` — `adjustHexLuminance` y `buildNeumorphismStyles`.
- `neumorphism-generator.component.ts` / `.html` / `.scss` — Estudio interactivo Soft UI.
- `neumorphism-generator.spec.ts` — Pruebas de luminancia, `inset` y gradientes direccionales.

## Limitaciones reales

- El efecto neumórfico requiere superficies de luminancia media (colores `#000000` o `#ffffff` puros no pueden oscurecerse o aclararse más).
