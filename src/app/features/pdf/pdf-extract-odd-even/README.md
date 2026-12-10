# Extract Odd or Even Pages (`pdf-extract-odd-even`)

## Propósito
PDF Extract Odd or Even Pages Split out odd or even pages (e.g. for duplex scans)

## Ficha técnica
- **ID:** `pdf-extract-odd-even`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-extract-odd-even`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Páginas a conservar** (`parity`, tipo `select`, valor por defecto: `odd`)

## Estructura de la feature
- `pdf-extract-odd-even.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-extract-odd-even.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
