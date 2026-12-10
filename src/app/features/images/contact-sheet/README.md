# Contact Sheet (`contact-sheet`)

## Propósito
Lay out many images in a captioned grid

## Ficha técnica
- **ID:** `contact-sheet`
- **Dominio:** `images`
- **Ruta:** `/#/tool/contact-sheet`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `contact-sheet.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `contact-sheet.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
