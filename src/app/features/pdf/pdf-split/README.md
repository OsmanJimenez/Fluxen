# Dividir PDF (`pdf-split`)

## Propósito
Previsualiza las páginas de un PDF y extrae únicamente las seleccionadas, bloques de N páginas o archivos individuales.

## Ficha técnica
- **ID:** `pdf-split`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-split`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Modo de extracción** (`mode`, tipo `select`, valor por defecto: `range`)
- **Rango manual opcional (ej. 1-3, 5)** (`pageRange`, tipo `text`, valor por defecto: ``)
- **Páginas por bloque (solo modo bloques)** (`chunkSize`, tipo `number`, valor por defecto: `5`)

## Estructura de la feature
- `pdf-split.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-split.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Los rangos fuera del total de páginas se ignoran automáticamente.
