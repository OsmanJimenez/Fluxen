# Remove Empty Lines (`remove-empty-lines`)

## Propósito
Text Remove Empty Lines Delete blank lines

## Ficha técnica
- **ID:** `remove-empty-lines`
- **Dominio:** `text`
- **Ruta:** `/#/tool/remove-empty-lines`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `remove-empty-lines.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `remove-empty-lines.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
