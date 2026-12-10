# Split Bill Calculator (`split-bill`)

## Propósito
Split Bill Calculator Split a bill and tip between people

## Ficha técnica
- **ID:** `split-bill`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/split-bill`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `split-bill.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `split-bill.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
