# Background Generator (`background-generator`)

## Propósito
Background Generator Wallpapers: mesh, gradients, noise and patterns at any size

## Ficha técnica
- **ID:** `background-generator`
- **Dominio:** `images`
- **Ruta:** `/#/tool/background-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `background-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `background-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
