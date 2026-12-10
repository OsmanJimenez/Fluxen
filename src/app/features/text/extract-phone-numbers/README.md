# Extract Phone Numbers (`extract-phone-numbers`)

## Propósito
Text Extract Phone Numbers Find phone numbers in text

## Ficha técnica
- **ID:** `extract-phone-numbers`
- **Dominio:** `text`
- **Ruta:** `/#/tool/extract-phone-numbers`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `extract-phone-numbers.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `extract-phone-numbers.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
