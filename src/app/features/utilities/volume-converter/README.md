# Volume Converter (`volume-converter`)

Convierte unidades (litros a galones y todas las unidades de la tabla SI/NIST) con conversión instantánea y tabla comparativa completa.

## Arquitectura
- `volume-converter.logic.ts`: Conversión lineal exacta mediante `VOLUME_UNITS` en `infrastructure/utilities/unit-tables.ts`.
- `volume-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `volume-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
