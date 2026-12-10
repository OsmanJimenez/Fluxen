# Remove Extra Spaces (`remove-extra-spaces`)

## Propósito
Text Remove Extra Spaces Collapse runs of spaces into one

## Ficha técnica
- **ID:** `remove-extra-spaces`
- **Dominio:** `text`
- **Ruta:** `/#/tool/remove-extra-spaces`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `remove-extra-spaces.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `remove-extra-spaces.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
