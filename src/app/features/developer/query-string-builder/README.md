# Query String Builder (`query-string-builder`)

## Propósito
Query String Builder Build properly encoded ?key=value strings

## Ficha técnica
- **ID:** `query-string-builder`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/query-string-builder`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `query-string-builder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `query-string-builder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
