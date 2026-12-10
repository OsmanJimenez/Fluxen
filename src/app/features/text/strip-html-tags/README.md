# Strip HTML Tags (`strip-html-tags`)

## Propósito
Text Strip HTML Tags Plain text from HTML markup

## Ficha técnica
- **ID:** `strip-html-tags`
- **Dominio:** `text`
- **Ruta:** `/#/tool/strip-html-tags`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `strip-html-tags.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `strip-html-tags.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
