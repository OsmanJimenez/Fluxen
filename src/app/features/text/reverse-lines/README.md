# Reverse Lines (`reverse-lines`)

## Propósito
Text Reverse Lines Flip the order of lines

## Ficha técnica
- **ID:** `reverse-lines`
- **Dominio:** `text`
- **Ruta:** `/#/tool/reverse-lines`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `reverse-lines.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `reverse-lines.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
