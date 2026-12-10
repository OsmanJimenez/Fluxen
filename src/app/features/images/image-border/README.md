# Add Border & Frame (`image-border`)

## Propósito
Borders, padding, shadows and a background around photos

## Ficha técnica
- **ID:** `image-border`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-border`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Grosor del borde (px)** (`borderWidth`, tipo `range`, valor por defecto: `20`, unidad: px)
- **Color del borde** (`borderColor`, tipo `text`, valor por defecto: `#ffffff`)

## Estructura de la feature
- `image-border.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-border.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
