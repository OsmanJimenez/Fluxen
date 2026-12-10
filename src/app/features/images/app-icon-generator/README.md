# App Icon Generator (`app-icon-generator`)

## Propósito
Image · SVG App Icon Generator Every iOS and Android launcher icon size from one image

## Ficha técnica
- **ID:** `app-icon-generator`
- **Dominio:** `images`
- **Ruta:** `/#/tool/app-icon-generator`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `app-icon-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `app-icon-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
