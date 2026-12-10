# XLSX a CSV (`xlsx-to-csv`)

Extrae las hojas de un archivo Excel `.xlsx` directamente en el navegador y convierte la hoja seleccionada a CSV estándar.

## Archivos de la slice
- `xlsx-to-csv.definition.ts`, `xlsx-to-csv.logic.ts`, `xlsx-to-csv.component.{ts,html,scss}`, `xlsx-to-csv.spec.ts`.

## Limitaciones reales
- Exporta los valores almacenados en el XML de las hojas; no recalcula fórmulas sin valor cacheado.
