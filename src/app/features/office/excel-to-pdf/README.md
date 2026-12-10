# Excel (XLSX) a PDF (`excel-to-pdf`)

Conversor estructural local de hojas de cálculo `.xlsx` a tablas paginadas en PDF A4 apaisado.

## Qué hace esta feature
- Extrae `xl/sharedStrings.xml` y `xl/worksheets/sheet*.xml` localmente mediante `@zip.js/zip.js`.
- Previsualiza las tablas de cada hoja y genera un PDF apaisado A4 mediante `@cantoo/pdf-lib`.

## Archivos de la slice
- `excel-to-pdf.definition.ts`: definición y manifiesto lazy.
- `excel-to-pdf.logic.ts`: lectura de hojas XLSX y maquetación tabular en PDF apaisado.
- `excel-to-pdf.component.{ts,html,scss}`: selector XLSX, vista previa de filas y descarga PDF.
- `excel-to-pdf.spec.ts`: construye un XLSX mínimo en memoria y verifica valores extraídos y orientación apaisada del PDF.

## Limitaciones reales
- Exporta hasta 8 columnas visibles por hoja en texto plano tabular; no renderiza gráficos incrustados ni recalcula fórmulas sin valor cacheado.
