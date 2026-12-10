# Glassmorphism Generator (`glassmorphism-generator`)

Generador visual de tarjetas con efecto cristal esmerilado (`backdrop-filter: blur() saturate()`), tinte RGBA y borde translúcido.

## Funcionalidad real

- **Controles ópticos:** tinte de color, opacidad de fondo, desenfoque (`0–40px`), saturación (`100–240%`), opacidad de borde y radio de esquina.
- **3 escenarios de fondo:** Océano, Atardecer y Aurora para verificar la legibilidad y refracción del cristal en tiempo real.
- **CSS listo para producción:** incluye `backdrop-filter` estándar y prefijo `-webkit-backdrop-filter` para compatibilidad con Safari.

## Estructura del Vertical Slice

- `glassmorphism-generator.definition.ts` — Registro y carga diferida.
- `glassmorphism-generator.logic.ts` — `GLASS_BACKDROPS` y `buildGlassStyles`.
- `glassmorphism-generator.component.ts` / `.html` / `.scss` — Estudio visual de glassmorfismo.
- `glassmorphism-generator.spec.ts` — Pruebas de generación de estilos y prefijo WebKit.

## Limitaciones reales

- El desenfoque real depende del soporte de `backdrop-filter` en el navegador y del rendimiento de composición GPU.
