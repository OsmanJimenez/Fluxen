# Temperature Converter (`temperature-converter`)

Convierte temperaturas entre Celsius (°C), Fahrenheit (°F), Kelvin (K) y Rankine (°R).

## Arquitectura
- `temperature-converter.logic.ts`: Fórmulas exactas de conversión térmica entre escalas C, F, K y R.
- `temperature-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `temperature-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
