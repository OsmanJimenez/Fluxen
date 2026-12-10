# Remove Duplicate Lines (`remove-duplicate-lines`)

## Propósito
Text Remove Duplicate Lines Keep the first of every repeated line

## Ficha técnica
- **ID:** `remove-duplicate-lines`
- **Dominio:** `text`
- **Ruta:** `/#/tool/remove-duplicate-lines`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `remove-duplicate-lines.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `remove-duplicate-lines.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
