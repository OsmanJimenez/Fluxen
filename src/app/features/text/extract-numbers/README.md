# Extract Numbers (`extract-numbers`)

## Propósito
Pull every number out of text

## Ficha técnica
- **ID:** `extract-numbers`
- **Dominio:** `text`
- **Ruta:** `/#/tool/extract-numbers`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `extract-numbers.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `extract-numbers.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
