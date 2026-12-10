# Line Numbers (`line-numbers`)

## Propósito
Text Line Numbers Add or remove line numbers

## Ficha técnica
- **ID:** `line-numbers`
- **Dominio:** `text`
- **Ruta:** `/#/tool/line-numbers`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `line-numbers.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `line-numbers.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
