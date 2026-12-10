# CSV a JSON (`csv-to-json`)

## Propósito
Inspecciona filas y columnas de tu CSV antes de convertirlo a JSON según RFC 4180.

## Ficha técnica
- **ID:** `csv-to-json`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-to-json`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `csv`
- **Formatos de salida:** `json`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Primera fila contiene encabezados** (`hasHeader`, tipo `boolean`, valor por defecto: `true`)
- **Convertir números y booleanos automáticamente** (`dynamicTyping`, tipo `boolean`, valor por defecto: `true`)
- **Formatear JSON con sangría** (`pretty`, tipo `boolean`, valor por defecto: `true`)

## Estructura de la feature
- `csv-to-json.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-to-json.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Asume codificación UTF-8.
