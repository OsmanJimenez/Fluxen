# Rounded Corners (`rounded-corners`)

## Propósito
Image Rounded Corners Round the corners of any image (transparent PNG)

## Ficha técnica
- **ID:** `rounded-corners`
- **Dominio:** `images`
- **Ruta:** `/#/tool/rounded-corners`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Radio de esquinas (px)** (`radius`, tipo `range`, valor por defecto: `32`, unidad: px)

## Estructura de la feature
- `rounded-corners.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `rounded-corners.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
