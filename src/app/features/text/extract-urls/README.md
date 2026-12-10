# Extract URLs (`extract-urls`)

## Propósito
Text Extract URLs Pull every link out of text

## Ficha técnica
- **ID:** `extract-urls`
- **Dominio:** `text`
- **Ruta:** `/#/tool/extract-urls`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `extract-urls.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `extract-urls.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
