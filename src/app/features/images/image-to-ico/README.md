# Image to ICO (`image-to-ico`)

## Propósito
Image · SVG Image to ICO Convert PNG, JPG or SVG to a multi-size .ico file

## Ficha técnica
- **ID:** `image-to-ico`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-to-ico`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Tamaño del icono (px)** (`size`, tipo `select`, valor por defecto: `64`)

## Estructura de la feature
- `image-to-ico.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-to-ico.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
