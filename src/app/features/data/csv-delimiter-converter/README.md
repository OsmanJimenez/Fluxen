# CSV Delimiter Converter (`csv-delimiter-converter`)

## Propósito
CSV CSV Delimiter Converter Switch between comma, semicolon, tab and pipe

## Ficha técnica
- **ID:** `csv-delimiter-converter`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-delimiter-converter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-delimiter-converter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-delimiter-converter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
