# Unix Timestamp (`unix-timestamp`)

## Propósito
Unix Timestamp Current epoch time and conversions

## Ficha técnica
- **ID:** `unix-timestamp`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/unix-timestamp`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `unix-timestamp.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `unix-timestamp.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
