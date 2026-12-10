# Sort Lines (`sort-lines`)

## Propósito
Text Sort Lines Alphabetical, natural or by length

## Ficha técnica
- **ID:** `sort-lines`
- **Dominio:** `text`
- **Ruta:** `/#/tool/sort-lines`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `sort-lines.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `sort-lines.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
