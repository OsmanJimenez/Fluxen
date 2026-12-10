# Contact Sheet (`contact-sheet`)

Genera una hoja de contactos fotográfica organizando múltiples imágenes en una cuadrícula uniforme con etiquetas opcionales de nombre de archivo.

## Funcionalidad real

- **Maquetación automática:** calcula filas y dimensiones exactas según número de fotos, columnas (`2–6`), tamaño de celda y separación.
- **Contención proporcional:** ajusta cada fotografía dentro de su celda sin recortar ni deformar, con pie de nombre de archivo opcional.

## Estructura del Vertical Slice

- `contact-sheet.definition.ts` — Registro y carga diferida.
- `contact-sheet.logic.ts` — `computeContactSheetDimensions` y `renderContactSheet`.
- `contact-sheet.component.ts` / `.html` / `.scss` — Controles de hoja de contactos + vista previa.
- `contact-sheet.spec.ts` — Pruebas de cálculo de filas y dimensiones totales.

## Limitaciones reales

- Dibuja todas las imágenes en un único lienzo; para catálogos de cientos de fotos utiliza un tamaño de celda moderado (`120–240px`).
