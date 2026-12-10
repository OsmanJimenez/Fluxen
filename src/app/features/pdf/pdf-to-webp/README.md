# PDF to WebP (`pdf-to-webp`)

## Propósito
PDF PDF to WebP Render pages as WebP images (where the browser supports it)

## Ficha técnica
- **ID:** `pdf-to-webp`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-to-webp`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `webp`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Resolución / Escala** (`scale`, tipo `range`, valor por defecto: `1.5`, unidad: x)
- **Calidad WebP** (`quality`, tipo `range`, valor por defecto: `85`, unidad: %)

## Estructura de la feature
- `pdf-to-webp.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-to-webp.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
