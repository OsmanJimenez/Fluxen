# Unit Converter (`unit-converter`)

Conversor universal de unidades con categorías de longitud, peso, volumen, área, velocidad y datos digitales.

## Arquitectura
- `unit-converter.logic.ts`: Selector de categoría sobre las tablas exactas SI/NIST de infraestructura.
- `unit-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `unit-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
