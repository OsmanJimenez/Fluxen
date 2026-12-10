# Text Diff (`text-diff`)

## Propósito
Text Text Diff Compare two versions of any text

## Ficha técnica
- **ID:** `text-diff`
- **Dominio:** `text`
- **Ruta:** `/#/tool/text-diff`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `text-diff.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `text-diff.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
