# Hashtag Formatter (`hashtag-formatter`)

## Propósito
Hashtag Formatter Turn words into clean, unique #CamelCase hashtags

## Ficha técnica
- **ID:** `hashtag-formatter`
- **Dominio:** `social`
- **Ruta:** `/#/tool/hashtag-formatter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `hashtag-formatter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `hashtag-formatter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
